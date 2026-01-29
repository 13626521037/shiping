package com.example.shipin.controller;

import com.example.shipin.common.Result;
import com.example.shipin.dto.RoleCloneDTO;
import com.example.shipin.entity.Role;
import com.example.shipin.service.RoleService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@Tag(name = "角色管理接口")
@RestController
@RequestMapping("/api/admin/role")
public class RoleController {
    private final RoleService roleService;

    public RoleController(RoleService roleService) {
        this.roleService = roleService;
    }

    @Operation(summary = "获取所有角色")
    @GetMapping("/list")
    public Result<List<Role>> getAllRoles() {
        return Result.success(roleService.getAllRoles());
    }

    @Operation(summary = "创建角色")
    @PostMapping("/create")
    public Result<Void> createRole(@RequestBody Role role) {
        roleService.createRole(role);
        return Result.success();
    }

    @Operation(summary = "复制角色并继承视频权限")
    @PostMapping("/clone")
    public Result<Long> cloneRole(@Valid @RequestBody RoleCloneDTO dto) {
        Long newRoleId = roleService.cloneRoleWithPermissions(dto.getSourceRoleId(), dto.getName(), dto.getDescription());
        return Result.success(newRoleId);
    }

    @Operation(summary = "更新角色")
    @PutMapping("/update")
    public Result<Void> updateRole(@RequestBody Role role) {
        roleService.updateRole(role);
        return Result.success();
    }

    @Operation(summary = "删除角色")
    @DeleteMapping("/{id}")
    public Result<Void> deleteRole(@PathVariable Long id) {
        roleService.deleteRole(id);
        return Result.success();
    }

    @Operation(summary = "获取角色的视频权限")
    @GetMapping("/{roleId}/videos")
    public Result<List<Long>> getRoleVideos(@PathVariable Long roleId) {
        return Result.success(roleService.getRoleVideoIds(roleId));
    }

    @Operation(summary = "为角色添加视频权限")
    @PostMapping("/{roleId}/videos")
    public Result<Void> addRoleVideos(@PathVariable Long roleId, @RequestBody List<Long> videoIds) {
        roleService.addRoleVideos(roleId, videoIds);
        return Result.success();
    }

    @Operation(summary = "删除角色的单个视频权限")
    @DeleteMapping("/{roleId}/videos/{videoId}")
    public Result<Void> removeRoleVideo(@PathVariable Long roleId, @PathVariable Long videoId) {
        roleService.removeRoleVideo(roleId, videoId);
        return Result.success();
    }

    @Operation(summary = "批量删除角色的视频权限")
    @DeleteMapping("/{roleId}/videos/batch")
    public Result<Void> batchRemoveRoleVideos(@PathVariable Long roleId, @RequestBody List<Long> videoIds) {
        roleService.batchRemoveRoleVideos(roleId, videoIds);
        return Result.success();
    }
}
