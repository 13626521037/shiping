package com.example.shipin.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class DanmakuDTO {
    @NotNull(message = "视频ID不能为空")
    private Long videoId;
    @NotBlank(message = "弹幕内容不能为空")
    private String content;
    @NotNull(message = "时间点不能为空")
    private Double time;
    private Integer type = 1;
    private String color = "#FFFFFF";
    private Integer fontSize = 25;

    public Long getVideoId() { return videoId; }
    public void setVideoId(Long videoId) { this.videoId = videoId; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public Double getTime() { return time; }
    public void setTime(Double time) { this.time = time; }
    public Integer getType() { return type; }
    public void setType(Integer type) { this.type = type; }
    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }
    public Integer getFontSize() { return fontSize; }
    public void setFontSize(Integer fontSize) { this.fontSize = fontSize; }
}
