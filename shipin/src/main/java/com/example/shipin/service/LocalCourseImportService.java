package com.example.shipin.service;

import com.example.shipin.entity.Category;
import com.example.shipin.entity.Video;
import com.example.shipin.entity.VideoEpisode;
import com.example.shipin.mapper.VideoEpisodeMapper;
import com.example.shipin.mapper.VideoMapper;
import com.example.shipin.watch.CourseFolderState;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.apache.ibatis.session.ExecutorType;
import java.util.concurrent.ConcurrentHashMap;
import org.apache.ibatis.session.SqlSession;
import org.apache.ibatis.session.SqlSessionFactory;
import org.springframework.stereotype.Service;

import java.io.File;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import java.util.stream.Collectors;

@Service
public class LocalCourseImportService {
    private static final Logger log = LoggerFactory.getLogger(LocalCourseImportService.class);

    private final ConcurrentHashMap<String, Object> importLocks = new ConcurrentHashMap<>();

    private final FileService fileService;
    private final VideoService videoService;
    private final VideoMapper videoMapper;
    private final CategoryService categoryService;
    private final SqlSessionFactory sqlSessionFactory;

    public LocalCourseImportService(FileService fileService,
                                   VideoService videoService,
                                   VideoMapper videoMapper,
                                   VideoEpisodeMapper videoEpisodeMapper,
                                   CategoryService categoryService,
                                   SqlSessionFactory sqlSessionFactory) {
        this.fileService = fileService;
        this.videoService = videoService;
        this.videoMapper = videoMapper;
        this.categoryService = categoryService;
        this.sqlSessionFactory = sqlSessionFactory;
    }

    public Map<String, Object> scanCourseFolder(File subFolder) {
        String[] videoExts = {".mp4", ".avi", ".mov", ".mkv", ".flv", ".wmv", ".webm"};
        String[] imageExts = {".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp"};
        String[] pptExts = {".ppt", ".pptx", ".pdf"};

        File[] videos = subFolder.listFiles(f -> {
            String name = f.getName().toLowerCase();
            for (String ext : videoExts) {
                if (name.endsWith(ext)) return true;
            }
            return false;
        });
        if (videos == null || videos.length == 0) return null;

        Arrays.sort(videos, (a, b) -> a.getName().compareToIgnoreCase(b.getName()));
        Map<String, Object> folderInfo = new HashMap<>();
        folderInfo.put("name", subFolder.getName());
        folderInfo.put("path", subFolder.getAbsolutePath());

        File[] images = subFolder.listFiles(f -> {
            String name = f.getName().toLowerCase();
            for (String ext : imageExts) {
                if (name.endsWith(ext)) return true;
            }
            return false;
        });
        if (images != null && images.length > 0) {
            File coverImage = null;
            for (File img : images) {
                String imgName = img.getName().toLowerCase();
                if (imgName.startsWith("cover") || imgName.contains("封面")) {
                    coverImage = img;
                    break;
                }
            }
            if (coverImage == null) coverImage = images[0];
            folderInfo.put("coverPath", coverImage.getAbsolutePath());
        }

        File[] txtFiles = subFolder.listFiles(f -> f.getName().toLowerCase().endsWith(".txt"));
        if (txtFiles != null) {
            for (File txt : txtFiles) {
                String txtName = txt.getName().toLowerCase();
                if (txtName.contains("课程简介") || txtName.contains("courseintro")) {
                    folderInfo.put("courseIntroPath", txt.getAbsolutePath());
                } else if (txtName.contains("讲师简介") || txtName.contains("teacherintro") || txtName.contains("讲师信息")) {
                    folderInfo.put("teacherIntroPath", txt.getAbsolutePath());
                } else if (txtName.contains("课程大纲") || txtName.contains("outline")) {
                    folderInfo.put("courseOutlinePath", txt.getAbsolutePath());
                }
            }
        }

        File[] pptFiles = subFolder.listFiles(f -> {
            String name = f.getName().toLowerCase();
            for (String ext : pptExts) {
                if (name.endsWith(ext)) return true;
            }
            return false;
        });
        if (pptFiles != null && pptFiles.length > 0) {
            File pptFile = null;
            for (File ppt : pptFiles) {
                String pptName = ppt.getName().toLowerCase();
                if (pptName.contains("ppt") || pptName.contains("课件") || pptName.contains("讲义")) {
                    pptFile = ppt;
                    break;
                }
            }
            if (pptFile == null) pptFile = pptFiles[0];
            folderInfo.put("pptPath", pptFile.getAbsolutePath());
        }

        List<Map<String, String>> videoList = new ArrayList<>();
        for (File video : videos) {
            Map<String, String> videoInfo = new HashMap<>();
            videoInfo.put("name", video.getName());
            videoInfo.put("path", video.getAbsolutePath());
            videoList.add(videoInfo);
        }
        folderInfo.put("videos", videoList);
        folderInfo.put("videoCount", videos.length);
        return folderInfo;
    }

