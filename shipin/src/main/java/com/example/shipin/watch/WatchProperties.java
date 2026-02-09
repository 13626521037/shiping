package com.example.shipin.watch;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@ConfigurationProperties(prefix = "watch")
public class WatchProperties {
    private boolean enabled;
    private String rootPath;
    private List<String> rootPaths;
    private long scanIntervalSeconds = 30;
    private long stableSeconds = 60;

    public boolean isEnabled() { return enabled; }
    public void setEnabled(boolean enabled) { this.enabled = enabled; }

    public String getRootPath() { return rootPath; }
    public void setRootPath(String rootPath) { this.rootPath = rootPath; }

    public List<String> getRootPaths() { return rootPaths; }
    public void setRootPaths(List<String> rootPaths) { this.rootPaths = rootPaths; }

    public long getScanIntervalSeconds() { return scanIntervalSeconds; }
    public void setScanIntervalSeconds(long scanIntervalSeconds) { this.scanIntervalSeconds = scanIntervalSeconds; }

    public long getStableSeconds() { return stableSeconds; }
    public void setStableSeconds(long stableSeconds) { this.stableSeconds = stableSeconds; }
}
