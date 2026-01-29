package com.example.shipin.entity;

import com.baomidou.mybatisplus.annotation.*;
import java.time.LocalDateTime;

@TableName("video")
public class Video {
    @TableId(type = IdType.AUTO)
    private Long id;
    private Long userId;
    private Long categoryId;
    private String title;
    private String description;
    private String teacherName;
    private String teacherAvatar;
    private String teacherIntro;
    private String courseIntro;
    private String courseOutline;
    private String tags;
    private String coverUrl;
    private String videoUrl;
    private String pptUrl;
    private Long duration;
    private Long viewCount;
    private Long likeCount;
    private Long coinCount;
    private Long collectCount;
    private Long shareCount;
    private Long commentCount;
    private Long danmakuCount;
    private Integer isSeries;
    private Integer episodeCount;
    private Integer needPermission;
    private Integer visibilityMode;
    private Integer status;
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createTime;
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updateTime;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public Long getCategoryId() { return categoryId; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getTeacherName() { return teacherName; }
    public void setTeacherName(String teacherName) { this.teacherName = teacherName; }
    public String getTeacherAvatar() { return teacherAvatar; }
    public void setTeacherAvatar(String teacherAvatar) { this.teacherAvatar = teacherAvatar; }
    public String getTeacherIntro() { return teacherIntro; }
    public void setTeacherIntro(String teacherIntro) { this.teacherIntro = teacherIntro; }
    public String getCourseIntro() { return courseIntro; }
    public void setCourseIntro(String courseIntro) { this.courseIntro = courseIntro; }
    public String getCourseOutline() { return courseOutline; }
    public void setCourseOutline(String courseOutline) { this.courseOutline = courseOutline; }
    public String getTags() { return tags; }
    public void setTags(String tags) { this.tags = tags; }
    public String getCoverUrl() { return coverUrl; }
    public void setCoverUrl(String coverUrl) { this.coverUrl = coverUrl; }
    public String getVideoUrl() { return videoUrl; }
    public void setVideoUrl(String videoUrl) { this.videoUrl = videoUrl; }
    public String getPptUrl() { return pptUrl; }
    public void setPptUrl(String pptUrl) { this.pptUrl = pptUrl; }
    public Long getDuration() { return duration; }
    public void setDuration(Long duration) { this.duration = duration; }
    public Long getViewCount() { return viewCount; }
    public void setViewCount(Long viewCount) { this.viewCount = viewCount; }
    public Long getLikeCount() { return likeCount; }
    public void setLikeCount(Long likeCount) { this.likeCount = likeCount; }
    public Long getCoinCount() { return coinCount; }
    public void setCoinCount(Long coinCount) { this.coinCount = coinCount; }
    public Long getCollectCount() { return collectCount; }
    public void setCollectCount(Long collectCount) { this.collectCount = collectCount; }
    public Long getShareCount() { return shareCount; }
    public void setShareCount(Long shareCount) { this.shareCount = shareCount; }
    public Long getCommentCount() { return commentCount; }
    public void setCommentCount(Long commentCount) { this.commentCount = commentCount; }
    public Long getDanmakuCount() { return danmakuCount; }
    public void setDanmakuCount(Long danmakuCount) { this.danmakuCount = danmakuCount; }
    public Integer getIsSeries() { return isSeries; }
    public void setIsSeries(Integer isSeries) { this.isSeries = isSeries; }
    public Integer getEpisodeCount() { return episodeCount; }
    public void setEpisodeCount(Integer episodeCount) { this.episodeCount = episodeCount; }
    public Integer getNeedPermission() { return needPermission; }
    public void setNeedPermission(Integer needPermission) { this.needPermission = needPermission; }
    public Integer getVisibilityMode() { return visibilityMode; }
    public void setVisibilityMode(Integer visibilityMode) { this.visibilityMode = visibilityMode; }
    public Integer getStatus() { return status; }
    public void setStatus(Integer status) { this.status = status; }
    public LocalDateTime getCreateTime() { return createTime; }
    public void setCreateTime(LocalDateTime createTime) { this.createTime = createTime; }
    public LocalDateTime getUpdateTime() { return updateTime; }
    public void setUpdateTime(LocalDateTime updateTime) { this.updateTime = updateTime; }
}
