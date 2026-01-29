package com.example.shipin.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.example.shipin.entity.Role;
import com.example.shipin.entity.RoleVideoPermission;
import com.example.shipin.entity.Video;
import com.example.shipin.exception.BusinessException;
import com.example.shipin.mapper.RoleMapper;
import com.example.shipin.mapper.RoleVideoPermissionMapper;
import com.example.shipin.mapper.VideoMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RoleService {
    private final RoleMapper roleMapper;
    private final RoleVideoPermissionMapper roleVideoPermissionMapper;
    private final VideoMapper videoMapper;

    public RoleService(RoleMapper roleMapper, RoleVideoPermissionMapper roleVideoPermissionMapper, VideoMapper videoMapper) {
        this.roleMapper = roleMapper;
        this.roleVideoPermissionMapper = roleVideoPermissionMapper;
        this.videoMapper = videoMapper;
    }

    public List<Role> getAllRoles() {
        return roleMapper.selectList(new LambdaQueryWrapper<Role>().orderByAsc(Role::getId));
    }

    public Role getById(Long id) {
        return roleMapper.selectById(id);
    }

    @Transactional
    public void createRole(Role role) {
        roleMapper.insert(role);
    }

    @Transactional
    public void updateRole(Role role) {
        roleMapper.updateById(role);
    }

    @Transactional
    public void deleteRole(Long id) {
        roleMapper.deleteById(id);
        // 删除角色的所有视频权限
        roleVideoPermissionMapper.delete(new LambdaQueryWrapper<RoleVideoPermission>()
            .eq(RoleVideoPermission::getRoleId, id));
    }

    public List<Long> getRoleVideoIds(Long roleId) {
        // 检查角色是否是管理员角色
        Role role = roleMapper.selectById(roleId);
        if (role != null && role.getIsAdmin() != null && role.getIsAdmin() == 1) {
            // 管理员角色返回所有视频ID
            List<Video> allVideos = videoMapper.selectList(
                new LambdaQueryWrapper<Video>().eq(Video::getStatus, 1));
            return allVideos.stream().map(Video::getId).collect(Collectors.toList());
        }
        
        // 普通角色返回配置的视频ID
        return roleVideoPermissionMapper.getVideoIdsByRoleId(roleId);
    }

    @Transactional
    public void addRoleVideos(Long roleId, List<Long> videoIds) {
        for (Long videoId : videoIds) {
            // 检查是否已存在
            Long count = roleVideoPermissionMapper.selectCount(new LambdaQueryWrapper<RoleVideoPermission>()
                .eq(RoleVideoPermission::getRoleId, roleId)
                .eq(RoleVideoPermission::getVideoId, videoId));
            if (count == 0) {
                RoleVideoPermission permission = new RoleVideoPermission();
                permission.setRoleId(roleId);
                permission.setVideoId(videoId);
                roleVideoPermissionMapper.insert(permission);
            }
        }
    }

    @Transactional
    public void removeRoleVideo(Long roleId, Long videoId) {
        roleVideoPermissionMapper.delete(new LambdaQueryWrapper<RoleVideoPermission>()
            .eq(RoleVideoPermission::getRoleId, roleId)
            .eq(RoleVideoPermission::getVideoId, videoId));
    }

    @Transactional
    public void batchRemoveRoleVideos(Long roleId, List<Long> videoIds) {
        roleVideoPermissionMapper.delete(new LambdaQueryWrapper<RoleVideoPermission>()
            .eq(RoleVideoPermission::getRoleId, roleId)
            .in(RoleVideoPermission::getVideoId, videoIds));
    }

    @Transactional
    public Long cloneRoleWithPermissions(Long sourceRoleId, String name, String description) {
        Role sourceRole = roleMapper.selectById(sourceRoleId);
        if (sourceRole == null) {
            throw new BusinessException("源角色不存在");
        }
        Role newRole = new Role();
        newRole.setName(name);
        newRole.setDescription(description);
        newRole.setIsAdmin(sourceRole.getIsAdmin());
        roleMapper.insert(newRole);

        if (sourceRole.getIsAdmin() == null || sourceRole.getIsAdmin() == 0) {
            List<Long> videoIds = roleVideoPermissionMapper.getVideoIdsByRoleId(sourceRoleId);
            if (videoIds != null && !videoIds.isEmpty()) {
                addRoleVideos(newRole.getId(), videoIds);
            }
        }
        return newRole.getId();
    }
}