    public CourseFolderState importCourseFolder(File courseFolder) {
        Map<String, Object> course = scanCourseFolder(courseFolder);
        if (course == null) {
            CourseFolderState state = new CourseFolderState();
            state.setFolderPath(courseFolder.getAbsolutePath());
            state.setStatus(CourseFolderState.Status.SKIPPED);
            state.setLastError("课程文件夹内未找到视频");
            return state;
        }

        List<Category> categories = categoryService.list();
        ParsedFolderName parsed = parseFolderName(courseFolder.getName(), categories);
        // 放宽条件：允许没有分类的情况
        // if (parsed.categoryId == null) {
        //     CourseFolderState state = new CourseFolderState();
        //     state.setFolderPath(courseFolder.getAbsolutePath());
        //     state.setStatus(CourseFolderState.Status.SKIPPED);
        //     state.setLastError("无法从文件夹名匹配分类，请确认命名格式或分类是否存在");
        //     return state;
        // }

        @SuppressWarnings("unchecked")
        List<Map<String, String>> videos = (List<Map<String, String>>) course.get("videos");

        int episodeCount = (videos != null ? videos.size() : 0);
        boolean isSeries = episodeCount > 1;

        // 多监控目录时可能出现重复课程：同分类+同标题+同集数的课程只导入一次
        String rawTitle = parsed.title;
        String normalizedTitle = normalizeCourseTitle(rawTitle);
        String lockKey = normalizedTitle + "|" + (isSeries ? episodeCount : 1);
        Object lock = importLocks.computeIfAbsent(lockKey, k -> new Object());
        synchronized (lock) {
            try {
                log.info("去重检测: folder={}, parsedTitle={}, normalizedTitle={}, categoryId={}, isSeries={}, episodeCount={} ",
                    courseFolder.getAbsolutePath(), rawTitle, normalizedTitle, parsed.categoryId, isSeries, episodeCount);
                Video existed = findDuplicatedVideo(parsed.categoryId, rawTitle, normalizedTitle, isSeries, episodeCount);
                if (existed != null && existed.getId() != null) {
                    log.info("去重命中: folder={}, existedVideoId={}, existedTitle={}, existedNormalizedTitle={}",
                        courseFolder.getAbsolutePath(), existed.getId(), existed.getTitle(), normalizeCourseTitle(existed.getTitle()));
                    CourseFolderState state = new CourseFolderState();
                    state.setFolderPath(courseFolder.getAbsolutePath());
                    state.setStatus(CourseFolderState.Status.SKIPPED);
                    state.setVideoId(existed.getId());
                    state.setLastError("检测到重复课程，已存在于库中，跳过导入（videoId=" + existed.getId() + "）");
                    return state;
                }

                Long savedVideoId = doImportLocalVideo(
                    rawTitle,
                    parsed.categoryId,
                    (String) course.get("coverPath"),
                    (String) course.get("pptPath"),
                    (String) course.get("courseIntroPath"),
                    (String) course.get("teacherIntroPath"),
                    (String) course.get("courseOutlinePath"),
                    parsed.positionTags,
                    videos
                );

                CourseFolderState state = new CourseFolderState();
                state.setFolderPath(courseFolder.getAbsolutePath());
                state.setStatus(CourseFolderState.Status.DONE);
                state.setVideoId(savedVideoId);
                return state;
            } finally {
                importLocks.remove(lockKey, lock);
            }
        }
    }

