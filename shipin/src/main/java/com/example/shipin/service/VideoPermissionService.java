package com.example.shipin.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.example.shipin.entity.User;
import com.example.shipin.entity.UserVideoPermission;
import com.example.shipin.entity.Video;
import com.example.shipin.entity.UserRole;
import com.example.shipin.entity.Role;
import com.example.shipin.mapper.UserMapper;
import com.example.shipin.mapper.UserVideoPermissionMapper;
import com.example.shipin.mapper.VideoMapper;
import com.example.shipin.mapper.UserRoleMapper;
import com.example.shipin.mapper.RoleMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class VideoPermissionService {
    private final UserVideoPermissionMapper permissionMapper;
    private final VideoMapper videoMapper;
    private final UserMapper userMapper;
    private final UserRoleMapper userRoleMapper;
    private final RoleMapper roleMapper;

    public VideoPermissionService(UserVideoPermissionMapper permissionMapper, VideoMapper videoMapper, 
                                  UserMapper userMapper, UserRoleMapper userRoleMapper, RoleMapper roleMapper) {
        this.permissionMapper = permissionMapper;
        this.videoMapper = videoMapper;
        this.userMapper = userMapper;
        this.userRoleMapper = userRoleMapper;
        this.roleMapper = roleMapper;
    }
    
    /**
     * 检查用户是否拥有管理员角色
     */
    private boolean isUserAdmin(Long userId) {
        if (userId == null) return false;
        
        List<UserRole> userRoles = userRoleMapper.selectList(
            new LambdaQueryWrapper<UserRole>().eq(UserRole::getUserId, userId));
        
        for (UserRole ur : userRoles) {
            Role role = roleMapper.selectById(ur.getRoleId());
            if (role != null && role.getIsAdmin() != null && role.getIsAdmin() == 1) {
                return true;
            }
        }
        return false;
    }

    /**
     * 检查用户是否有权限观看视频
     */
    public boolean checkPermission(Long userId, Long videoId) {
        if (userId == null) return false;
        
        // 管理员角色自动拥有所有视频权限
        if (isUserAdmin(userId)) {
            return true;
        }
        
        Video video = videoMapper.selectById(videoId);
        if (video == null) return false;
        
        // 公开视频，所有人可看
        if (video.getNeedPermission() == null || video.getNeedPermission() == 0) {
            return true;
        }
        
        // 需要权限的视频，检查权限表
        Long count = permissionMapper.selectCount(new LambdaQueryWrapper<UserVideoPermission>()
            .eq(UserVideoPermission::getUserId, userId)
            .eq(UserVideoPermission::getVideoId, videoId));
        
        return count > 0;
    }

    /**
     * 检查用户是否可见视频（用于可见性控制）
     */
    public boolean checkVisibility(Long userId, Video video) {
        if (video == null) return false;
        
        // 管理员角色自动可见所有视频
        if (userId != null && isUserAdmin(userId)) {
            return true;
        }
        
        // visibility_mode=0 所有人可见
        if (video.getVisibilityMode() == null || video.getVisibilityMode() == 0) {
            return true;
        }
        
        // visibility_mode=1 只有授权用户可见
        if (userId == null) return false;
        
        Long count = permissionMapper.selectCount(new LambdaQueryWrapper<UserVideoPermission>()
            .eq(UserVideoPermission::getUserId, userId)
            .eq(UserVideoPermission::getVideoId, video.getId()));
        
        return count > 0;
    }

    /**
     * 获取用户有权限的视频ID列表
     */
    public List<Long> getUserVideoIds(Long userId) {
        if (userId == null) return List.of();
        
        List<UserVideoPermission> permissions = permissionMapper.selectList(
            new LambdaQueryWrapper<UserVideoPermission>()
                .eq(UserVideoPermission::getUserId, userId));
        
        return permissions.stream()
            .map(UserVideoPermission::getVideoId)
            .collect(Collectors.toList());
    }

    /**
     * 给用户授权视频（管理员操作）
     * 同时将用户标记为受限用户
     */
    @Transactional
    public void grantPermission(Long userId, List<Long> videoIds) {
        if (userId == null || videoIds == null || videoIds.isEmpty()) return;
        
        for (Long videoId : videoIds) {
            // 检查是否已存在
            Long count = permissionMapper.selectCount(new LambdaQueryWrapper<UserVideoPermission>()
                .eq(UserVideoPermission::getUserId, userId)
                .eq(UserVideoPermission::getVideoId, videoId));
            
            if (count == 0) {
                UserVideoPermission permission = new UserVideoPermission();
                permission.setUserId(userId);
                permission.setVideoId(videoId);
                permissionMapper.insert(permission);
            }
        }
        
        // 将用户标记为受限用户（使用LambdaUpdateWrapper）
        userMapper.update(null, new com.baomidou.mybatisplus.core.conditions.update.LambdaUpdateWrapper<User>()
            .eq(User::getId, userId)
            .set(User::getIsRestricted, 1));
        System.out.println("已将用户 " + userId + " 标记为受限用户");
    }

    /**
     * 删除用户的视频权限（管理员操作）
     * 如果用户没有任何可见视频了，自动改回普通用户
     */
    @Transactional
    public void revokePermission(Long userId, Long videoId) {
        permissionMapper.delete(new LambdaQueryWrapper<UserVideoPermission>()
            .eq(UserVideoPermission::getUserId, userId)
            .eq(UserVideoPermission::getVideoId, videoId));
        
        // 检查用户是否还有其他可见视频
        Long count = permissionMapper.selectCount(new LambdaQueryWrapper<UserVideoPermission>()
            .eq(UserVideoPermission::getUserId, userId));
        
        // 如果没有任何可见视频了，将用户改回普通用户
        if (count == 0) {
            userMapper.update(null, new com.baomidou.mybatisplus.core.conditions.update.LambdaUpdateWrapper<User>()
                .eq(User::getId, userId)
                .set(User::getIsRestricted, 0));
            System.out.println("用户 " + userId + " 已改回普通用户");
        }
    }

    /**
     * 设置用户的视频权限（覆盖式，管理员操作）
     */
    @Transactional
    public void setUserPermissions(Long userId, List<Long> videoIds) {
        // 先删除该用户所有权限
        permissionMapper.delete(new LambdaQueryWrapper<UserVideoPermission>()
            .eq(UserVideoPermission::getUserId, userId));
        
        // 再添加新权限
        if (videoIds != null && !videoIds.isEmpty()) {
            grantPermission(userId, videoIds);
        }
    }

    /**
     * 设置视频的权限状态（管理员操作）
     */
    public void setVideoPermission(Long videoId, Integer needPermission) {
        Video video = videoMapper.selectById(videoId);
        if (video != null) {
            video.setNeedPermission(needPermission);
            videoMapper.updateById(video);
        }
    }

    /**
     * 设置视频的可见性模式（管理员操作）
     */
    public void setVideoVisibility(Long videoId, Integer visibilityMode) {
        Video video = videoMapper.selectById(videoId);
        if (video != null) {
            video.setVisibilityMode(visibilityMode);
            videoMapper.updateById(video);
        }
    }

    /**
     * 获取有权限访问某视频的用户ID列表
     */
    public List<Long> getVideoUserIds(Long videoId) {
        List<UserVideoPermission> permissions = permissionMapper.selectList(
            new LambdaQueryWrapper<UserVideoPermission>()
                .eq(UserVideoPermission::getVideoId, videoId));
        
        return permissions.stream()
            .map(UserVideoPermission::getUserId)
            .collect(Collectors.toList());
    }
}
