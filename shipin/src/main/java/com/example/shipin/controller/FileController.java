package com.example.shipin.controller;

import com.example.shipin.common.Result;
import com.example.shipin.service.FileService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.mvc.method.annotation.StreamingResponseBody;
import java.util.ArrayList;
import java.util.List;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Paths;
import jakarta.servlet.http.HttpServletRequest;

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

    @Operation(summary = "本地视频访问")
    @GetMapping("/local")
    public ResponseEntity<StreamingResponseBody> streamLocal(@RequestParam("path") String path, HttpServletRequest request) {
        File file = new File(path);
        if (!file.exists() || !file.isFile()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        long fileLength = file.length();
        String range = request.getHeader(HttpHeaders.RANGE);
        long start = 0;
        long end = fileLength - 1;

        if (range != null && range.startsWith("bytes=")) {
            String[] ranges = range.replace("bytes=", "").split("-");
            try {
                start = Long.parseLong(ranges[0]);
                if (ranges.length > 1 && !ranges[1].isEmpty()) {
                    end = Long.parseLong(ranges[1]);
                }
            } catch (NumberFormatException ignored) {
                start = 0;
                end = fileLength - 1;
            }
        }

        long contentLength = end - start + 1;
        MediaType mediaType = MediaType.APPLICATION_OCTET_STREAM;
        try {
            String contentType = Files.probeContentType(Paths.get(file.getAbsolutePath()));
            if (contentType != null) {
                mediaType = MediaType.parseMediaType(contentType);
            }
        } catch (IOException ignored) {
        }
        long finalStart = start;

        StreamingResponseBody body = outputStream -> {
            try (InputStream inputStream = new FileInputStream(file)) {
                inputStream.skip(finalStart);
                byte[] buffer = new byte[8192];
                long bytesToWrite = contentLength;
                int read;
                while (bytesToWrite > 0 && (read = inputStream.read(buffer, 0, (int) Math.min(buffer.length, bytesToWrite))) != -1) {
                    outputStream.write(buffer, 0, read);
                    bytesToWrite -= read;
                }
            }
        };

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(mediaType);
        headers.setContentLength(contentLength);
        headers.add(HttpHeaders.ACCEPT_RANGES, "bytes");
        if (range != null) {
            headers.add(HttpHeaders.CONTENT_RANGE, "bytes " + start + "-" + end + "/" + fileLength);
            return new ResponseEntity<>(body, headers, HttpStatus.PARTIAL_CONTENT);
        }
        return new ResponseEntity<>(body, headers, HttpStatus.OK);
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