    private Long doImportLocalVideo(String title,
                                   Long categoryId,
                                   String coverPath,
                                   String pptPath,
                                   String courseIntroPath,
                                   String teacherIntroPath,
                                   String courseOutlinePath,
                                   String positionTags,
                                   List<Map<String, String>> videos) {
        String coverUrl = null;
        if (coverPath != null && !coverPath.isEmpty()) {
            coverUrl = fileService.validateLocalFilePath(coverPath, "image");
            log.info("使用文件夹中的封面（入库存路径）: {}", coverUrl);
        }

        String pptUrl = null;
        if (pptPath != null && !pptPath.isEmpty()) {
            pptUrl = fileService.validateLocalFilePath(pptPath, "document");
            log.info("使用文件夹中的PPT（入库存路径）: {}", pptUrl);
        }

        String courseIntro = readTextFile(courseIntroPath);
        String teacherIntro = readTextFile(teacherIntroPath);
        String courseOutline = readTextFile(courseOutlinePath);

        String teacherName = null;
        if (teacherIntro != null) {
            try {
                java.util.regex.Pattern p1 = java.util.regex.Pattern.compile("讲师信息[：:]\\s*讲师[：:]\\s*([^\\n\\r]+)");
                java.util.regex.Matcher m1 = p1.matcher(teacherIntro);
                if (m1.find()) {
                    teacherName = m1.group(1).trim();
                }

                if (teacherName == null || teacherName.isEmpty()) {
                    java.util.regex.Pattern p2 = java.util.regex.Pattern.compile("讲师[：:]\\s*([^\\n\\r]+)", java.util.regex.Pattern.MULTILINE);
                    java.util.regex.Matcher m2 = p2.matcher(teacherIntro);
                    String lastMatch = null;
                    while (m2.find()) {
                        lastMatch = m2.group(1).trim();
                    }
                    if (lastMatch != null) {
                        if (!lastMatch.contains("课程") && !lastMatch.contains("陷阱") && !lastMatch.contains("揭秘")) {
                            teacherName = lastMatch;
                        }
                    }
                }

                if (teacherName == null || teacherName.isEmpty()) {
                    String[] lines = teacherIntro.split("[\\n\\r]+");
                    for (String line : lines) {
                        String trimmed = line.trim();
                        if (!trimmed.isEmpty() &&
                            !trimmed.contains("=") &&
                            !trimmed.contains("讲师信息") &&
                            !trimmed.contains("讲师简介")) {
                            java.util.regex.Pattern p3 = java.util.regex.Pattern.compile("讲师[：:]\\s*(.+)");
                            java.util.regex.Matcher m3 = p3.matcher(trimmed);
                            if (m3.find()) {
                                teacherName = m3.group(1).trim();
                            } else {
                                teacherName = trimmed;
                            }
                            break;
                        }
                    }
                }
            } catch (Exception e) {
                log.warn("解析讲师姓名失败", e);
            }
        }

        Video video = new Video();
        video.setUserId(0L);
        video.setTitle(title);
        video.setDescription("");
        video.setCategoryId(categoryId);
        video.setCoverUrl(coverUrl);
        video.setPptUrl(pptUrl);
        video.setDuration(0L);
        video.setTeacherName(teacherName);
        video.setTeacherIntro(teacherIntro);
        video.setCourseIntro(courseIntro);
        video.setCourseOutline(courseOutline);
        video.setTags(positionTags);
        video.setViewCount(0L);
        video.setLikeCount(0L);
        video.setCoinCount(0L);
        video.setCollectCount(0L);
        video.setShareCount(0L);
        video.setCommentCount(0L);
        video.setDanmakuCount(0L);
        video.setStatus(1);

        boolean isSeries = videos.size() > 1;
        video.setIsSeries(isSeries ? 1 : 0);
        video.setEpisodeCount(isSeries ? videos.size() : 1);

        videoMapper.insert(video);
        Long savedVideoId = video.getId();

        final int batchSize = 200;
        List<VideoEpisode> buffer = new ArrayList<>(batchSize);

        String firstVideoLocalPath = null;

        for (int i = 0; i < videos.size(); i++) {
            Map<String, String> v = videos.get(i);
            String localPath = v.get("path");
            String name = v.get("name");
            if (i == 0) {
                firstVideoLocalPath = localPath;
            }

            String url = fileService.copyVideoFromLocal(localPath);
            log.info("生成视频URL: 集数={}, 路径={}, URL={}", i + 1, localPath, url);
            
            if (i == 0) {
                video.setVideoUrl(url);
                videoMapper.updateById(video);
                log.info("更新主表video_url: videoId={}, url={}", savedVideoId, url);
            }

            if (isSeries) {
                VideoEpisode episode = new VideoEpisode();
                episode.setVideoId(savedVideoId);
                episode.setEpisodeNum(i + 1);
                episode.setTitle(name != null ? name.replaceAll("\\.[^.]+$", "") : ("第" + (i + 1) + "集"));
                episode.setVideoUrl(url);
                episode.setDuration(0L);
                // 不要手动设置deleted，@TableLogic会自动处理
                buffer.add(episode);
                log.debug("添加剧集到buffer: videoId={}, episodeNum={}, url={}", savedVideoId, i + 1, url);

                if (buffer.size() >= batchSize) {
                    log.info("批量插入剧集: 数量={}", buffer.size());
                    batchInsertEpisodes(buffer);
                    buffer.clear();
                }
            }
        }

        if (isSeries && !buffer.isEmpty()) {
            log.info("插入最后一批剧集: 数量={}", buffer.size());
            batchInsertEpisodes(buffer);
            buffer.clear();
        }

        if (coverUrl == null && firstVideoLocalPath != null) {
            final String finalFirstVideoLocalPath = firstVideoLocalPath;
            final Long finalSavedVideoId = savedVideoId;
            final String videoTitle = title;
            CompletableFuture.runAsync(() -> {
                try {
                    log.info("开始为视频 {} 生成封面", videoTitle);
                    String generatedCover = fileService.captureVideoFrame(finalFirstVideoLocalPath);
                    if (generatedCover != null) {
                        Video dbVideo = videoMapper.selectById(finalSavedVideoId);
                        if (dbVideo != null) {
                            dbVideo.setCoverUrl(generatedCover);
                            videoMapper.updateById(dbVideo);
                            log.info("成功为视频 {} 生成封面: {}", dbVideo.getTitle(), generatedCover);
                        }
                    }
                } catch (Exception e) {
                    log.error("异步生成封面失败: {}", e.getMessage());
                }
            });
        }

        return savedVideoId;
    }

