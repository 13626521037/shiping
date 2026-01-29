package com.example.shipin.vo;

import java.time.LocalDateTime;

public class HistoryItemVO {
    private Long id;
    private Long videoId;
    private String title;
    private String coverUrl;
    private String userNickname;
    private Long duration;
    private Long watchProgress;
    private Integer lastEpisode;
    private LocalDateTime updateTime;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getVideoId() { return videoId; }
    public void setVideoId(Long videoId) { this.videoId = videoId; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getCoverUrl() { return coverUrl; }
    public void setCoverUrl(String coverUrl) { this.coverUrl = coverUrl; }
    public String getUserNickname() { return userNickname; }
    public void setUserNickname(String userNickname) { this.userNickname = userNickname; }
    public Long getDuration() { return duration; }
    public void setDuration(Long duration) { this.duration = duration; }
    public Long getWatchProgress() { return watchProgress; }
    public void setWatchProgress(Long watchProgress) { this.watchProgress = watchProgress; }
    public Integer getLastEpisode() { return lastEpisode; }
    public void setLastEpisode(Integer lastEpisode) { this.lastEpisode = lastEpisode; }
    public LocalDateTime getUpdateTime() { return updateTime; }
    public void setUpdateTime(LocalDateTime updateTime) { this.updateTime = updateTime; }
}
