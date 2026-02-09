package com.example.shipin.controller;

import com.example.shipin.common.PageResult;
import com.example.shipin.common.Result;
import com.example.shipin.dto.VideoUploadDTO;
import com.example.shipin.service.HistoryService;
import com.example.shipin.service.VideoService;
import com.example.shipin.vo.HistoryVO;
import com.example.shipin.vo.VideoVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@Tag(name = "视频接口")
@RestController
@RequestMapping("/api/video")
public class VideoController {
    private static final Logger log = LoggerFactory.getLogger(VideoController.class);
    private final VideoService videoService;
    private final HistoryService historyService;

    public VideoController(VideoService videoService, HistoryService historyService) {
        this.videoService = videoService;
        this.historyService = historyService;
    }

    @Operation(summary = "上传视频信息")
    @PostMapping("/upload")
    public Result<Void> upload(@Valid @RequestBody VideoUploadDTO dto, Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        videoService.upload(dto, userId);
        return Result.success();
    }

    @Operation(summary = "视频列表")
    @GetMapping("/list")
    public Result<PageResult<VideoVO>> list(
            @RequestParam(defaultValue = "1") Integer pageNum,
            @RequestParam(defaultValue = "20") Integer pageSize,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) String tag,
            @RequestParam(defaultValue = "new") String orderBy,
            Authentication authentication) {
        Long currentUserId = authentication != null ? (Long) authentication.getPrincipal() : null;
        log.info("视频列表请求 - pageNum: {}, pageSize: {}, categoryId: {}, tag: {}, orderBy: {}, currentUserId: {}", 
            pageNum, pageSize, categoryId, tag, orderBy, currentUserId);
        return Result.success(videoService.list(pageNum, pageSize, categoryId, tag, orderBy, currentUserId));
    }

    @Operation(summary = "视频详情")
    @GetMapping("/detail/{id}")
    public Result<VideoVO> detail(@PathVariable Long id, 
            @RequestParam(required = false) Integer episode,
            Authentication authentication) {
        Long currentUserId = authentication != null ? (Long) authentication.getPrincipal() : null;
        return Result.success(videoService.detail(id, currentUserId, episode));
    }

    @Operation(summary = "搜索视频")
    @GetMapping("/search")
    public Result<PageResult<VideoVO>> search(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "1") Integer pageNum,
            @RequestParam(defaultValue = "20") Integer pageSize,
            Authentication authentication) {
        Long currentUserId = authentication != null ? (Long) authentication.getPrincipal() : null;
        return Result.success(videoService.search(keyword, pageNum, pageSize, currentUserId));
    }

    @Operation(summary = "点赞/取消点赞")
    @PostMapping("/like/{videoId}")
    public Result<Void> like(@PathVariable Long videoId, Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        videoService.like(videoId, userId);
        return Result.success();
    }

    @Operation(summary = "收藏/取消收藏")
    @PostMapping("/collect/{videoId}")
    public Result<Void> collect(@PathVariable Long videoId, @RequestParam(required = false) Long favoriteId, Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        videoService.collect(videoId, userId, favoriteId);
        return Result.success();
    }

    @Operation(summary = "获取观看历史")
    @GetMapping("/history/{videoId}")
    public Result<HistoryVO> getHistory(@PathVariable Long videoId, Authentication authentication) {
        if (authentication == null || authentication.getPrincipal() == null) {
            return Result.success(null);
        }
        Long userId = (Long) authentication.getPrincipal();
        return Result.success(historyService.getHistory(userId, videoId));
    }

    @Operation(summary = "获取历史记录列表")
    @GetMapping("/history")
    public Result<PageResult<com.example.shipin.vo.HistoryItemVO>> getHistoryList(
            @RequestParam(defaultValue = "1") Integer pageNum,
            @RequestParam(defaultValue = "20") Integer pageSize,
            Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        return Result.success(historyService.getHistoryList(userId, pageNum, pageSize));
    }

    @Operation(summary = "保存观看进度")
    @PostMapping("/history/{videoId}")
    public Result<Void> saveHistory(@PathVariable Long videoId,
            @RequestParam Long progress,
            @RequestParam(required = false) Integer episode,
            Authentication authentication) {
        if (authentication == null || authentication.getPrincipal() == null) {
            return Result.success();
        }
        Long userId = (Long) authentication.getPrincipal();
        historyService.saveHistory(userId, videoId, progress, episode);
        return Result.success();
    }

    @Operation(summary = "删除历史记录")
    @DeleteMapping("/history/{historyId}")
    public Result<Void> deleteHistory(@PathVariable Long historyId, Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        historyService.deleteHistory(userId, historyId);
        return Result.success();
    }
}