    private void batchInsertEpisodes(List<VideoEpisode> episodes) {
        if (episodes == null || episodes.isEmpty()) return;

        try (SqlSession session = sqlSessionFactory.openSession(ExecutorType.BATCH, false)) {
            VideoEpisodeMapper mapper = session.getMapper(VideoEpisodeMapper.class);
            for (VideoEpisode ep : episodes) {
                mapper.insert(ep);
            }
            session.commit();
        } catch (Exception e) {
            log.error("批量插入剧集失败: {}", e.getMessage());
            throw new RuntimeException(e);
        }
    }

    private static class ParsedFolderName {
        private final Long categoryId;
        private final String title;
        private final String positionTags;

        private ParsedFolderName(Long categoryId, String title, String positionTags) {
            this.categoryId = categoryId;
            this.title = title;
            this.positionTags = positionTags;
        }
    }

    private Video findDuplicatedVideo(Long categoryId, String rawTitle, String normalizedTitle, boolean isSeries, int episodeCount) {
        int seriesFlag = isSeries ? 1 : 0;
        int epCount = isSeries ? episodeCount : 1;

        Video best = null;

        // 最快路径：标题完全一致（同名文件夹最常见）
        Video exact = videoMapper.selectOne(new LambdaQueryWrapper<Video>()
            .eq(Video::getStatus, 1)
            .eq(Video::getTitle, rawTitle)
            .last("LIMIT 1")
        );
        if (exact != null && exact.getId() != null) return exact;

        // 同分类候选：不使用 like（归一化会移除符号导致 like 查不到），拉取一批再在 Java 里做 normalize 比较
        if (categoryId != null) {
            List<Video> candidatesInCategory = videoMapper.selectList(new LambdaQueryWrapper<Video>()
                .eq(Video::getStatus, 1)
                .eq(Video::getCategoryId, categoryId)
                .last("LIMIT 2000")
            );
            best = pickBestDuplicated(candidatesInCategory, normalizedTitle, seriesFlag, epCount);
            if (best != null) return best;
        }

        // 全局候选：同理拉取一批做 normalize 比较
        List<Video> candidatesGlobal = videoMapper.selectList(new LambdaQueryWrapper<Video>()
            .eq(Video::getStatus, 1)
            .last("LIMIT 5000")
        );
        best = pickBestDuplicated(candidatesGlobal, normalizedTitle, seriesFlag, epCount);
        if (best != null) return best;

        // 兜底：如果库里 status 不是 1（例如历史数据），再放宽一次不限制 status
        if (categoryId != null) {
            List<Video> candidatesAnyStatus = videoMapper.selectList(new LambdaQueryWrapper<Video>()
                .eq(Video::getCategoryId, categoryId)
                .last("LIMIT 200")
            );
            best = pickBestDuplicated(candidatesAnyStatus, normalizedTitle, seriesFlag, epCount);
            if (best != null) return best;
        }

        return null;
    }

