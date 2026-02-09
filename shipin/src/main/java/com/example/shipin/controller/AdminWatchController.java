package com.example.shipin.controller;

import com.example.shipin.common.Result;
import com.example.shipin.watch.WatchConfigStore;
import com.example.shipin.watch.WatchRuntimeConfigService;
import com.example.shipin.watch.WatchScannerService;
import com.example.shipin.watch.WatchStateStore;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@Tag(name = "监控导入")
@RestController
@RequestMapping("/api/admin/watch")
public class AdminWatchController {
    private final WatchRuntimeConfigService configService;
    private final WatchScannerService scannerService;
    private final WatchStateStore stateStore;

    public AdminWatchController(WatchRuntimeConfigService configService, WatchScannerService scannerService, WatchStateStore stateStore) {
        this.configService = configService;
        this.scannerService = scannerService;
        this.stateStore = stateStore;
    }

    @Operation(summary = "获取监控配置")
    @GetMapping("/config")
    public Result<WatchConfigStore.StoredConfig> getConfig() {
        return Result.success(configService.getConfig());
    }

    @Operation(summary = "更新监控配置")
    @PostMapping("/config")
    public Result<WatchConfigStore.StoredConfig> updateConfig(@RequestBody WatchConfigStore.StoredConfig config) {
        return Result.success(configService.update(config));
    }

    @Operation(summary = "获取监控状态")
    @GetMapping("/status")
    public Result<Map<String, Object>> status(
            @RequestParam(value = "page", required = false) Integer page,
            @RequestParam(value = "pageSize", required = false) Integer pageSize,
            @RequestParam(value = "limit", required = false, defaultValue = "200") Integer limit
    ) {
        if (page != null || pageSize != null) {
            int p = page == null ? 1 : page;
            int ps = pageSize == null ? 50 : pageSize;
            return Result.success(scannerService.getStatusPage(p, ps));
        }

        int l = limit == null ? 200 : limit;
        // limit<=0 代表请求全量（但仍会在服务端做高上限保护）
        if (l > 50000) l = 50000;
        return Result.success(scannerService.getStatus(l));
    }

    @Operation(summary = "立即触发一次扫描")
    @PostMapping("/scan")
    public Result<Void> scanNow() {
        scannerService.triggerScanNow();
        return Result.success();
    }

    @Operation(summary = "重试某个课程文件夹")
    @PostMapping("/retry")
    public Result<Void> retry(@RequestBody Map<String, String> body) {
        String path = body.get("path");
        if (path != null && !path.trim().isEmpty()) {
            scannerService.retryFolder(path.trim());
        }
        return Result.success();
    }

    @Operation(summary = "清空最近处理记录")
    @DeleteMapping("/state")
    public Result<Void> clearState() {
        stateStore.clearAll();
        return Result.success();
    }
}
