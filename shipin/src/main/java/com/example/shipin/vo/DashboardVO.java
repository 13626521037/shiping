package com.example.shipin.vo;

public class DashboardVO {
    private Long userCount;
    private Long videoCount;
    private Long commentCount;
    private Long todayUserCount;
    private Long todayVideoCount;

    public Long getUserCount() { return userCount; }
    public void setUserCount(Long userCount) { this.userCount = userCount; }
    public Long getVideoCount() { return videoCount; }
    public void setVideoCount(Long videoCount) { this.videoCount = videoCount; }
    public Long getCommentCount() { return commentCount; }
    public void setCommentCount(Long commentCount) { this.commentCount = commentCount; }
    public Long getTodayUserCount() { return todayUserCount; }
    public void setTodayUserCount(Long todayUserCount) { this.todayUserCount = todayUserCount; }
    public Long getTodayVideoCount() { return todayVideoCount; }
    public void setTodayVideoCount(Long todayVideoCount) { this.todayVideoCount = todayVideoCount; }
}