    private Video pickBestDuplicated(List<Video> candidates, String normalizedTitle, int seriesFlag, int epCount) {
        if (candidates == null || candidates.isEmpty()) return null;
        Video best = null;
        for (Video v : candidates) {
            if (v == null || v.getId() == null) continue;
            if (!normalizeCourseTitle(v.getTitle()).equals(normalizedTitle)) continue;

            if (best == null) {
                best = v;
                continue;
            }

            boolean bestSeriesMatch = best.getIsSeries() != null && best.getIsSeries() == seriesFlag;
            boolean bestEpMatch = best.getEpisodeCount() != null && best.getEpisodeCount() == epCount;
            boolean curSeriesMatch = v.getIsSeries() != null && v.getIsSeries() == seriesFlag;
            boolean curEpMatch = v.getEpisodeCount() != null && v.getEpisodeCount() == epCount;

            int bestScore = (bestSeriesMatch ? 2 : 0) + (bestEpMatch ? 1 : 0);
            int curScore = (curSeriesMatch ? 2 : 0) + (curEpMatch ? 1 : 0);
            if (curScore > bestScore) best = v;
        }
        return best;
    }

    private String normalizeCourseTitle(String title) {
        if (title == null) return "";
        String t = title.trim();
        if (t.isEmpty()) return "";

        // 常见命名：前面是岗位/来源/标签，最后一段才是课程名
        if (t.contains("_")) {
            String[] parts = t.split("_");
            for (int i = parts.length - 1; i >= 0; i--) {
                String p = parts[i] != null ? parts[i].trim() : "";
                if (!p.isEmpty()) {
                    t = p;
                    break;
                }
            }
        }

        t = t.replaceAll("[（(【\\[].*?[）)】\\]]", "");
        t = t.replaceAll("(全)?\\d+集", "");
        t = t.replaceAll("第\\d+(集|讲|课)", "");
        t = t.replaceAll("\\s+", "");
        t = t.replaceAll("[\\-—–·•,:;，。！？!?.、|/\\\\]+", "");
        return t.trim();
    }

