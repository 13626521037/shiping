package com.example.shipin.watch;

public class CourseFolderState {
    public enum Status {
        PENDING,
        PROCESSING,
        DONE,
        FAILED,
        SKIPPED
    }

    private String folderPath;
    private Status status;
    private long firstSeenAt;
    private long lastSeenAt;
    private long stableSince;
    private String lastError;
    private CourseFolderSnapshot lastSnapshot;
    private Long videoId;

    public String getFolderPath() { return folderPath; }
    public void setFolderPath(String folderPath) { this.folderPath = folderPath; }

    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }

    public long getFirstSeenAt() { return firstSeenAt; }
    public void setFirstSeenAt(long firstSeenAt) { this.firstSeenAt = firstSeenAt; }

    public long getLastSeenAt() { return lastSeenAt; }
    public void setLastSeenAt(long lastSeenAt) { this.lastSeenAt = lastSeenAt; }

    public long getStableSince() { return stableSince; }
    public void setStableSince(long stableSince) { this.stableSince = stableSince; }

    public String getLastError() { return lastError; }
    public void setLastError(String lastError) { this.lastError = lastError; }

    public CourseFolderSnapshot getLastSnapshot() { return lastSnapshot; }
    public void setLastSnapshot(CourseFolderSnapshot lastSnapshot) { this.lastSnapshot = lastSnapshot; }

    public Long getVideoId() { return videoId; }
    public void setVideoId(Long videoId) { this.videoId = videoId; }
}
