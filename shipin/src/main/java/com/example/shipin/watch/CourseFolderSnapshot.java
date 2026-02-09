package com.example.shipin.watch;

import java.util.Map;

public class CourseFolderSnapshot {
    private Map<String, Long> fileSizes;
    private boolean hasTempFiles;

    public Map<String, Long> getFileSizes() { return fileSizes; }
    public void setFileSizes(Map<String, Long> fileSizes) { this.fileSizes = fileSizes; }

    public boolean isHasTempFiles() { return hasTempFiles; }
    public void setHasTempFiles(boolean hasTempFiles) { this.hasTempFiles = hasTempFiles; }
}
