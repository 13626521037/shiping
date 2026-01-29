package com.example.shipin.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;

public class VideoUploadDTO {
    @NotBlank(message = "标题不能为空")
    private String title;
    private String description;
    @NotNull(message = "分类不能为空")
    private Long categoryId;
    private String coverUrl;
    private String videoUrl;
    private String pptUrl;
    private Long duration;
    private Integer isSeries;
    private List<EpisodeDTO> episodes;
    private String teacherName;
    private String teacherAvatar;
    private String teacherIntro;
    private String courseIntro;
    private String courseOutline;
    private String tags;

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Long getCategoryId() { return categoryId; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
    public String getCoverUrl() { return coverUrl; }
    public void setCoverUrl(String coverUrl) { this.coverUrl = coverUrl; }
    public String getVideoUrl() { return videoUrl; }
    public void setVideoUrl(String videoUrl) { this.videoUrl = videoUrl; }
    public String getPptUrl() { return pptUrl; }
    public void setPptUrl(String pptUrl) { this.pptUrl = pptUrl; }
    public Long getDuration() { return duration; }
    public void setDuration(Long duration) { this.duration = duration; }
    public Integer getIsSeries() { return isSeries; }
    public void setIsSeries(Integer isSeries) { this.isSeries = isSeries; }
    public List<EpisodeDTO> getEpisodes() { return episodes; }
    public void setEpisodes(List<EpisodeDTO> episodes) { this.episodes = episodes; }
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

    public static class EpisodeDTO {
        private Integer episodeNum;
        private String title;
        private String videoUrl;
        private Long duration;

        public Integer getEpisodeNum() { return episodeNum; }
        public void setEpisodeNum(Integer episodeNum) { this.episodeNum = episodeNum; }
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        public String getVideoUrl() { return videoUrl; }
        public void setVideoUrl(String videoUrl) { this.videoUrl = videoUrl; }
        public Long getDuration() { return duration; }
        public void setDuration(Long duration) { this.duration = duration; }
    }
}
