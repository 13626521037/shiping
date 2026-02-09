package com.example.shipin.dto;

public class AdminUpdateVideoDTO {
    private Long id;
    private String title;
    private String description;
    private Long categoryId;
    private String coverUrl;
    private Integer status;
    private String teacherName;
    private String teacherAvatar;
    private String teacherIntro;
    private String tags;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Long getCategoryId() { return categoryId; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
    public String getCoverUrl() { return coverUrl; }
    public void setCoverUrl(String coverUrl) { this.coverUrl = coverUrl; }
    public Integer getStatus() { return status; }
    public void setStatus(Integer status) { this.status = status; }
    public String getTeacherName() { return teacherName; }
    public void setTeacherName(String teacherName) { this.teacherName = teacherName; }
    public String getTeacherAvatar() { return teacherAvatar; }
    public void setTeacherAvatar(String teacherAvatar) { this.teacherAvatar = teacherAvatar; }
    public String getTeacherIntro() { return teacherIntro; }
    public void setTeacherIntro(String teacherIntro) { this.teacherIntro = teacherIntro; }
    public String getTags() { return tags; }
    public void setTags(String tags) { this.tags = tags; }
}
