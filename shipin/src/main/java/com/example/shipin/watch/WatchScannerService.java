package com.example.shipin.watch;

import com.example.shipin.service.LocalCourseImportService;
import com.example.shipin.mapper.VideoMapper;
import com.example.shipin.entity.Video;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.io.File;
import java.util.List;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@Service
public class WatchScannerService {
    private static final Logger log = LoggerFactory.getLogger(WatchScannerService.class);

    private final WatchRuntimeConfigService runtimeConfig;
    private final WatchStateStore stateStore;
    private final LocalCourseImportService importService;
    private final VideoMapper videoMapper;

    private volatile long lastScanAt = 0L;
    private final Object scanLock = new Object();
    private final ExecutorService importExecutor = Executors.newSingleThreadExecutor(r -> {
        Thread t = new Thread(r);
        t.setName("watch-import");
        t.setDaemon(true);
        return t;
    });

    public WatchScannerService(WatchRuntimeConfigService runtimeConfig,
                              WatchStateStore stateStore,
                              LocalCourseImportService importService,
                              VideoMapper videoMapper) {
        this.runtimeConfig = runtimeConfig;
        this.stateStore = stateStore;
        this.importService = importService;
        this.videoMapper = videoMapper;
    }

    @Scheduled(fixedDelay = 5000)
    public void scheduledScan() {
        doScan(false);
    }

    private void doScan(boolean force) {
        synchronized (scanLock) {
            WatchConfigStore.StoredConfig cfg = runtimeConfig.getConfig();
            if (!cfg.isEnabled()) return;

            List<String> rootPaths = cfg.getRootPaths();
            if (rootPaths == null || rootPaths.isEmpty()) return;

            long now = System.currentTimeMillis();
            long intervalMs = cfg.getScanIntervalSeconds() * 1000L;
            if (!force && intervalMs > 0 && now - lastScanAt < intervalMs) return;
            lastScanAt = now;

            for (String rootPath : rootPaths) {
                if (rootPath == null || rootPath.trim().isEmpty()) continue;
                File root = new File(rootPath);
                if (!root.exists() || !root.isDirectory()) continue;

                File[] children = root.listFiles(File::isDirectory);
                if (children == null || children.length == 0) continue;

                for (File courseFolder : children) {
                    try {
                        handleCourseFolder(courseFolder, cfg);
                    } catch (Exception e) {
                        log.warn("监测处理失败: {}", courseFolder.getAbsolutePath(), e);
                    }
                }
            }
        }
    }

    private void handleCourseFolder(File courseFolder, WatchConfigStore.StoredConfig cfg) {
        String path = courseFolder.getAbsolutePath();
        long now = System.currentTimeMillis();

        CourseFolderState existing = stateStore.get(path);
        if (existing != null) {
            if (existing.getStatus() == CourseFolderState.Status.PROCESSING) {
                return;
            }
            if (existing.getStatus() == CourseFolderState.Status.DONE) {
                Long videoId = existing.getVideoId();
                if (videoId != null) {
                    Video v = videoMapper.selectById(videoId);
                    if (v != null) {
                        return;
                    }
                    existing.setStatus(CourseFolderState.Status.PENDING);
                    existing.setStableSince(0);
                    existing.setLastError("对应视频已被删除，允许重新导入");
                    existing.setVideoId(null);
                    stateStore.put(existing);
                } else {
                    return;
                }
            }
        }

        CourseFolderSnapshot snapshot = snapshotFolder(courseFolder);
        if (snapshot == null) return;

        CourseFolderState state = existing != null ? existing : new CourseFolderState();
        if (state.getFolderPath() == null) {
            state.setFolderPath(path);
            state.setFirstSeenAt(now);
        }
        long prevLastSeenAt = state.getLastSeenAt();
        state.setLastSeenAt(now);

        boolean sameAsLast = isSameSnapshot(state.getLastSnapshot(), snapshot);
        state.setLastSnapshot(snapshot);

        if (snapshot.isHasTempFiles()) {
            state.setStableSince(0);
            state.setStatus(CourseFolderState.Status.PENDING);
            stateStore.put(state);
            return;
        }

        if (!sameAsLast) {
            state.setStableSince(0);
            state.setStatus(CourseFolderState.Status.PENDING);
            stateStore.put(state);
            return;
        }

        long stableMs = cfg.getStableSeconds() * 1000L;

        if (state.getStableSince() == 0) {
            // 已经连续两次扫描快照一致，且上次发现距今已超过稳定阈值：直接进入导入
            if (stableMs > 0 && prevLastSeenAt > 0 && now - prevLastSeenAt >= stableMs) {
                state.setStableSince(prevLastSeenAt);
            } else {
                state.setStableSince(now);
                state.setStatus(CourseFolderState.Status.PENDING);
                stateStore.put(state);
                return;
            }
        }
        if (stableMs > 0 && now - state.getStableSince() < stableMs) {
            state.setStatus(CourseFolderState.Status.PENDING);
            stateStore.put(state);
            return;
        }

        state.setStatus(CourseFolderState.Status.PROCESSING);
        state.setLastError(null);
        stateStore.put(state);

        final String folderPathFinal = path;
        final File courseFolderFinal = courseFolder;
        importExecutor.submit(() -> {
            try {
                CourseFolderState result = importService.importCourseFolder(courseFolderFinal);
                CourseFolderState st = stateStore.get(folderPathFinal);
                if (st == null) st = new CourseFolderState();
                if (st.getFolderPath() == null) st.setFolderPath(folderPathFinal);
                st.setStatus(result.getStatus());
                st.setVideoId(result.getVideoId());
                st.setLastError(result.getLastError());
                st.setLastSeenAt(System.currentTimeMillis());
                stateStore.put(st);
            } catch (Exception e) {
                CourseFolderState st = stateStore.get(folderPathFinal);
                if (st == null) st = new CourseFolderState();
                if (st.getFolderPath() == null) st.setFolderPath(folderPathFinal);
                st.setStatus(CourseFolderState.Status.FAILED);
                st.setLastError(e.getMessage());
                st.setLastSeenAt(System.currentTimeMillis());
                stateStore.put(st);
                log.warn("课程导入失败: {}", folderPathFinal, e);
            }
        });
    }

