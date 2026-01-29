package com.example.shipin.vo;

public class EpisodeVO {
    private Long id;
    private Integer episodeNum;
    private String title;
    private String videoUrl;
    private Long duration;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Integer getEpisodeNum() { return episodeNum; }
    public void setEpisodeNum(Integer episodeNum) { this.episodeNum = episodeNum; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getVideoUrl() { return videoUrl; }
    public void setVideoUrl(String videoUrl) { this.videoUrl = videoUrl; }
    public Long getDuration() { return duration; }
    public void setDuration(Long duration) { this.duration = duration; }
}
