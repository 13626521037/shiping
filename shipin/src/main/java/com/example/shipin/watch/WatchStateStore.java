package com.example.shipin.watch;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.io.File;
import java.nio.file.Files;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Component
public class WatchStateStore {
    private final ObjectMapper objectMapper;
    private final File stateFile;

    private final Map<String, CourseFolderState> states = new LinkedHashMap<>();

    public WatchStateStore(ObjectMapper objectMapper,
                           @Value("${upload.path}") String uploadPath) {
        this.objectMapper = objectMapper;
        this.stateFile = new File(uploadPath, "watch-state.json");
        load();
    }

    public synchronized Map<String, CourseFolderState> snapshot() {
        return new LinkedHashMap<>(states);
    }

    public synchronized CourseFolderState get(String folderPath) {
        return states.get(folderPath);
    }

    public synchronized void put(CourseFolderState state) {
        states.put(state.getFolderPath(), state);
        save();
    }

    public synchronized List<CourseFolderState> listLatest(int limit) {
        List<CourseFolderState> all = new ArrayList<>(states.values());
        int from = Math.max(0, all.size() - limit);
        return all.subList(from, all.size());
    }

    public synchronized List<CourseFolderState> listPage(int page, int pageSize) {
        int p = Math.max(1, page);
        int ps = Math.max(1, pageSize);
        List<CourseFolderState> all = new ArrayList<>(states.values());
        Collections.reverse(all);
        int from = Math.max(0, (p - 1) * ps);
        int to = Math.min(all.size(), from + ps);
        if (from >= all.size()) return new ArrayList<>();
        return all.subList(from, to);
    }

    public synchronized void clearAll() {
        states.clear();
        save();
    }

    private void load() {
        try {
            if (!stateFile.exists()) return;
            byte[] bytes = Files.readAllBytes(stateFile.toPath());
            if (bytes.length == 0) return;
            Map<String, CourseFolderState> map = objectMapper.readValue(bytes, new TypeReference<Map<String, CourseFolderState>>() {});
            states.clear();
            if (map != null) states.putAll(map);
        } catch (Exception ignored) {
        }
    }

    private void save() {
        try {
            File parent = stateFile.getParentFile();
            if (parent != null && !parent.exists()) parent.mkdirs();
            objectMapper.writerWithDefaultPrettyPrinter().writeValue(stateFile, states);
        } catch (Exception ignored) {
        }
    }
}
