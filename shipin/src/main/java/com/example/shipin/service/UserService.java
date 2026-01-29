package com.example.shipin.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.example.shipin.dto.LoginDTO;
import com.example.shipin.dto.RegisterDTO;
import com.example.shipin.dto.UpdateUserDTO;
import com.example.shipin.entity.User;
import com.example.shipin.entity.UserFollow;
import com.example.shipin.entity.Video;
import com.example.shipin.entity.Role;
import com.example.shipin.entity.UserRole;
import com.example.shipin.exception.BusinessException;
import com.example.shipin.mapper.UserFollowMapper;
import com.example.shipin.mapper.UserMapper;
import com.example.shipin.mapper.VideoMapper;
import com.example.shipin.mapper.RoleMapper;
import com.example.shipin.mapper.UserRoleMapper;
import com.example.shipin.utils.JwtUtils;
import com.example.shipin.vo.LoginVO;
import com.example.shipin.vo.UserVO;
import org.springframework.beans.BeanUtils;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UserService {
    private final UserMapper userMapper;
    private final UserFollowMapper userFollowMapper;
    private final VideoMapper videoMapper;
    private final RoleMapper roleMapper;
    private final UserRoleMapper userRoleMapper;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    public UserService(UserMapper userMapper, UserFollowMapper userFollowMapper, VideoMapper videoMapper,
                       RoleMapper roleMapper, UserRoleMapper userRoleMapper, PasswordEncoder passwordEncoder, JwtUtils jwtUtils) {
        this.userMapper = userMapper;
        this.userFollowMapper = userFollowMapper;
        this.videoMapper = videoMapper;
        this.roleMapper = roleMapper;
        this.userRoleMapper = userRoleMapper;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtils = jwtUtils;
    }

    public void register(RegisterDTO dto) {
        Long count = userMapper.selectCount(new LambdaQueryWrapper<User>().eq(User::getUsername, dto.getUsername()));
        if (count > 0) throw new BusinessException("用户名已存在");
        User user = new User();
        user.setUsername(dto.getUsername());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setNickname(dto.getNickname());
        user.setAvatar(dto.getAvatar() != null && !dto.getAvatar().isEmpty() ? dto.getAvatar() : null);
        user.setStatus(1);
        // 新用户默认为受限用户
        user.setIsRestricted(1);
        userMapper.insert(user);
    }

    public LoginVO login(LoginDTO dto) {
        User user = userMapper.selectOne(new LambdaQueryWrapper<User>().eq(User::getUsername, dto.getUsername()));
        if (user == null || !passwordEncoder.matches(dto.getPassword(), user.getPassword()))
            throw new BusinessException("用户名或密码错误");
        if (user.getStatus() != 1) throw new BusinessException("账号已被禁用");
        LoginVO vo = new LoginVO();
        vo.setToken(jwtUtils.generateToken(user.getId()));
        vo.setUser(toUserVO(user, null));
        return vo;
    }

    public UserVO getUserInfo(Long userId, Long currentUserId) {
        User user = userMapper.selectById(userId);
        if (user == null) throw new BusinessException("用户不存在");
        return toUserVO(user, currentUserId);
    }

    public void updateUserInfo(Long userId, UpdateUserDTO dto) {
        User user = userMapper.selectById(userId);
        if (user == null) throw new BusinessException("用户不存在");
        if (dto.getNickname() != null) user.setNickname(dto.getNickname());
        if (dto.getAvatar() != null) user.setAvatar(dto.getAvatar());
        if (dto.getEmail() != null) user.setEmail(dto.getEmail());
        if (dto.getPhone() != null) user.setPhone(dto.getPhone());
        if (dto.getGender() != null) user.setGender(dto.getGender());
        if (dto.getSignature() != null) user.setSignature(dto.getSignature());
        userMapper.updateById(user);
    }

    public void updatePassword(Long userId, String oldPassword, String newPassword) {
        User user = userMapper.selectById(userId);
        if (user == null) throw new BusinessException("用户不存在");
        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            throw new BusinessException("原密码错误");
        }
        user.setPassword(passwordEncoder.encode(newPassword));
        userMapper.updateById(user);
    }

    public void follow(Long userId, Long followUserId) {
        if (userId.equals(followUserId)) throw new BusinessException("不能关注自己");
        Long count = userFollowMapper.selectCount(new LambdaQueryWrapper<UserFollow>()
            .eq(UserFollow::getUserId, userId).eq(UserFollow::getFollowUserId, followUserId));
        if (count > 0) throw new BusinessException("已关注该用户");
        UserFollow follow = new UserFollow();
        follow.setUserId(userId);
        follow.setFollowUserId(followUserId);
        userFollowMapper.insert(follow);
    }

    public void unfollow(Long userId, Long followUserId) {
        userFollowMapper.delete(new LambdaQueryWrapper<UserFollow>()
            .eq(UserFollow::getUserId, userId).eq(UserFollow::getFollowUserId, followUserId));
    }

    private UserVO toUserVO(User user, Long currentUserId) {
        UserVO vo = new UserVO();
        BeanUtils.copyProperties(user, vo);
        // 获取用户的所有角色名称
        List<UserRole> userRoles = userRoleMapper.selectList(
            new LambdaQueryWrapper<UserRole>().eq(UserRole::getUserId, user.getId()));
        if (!userRoles.isEmpty()) {
            List<String> roleNames = new java.util.ArrayList<>();
            for (UserRole ur : userRoles) {
                Role role = roleMapper.selectById(ur.getRoleId());
                if (role != null) {
                    roleNames.add(role.getName());
                }
            }
            vo.setRoleName(String.join(", ", roleNames));
        }
        vo.setFollowCount(userFollowMapper.selectCount(new LambdaQueryWrapper<UserFollow>().eq(UserFollow::getUserId, user.getId())));
        vo.setFansCount(userFollowMapper.selectCount(new LambdaQueryWrapper<UserFollow>().eq(UserFollow::getFollowUserId, user.getId())));
        vo.setVideoCount(videoMapper.selectCount(new LambdaQueryWrapper<Video>().eq(Video::getUserId, user.getId()).eq(Video::getStatus, 1)));
        if (currentUserId != null) {
            vo.setIsFollowed(userFollowMapper.selectCount(new LambdaQueryWrapper<UserFollow>()
                .eq(UserFollow::getUserId, currentUserId).eq(UserFollow::getFollowUserId, user.getId())) > 0);
        }
        return vo;
    }
}
