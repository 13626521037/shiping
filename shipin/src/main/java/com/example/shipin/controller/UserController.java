package com.example.shipin.controller;

import com.example.shipin.common.PageResult;
import com.example.shipin.common.Result;
import com.example.shipin.dto.UpdateUserDTO;
import com.example.shipin.service.UserService;
import com.example.shipin.service.VideoService;
import com.example.shipin.vo.UserVO;
import com.example.shipin.vo.VideoVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@Tag(name = "用户接口")
@RestController
@RequestMapping("/api/user")
public class UserController {
    private final UserService userService;
    private final VideoService videoService;

    public UserController(UserService userService, VideoService videoService) {
        this.userService = userService;
        this.videoService = videoService;
    }

    @Operation(summary = "获取当前用户信息")
    @GetMapping("/me")
    public Result<UserVO> me(Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        try {
            return Result.success(userService.getUserInfo(userId, userId));
        } catch (Exception e) {
            // 用户不存在时返回401，让前端清除token
            return Result.error(401, "用户不存在，请重新登录");
        }
    }

    @Operation(summary = "获取用户信息")
    @GetMapping("/info/{userId}")
    public Result<UserVO> info(@PathVariable Long userId, Authentication authentication) {
        Long currentUserId = authentication != null ? (Long) authentication.getPrincipal() : null;
        return Result.success(userService.getUserInfo(userId, currentUserId));
    }

    @Operation(summary = "更新用户信息")
    @PutMapping("/update")
    public Result<Void> update(@RequestBody UpdateUserDTO dto, Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        userService.updateUserInfo(userId, dto);
        return Result.success();
    }

    @Operation(summary = "修改密码")
    @PutMapping("/password")
    public Result<Void> updatePassword(@RequestParam String oldPassword, @RequestParam String newPassword, Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        userService.updatePassword(userId, oldPassword, newPassword);
        return Result.success();
    }

    @Operation(summary = "获取用户视频列表")
    @GetMapping("/videos/{userId}")
    public Result<PageResult<VideoVO>> userVideos(@PathVariable Long userId,
            @RequestParam(defaultValue = "1") Integer pageNum, @RequestParam(defaultValue = "20") Integer pageSize) {
        return Result.success(videoService.getUserVideos(userId, pageNum, pageSize));
    }

    @Operation(summary = "关注用户")
    @PostMapping("/follow/{followUserId}")
    public Result<Void> follow(@PathVariable Long followUserId, Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        userService.follow(userId, followUserId);
        return Result.success();
    }

    @Operation(summary = "取消关注")
    @DeleteMapping("/follow/{followUserId}")
    public Result<Void> unfollow(@PathVariable Long followUserId, Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        userService.unfollow(userId, followUserId);
        return Result.success();
    }
}
