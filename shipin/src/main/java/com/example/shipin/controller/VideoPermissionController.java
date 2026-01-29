package com.example.shipin.controller;

import com.example.shipin.common.Result;
import com.example.shipin.dto.UserVideoPermissionDTO;
import com.example.shipin.service.VideoPermissionService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin/video-permission")
public class VideoPermissionController {
    private final VideoPermissionService permissionService;

    public VideoPermissionController(VideoPermissionService permissionService) {
        this.permissionService = permissionService;
    }

    /**
     * 设置视频的权限状态
     */
    @PostMapping("/video/{videoId}/status")
    public Result<Void> setVideoPermissionStatus(@PathVariable Long videoId, @RequestParam Integer needPermission) {
        permissionService.setVideoPermission(videoId, needPermission);
        return Result.success();
    }

    /**
     * 设置视频的可见性模式
     */
    @PostMapping("/video/{videoId}/visibility")
    public Result<Void> setVideoVisibility(@PathVariable Long videoId, @RequestParam Integer visibilityMode) {
        permissionService.setVideoVisibility(videoId, visibilityMode);
        return Result.success();
    }

    /**
     * 获取用户的视频权限列表
     */
    @GetMapping("/user/{userId}")
    public Result<List<Long>> getUserPermissions(@PathVariable Long userId) {
        List<Long> videoIds = permissionService.getUserVideoIds(userId);
        return Result.success(videoIds);
    }

    /**
     * 获取用户可见的视频列表（用于管理界面）
     * 注意：这个接口返回的是用户可见的视频ID，包括：
     * 1. visibility_mode=0 的所有视频（所有人可见）
     * 2. visibility_mode=1 且在 user_video_permission 表中有记录的视频
     */
    @GetMapping("/user/{userId}/visible-videos")
    public Result<List<Long>> getUserVisibleVideos(@PathVariable Long userId) {
        // 复用现有方法，因为可见性和权限使用同一张表
        List<Long> videoIds = permissionService.getUserVideoIds(userId);
        return Result.success(videoIds);
    }

    /**
     * 设置用户的视频权限（覆盖式）
     */
    @PostMapping("/user/{userId}")
    public Result<Void> setUserPermissions(@PathVariable Long userId, @RequestBody List<Long> videoIds) {
        permissionService.setUserPermissions(userId, videoIds);
        return Result.success();
    }

    /**
     * 给用户添加视频权限
     */
    @PostMapping("/user/{userId}/grant")
    public Result<Void> grantPermission(@PathVariable Long userId, @RequestBody List<Long> videoIds) {
        permissionService.grantPermission(userId, videoIds);
        return Result.success();
    }

    /**
     * 给用户添加可见视频（别名接口，方便前端调用）
     */
    @PostMapping("/user/{userId}/add-visible-videos")
    public Result<Void> addVisibleVideos(@PathVariable Long userId, @RequestBody List<Long> videoIds) {
        permissionService.grantPermission(userId, videoIds);
        return Result.success();
    }

    /**
     * 删除用户的单个视频权限
     */
    @DeleteMapping("/user/{userId}/video/{videoId}")
    public Result<Void> revokePermission(@PathVariable Long userId, @PathVariable Long videoId) {
        permissionService.revokePermission(userId, videoId);
        return Result.success();
    }

    /**
     * 获取有权限访问某视频的用户列表
     */
    @GetMapping("/video/{videoId}/users")
    public Result<List<Long>> getVideoUsers(@PathVariable Long videoId) {
        List<Long> userIds = permissionService.getVideoUserIds(videoId);
        return Result.success(userIds);
    }
}
