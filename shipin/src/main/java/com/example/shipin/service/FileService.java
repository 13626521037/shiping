package com.example.shipin.service;

import com.example.shipin.exception.BusinessException;
import org.bytedeco.javacv.FFmpegFrameGrabber;
import org.bytedeco.javacv.Frame;
import org.bytedeco.javacv.Java2DFrameConverter;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class FileService {
    private static final Logger log = LoggerFactory.getLogger(FileService.class);
    
    @Value("${upload.path}")
    private String uploadPath;
    @Value("${upload.video-path}")
    private String videoPath;
    @Value("${upload.image-path}")
    private String imagePath;

    public String uploadVideo(MultipartFile file) {
        log.info("FileService.uploadVideo 开始处理");
        String result = upload(file, videoPath, new String[]{".mp4", ".avi", ".mov", ".mkv", ".flv"});
        log.info("FileService.uploadVideo 处理完成: {}", result);
        return result;
    }

    public String uploadImage(MultipartFile file) {
        return upload(file, imagePath, new String[]{".jpg", ".jpeg", ".png", ".gif", ".webp"});
    }

    public String uploadDocument(MultipartFile file) {
        return upload(file, "document/", new String[]{".ppt", ".pptx", ".pdf"});
    }

    private String upload(MultipartFile file, String subPath, String[] allowedExtensions) {
        log.info("开始文件上传流程");
        if (file.isEmpty()) throw new BusinessException("文件不能为空");
        String originalFilename = file.getOriginalFilename();
        log.info("原始文件名: {}", originalFilename);
        
        if (originalFilename == null || originalFilename.trim().isEmpty()) {
            throw new BusinessException("文件名不能为空");
        }
        
        // 检查文件名是否包含扩展名
        if (!originalFilename.contains(".")) {
            throw new BusinessException("文件格式不正确：" + originalFilename);
        }
        
        String extension = originalFilename.substring(originalFilename.lastIndexOf(".")).toLowerCase();
        log.info("文件扩展名: {}", extension);
        
        boolean allowed = false;
        for (String ext : allowedExtensions) { if (ext.equals(extension)) { allowed = true; break; } }
        if (!allowed) throw new BusinessException("不支持的文件格式: " + extension);
        
        String newFilename = UUID.randomUUID().toString().replace("-", "") + extension;
        String fullPath = uploadPath + subPath;
        log.info("目标路径: {}", fullPath);
        log.info("新文件名: {}", newFilename);
        
        File dir = new File(fullPath);
        if (!dir.exists()) {
            log.info("创建目录: {}", fullPath);
            dir.mkdirs();
        }
        
        try { 
            log.info("开始保存文件...");
            file.transferTo(new File(fullPath + newFilename));
            log.info("文件保存成功");
        } catch (IOException e) { 
            log.error("文件保存失败", e);
            throw new BusinessException("文件上传失败: " + e.getMessage()); 
        }
        String resultUrl = "/upload/" + subPath + newFilename;
        log.info("返回URL: {}", resultUrl);
        return resultUrl;
    }

    // 从本地路径复制视频文件
    public String copyVideoFromLocal(String localPath) {
        return validateLocalFilePath(localPath, "video");
    }

    // 校验本地文件路径（不复制文件，不生成URL，直接返回原始路径）
    public String validateLocalFilePath(String localPath, String fileType) {
        File sourceFile = new File(localPath);
        if (!sourceFile.exists()) throw new BusinessException("文件不存在: " + localPath);
        if (!sourceFile.isFile()) throw new BusinessException("不是有效的文件: " + localPath);

        String filename = sourceFile.getName();
        if (filename == null || filename.trim().isEmpty() || !filename.contains(".")) {
            throw new BusinessException("文件名不合法: " + localPath);
        }
        String extension = filename.substring(filename.lastIndexOf(".")).toLowerCase();

        // 根据文件类型验证扩展名
        String[] allowedExtensions;
        switch (fileType) {
            case "video":
                allowedExtensions = new String[]{".mp4", ".avi", ".mov", ".mkv", ".flv", ".wmv", ".webm"};
                break;
            case "image":
                allowedExtensions = new String[]{".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp"};
                break;
            case "document":
                allowedExtensions = new String[]{".ppt", ".pptx", ".pdf"};
                break;
            default:
                throw new BusinessException("不支持的文件类型: " + fileType);
        }

        boolean allowed = false;
        for (String ext : allowedExtensions) {
            if (ext.equals(extension)) {
                allowed = true;
                break;
            }
        }
        if (!allowed) throw new BusinessException("不支持的" + fileType + "格式: " + extension);

        return localPath;
    }
    
    // 通用方法：获取本地文件的URL引用（不复制文件）
    public String getLocalFileUrl(String localPath, String fileType) {
        File sourceFile = new File(localPath);
        if (!sourceFile.exists()) throw new BusinessException("文件不存在: " + localPath);
        if (!sourceFile.isFile()) throw new BusinessException("不是有效的文件: " + localPath);
        
        String filename = sourceFile.getName();
        String extension = filename.substring(filename.lastIndexOf(".")).toLowerCase();
        
        // 根据文件类型验证扩展名
        String[] allowedExtensions;
        switch (fileType) {
            case "video":
                allowedExtensions = new String[]{".mp4", ".avi", ".mov", ".mkv", ".flv", ".wmv", ".webm"};
                break;
            case "image":
                allowedExtensions = new String[]{".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp"};
                break;
            case "document":
                allowedExtensions = new String[]{".ppt", ".pptx", ".pdf"};
                break;
            default:
                throw new BusinessException("不支持的文件类型: " + fileType);
        }
        
        boolean allowed = false;
        for (String ext : allowedExtensions) { 
            if (ext.equals(extension)) { 
                allowed = true; 
                break; 
            } 
        }
        if (!allowed) throw new BusinessException("不支持的" + fileType + "格式: " + extension);

        // 返回可通过HTTP访问的流式URL，而不是复制文件
        String encodedPath = URLEncoder.encode(localPath, StandardCharsets.UTF_8);
        log.info("生成本地文件URL引用 [{}]: {} -> /api/file/local?path=...", fileType, localPath);
        return "/api/file/local?path=" + encodedPath;
    }

    // 从本地路径复制图片文件（已废弃，改用路径引用）
    @Deprecated
    public String copyImageFromLocal(String localPath) {
        return getLocalFileUrl(localPath, "image");
    }

    // 从本地路径复制文档文件（PPT/PDF）（已废弃，改用路径引用）
    @Deprecated
    public String copyDocumentFromLocal(String localPath) {
        return getLocalFileUrl(localPath, "document");
    }

    public String getUploadPath() { return uploadPath; }
    public String getVideoPath() { return videoPath; }
    public String getImagePath() { return imagePath; }

    // 从视频文件截取封面（使用JavaCV）
    public String captureVideoFrame(String videoFilePath) {
        System.out.println("开始截取视频封面: " + videoFilePath);
        FFmpegFrameGrabber grabber = null;
        try {
            String newFilename = UUID.randomUUID().toString().replace("-", "") + ".jpg";
            String fullPath = uploadPath + imagePath;
            File dir = new File(fullPath);
            if (!dir.exists()) dir.mkdirs();
            
            String outputPath = fullPath + newFilename;
            System.out.println("封面输出路径: " + outputPath);
            
            grabber = new FFmpegFrameGrabber(videoFilePath);
            grabber.start();
            System.out.println("FFmpegFrameGrabber 启动成功");
            
            // 获取视频信息
            double frameRate = grabber.getFrameRate();
            int lengthInFrames = grabber.getLengthInFrames();
            System.out.println("视频帧率: " + frameRate + ", 总帧数: " + lengthInFrames);
            
            if (frameRate <= 0) frameRate = 25;
            int targetFrame = (int) frameRate; // 大约第1秒
            
            Frame frame = null;
            for (int i = 0; i <= targetFrame && frame == null; i++) {
                frame = grabber.grabImage();
            }
            
            if (frame != null) {
                System.out.println("成功获取视频帧");
                Java2DFrameConverter converter = new Java2DFrameConverter();
                BufferedImage bufferedImage = converter.convert(frame);
                if (bufferedImage != null) {
                    System.out.println("成功转换为BufferedImage, 尺寸: " + bufferedImage.getWidth() + "x" + bufferedImage.getHeight());
                    ImageIO.write(bufferedImage, "jpg", new File(outputPath));
                    grabber.stop();
                    grabber.close();
                    System.out.println("封面保存成功: " + outputPath);
                    return "/upload/" + imagePath + newFilename;
                } else {
                    System.err.println("BufferedImage 转换失败");
                }
            } else {
                System.err.println("无法获取视频帧");
            }
            return null;
        } catch (Exception e) {
            System.err.println("截取视频封面失败: " + e.getMessage());
            e.printStackTrace();
            return null;
        } finally {
            if (grabber != null) {
                try { grabber.stop(); grabber.close(); } catch (Exception ignored) {}
            }
        }
    }
}
