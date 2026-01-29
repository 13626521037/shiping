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
        File sourceFile = new File(localPath);
        if (!sourceFile.exists()) throw new BusinessException("文件不存在: " + localPath);
        if (!sourceFile.isFile()) throw new BusinessException("不是有效的文件: " + localPath);
        
        String filename = sourceFile.getName();
        String extension = filename.substring(filename.lastIndexOf(".")).toLowerCase();
        String[] allowedExtensions = {".mp4", ".avi", ".mov", ".mkv", ".flv", ".wmv", ".webm"};
        boolean allowed = false;
        for (String ext : allowedExtensions) { if (ext.equals(extension)) { allowed = true; break; } }
        if (!allowed) throw new BusinessException("不支持的视频格式: " + extension);
        
        String newFilename = UUID.randomUUID().toString().replace("-", "") + extension;
        String fullPath = uploadPath + videoPath;
        File dir = new File(fullPath);
        if (!dir.exists()) dir.mkdirs();
        
        try {
            Path source = Paths.get(localPath);
            Path target = Paths.get(fullPath + newFilename);
            Files.copy(source, target, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            throw new BusinessException("文件复制失败: " + e.getMessage());
        }
        return "/upload/" + videoPath + newFilename;
    }

    // 从本地路径复制图片文件
    public String copyImageFromLocal(String localPath) {
        File sourceFile = new File(localPath);
        if (!sourceFile.exists()) throw new BusinessException("文件不存在: " + localPath);
        
        String filename = sourceFile.getName();
        String extension = filename.substring(filename.lastIndexOf(".")).toLowerCase();
        String[] allowedExtensions = {".jpg", ".jpeg", ".png", ".gif", ".webp"};
        boolean allowed = false;
        for (String ext : allowedExtensions) { if (ext.equals(extension)) { allowed = true; break; } }
        if (!allowed) throw new BusinessException("不支持的图片格式: " + extension);
        
        String newFilename = UUID.randomUUID().toString().replace("-", "") + extension;
        String fullPath = uploadPath + imagePath;
        File dir = new File(fullPath);
        if (!dir.exists()) dir.mkdirs();
        
        try {
            Path source = Paths.get(localPath);
            Path target = Paths.get(fullPath + newFilename);
            Files.copy(source, target, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            throw new BusinessException("文件复制失败: " + e.getMessage());
        }
        return "/upload/" + imagePath + newFilename;
    }

    // 从本地路径复制文档文件（PPT/PDF）
    public String copyDocumentFromLocal(String localPath) {
        File sourceFile = new File(localPath);
        if (!sourceFile.exists()) throw new BusinessException("文件不存在: " + localPath);
        
        String filename = sourceFile.getName();
        String extension = filename.substring(filename.lastIndexOf(".")).toLowerCase();
        String[] allowedExtensions = {".ppt", ".pptx", ".pdf"};
        boolean allowed = false;
        for (String ext : allowedExtensions) { if (ext.equals(extension)) { allowed = true; break; } }
        if (!allowed) throw new BusinessException("不支持的文档格式: " + extension);
        
        String newFilename = UUID.randomUUID().toString().replace("-", "") + extension;
        String fullPath = uploadPath + "document/";
        File dir = new File(fullPath);
        if (!dir.exists()) dir.mkdirs();
        
        try {
            Path source = Paths.get(localPath);
            Path target = Paths.get(fullPath + newFilename);
            Files.copy(source, target, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            throw new BusinessException("文件复制失败: " + e.getMessage());
        }
        return "/upload/document/" + newFilename;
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
