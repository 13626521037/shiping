package com.example.shipin.controller;

import com.example.shipin.common.PageResult;
import com.example.shipin.common.Result;
import com.example.shipin.dto.CommentDTO;
import com.example.shipin.service.CommentService;
import com.example.shipin.vo.CommentVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@Tag(name = "评论接口")
@RestController
@RequestMapping("/api/comment")
public class CommentController {
    private final CommentService commentService;

    public CommentController(CommentService commentService) { this.commentService = commentService; }

    @Operation(summary = "发表评论")
    @PostMapping
    public Result<Void> add(@Valid @RequestBody CommentDTO dto, Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        commentService.add(dto, userId);
        return Result.success();
    }

    @Operation(summary = "删除评论")
    @DeleteMapping("/{commentId}")
    public Result<Void> delete(@PathVariable Long commentId, Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        commentService.delete(commentId, userId);
        return Result.success();
    }

    @Operation(summary = "评论列表")
    @GetMapping("/list/{videoId}")
    public Result<PageResult<CommentVO>> list(@PathVariable Long videoId,
            @RequestParam(defaultValue = "1") Integer pageNum, @RequestParam(defaultValue = "20") Integer pageSize) {
        return Result.success(commentService.list(videoId, pageNum, pageSize));
    }
}
