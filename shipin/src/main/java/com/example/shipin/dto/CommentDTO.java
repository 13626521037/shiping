package com.example.shipin.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CommentDTO {
    @NotNull(message = "视频ID不能为空")
    private Long videoId;
    private Long parentId;
    private Long replyUserId;
    @NotBlank(message = "评论内容不能为空")
    private String content;

    public Long getVideoId() { return videoId; }
    public void setVideoId(Long videoId) { this.videoId = videoId; }
    public Long getParentId() { return parentId; }
    public void setParentId(Long parentId) { this.parentId = parentId; }
    public Long getReplyUserId() { return replyUserId; }
    public void setReplyUserId(Long replyUserId) { this.replyUserId = replyUserId; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
}
