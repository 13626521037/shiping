package com.example.shipin.watch;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

@Component
public class WatchConfigStore {
    private static final Logger log = LoggerFactory.getLogger(WatchConfigStore.class);
    private final ObjectMapper objectMapper;
    private final File configFile;

    public static class StoredConfig {
        private boolean enabled;
        private String rootPath;
        private List<String> rootPaths;
        private long scanIntervalSeconds;
        private long stableSeconds;

        public boolean isEnabled() { return enabled; }
        public void setEnabled(boolean enabled) { this.enabled = enabled; }

        public String getRootPath() { return rootPath; }
        public void setRootPath(String rootPath) { this.rootPath = rootPath; }

        public List<String> getRootPaths() { return rootPaths; }
        public void setRootPaths(List<String> rootPaths) { this.rootPaths = rootPaths; }

        public long getScanIntervalSeconds() { return scanIntervalSeconds; }
        public void setScanIntervalSeconds(long scanIntervalSeconds) { this.scanIntervalSeconds = scanIntervalSeconds; }

        public long getStableSeconds() { return stableSeconds; }
        public void setStableSeconds(long stableSeconds) { this.stableSeconds = stableSeconds; }
    }

    public WatchConfigStore(ObjectMapper objectMapper,
                            @Value("${upload.path}") String uploadPath) {
        this.objectMapper = objectMapper;
        this.configFile = new File(uploadPath, "watch-config.json");
    }

    public synchronized StoredConfig load() {
        try {
            if (!configFile.exists()) return null;
            StoredConfig cfg = objectMapper.readValue(configFile, StoredConfig.class);
            if (cfg == null) return null;

            List<String> list = cfg.getRootPaths();
            String legacy = cfg.getRootPath();
            if ((list == null || list.isEmpty()) && legacy != null && !legacy.trim().isEmpty()) {
                List<String> migrated = new ArrayList<>();
                migrated.add(legacy.trim());
                cfg.setRootPaths(migrated);
            } else if (list != null) {
                List<String> normalized = new ArrayList<>();
                for (String p : list) {
                    if (p == null) continue;
                    String t = p.trim();
                    if (!t.isEmpty() && !normalized.contains(t)) normalized.add(t);
                }
                cfg.setRootPaths(normalized);
            }

            return cfg;
        } catch (Exception e) {
            log.warn("读取watch配置失败: {}", configFile.getAbsolutePath(), e);
            return null;
        }
    }

    public synchronized void save(StoredConfig config) {
        try {
            File parent = configFile.getParentFile();
            if (parent != null && !parent.exists()) parent.mkdirs();
            objectMapper.writerWithDefaultPrettyPrinter().writeValue(configFile, config);
        } catch (Exception e) {
            log.warn("保存watch配置失败: {}", configFile.getAbsolutePath(), e);
            throw new RuntimeException("保存watch配置失败：" + configFile.getAbsolutePath());
        }
    }
}