    private CourseFolderSnapshot snapshotFolder(File folder) {
        File[] files = folder.listFiles();
        if (files == null) return null;

        boolean hasVideo = false;
        boolean hasTemp = false;
        Map<String, Long> sizes = new HashMap<>();

        for (File f : files) {
            if (!f.isFile()) continue;
            String name = f.getName().toLowerCase();

            if (name.endsWith(".crdownload") || name.endsWith(".part") || name.endsWith(".tmp")) {
                hasTemp = true;
            }
            if (name.endsWith(".mp4") || name.endsWith(".avi") || name.endsWith(".mov") || name.endsWith(".mkv") || name.endsWith(".flv") || name.endsWith(".wmv") || name.endsWith(".webm")) {
                hasVideo = true;
            }
            sizes.put(name, f.length());
        }

        if (!hasVideo) return null;

        CourseFolderSnapshot snapshot = new CourseFolderSnapshot();
        snapshot.setFileSizes(sizes);
        snapshot.setHasTempFiles(hasTemp);
        return snapshot;
    }

    private boolean isSameSnapshot(CourseFolderSnapshot a, CourseFolderSnapshot b) {
        if (a == null || b == null) return false;
        if (a.isHasTempFiles() != b.isHasTempFiles()) return false;
        if (a.getFileSizes() == null || b.getFileSizes() == null) return false;
        return a.getFileSizes().equals(b.getFileSizes());
    }

    public Map<String, Object> getStatus() {
        return getStatus(200);
    }

    public Map<String, Object> getStatusPage(int page, int pageSize) {
        Map<String, Object> map = new HashMap<>();
        map.put("config", runtimeConfig.getConfig());
        int total = stateStore.snapshot().size();
        map.put("total", total);

        int ps = Math.max(1, Math.min(pageSize, 500));
        int p = Math.max(1, page);

        map.put("page", p);
        map.put("pageSize", ps);
        map.put("latest", stateStore.listPage(p, ps));
        return map;
    }

    public Map<String, Object> getStatus(int limit) {
        Map<String, Object> map = new HashMap<>();
        map.put("config", runtimeConfig.getConfig());
        int total = stateStore.snapshot().size();
        map.put("total", total);

        int l;
        if (limit <= 0) {
            l = Math.max(1, Math.min(total, 50000));
        } else {
            l = Math.max(1, Math.min(limit, 50000));
        }

        if (limit <= 0 || l >= total) {
            map.put("latest", new java.util.ArrayList<>(stateStore.snapshot().values()));
        } else {
            map.put("latest", stateStore.listLatest(l));
        }
        map.put("limit", l);
        return map;
    }

    public void triggerScanNow() {
        lastScanAt = 0L;
        Thread t = new Thread(() -> {
            try {
                doScan(true);
            } catch (Exception e) {
                log.warn("立即扫描执行失败", e);
            }
        });
        t.setName("watch-scan-now");
        t.setDaemon(true);
        t.start();
    }

    public void retryFolder(String folderPath) {
        CourseFolderState state = stateStore.get(folderPath);
        if (state == null) return;
        if (state.getStatus() == CourseFolderState.Status.DONE || state.getStatus() == CourseFolderState.Status.PROCESSING) return;
        state.setStableSince(0);
        state.setLastError(null);
        state.setStatus(CourseFolderState.Status.PENDING);
        stateStore.put(state);
    }
}
