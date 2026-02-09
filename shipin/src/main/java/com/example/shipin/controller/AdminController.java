package com.example.shipin.controller;

import com.example.shipin.common.PageResult;
import com.example.shipin.common.Result;
import com.example.shipin.dto.AdminLoginDTO;
import com.example.shipin.dto.AdminUpdateUserDTO;
import com.example.shipin.dto.AdminUpdateVideoDTO;
import com.example.shipin.dto.VideoUploadDTO;
import com.example.shipin.entity.Category;
import com.example.shipin.entity.Video;
import com.example.shipin.exception.BusinessException;
import com.example.shipin.mapper.VideoMapper;
import com.example.shipin.service.AdminService;
import com.example.shipin.service.CategoryService;
import com.example.shipin.service.FileService;
import com.example.shipin.service.VideoService;
import com.example.shipin.vo.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.concurrent.CompletableFuture;
import java.util.stream.Collectors;

@Tag(name = "后台管理接口")
@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private static final Logger log = LoggerFactory.getLogger(AdminController.class);
    private final AdminService adminService;
    private final VideoService videoService;
    private final FileService fileService;
    private final VideoMapper videoMapper;
    private final CategoryService categoryService;

    public AdminController(AdminService adminService, VideoService videoService, FileService fileService, VideoMapper videoMapper, CategoryService categoryService) { 
        this.adminService = adminService; 
        this.videoService = videoService;
        this.fileService = fileService;
        this.videoMapper = videoMapper;
        this.categoryService = categoryService;
    }

    @Operation(summary = "管理员登录")
    @PostMapping("/login")
    public Result<AdminLoginVO> login(@Valid @RequestBody AdminLoginDTO dto) {
        return Result.success(adminService.login(dto));
    }

    @Operation(summary = "仪表盘数据")
    @GetMapping("/dashboard")
    public Result<DashboardVO> dashboard() {
        return Result.success(adminService.getDashboard());
    }

    // 管理员管理
    @Operation(summary = "管理员列表")
    @GetMapping("/admin/list")
    public Result<List<AdminVO>> adminList() {
        return Result.success(adminService.getAdminList());
    }

    @Operation(summary = "添加管理员")
    @PostMapping("/admin")
    public Result<Void> addAdmin(@RequestBody Map<String, String> params) {
        adminService.addAdmin(params.get("username"), params.get("password"), params.get("nickname"));
        return Result.success();
    }

    @Operation(summary = "修改管理员")
    @PutMapping("/admin")
    public Result<Void> updateAdmin(@RequestBody Map<String, Object> params) {
        adminService.updateAdmin(params);
        return Result.success();
    }

    @Operation(summary = "删除管理员")
    @DeleteMapping("/admin/{adminId}")
    public Result<Void> deleteAdmin(@PathVariable Long adminId) {
        adminService.deleteAdmin(adminId);
        return Result.success();
    }    // 文件上传接口（管理员专用）
    @Operation(summary = "上传视频文件")
    @PostMapping("/file/video")
    public Result<String> uploadVideoFile(@RequestParam("file") MultipartFile file) {
        log.info("管理员上传视频: 文件名={}, 大小={}MB", file.getOriginalFilename(), file.getSize() / 1024.0 / 1024.0);
        String url = fileService.uploadVideo(file);
        log.info("视频上传成功: {}", url);
        return Result.success(url);
    }

    @Operation(summary = "上传图片文件")
    @PostMapping("/file/image")
    public Result<String> uploadImageFile(@RequestParam("file") MultipartFile file) {
        log.info("管理员上传图片: 文件名={}", file.getOriginalFilename());
        String url = fileService.uploadImage(file);
        return Result.success(url);
    }

    @Operation(summary = "上传文档文件（PPT/PDF）")
    @PostMapping("/file/document")
    public Result<String> uploadDocumentFile(@RequestParam("file") MultipartFile file) {
        log.info("管理员上传文档: 文件名={}", file.getOriginalFilename());
        String url = fileService.uploadDocument(file);
        return Result.success(url);
    }

    // 用户管理
    @Operation(summary = "用户列表")
    @GetMapping("/user/list")
    public Result<PageResult<UserVO>> userList(
            @RequestParam(defaultValue = "1") Integer pageNum,
            @RequestParam(defaultValue = "10") Integer pageSize,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Integer status) {
        return Result.success(adminService.getUserList(pageNum, pageSize, keyword, status));
    }

    @Operation(summary = "添加用户")
    @PostMapping("/user")
    public Result<Void> addUser(@RequestBody Map<String, Object> params) {
        adminService.addUser(params);
        return Result.success();
    }

    @Operation(summary = "修改用户状态")
    @PutMapping("/user/{userId}/status")
    public Result<Void> updateUserStatus(@PathVariable Long userId, @RequestParam Integer status) {
        adminService.updateUserStatus(userId, status);
        return Result.success();
    }

    @Operation(summary = "修改用户信息")
    @PutMapping("/user")
    public Result<Void> updateUser(@RequestBody AdminUpdateUserDTO dto) {
        adminService.updateUser(dto);
        return Result.success();
    }

    @Operation(summary = "删除用户")
    @DeleteMapping("/user/{userId}")
    public Result<Void> deleteUser(@PathVariable Long userId) {
        adminService.deleteUser(userId);
        return Result.success();
    }

    // 视频管理
    @Operation(summary = "视频列表")
    @GetMapping("/video/list")
    public Result<PageResult<VideoVO>> videoList(
            @RequestParam(defaultValue = "1") Integer pageNum,
            @RequestParam(defaultValue = "10") Integer pageSize,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Integer status,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) Integer visibilityMode,
            @RequestParam(required = false) String tag) {
        return Result.success(adminService.getVideoList(pageNum, pageSize, keyword, status, categoryId, visibilityMode, tag));
    }

    @Operation(summary = "修改视频状态")
    @PutMapping("/video/{videoId}/status")
    public Result<Void> updateVideoStatus(@PathVariable Long videoId, @RequestParam Integer status) {
        adminService.updateVideoStatus(videoId, status);
        return Result.success();
    }

    @Operation(summary = "修改视频信息")
    @PutMapping("/video")
    public Result<Void> updateVideo(@RequestBody AdminUpdateVideoDTO dto) {
        log.info("收到更新视频请求 - videoId: {}, title: {}, tags: {}", dto.getId(), dto.getTitle(), dto.getTags());
        try {
            adminService.updateVideo(dto);
            return Result.success();
        } catch (Exception e) {
            log.error("更新视频失败 - videoId: {}, error: {}", dto.getId(), e.getMessage(), e);
            throw e;
        }
    }

    @Operation(summary = "删除视频")
    @DeleteMapping("/video/{videoId}")
    public Result<Void> deleteVideo(@PathVariable Long videoId) {
        adminService.deleteVideo(videoId);
        return Result.success();
    }

    @Operation(summary = "批量删除视频")
    @DeleteMapping("/video/batch")
    public Result<Void> batchDeleteVideo(@RequestBody List<Long> videoIds) {
        adminService.batchDeleteVideo(videoIds);
        return Result.success();
    }

    // 评论管理
    @Operation(summary = "评论列表")
    @GetMapping("/comment/list")
    public Result<PageResult<CommentVO>> commentList(
            @RequestParam(defaultValue = "1") Integer pageNum,
            @RequestParam(defaultValue = "10") Integer pageSize,
            @RequestParam(required = false) Long videoId) {
        return Result.success(adminService.getCommentList(pageNum, pageSize, videoId));
    }

    @Operation(summary = "删除评论")
    @DeleteMapping("/comment/{commentId}")
    public Result<Void> deleteComment(@PathVariable Long commentId) {
        adminService.deleteComment(commentId);
        return Result.success();
    }

    // 分类管理
    @Operation(summary = "分类列表")
    @GetMapping("/category/list")
    public Result<List<Category>> categoryList() {
        return Result.success(adminService.getCategoryList());
    }

    @Operation(summary = "添加分类")
    @PostMapping("/category")
    public Result<Void> addCategory(@RequestBody Category category) {
        adminService.addCategory(category);
        return Result.success();
    }

    @Operation(summary = "修改分类")
    @PutMapping("/category")
    public Result<Void> updateCategory(@RequestBody Category category) {
        adminService.updateCategory(category);
        return Result.success();
    }

    @Operation(summary = "删除分类")
    @DeleteMapping("/category/{categoryId}")
    public Result<Void> deleteCategory(@PathVariable Long categoryId) {
        adminService.deleteCategory(categoryId);
        return Result.success();
    }

    @Operation(summary = "批量删除分类")
    @DeleteMapping("/category/batch")
    public Result<Void> batchDeleteCategory(@RequestBody List<Long> categoryIds) {
        adminService.batchDeleteCategory(categoryIds);
        return Result.success();
    }

    // 视频上传（管理员专用）
    @Operation(summary = "管理员上传视频")
    @PostMapping("/video/upload")
    public Result<Void> uploadVideo(@Valid @RequestBody VideoUploadDTO dto) {
        if (dto.getCategoryId() == null && (dto.getTags() == null || dto.getTags().trim().isEmpty())) {
            throw new BusinessException(400, "categoryId和tags不能同时为空");
        }
        // 管理员上传，userId 设为 null 或使用系统账号
        videoService.upload(dto, null);
        return Result.success();
    }

    // 扫描本地文件夹
    @Operation(summary = "扫描本地文件夹")
    @PostMapping("/video/scan-folder")
    public Result<List<Map<String, Object>>> scanLocalFolder(@RequestBody Map<String, String> params) {
        String folderPath = params.get("path");
        File folder = new File(folderPath);
        if (!folder.exists() || !folder.isDirectory()) {
            return Result.error("文件夹不存在: " + folderPath);
        }
        
        List<Map<String, Object>> result = new ArrayList<>();
        File[] subFolders = folder.listFiles(File::isDirectory);
        if (subFolders == null || subFolders.length == 0) {
            return Result.error("未找到子文件夹");
        }
        
        String[] videoExts = {".mp4", ".avi", ".mov", ".mkv", ".flv", ".wmv", ".webm"};
        String[] imageExts = {".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp"};
        String[] pptExts = {".ppt", ".pptx", ".pdf"};
        
        for (File subFolder : subFolders) {
            File[] videos = subFolder.listFiles(f -> {
                String name = f.getName().toLowerCase();
                for (String ext : videoExts) {
                    if (name.endsWith(ext)) return true;
                }
                return false;
            });
            if (videos != null && videos.length > 0) {
                Arrays.sort(videos, (a, b) -> a.getName().compareToIgnoreCase(b.getName()));
                Map<String, Object> folderInfo = new HashMap<>();
                folderInfo.put("name", subFolder.getName());
                folderInfo.put("path", subFolder.getAbsolutePath());
                
                // 查找封面图片
                File[] images = subFolder.listFiles(f -> {
                    String name = f.getName().toLowerCase();
                    for (String ext : imageExts) {
                        if (name.endsWith(ext)) return true;
                    }
                    return false;
                });
                if (images != null && images.length > 0) {
                    // 优先使用名为cover/封面的图片，否则用第一张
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
                
                // 查找txt文件（课程简介、讲师简介、课程大纲）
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
                
                // 查找PPT/PDF文件
                File[] pptFiles = subFolder.listFiles(f -> {
                    String name = f.getName().toLowerCase();
                    for (String ext : pptExts) {
                        if (name.endsWith(ext)) return true;
                    }
                    return false;
                });
                if (pptFiles != null && pptFiles.length > 0) {
                    // 优先使用名为ppt/课件/讲义的文件，否则用第一个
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
                result.add(folderInfo);
            }
        }
        return Result.success(result);
    }

    @Operation(summary = "扫描根目录并自动导入（按文件夹名解析分类/标题）")
    @PostMapping("/video/scan-import-root")
    public Result<Map<String, Object>> scanAndImportRoot(@RequestBody Map<String, String> params) {
        String folderPath = params.get("path");
        File folder = new File(folderPath);
        if (!folder.exists() || !folder.isDirectory()) {
            return Result.error("文件夹不存在: " + folderPath);
        }

        List<Map<String, Object>> scanned = scanLocalFolderInternal(folder);
        List<Category> categories = categoryService.list();

        int success = 0;
        int failed = 0;
        int skipped = 0;
        List<Map<String, Object>> failures = new ArrayList<>();

        for (Map<String, Object> course : scanned) {
            String folderName = (String) course.get("name");
            String parsedTitle = folderName;
            String parsedTags = null;
            Long parsedCategoryId = null;
            try {
                ParsedFolderName parsed = parseFolderName(folderName, categories);
                parsedTitle = parsed.title;
                parsedTags = parsed.positionTags;
                parsedCategoryId = parsed.categoryId;
                doImportLocalVideo(parsedTitle, parsedCategoryId,
                    (String) course.get("coverPath"),
                    (String) course.get("pptPath"),
                    (String) course.get("courseIntroPath"),
                    (String) course.get("teacherIntroPath"),
                    (String) course.get("courseOutlinePath"),
                    parsedTags,
                    castVideoList(course.get("videos"))
                );
                success++;
            } catch (Exception e) {
                failed++;
                Map<String, Object> fail = new HashMap<>();
                fail.put("name", folderName);
                fail.put("reason", e.getMessage());
                failures.add(fail);
            }
        }

        Map<String, Object> result = new HashMap<>();
        result.put("total", scanned.size());
        result.put("success", success);
        result.put("failed", failed);
        result.put("skipped", skipped);
        result.put("failures", failures);
        return Result.success(result);
    }

    // 从本地路径导入视频
    @Operation(summary = "从本地路径导入视频")
    @PostMapping("/video/import-local")
    public Result<Map<String, Object>> importLocalVideo(@RequestBody Map<String, Object> params) {
        String title = (String) params.get("title");
        Object categoryIdObj = params.get("categoryId");
        String coverPath = (String) params.get("coverPath");
        String pptPath = (String) params.get("pptPath");
        String courseIntroPath = (String) params.get("courseIntroPath");
        String teacherIntroPath = (String) params.get("teacherIntroPath");
        String courseOutlinePath = (String) params.get("courseOutlinePath");
        String positionTags = (String) params.get("positionTags"); // 岗位标签（从文件夹名解析）
        @SuppressWarnings("unchecked")
        List<Map<String, String>> videos = (List<Map<String, String>>) params.get("videos");

        if (title == null || title.trim().isEmpty()) {
            throw new BusinessException(400, "title不能为空");
        }
        Long categoryId = null;
        if (categoryIdObj != null && !categoryIdObj.toString().trim().isEmpty()) {
            try {
                categoryId = Long.valueOf(categoryIdObj.toString());
            } catch (Exception e) {
                throw new BusinessException(400, "categoryId格式不正确");
            }
        }
        if (categoryId == null && (positionTags == null || positionTags.trim().isEmpty())) {
            throw new BusinessException(400, "categoryId和positionTags不能同时为空");
        }
        if (videos == null || videos.isEmpty()) {
            throw new BusinessException(400, "videos不能为空");
        }

        int count;
        try {
            count = doImportLocalVideo(title, categoryId, coverPath, pptPath, courseIntroPath, teacherIntroPath, courseOutlinePath, positionTags, videos);
        } catch (BusinessException e) {
            throw e;
        } catch (Exception e) {
            Throwable root = e;
            while (root.getCause() != null && root.getCause() != root) {
                root = root.getCause();
            }
            if (root instanceof BusinessException) {
                throw (BusinessException) root;
            }
            String msg = root.getMessage() != null ? root.getMessage() : root.getClass().getSimpleName();
            throw new BusinessException(500, "导入失败: " + msg);
        }

        Map<String, Object> result = new HashMap<>();
        result.put("success", true);
        result.put("videoCount", count);
        return Result.success(result);
    }

    private int doImportLocalVideo(String title,
                                  Long categoryId,
                                  String coverPath,
                                  String pptPath,
                                  String courseIntroPath,
                                  String teacherIntroPath,
                                  String courseOutlinePath,
                                  String positionTags,
                                  List<Map<String, String>> videos) {
        // 使用封面图片路径引用（不复制）
        String coverUrl = null;
        if (coverPath != null && !coverPath.isEmpty()) {
            coverUrl = fileService.validateLocalFilePath(coverPath, "image");
            log.info("使用文件夹中的封面（入库存路径）: {}", coverUrl);
        }

        // 使用PPT文件路径引用（不复制）
        String pptUrl = null;
        if (pptPath != null && !pptPath.isEmpty()) {
            pptUrl = fileService.validateLocalFilePath(pptPath, "document");
            log.info("使用文件夹中的PPT（入库存路径）: {}", pptUrl);
        }

        // 读取txt文件内容
        String courseIntro = readTextFile(courseIntroPath);
        String teacherIntro = readTextFile(teacherIntroPath);
        String courseOutline = readTextFile(courseOutlinePath);

        // 从讲师简介中解析讲师姓名
        String teacherName = null;
        if (teacherIntro != null) {
            try {
                // 优先级1: 匹配 "讲师信息: 讲师：xxx" 这种格式
                java.util.regex.Pattern p1 = java.util.regex.Pattern.compile("讲师信息[：:]\\s*讲师[：:]\\s*([^\\n\\r]+)");
                java.util.regex.Matcher m1 = p1.matcher(teacherIntro);
                if (m1.find()) {
                    teacherName = m1.group(1).trim();
                }

                // 优先级2: 如果没找到，查找所有"讲师："，取最后一个（通常最后一个是正确的）
                if (teacherName == null || teacherName.isEmpty()) {
                    java.util.regex.Pattern p2 = java.util.regex.Pattern.compile("讲师[：:]\\s*([^\\n\\r]+)", java.util.regex.Pattern.MULTILINE);
                    java.util.regex.Matcher m2 = p2.matcher(teacherIntro);
                    String lastMatch = null;
                    while (m2.find()) {
                        lastMatch = m2.group(1).trim();
                    }
                    if (lastMatch != null) {
                        // 过滤掉明显不是人名的内容（如包含"课程"、"陷阱"等关键词）
                        if (!lastMatch.contains("课程") && !lastMatch.contains("陷阱") && !lastMatch.contains("揭秘")) {
                            teacherName = lastMatch;
                        }
                    }
                }

                // 优先级3: 回退逻辑 - 取第一个有效行
                if (teacherName == null || teacherName.isEmpty()) {
                    String[] lines = teacherIntro.split("[\\n\\r]+");
                    for (String line : lines) {
                        String trimmed = line.trim();
                        if (!trimmed.isEmpty() &&
                            !trimmed.contains("=") &&
                            !trimmed.contains("讲师信息") &&
                            !trimmed.contains("讲师简介")) {
                            // 如果是"讲师：xxx"格式，提取xxx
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

        // 串行处理：避免 parallelStream 导致异常被包装，前端只能看到“系统异常”
        List<String> videoUrls = videos.stream().map(video -> {
            String localPath = video != null ? video.get("path") : null;
            if (localPath == null || localPath.trim().isEmpty()) {
                throw new BusinessException(400, "视频path不能为空");
            }
            return fileService.copyVideoFromLocal(localPath);
        }).collect(Collectors.toList());

        // 创建视频记录
        VideoUploadDTO dto = new VideoUploadDTO();
        dto.setTitle(title);
        dto.setCategoryId(categoryId);
        dto.setDescription("");
        dto.setCoverUrl(coverUrl);
        dto.setPptUrl(pptUrl);
        dto.setCourseIntro(courseIntro);
        dto.setTeacherIntro(teacherIntro);
        if (teacherName != null) {
            dto.setTeacherName(teacherName);
        }
        dto.setCourseOutline(courseOutline);
        dto.setTags(positionTags); // 保存岗位标签到tags字段

        if (videoUrls.size() == 1) {
            dto.setIsSeries(0);
            dto.setVideoUrl(videoUrls.get(0));
        } else {
            dto.setIsSeries(1);
            List<VideoUploadDTO.EpisodeDTO> episodes = new ArrayList<>();
            for (int i = 0; i < videoUrls.size(); i++) {
                VideoUploadDTO.EpisodeDTO ep = new VideoUploadDTO.EpisodeDTO();
                ep.setEpisodeNum(i + 1);
                String videoName = videos.get(i) != null ? videos.get(i).get("name") : null;
                String epTitle = (videoName != null && !videoName.trim().isEmpty())
                    ? videoName.replaceAll("\\.[^.]+$", "")
                    : ("第" + (i + 1) + "集");
                ep.setTitle(epTitle);
                ep.setVideoUrl(videoUrls.get(i));
                ep.setDuration(0L);
                episodes.add(ep);
            }
            dto.setEpisodes(episodes);
        }

        // 保存视频
        Long savedVideoId = videoService.upload(dto, null);

        // 如果没有封面图片，异步从视频截取
        if (coverUrl == null && !videos.isEmpty()) {
            final String firstVideoLocalPath = videos.get(0).get("path");
            final String videoTitle = title;
            CompletableFuture.runAsync(() -> {
                try {
                    log.info("开始为视频 {} 生成封面", videoTitle);
                    String generatedCover = fileService.captureVideoFrame(firstVideoLocalPath);
                    if (generatedCover != null) {
                        Video video = videoMapper.selectById(savedVideoId);
                        if (video != null) {
                            video.setCoverUrl(generatedCover);
                            videoMapper.updateById(video);
                            log.info("成功为视频 {} 生成封面: {}", video.getTitle(), generatedCover);
                        }
                    }
                } catch (Exception e) {
                    log.error("异步生成封面失败: {}", e.getMessage());
                }
            });
        }

        return videoUrls.size();
    }

    private List<Map<String, Object>> scanLocalFolderInternal(File folder) {
        List<Map<String, Object>> result = new ArrayList<>();
        File[] subFolders = folder.listFiles(File::isDirectory);
        if (subFolders == null || subFolders.length == 0) {
            return result;
        }

        String[] videoExts = {".mp4", ".avi", ".mov", ".mkv", ".flv", ".wmv", ".webm"};
        String[] imageExts = {".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp"};
        String[] pptExts = {".ppt", ".pptx", ".pdf"};

        for (File subFolder : subFolders) {
            File[] videos = subFolder.listFiles(f -> {
                String name = f.getName().toLowerCase();
                for (String ext : videoExts) {
                    if (name.endsWith(ext)) return true;
                }
                return false;
            });
            if (videos != null && videos.length > 0) {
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
                result.add(folderInfo);
            }
        }

        return result;
    }

    @SuppressWarnings("unchecked")
    private List<Map<String, String>> castVideoList(Object videos) {
        if (videos == null) {
            return new ArrayList<>();
        }
        return (List<Map<String, String>>) videos;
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

    private ParsedFolderName parseFolderName(String folderName, List<Category> categories) {
        String[] parts = folderName.split("_");
        if (parts.length == 1) {
            return new ParsedFolderName(null, folderName, null);
        }

        String positionTags = null;
        String categoryName = null;
        String title = folderName;

        // 格式1：岗位1+岗位2+岗位3_标题（第一部分包含多个岗位，第二部分是标题）
        if (parts.length == 2 && parts[0].contains("+")) {
            positionTags = parts[0];
            title = parts[1];
            return new ParsedFolderName(null, title, positionTags);
        }

        // 格式2：基础岗位_岗位+分类_标题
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
            // 格式3：分类_标题 或 格式4：岗位_标题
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
                        categoryName = parts[0];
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

        return new ParsedFolderName(
            matchedCategory != null ? matchedCategory.getId() : null,
            title != null ? title : folderName,
            positionTags);
    }

    // 读取文本文件内容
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

    @Operation(summary = "获取服务器配置信息")
    @GetMapping("/config/server")
    public Result<Map<String, String>> getServerConfig() {
        Map<String, String> config = new HashMap<>();
        config.put("uploadPath", fileService.getUploadPath());
        return Result.success(config);
    }
    @Operation(summary = "获取用户的角色列表")
    @GetMapping("/user/{userId}/roles")
    public Result<List<Long>> getUserRoles(@PathVariable Long userId) {
        return Result.success(adminService.getUserRoles(userId));
    }

    @Operation(summary = "设置用户的角色列表")
    @PostMapping("/user/{userId}/roles")
    public Result<Void> setUserRoles(@PathVariable Long userId, @RequestBody List<Long> roleIds) {
        adminService.setUserRoles(userId, roleIds);
        return Result.success();
    }
}














