package com.example.shipin.dto;

import java.util.List;

public class UserVideoPermissionDTO {
    private Long userId;
    private List<Long> videoIds;

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public List<Long> getVideoIds() { return videoIds; }
    public void setVideoIds(List<Long> videoIds) { this.videoIds = videoIds; }
}
