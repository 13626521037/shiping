package com.example.shipin.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.example.shipin.common.PageResult;
import com.example.shipin.dto.AdminLoginDTO;
import com.example.shipin.dto.AdminUpdateUserDTO;
import com.example.shipin.dto.AdminUpdateVideoDTO;
import com.example.shipin.entity.*;
import com.example.shipin.exception.BusinessException;
import com.example.shipin.mapper.*;
import com.example.shipin.utils.JwtUtils;
import com.example.shipin.vo.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AdminService {
    private static final Logger log = LoggerFactory.getLogger(AdminService.class);
    private final AdminMapper adminMapper;
    private final UserMapper userMapper;
    private final VideoMapper videoMapper;
    private final CommentMapper commentMapper;
    private final CategoryMapper categoryMapper;
    private final RoleMapper roleMapper;
    private final UserRoleMapper userRoleMapper;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;
    private final VideoService videoService;

    public AdminService(AdminMapper adminMapper, UserMapper userMapper, VideoMapper videoMapper,
                        CommentMapper commentMapper, CategoryMapper categoryMapper, RoleMapper roleMapper,
                        UserRoleMapper userRoleMapper, PasswordEncoder passwordEncoder, JwtUtils jwtUtils,
                        VideoService videoService) {
        this.adminMapper = adminMapper;
        this.userMapper = userMapper;
        this.videoMapper = videoMapper;
        this.commentMapper = commentMapper;
        this.categoryMapper = categoryMapper;
        this.roleMapper = roleMapper;
        this.userRoleMapper = userRoleMapper;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtils = jwtUtils;
        this.videoService = videoService;
    }

    public AdminLoginVO login(AdminLoginDTO dto) {
        // 从 sys_user 表查找用户
        User user = userMapper.selectOne(new LambdaQueryWrapper<User>()
            .eq(User::getUsername, dto.getUsername()));
        
        if (user != null) {
            // 验证密码
            if (!passwordEncoder.matches(dto.getPassword(), user.getPassword()))
                throw new BusinessException("用户名或密码错误");
            if (user.getStatus() != 1) throw new BusinessException("账号已被禁用");
            
            // 检查用户是否拥有管理员角色
            List<UserRole> userRoles = userRoleMapper.selectList(
                new LambdaQueryWrapper<UserRole>().eq(UserRole::getUserId, user.getId()));
            
            boolean hasAdminRole = false;
            for (UserRole ur : userRoles) {
                Role role = roleMapper.selectById(ur.getRoleId());
                if (role != null && role.getIsAdmin() != null && role.getIsAdmin() == 1) {
                    hasAdminRole = true;
                    break;
                }
            }
            
            if (!hasAdminRole) {
                throw new BusinessException("该账号没有管理员权限");
            }
            
            // 登录成功
            AdminLoginVO vo = new AdminLoginVO();
            vo.setToken(jwtUtils.generateToken(user.getId()));
            AdminVO adminVO = new AdminVO();
            adminVO.setId(user.getId());
            adminVO.setUsername(user.getUsername());
            adminVO.setNickname(user.getNickname());
            adminVO.setStatus(user.getStatus());
            adminVO.setCreateTime(user.getCreateTime());
            vo.setAdmin(adminVO);
            return vo;
        }
        
        // 兼容旧的 admin 表登录
        Admin admin = adminMapper.selectOne(new LambdaQueryWrapper<Admin>().eq(Admin::getUsername, dto.getUsername()));
        if (admin == null || !passwordEncoder.matches(dto.getPassword(), admin.getPassword()))
            throw new BusinessException("用户名或密码错误");
        if (admin.getStatus() != 1) throw new BusinessException("账号已被禁用");
        AdminLoginVO vo = new AdminLoginVO();
        vo.setToken(jwtUtils.generateToken(admin.getId()));
        AdminVO adminVO = new AdminVO();
        BeanUtils.copyProperties(admin, adminVO);
        vo.setAdmin(adminVO);
        return vo;
    }

    // 管理员管理
    public List<AdminVO> getAdminList() {
        List<Admin> admins = adminMapper.selectList(new LambdaQueryWrapper<Admin>().orderByAsc(Admin::getId));
        return admins.stream().map(a -> {
            AdminVO vo = new AdminVO();
            BeanUtils.copyProperties(a, vo);
            return vo;
        }).collect(Collectors.toList());
    }

    public void addAdmin(String username, String password, String nickname) {
        Admin existing = adminMapper.selectOne(new LambdaQueryWrapper<Admin>().eq(Admin::getUsername, username));
        if (existing != null) throw new BusinessException("用户名已存在");
        Admin admin = new Admin();
        admin.setUsername(username);
        admin.setPassword(passwordEncoder.encode(password));
        admin.setNickname(nickname);
        admin.setStatus(1);
        admin.setCreateTime(LocalDateTime.now());
        adminMapper.insert(admin);
    }

    public void updateAdmin(Map<String, Object> params) {
        Long id = Long.valueOf(params.get("id").toString());
        Admin admin = adminMapper.selectById(id);
        if (admin == null) throw new BusinessException("管理员不存在");
        if (params.get("nickname") != null) admin.setNickname((String) params.get("nickname"));
        if (params.get("status") != null) admin.setStatus(((Number) params.get("status")).intValue());
        if (params.get("password") != null && !((String) params.get("password")).isEmpty()) {
            admin.setPassword(passwordEncoder.encode((String) params.get("password")));
        }
        adminMapper.updateById(admin);
    }

    public void deleteAdmin(Long adminId) {
        if (adminId == 1) throw new BusinessException("不能删除超级管理员");
        adminMapper.deleteById(adminId);
    }

    public DashboardVO getDashboard() {
        DashboardVO vo = new DashboardVO();
        vo.setUserCount(userMapper.selectCount(null));
        vo.setVideoCount(videoMapper.selectCount(null));
        vo.setCommentCount(commentMapper.selectCount(null));
        LocalDateTime todayStart = LocalDate.now().atStartOfDay();
        vo.setTodayUserCount(userMapper.selectCount(new LambdaQueryWrapper<User>().ge(User::getCreateTime, todayStart)));
        vo.setTodayVideoCount(videoMapper.selectCount(new LambdaQueryWrapper<Video>().ge(Video::getCreateTime, todayStart)));
        return vo;
    }

    // 用户管理
    public PageResult<UserVO> getUserList(Integer pageNum, Integer pageSize, String keyword, Integer status) {
        Page<User> page = new Page<>(pageNum, pageSize);
        LambdaQueryWrapper<User> wrapper = new LambdaQueryWrapper<User>()
            .like(keyword != null && !keyword.isEmpty(), User::getNickname, keyword)
            .eq(status != null, User::getStatus, status)
            .orderByDesc(User::getCreateTime);
        Page<User> result = userMapper.selectPage(page, wrapper);
        List<UserVO> voList = result.getRecords().stream().map(u -> {
            UserVO vo = new UserVO();
            BeanUtils.copyProperties(u, vo);
            // 填充用户的所有角色名称
            List<UserRole> userRoles = userRoleMapper.selectList(
                new LambdaQueryWrapper<UserRole>().eq(UserRole::getUserId, u.getId()));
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
            return vo;
        }).collect(Collectors.toList());
        return PageResult.of(result.getTotal(), voList);
    }

    public void updateUserStatus(Long userId, Integer status) {
        User user = userMapper.selectById(userId);
        if (user == null) throw new BusinessException("用户不存在");
        user.setStatus(status);
        userMapper.updateById(user);
    }

    public void addUser(Map<String, Object> params) {
        String username = (String) params.get("username");
        String password = (String) params.get("password");
        String nickname = (String) params.get("nickname");
        
        // 检查用户名是否已存在
        User existing = userMapper.selectOne(new LambdaQueryWrapper<User>().eq(User::getUsername, username));
        if (existing != null) {
            throw new BusinessException("用户名已存在");
        }
        
        User user = new User();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(password));
        user.setNickname(nickname);
        user.setEmail((String) params.get("email"));
        user.setPhone((String) params.get("phone"));
        user.setGender(params.get("gender") != null ? ((Number) params.get("gender")).intValue() : 0);
        user.setStatus(params.get("status") != null ? ((Number) params.get("status")).intValue() : 1);
        user.setIsRestricted(1); // 管理员添加的用户默认为受限用户
        user.setCreateTime(LocalDateTime.now());
        userMapper.insert(user);
    }

    public void updateUser(AdminUpdateUserDTO dto) {
        User user = userMapper.selectById(dto.getId());
        if (user == null) throw new BusinessException("用户不存在");
        if (dto.getNickname() != null) user.setNickname(dto.getNickname());
        if (dto.getAvatar() != null) user.setAvatar(dto.getAvatar());
        if (dto.getEmail() != null) user.setEmail(dto.getEmail());
        if (dto.getPhone() != null) user.setPhone(dto.getPhone());
        if (dto.getGender() != null) user.setGender(dto.getGender());
        if (dto.getSignature() != null) user.setSignature(dto.getSignature());
        if (dto.getStatus() != null) user.setStatus(dto.getStatus());
        if (dto.getPassword() != null && !dto.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(dto.getPassword()));
        }
        userMapper.updateById(user);
    }

    public void deleteUser(Long userId) {
        userMapper.deleteById(userId);
    }

    // 视频管理
    public PageResult<VideoVO> getVideoList(Integer pageNum, Integer pageSize, String keyword, Integer status, Long categoryId, Integer visibilityMode, String tag) {
        Page<Video> page = new Page<>(pageNum, pageSize);
        LambdaQueryWrapper<Video> wrapper = new LambdaQueryWrapper<Video>()
            .like(keyword != null && !keyword.isEmpty(), Video::getTitle, keyword)
            .eq(status != null, Video::getStatus, status)
            .eq(visibilityMode != null, Video::getVisibilityMode, visibilityMode)
            .orderByDesc(Video::getCreateTime);
        
        // 按分类筛选：支持从category_id或tags字段中查找
        if (categoryId != null) {
            // 获取分类名称
            Category category = categoryMapper.selectById(categoryId);
            if (category != null) {
                String categoryName = category.getName();
                log.info("管理后台按分类筛选: categoryId={}, categoryName={}", categoryId, categoryName);
                // 匹配category_id或tags字段包含该分类名称（精确匹配）
                // tags格式: "人事专员+人力资源规划" 或 "人事专员"
                wrapper.and(w -> w
                    .eq(Video::getCategoryId, categoryId)
                    .or()
                    .apply("FIND_IN_SET({0}, REPLACE(tags, '+', ',')) > 0", categoryName)
                );
            } else {
                log.warn("分类不存在: categoryId={}", categoryId);
                // 如果分类不存在，只按category_id查询
                wrapper.eq(Video::getCategoryId, categoryId);
            }
        }
        
        // 按岗位标签筛选
        if (tag != null && !tag.isEmpty()) {
            // 支持多个标签OR查询,用|分隔
            if (tag.contains("|")) {
                String[] tags = tag.split("\\|");
                wrapper.and(w -> {
                    for (int i = 0; i < tags.length; i++) {
                        if (i == 0) {
                            w.apply("FIND_IN_SET({0}, REPLACE(tags, '+', ',')) > 0", tags[i]);
                        } else {
                            w.or().apply("FIND_IN_SET({0}, REPLACE(tags, '+', ',')) > 0", tags[i]);
                        }
                    }
                });
            } else {
                // 单个标签查询
                wrapper.and(w -> w
                    .apply("FIND_IN_SET({0}, REPLACE(tags, '+', ',')) > 0", tag)
                );
            }
        }
        
        Page<Video> result = videoMapper.selectPage(page, wrapper);
        List<VideoVO> voList = result.getRecords().stream().map(v -> {
            VideoVO vo = new VideoVO();
            BeanUtils.copyProperties(v, vo);

            // 方案一：数据库存本地路径，这里返回给前端前需要转换成可访问URL
            vo.setCoverUrl(videoService.toPlayableVideoUrl(vo.getCoverUrl()));
            vo.setVideoUrl(videoService.toPlayableVideoUrl(vo.getVideoUrl()));
            vo.setPptUrl(videoService.toPlayableVideoUrl(vo.getPptUrl()));

            User user = userMapper.selectById(v.getUserId());
            if (user != null) { vo.setUserNickname(user.getNickname()); vo.setUserAvatar(user.getAvatar()); }
            Category cat = categoryMapper.selectById(v.getCategoryId());
            if (cat != null) vo.setCategoryName(cat.getName());
            return vo;
        }).collect(Collectors.toList());
        return PageResult.of(result.getTotal(), voList);
    }

    public void updateVideoStatus(Long videoId, Integer status) {
        Video video = videoMapper.selectById(videoId);
        if (video == null) throw new BusinessException("视频不存在");
        video.setStatus(status);
        videoMapper.updateById(video);
    }

    public void updateVideo(AdminUpdateVideoDTO dto) {
        Video video = videoMapper.selectById(dto.getId());
        if (video == null) throw new BusinessException("视频不存在");
        if (dto.getTitle() != null) video.setTitle(dto.getTitle());
        if (dto.getDescription() != null) video.setDescription(dto.getDescription());
        if (dto.getCategoryId() != null) video.setCategoryId(dto.getCategoryId());
        if (dto.getCoverUrl() != null) video.setCoverUrl(dto.getCoverUrl());
        if (dto.getStatus() != null) video.setStatus(dto.getStatus());
        if (dto.getTeacherName() != null) video.setTeacherName(dto.getTeacherName());
        if (dto.getTeacherAvatar() != null) video.setTeacherAvatar(dto.getTeacherAvatar());
        if (dto.getTeacherIntro() != null) video.setTeacherIntro(dto.getTeacherIntro());
        // 处理 tags：空字符串也要更新（清空标签）
        if (dto.getTags() != null) {
            video.setTags(dto.getTags().isEmpty() ? null : dto.getTags());
        }
        videoMapper.updateById(video);
    }

    public void deleteVideo(Long videoId) {
        videoMapper.deleteById(videoId);
    }

    public void batchDeleteVideo(List<Long> videoIds) {
        videoMapper.deleteBatchIds(videoIds);
    }

    // 评论管理
    public PageResult<CommentVO> getCommentList(Integer pageNum, Integer pageSize, Long videoId) {
        Page<Comment> page = new Page<>(pageNum, pageSize);
        LambdaQueryWrapper<Comment> wrapper = new LambdaQueryWrapper<Comment>()
            .eq(videoId != null, Comment::getVideoId, videoId)
            .orderByDesc(Comment::getCreateTime);
        Page<Comment> result = commentMapper.selectPage(page, wrapper);
        List<CommentVO> voList = result.getRecords().stream().map(c -> {
            CommentVO vo = new CommentVO();
            vo.setId(c.getId());
            vo.setVideoId(c.getVideoId());
            vo.setUserId(c.getUserId());
            vo.setContent(c.getContent());
            vo.setCreateTime(c.getCreateTime());
            User user = userMapper.selectById(c.getUserId());
            if (user != null) { vo.setUserNickname(user.getNickname()); vo.setUserAvatar(user.getAvatar()); }
            return vo;
        }).collect(Collectors.toList());
        return PageResult.of(result.getTotal(), voList);
    }

    public void deleteComment(Long commentId) {
        Comment comment = commentMapper.selectById(commentId);
        if (comment != null) {
            commentMapper.deleteById(commentId);
            Video video = videoMapper.selectById(comment.getVideoId());
            if (video != null) {
                video.setCommentCount(Math.max(0, video.getCommentCount() - 1));
                videoMapper.updateById(video);
            }
        }
    }

    // 分类管理
    public List<Category> getCategoryList() {
        return categoryMapper.selectList(new LambdaQueryWrapper<Category>().orderByAsc(Category::getSort));
    }
    
    // 测试：获取所有分类（包括 parentId）
    public List<Map<String, Object>> getCategoryListDebug() {
        List<Category> categories = categoryMapper.selectList(new LambdaQueryWrapper<Category>().orderByAsc(Category::getSort));
        return categories.stream().map(cat -> {
            Map<String, Object> map = new HashMap<>();
            map.put("id", cat.getId());
            map.put("name", cat.getName());
            map.put("parentId", cat.getParentId());
            map.put("sort", cat.getSort());
            return map;
        }).collect(Collectors.toList());
    }

    public void addCategory(Category category) {
        category.setStatus(1);
        categoryMapper.insert(category);
    }

    public void updateCategory(Category category) {
        categoryMapper.updateById(category);
    }

    public void deleteCategory(Long categoryId) {
        categoryMapper.deleteById(categoryId);
    }

    public void batchDeleteCategory(List<Long> categoryIds) {
        categoryMapper.deleteBatchIds(categoryIds);
    }

    // 用户角色管理
    public List<Long> getUserRoles(Long userId) {
        List<UserRole> userRoles = userRoleMapper.selectList(
            new LambdaQueryWrapper<UserRole>().eq(UserRole::getUserId, userId));
        return userRoles.stream().map(UserRole::getRoleId).collect(Collectors.toList());
    }

    @Transactional
    public void setUserRoles(Long userId, List<Long> roleIds) {
        // 删除用户现有的所有角色
        userRoleMapper.delete(new LambdaQueryWrapper<UserRole>().eq(UserRole::getUserId, userId));
        
        // 添加新的角色
        if (roleIds != null && !roleIds.isEmpty()) {
            for (Long roleId : roleIds) {
                UserRole userRole = new UserRole();
                userRole.setUserId(userId);
                userRole.setRoleId(roleId);
                userRoleMapper.insert(userRole);
            }
        }
    }
}
