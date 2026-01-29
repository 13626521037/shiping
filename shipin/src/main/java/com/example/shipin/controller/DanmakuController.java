package com.example.shipin.controller;

import com.example.shipin.common.Result;
import com.example.shipin.dto.DanmakuDTO;
import com.example.shipin.service.DanmakuService;
import com.example.shipin.vo.DanmakuVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@Tag(name = "弹幕接口")
@RestController
@RequestMapping("/api/danmaku")
public class DanmakuController {
    private final DanmakuService danmakuService;

    public DanmakuController(DanmakuService danmakuService) { this.danmakuService = danmakuService; }

    @Operation(summary = "发送弹幕")
    @PostMapping
    public Result<Void> send(@Valid @RequestBody DanmakuDTO dto, Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        danmakuService.send(dto, userId);
        return Result.success();
    }

    @Operation(summary = "获取弹幕列表")
    @GetMapping("/list/{videoId}")
    public Result<List<DanmakuVO>> list(@PathVariable Long videoId) {
        return Result.success(danmakuService.list(videoId));
    }
}
