package com.example.shipin.entity;

import com.baomidou.mybatisplus.annotation.*;
import java.time.LocalDateTime;

@TableName("video_history")
public class VideoHistory {
    @TableId(type = IdType.AUTO)
    private Long id;
    private Long userId;
    private Long videoId;
    private Long watchDuration;
    private Long progress;
    private Integer lastEpisode;
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createTime;
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updateTime;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public Long getVideoId() { return videoId; }
    public void setVideoId(Long videoId) { this.videoId = videoId; }
    public Long getWatchDuration() { return watchDuration; }
    public void setWatchDuration(Long watchDuration) { this.watchDuration = watchDuration; }
    public Long getProgress() { return progress; }
    public void setProgress(Long progress) { this.progress = progress; }
    public Integer getLastEpisode() { return lastEpisode; }
    public void setLastEpisode(Integer lastEpisode) { this.lastEpisode = lastEpisode; }
    public LocalDateTime getCreateTime() { return createTime; }
    public void setCreateTime(LocalDateTime createTime) { this.createTime = createTime; }
    public LocalDateTime getUpdateTime() { return updateTime; }
    public void setUpdateTime(LocalDateTime updateTime) { this.updateTime = updateTime; }
}
