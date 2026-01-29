package com.example.shipin.controller;

import com.example.shipin.common.Result;
import com.example.shipin.service.FileService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import java.util.ArrayList;
import java.util.List;

@Tag(name = "文件上传接口")
@RestController
@RequestMapping("/api/file")
public class FileController {
    private static final Logger log = LoggerFactory.getLogger(FileController.class);
    private final FileService fileService;

    public FileController(FileService fileService) { this.fileService = fileService; }

    @Operation(summary = "上传视频")
    @PostMapping("/video")
    public Result<String> uploadVideo(@RequestParam("file") MultipartFile file) {
        try {
            log.info("=== 开始处理视频上传 ===");
            log.info("文件名: {}", file.getOriginalFilename());
            log.info("文件大小: {} bytes ({} MB)", file.getSize(), String.format("%.2f", file.getSize() / 1024.0 / 1024.0));
            log.info("Content-Type: {}", file.getContentType());
            log.info("是否为空: {}", file.isEmpty());
            
            String url = fileService.uploadVideo(file);
            
            log.info("视频上传成功，URL: {}", url);
            log.info("=== 视频上传完成 ===");
            return Result.success(url);
        } catch (Exception e) {
            log.error("=== 视频上传失败 ===", e);
            return Result.error("上传失败: " + e.getMessage());
        }
    }

    @Operation(summary = "批量上传视频")
    @PostMapping("/videos")
    public Result<List<String>> uploadVideos(@RequestParam("files") MultipartFile[] files) {
        List<String> urls = new ArrayList<>();
        for (MultipartFile file : files) {
            if (file != null && !file.isEmpty()) {
                urls.add(fileService.uploadVideo(file));
            }
        }
        return Result.success(urls);
    }

    @Operation(summary = "上传图片")
    @PostMapping("/image")
    public Result<String> uploadImage(@RequestParam("file") MultipartFile file) {
        return Result.success(fileService.uploadImage(file));
    }

    @Operation(summary = "批量上传图片")
    @PostMapping("/images")
    public Result<List<String>> uploadImages(@RequestParam("files") MultipartFile[] files) {
        List<String> urls = new ArrayList<>();
        for (MultipartFile file : files) {
            if (file != null && !file.isEmpty()) {
                urls.add(fileService.uploadImage(file));
            }
        }
        return Result.success(urls);
    }
}
