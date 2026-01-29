package com.example.shipin.controller;

import com.example.shipin.exception.BusinessException;
import com.example.shipin.utils.JwtUtils;
import com.example.shipin.service.VideoPermissionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;
import java.io.*;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@Tag(name = "视频流接口")
@RestController
@RequestMapping("/api/stream")
public class VideoStreamController {
    private static final Logger log = LoggerFactory.getLogger(VideoStreamController.class);
    private static final int BUFFER_SIZE = 1024 * 1024; // 1MB buffer
    
    @Value("${upload.path}")
    private String uploadPath;
    
    private final VideoPermissionService permissionService;
    private final JwtUtils jwtUtils;

    public VideoStreamController(VideoPermissionService permissionService, JwtUtils jwtUtils) {
        this.permissionService = permissionService;
        this.jwtUtils = jwtUtils;
    }

    @Operation(summary = "视频流播放")
    @GetMapping("/video/**")
    public void streamVideo(HttpServletRequest request, HttpServletResponse response, @RequestParam(required = false) Long videoId) {
        // 如果提供了videoId，检查权限
        if (videoId != null) {
            String token = request.getHeader("Authorization");
            Long userId = null;
            if (token != null && token.startsWith("Bearer ")) {
                try {
                    userId = jwtUtils.getUserIdFromToken(token.substring(7));
                } catch (Exception e) {
                    // Token无效，userId保持为null
                }
            }
            
            // 检查权限
            if (!permissionService.checkPermission(userId, videoId)) {
                response.setStatus(HttpServletResponse.SC_FORBIDDEN);
                return;
            }
        }
        
        String requestUri = request.getRequestURI();
        String videoPath = requestUri.substring("/api/stream/video/".length());
        
        try {
            videoPath = URLDecoder.decode(videoPath, StandardCharsets.UTF_8);
        } catch (Exception e) {
            log.error("URL解码失败", e);
        }
        
        Path filePath = Paths.get(uploadPath, videoPath);
        File videoFile = filePath.toFile();
        
        if (!videoFile.exists() || !videoFile.isFile()) {
            response.setStatus(HttpServletResponse.SC_NOT_FOUND);
            return;
        }
        
        long fileLength = videoFile.length();
        String contentType = getContentType(videoFile.getName());
        
        // 解析 Range 请求头
        String rangeHeader = request.getHeader("Range");
        long start = 0;
        long end = fileLength - 1;
        
        if (rangeHeader != null && rangeHeader.startsWith("bytes=")) {
            String[] ranges = rangeHeader.substring(6).split("-");
            try {
                start = Long.parseLong(ranges[0]);
                if (ranges.length > 1 && !ranges[1].isEmpty()) {
                    end = Long.parseLong(ranges[1]);
                }
            } catch (NumberFormatException e) {
                log.warn("Range解析失败: {}", rangeHeader);
            }
        }
        
        // 确保范围有效
        if (start > end || start >= fileLength) {
            response.setStatus(HttpServletResponse.SC_REQUESTED_RANGE_NOT_SATISFIABLE);
            response.setHeader("Content-Range", "bytes */" + fileLength);
            return;
        }
        
        end = Math.min(end, fileLength - 1);
        long contentLength = end - start + 1;
        
        // 设置响应头
        response.setContentType(contentType);
        response.setHeader("Accept-Ranges", "bytes");
        response.setHeader("Content-Length", String.valueOf(contentLength));
        response.setHeader("Content-Range", "bytes " + start + "-" + end + "/" + fileLength);
        response.setHeader("Cache-Control", "public, max-age=86400");
        
        if (rangeHeader != null) {
            response.setStatus(HttpServletResponse.SC_PARTIAL_CONTENT);
        } else {
            response.setStatus(HttpServletResponse.SC_OK);
        }
        
        // 流式传输视频
        try (RandomAccessFile raf = new RandomAccessFile(videoFile, "r");
             OutputStream os = response.getOutputStream()) {
            
            raf.seek(start);
            byte[] buffer = new byte[BUFFER_SIZE];
            long remaining = contentLength;
            
            while (remaining > 0) {
                int read = raf.read(buffer, 0, (int) Math.min(buffer.length, remaining));
                if (read == -1) break;
                os.write(buffer, 0, read);
                remaining -= read;
            }
            os.flush();
        } catch (IOException e) {
            // 客户端断开连接是正常的
            if (!e.getMessage().contains("Broken pipe") && 
                !e.getMessage().contains("Connection reset")) {
                log.error("视频流传输失败: {}", e.getMessage());
            }
        }
    }
    
    private String getContentType(String filename) {
        String ext = filename.substring(filename.lastIndexOf(".") + 1).toLowerCase();
        return switch (ext) {
            case "mp4" -> "video/mp4";
            case "webm" -> "video/webm";
            case "mkv" -> "video/x-matroska";
            case "avi" -> "video/x-msvideo";
            case "mov" -> "video/quicktime";
            case "flv" -> "video/x-flv";
            default -> "application/octet-stream";
        };
    }
}
