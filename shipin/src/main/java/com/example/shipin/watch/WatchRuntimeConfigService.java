package com.example.shipin.watch;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class WatchRuntimeConfigService {
    private final WatchProperties properties;
    private final WatchConfigStore configStore;

    private volatile WatchConfigStore.StoredConfig cached;

    public WatchRuntimeConfigService(WatchProperties properties, WatchConfigStore configStore) {
        this.properties = properties;
        this.configStore = configStore;
        this.cached = configStore.load();
    }

    public synchronized WatchConfigStore.StoredConfig getConfig() {
        WatchConfigStore.StoredConfig cfg = new WatchConfigStore.StoredConfig();
        cfg.setEnabled(resolveEnabled());
        cfg.setRootPaths(resolveRootPaths());
        cfg.setScanIntervalSeconds(resolveScanIntervalSeconds());
        cfg.setStableSeconds(resolveStableSeconds());
        return cfg;
    }

    public synchronized WatchConfigStore.StoredConfig update(WatchConfigStore.StoredConfig update) {
        WatchConfigStore.StoredConfig current = cached != null ? cached : new WatchConfigStore.StoredConfig();
        if (update != null) {
            current.setEnabled(update.isEnabled());
            if (update.getRootPaths() != null) {
                current.setRootPaths(normalizeRootPaths(update.getRootPaths()));
                current.setRootPath(null);
            } else if (update.getRootPath() != null) {
                List<String> list = new ArrayList<>();
                if (!update.getRootPath().trim().isEmpty()) list.add(update.getRootPath().trim());
                current.setRootPaths(list);
                current.setRootPath(update.getRootPath());
            }
            if (update.getScanIntervalSeconds() > 0) current.setScanIntervalSeconds(update.getScanIntervalSeconds());
            if (update.getStableSeconds() > 0) current.setStableSeconds(update.getStableSeconds());
        }
        configStore.save(current);
        cached = current;
        return getConfig();
    }

    private boolean resolveEnabled() {
        if (cached != null) return cached.isEnabled();
        return properties.isEnabled();
    }

    private List<String> resolveRootPaths() {
        if (cached != null) {
            List<String> fromList = normalizeRootPaths(cached.getRootPaths());
            if (!fromList.isEmpty()) return fromList;
            if (cached.getRootPath() != null && !cached.getRootPath().trim().isEmpty()) {
                List<String> list = new ArrayList<>();
                list.add(cached.getRootPath().trim());
                return list;
            }
        }

        List<String> fromPropList = normalizeRootPaths(properties.getRootPaths());
        if (!fromPropList.isEmpty()) return fromPropList;
        if (properties.getRootPath() != null && !properties.getRootPath().trim().isEmpty()) {
            List<String> list = new ArrayList<>();
            list.add(properties.getRootPath().trim());
            return list;
        }
        return new ArrayList<>();
    }

    private List<String> normalizeRootPaths(List<String> input) {
        List<String> out = new ArrayList<>();
        if (input == null) return out;
        for (String p : input) {
            if (p == null) continue;
            String t = p.trim();
            if (!t.isEmpty() && !out.contains(t)) out.add(t);
        }
        return out;
    }

    private long resolveScanIntervalSeconds() {
        if (cached != null && cached.getScanIntervalSeconds() > 0) return cached.getScanIntervalSeconds();
        return properties.getScanIntervalSeconds();
    }

    private long resolveStableSeconds() {
        if (cached != null && cached.getStableSeconds() > 0) return cached.getStableSeconds();
        return properties.getStableSeconds();
    }
}