    private ParsedFolderName parseFolderName(String folderName, List<Category> categories) {
        // 清理文件夹名称：去除末尾的"（N集）"、"(N集)"、"[N集]"等
        String cleanedFolderName = folderName;
        if (cleanedFolderName != null) {
            cleanedFolderName = cleanedFolderName.trim();
            // 去除末尾的集数标记，如：（3集）、(3集)、[3集]
            cleanedFolderName = cleanedFolderName.replaceAll("[（(\\[]\\s*\\d+\\s*集\\s*[）)\\]]\\s*$", "");
            cleanedFolderName = cleanedFolderName.trim();
        }
        
        String[] parts = cleanedFolderName.split("_");
        if (parts.length == 1) {
            return new ParsedFolderName(null, cleanedFolderName, null);
        }

        String positionTags = null;
        String categoryName = null;
        String title = cleanedFolderName;

        // 格式1：岗位1+岗位2+岗位3_标题（第一部分包含多个岗位，第二部分是标题）
        if (parts.length == 2 && parts[0].contains("+")) {
            positionTags = parts[0];
            title = parts[1];
            return new ParsedFolderName(null, title, positionTags);
        }

        if ("基础岗位".equals(parts[0]) && parts.length >= 3) {
            String secondPart = parts[1];
            title = String.join("_", Arrays.copyOfRange(parts, 2, parts.length));

            List<String> normalCategories = categories.stream()
                .filter(c -> c.getId() != null && c.getId() < 100)
                .map(Category::getName)
                .collect(Collectors.toList());
            String foundCategory = null;
            for (String cat : normalCategories) {
                if (secondPart.contains(cat)) {
                    foundCategory = cat;
                    categoryName = cat;
                    String remaining = secondPart.replace(cat, "");
                    remaining = remaining.replaceAll("^\\+|\\+$", "");
                    positionTags = remaining.isEmpty() ? null : remaining;
                    break;
                }
            }
            if (foundCategory == null) {
                positionTags = secondPart;
            }
        } else if (parts.length >= 3) {
            // 优先检查第一部分是否是课程分类（id < 100）
            Category firstPartAsNormalCategory = categories.stream()
                .filter(c -> c.getId() != null && c.getId() < 100 && c.getName() != null && c.getName().equals(parts[0]))
                .findFirst().orElse(null);
            
            if (firstPartAsNormalCategory != null) {
                // 格式：课程分类_岗位标签_标题（例如：人力资源_人力资源经理（小型企业）_标题）
                categoryName = parts[0];
                positionTags = parts[1];
                title = String.join("_", Arrays.copyOfRange(parts, 2, parts.length));
            } else {
                // 第一部分不是课程分类，检查是否是岗位
                Category firstPartAsPosition = categories.stream()
                    .filter(c -> c.getId() != null && c.getId() >= 100 && c.getName() != null && c.getName().equals(parts[0]))
                    .findFirst().orElse(null);

                if (parts[1].contains("+") && firstPartAsPosition != null) {
                    // 格式：父岗位_子岗位1+子岗位2_标题
                    positionTags = parts[0] + "+" + parts[1];
                    categoryName = parts[0];
                    title = String.join("_", Arrays.copyOfRange(parts, 2, parts.length));
                } else {
                    Category secondPartAsPosition = categories.stream()
                        .filter(c -> c.getId() != null && c.getId() >= 100 && c.getName() != null && c.getName().equals(parts[1]))
                        .findFirst().orElse(null);

                    if (secondPartAsPosition != null) {
                        if (firstPartAsPosition != null && firstPartAsPosition.getId() != null && firstPartAsPosition.getId().equals(secondPartAsPosition.getParentId())) {
                            positionTags = parts[0] + "+" + parts[1];
                            categoryName = parts[0];
                            title = String.join("_", Arrays.copyOfRange(parts, 2, parts.length));
                        } else {
                            positionTags = parts[0];
                            categoryName = parts[1];
                            title = String.join("_", Arrays.copyOfRange(parts, 2, parts.length));
                        }
                    } else {
                        positionTags = parts[0];
                        categoryName = parts[1];
                        title = String.join("_", Arrays.copyOfRange(parts, 2, parts.length));
                    }
                }
            }
        } else if (parts.length == 2) {
            Category matchedNormal = categories.stream()
                .filter(c -> c.getId() != null && c.getId() < 100 && c.getName() != null && c.getName().equals(parts[0]))
                .findFirst().orElse(null);
            if (matchedNormal != null) {
                categoryName = parts[0];
                title = parts[1];
            } else {
                if (parts[0].contains("+")) {
                    String[] pair = parts[0].split("\\+", 2);
                    String pos = pair[0];
                    String cat = pair.length > 1 ? pair[1] : null;
                    if (cat != null && !cat.isEmpty()) {
                        categoryName = cat;
                        positionTags = pos.isEmpty() ? null : pos;
                        title = parts[1];
                    } else {
                        positionTags = parts[0];
                        title = parts[1];
                    }
                } else {
                    Category matchedPosition = categories.stream()
                        .filter(c -> c.getId() != null && c.getId() >= 100 && c.getName() != null && c.getName().equals(parts[0]))
                        .findFirst().orElse(null);
                    if (matchedPosition != null) {
                        // 第一部分是岗位，不设置 categoryName
                        positionTags = parts[0];
                        title = parts[1];
                    } else {
                        positionTags = parts[0];
                        title = parts[1];
                    }
                }
            }
        }

        Category matchedCategory = null;
        if (categoryName != null) {
            final String finalCategoryName = categoryName;
            matchedCategory = categories.stream()
                .filter(c -> c.getName() != null && c.getName().equals(finalCategoryName))
                .findFirst().orElse(null);
        }

        // 最后再清理一次标题，确保去除"（N集）"等后缀
        if (title != null) {
            title = title.replaceAll("[（(\\[]\\s*\\d+\\s*集\\s*[）)\\]]\\s*$", "").trim();
        }

        return new ParsedFolderName(
            matchedCategory != null ? matchedCategory.getId() : null,
            title != null ? title : cleanedFolderName,
            positionTags
        );
    }

    private String readTextFile(String filePath) {
        if (filePath == null || filePath.isEmpty()) return null;
        try {
            File file = new File(filePath);
            if (!file.exists()) return null;
            return new String(java.nio.file.Files.readAllBytes(file.toPath()), java.nio.charset.StandardCharsets.UTF_8);
        } catch (Exception e) {
            log.error("读取文件失败: {}", filePath, e);
            return null;
        }
    }
}
