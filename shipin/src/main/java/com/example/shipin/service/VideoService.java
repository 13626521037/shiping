package com.example.shipin.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.example.shipin.common.PageResult;
import com.example.shipin.dto.VideoUploadDTO;
import com.example.shipin.entity.*;
import com.example.shipin.exception.BusinessException;
import com.example.shipin.mapper.*;
import com.example.shipin.vo.EpisodeVO;
import com.example.shipin.vo.VideoVO;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class VideoService {
    private final VideoMapper videoMapper;
    private final UserMapper userMapper;
    private final CategoryMapper categoryMapper;
    private final VideoLikeMapper videoLikeMapper;
    private final VideoCollectMapper videoCollectMapper;
    private final VideoEpisodeMapper videoEpisodeMapper;
    private final VideoPermissionService permissionService;
    private final UserRoleMapper userRoleMapper;
    private final RoleMapper roleMapper;

    public VideoService(VideoMapper videoMapper, UserMapper userMapper, CategoryMapper categoryMapper,
                        VideoLikeMapper videoLikeMapper, VideoCollectMapper videoCollectMapper,
                        VideoEpisodeMapper videoEpisodeMapper, VideoPermissionService permissionService,
                        UserRoleMapper userRoleMapper, RoleMapper roleMapper) {
        this.videoMapper = videoMapper;
        this.userMapper = userMapper;
        this.categoryMapper = categoryMapper;
        this.videoLikeMapper = videoLikeMapper;
        this.videoCollectMapper = videoCollectMapper;
        this.videoEpisodeMapper = videoEpisodeMapper;
        this.permissionService = permissionService;
        this.userRoleMapper = userRoleMapper;
        this.roleMapper = roleMapper;
    }

    @Transactional
    public Long upload(VideoUploadDTO dto, Long userId) {
        Video video = new Video();
        // 如果userId为null（管理员上传），使用0作为系统用户ID
        video.setUserId(userId != null ? userId : 0L);
        video.setTitle(dto.getTitle());
        video.setDescription(dto.getDescription());
        video.setCategoryId(dto.getCategoryId());
        video.setCoverUrl(dto.getCoverUrl());
        video.setVideoUrl(dto.getVideoUrl());
        video.setPptUrl(dto.getPptUrl());
        video.setDuration(dto.getDuration());
        video.setIsSeries(dto.getIsSeries() != null ? dto.getIsSeries() : 0);
        video.setEpisodeCount(dto.getEpisodes() != null ? dto.getEpisodes().size() : 1);
        // 新增字段
        video.setTeacherName(dto.getTeacherName());
        video.setTeacherAvatar(dto.getTeacherAvatar());
        video.setTeacherIntro(dto.getTeacherIntro());
        video.setCourseIntro(dto.getCourseIntro());
        video.setCourseOutline(dto.getCourseOutline());
        video.setTags(dto.getTags());
        // 统计字段
        video.setViewCount(0L);
        video.setLikeCount(0L);
        video.setCoinCount(0L);
        video.setCollectCount(0L);
        video.setShareCount(0L);
        video.setCommentCount(0L);
        video.setDanmakuCount(0L);
        video.setStatus(1);
        videoMapper.insert(video);

        // 保存剧集信息
        if (dto.getIsSeries() != null && dto.getIsSeries() == 1 && dto.getEpisodes() != null) {
            for (VideoUploadDTO.EpisodeDTO ep : dto.getEpisodes()) {
                VideoEpisode episode = new VideoEpisode();
                episode.setVideoId(video.getId());
                episode.setEpisodeNum(ep.getEpisodeNum());
                episode.setTitle(ep.getTitle());
                episode.setVideoUrl(ep.getVideoUrl());
                episode.setDuration(ep.getDuration() != null ? ep.getDuration() : 0L);
                videoEpisodeMapper.insert(episode);
            }
        }
        
        // 返回生成的视频ID
        return video.getId();
    }

    public PageResult<VideoVO> list(Integer pageNum, Integer pageSize, Long categoryId, String tag, String orderBy, Long currentUserId) {
        Page<Video> page = new Page<>(pageNum, pageSize);
        LambdaQueryWrapper<Video> wrapper = new LambdaQueryWrapper<Video>()
            .eq(Video::getStatus, 1)
            .eq(categoryId != null, Video::getCategoryId, categoryId);
        
        // 可见性过滤
        applyVisibilityFilter(wrapper, currentUserId);
        
        // 按岗位标签筛选（精确匹配标签）
        // tags字段格式: "经理+财务总监" 或 "总监"
        // 需要精确匹配完整标签，避免"总监"匹配到"财务总监"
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
        
        if ("hot".equals(orderBy)) wrapper.orderByDesc(Video::getViewCount);
        else if ("like".equals(orderBy)) wrapper.orderByDesc(Video::getLikeCount);
        else wrapper.orderByDesc(Video::getCreateTime);
        Page<Video> result = videoMapper.selectPage(page, wrapper);
        List<VideoVO> voList = result.getRecords().stream().map(v -> toVideoVO(v, currentUserId, false)).collect(Collectors.toList());
        return PageResult.of(result.getTotal(), voList);
    }

    public VideoVO detail(Long id, Long currentUserId, Integer episode) {
        Video video = videoMapper.selectById(id);
        if (video == null || video.getStatus() != 1) throw new BusinessException("视频不存在");
        
        // 检查可见性（不可见返回404而不是403，避免泄露视频存在性）
        if (!permissionService.checkVisibility(currentUserId, video)) {
            throw new BusinessException("视频不存在");
        }
        
        // 检查权限
        if (video.getNeedPermission() != null && video.getNeedPermission() == 1) {
            if (currentUserId == null || !permissionService.checkPermission(currentUserId, id)) {
                throw new BusinessException("您没有权限观看此视频");
            }
        }
        
        video.setViewCount(video.getViewCount() + 1);
        videoMapper.updateById(video);
        VideoVO vo = toVideoVO(video, currentUserId, true);
        // 设置当前集数
        if (video.getIsSeries() != null && video.getIsSeries() == 1) {
            vo.setCurrentEpisode(episode != null ? episode : 1);
            // 设置当前播放的视频URL
            if (vo.getEpisodes() != null && !vo.getEpisodes().isEmpty()) {
                int ep = vo.getCurrentEpisode();
                vo.getEpisodes().stream()
                    .filter(e -> e.getEpisodeNum().equals(ep))
                    .findFirst()
                    .ifPresent(e -> {
                        if (e.getVideoUrl() != null && !e.getVideoUrl().isEmpty()) {
                            vo.setVideoUrl(e.getVideoUrl());
                        }
                    });
            }
        }
        // 确保 videoUrl 不为空，如果为空则使用第一集或原始视频URL
        if (vo.getVideoUrl() == null || vo.getVideoUrl().isEmpty()) {
            if (vo.getEpisodes() != null && !vo.getEpisodes().isEmpty()) {
                // 尝试使用第一集的URL
                vo.getEpisodes().stream()
                    .filter(e -> e.getVideoUrl() != null && !e.getVideoUrl().isEmpty())
                    .findFirst()
                    .ifPresent(e -> vo.setVideoUrl(e.getVideoUrl()));
            }
            // 如果还是空，使用原始视频URL
            if ((vo.getVideoUrl() == null || vo.getVideoUrl().isEmpty()) && video.getVideoUrl() != null) {
                vo.setVideoUrl(video.getVideoUrl());
            }
        }
        return vo;
    }

    public PageResult<VideoVO> search(String keyword, Integer pageNum, Integer pageSize, Long currentUserId) {
        Page<Video> page = new Page<>(pageNum, pageSize);
        LambdaQueryWrapper<Video> wrapper = new LambdaQueryWrapper<Video>()
            .eq(Video::getStatus, 1)
            .and(w -> w
                .like(Video::getTitle, keyword)
                .or()
                .like(Video::getDescription, keyword)
                .or()
                .like(Video::getTeacherName, keyword)
                .or()
                .like(Video::getTags, keyword)
            )
            .orderByDesc(Video::getViewCount);
        
        // 可见性过滤(与list方法使用相同的逻辑)
        applyVisibilityFilter(wrapper, currentUserId);
        
        Page<Video> result = videoMapper.selectPage(page, wrapper);
        List<VideoVO> voList = result.getRecords().stream().map(v -> toVideoVO(v, currentUserId, false)).collect(Collectors.toList());
        return PageResult.of(result.getTotal(), voList);
    }

    @Transactional
    public void like(Long videoId, Long userId) {
        Long count = videoLikeMapper.selectCount(new LambdaQueryWrapper<VideoLike>()
            .eq(VideoLike::getVideoId, videoId).eq(VideoLike::getUserId, userId));
        Video video = videoMapper.selectById(videoId);
        if (video == null) throw new BusinessException("视频不存在");
        if (count > 0) {
            videoLikeMapper.delete(new LambdaQueryWrapper<VideoLike>()
                .eq(VideoLike::getVideoId, videoId).eq(VideoLike::getUserId, userId));
            video.setLikeCount(Math.max(0, video.getLikeCount() - 1));
        } else {
            VideoLike like = new VideoLike();
            like.setVideoId(videoId);
            like.setUserId(userId);
            videoLikeMapper.insert(like);
            video.setLikeCount(video.getLikeCount() + 1);
        }
        videoMapper.updateById(video);
    }

    @Transactional
    public void collect(Long videoId, Long userId, Long favoriteId) {
        Long count = videoCollectMapper.selectCount(new LambdaQueryWrapper<VideoCollect>()
            .eq(VideoCollect::getVideoId, videoId).eq(VideoCollect::getUserId, userId));
        Video video = videoMapper.selectById(videoId);
        if (video == null) throw new BusinessException("视频不存在");
        if (count > 0) {
            videoCollectMapper.delete(new LambdaQueryWrapper<VideoCollect>()
                .eq(VideoCollect::getVideoId, videoId).eq(VideoCollect::getUserId, userId));
            video.setCollectCount(Math.max(0, video.getCollectCount() - 1));
        } else {
            VideoCollect collect = new VideoCollect();
            collect.setVideoId(videoId);
            collect.setUserId(userId);
            collect.setFavoriteId(favoriteId);
            videoCollectMapper.insert(collect);
            video.setCollectCount(video.getCollectCount() + 1);
        }
        videoMapper.updateById(video);
    }

    public PageResult<VideoVO> getUserVideos(Long userId, Integer pageNum, Integer pageSize) {
        Page<Video> page = new Page<>(pageNum, pageSize);
        Page<Video> result = videoMapper.selectPage(page, new LambdaQueryWrapper<Video>()
            .eq(Video::getUserId, userId).eq(Video::getStatus, 1).orderByDesc(Video::getCreateTime));
        List<VideoVO> voList = result.getRecords().stream().map(v -> toVideoVO(v, null, false)).collect(Collectors.toList());
        return PageResult.of(result.getTotal(), voList);
    }

    private VideoVO toVideoVO(Video video, Long currentUserId, boolean loadEpisodes) {
        VideoVO vo = new VideoVO();
        BeanUtils.copyProperties(video, vo);
        User user = userMapper.selectById(video.getUserId());
        if (user != null) { vo.setUserNickname(user.getNickname()); vo.setUserAvatar(user.getAvatar()); }
        Category category = categoryMapper.selectById(video.getCategoryId());
        if (category != null) vo.setCategoryName(category.getName());
        if (currentUserId != null) {
            vo.setIsLiked(videoLikeMapper.selectCount(new LambdaQueryWrapper<VideoLike>()
                .eq(VideoLike::getVideoId, video.getId()).eq(VideoLike::getUserId, currentUserId)) > 0);
            vo.setIsCollected(videoCollectMapper.selectCount(new LambdaQueryWrapper<VideoCollect>()
                .eq(VideoCollect::getVideoId, video.getId()).eq(VideoCollect::getUserId, currentUserId)) > 0);
            // 设置权限状态
            vo.setHasPermission(permissionService.checkPermission(currentUserId, video.getId()));
        } else {
            // 未登录用户，公开视频有权限，需要权限的视频无权限
            vo.setHasPermission(video.getNeedPermission() == null || video.getNeedPermission() == 0);
        }
        // 加载剧集列表
        if (loadEpisodes && video.getIsSeries() != null && video.getIsSeries() == 1) {
            List<VideoEpisode> episodes = videoEpisodeMapper.selectList(
                new LambdaQueryWrapper<VideoEpisode>()
                    .eq(VideoEpisode::getVideoId, video.getId())
                    .orderByAsc(VideoEpisode::getEpisodeNum));
            vo.setEpisodes(episodes.stream().map(e -> {
                EpisodeVO ev = new EpisodeVO();
                ev.setId(e.getId());
                ev.setEpisodeNum(e.getEpisodeNum());
                ev.setTitle(e.getTitle());
                ev.setVideoUrl(e.getVideoUrl());
                ev.setDuration(e.getDuration());
                return ev;
            }).collect(Collectors.toList()));
        }
        return vo;
    }

    /**
     * 应用可见性过滤
     * 新规则(支持角色权限):
     * 1. 如果用户未登录,不显示任何视频
     * 2. 如果用户已登录:
     *    - 管理员角色: 可以看到所有视频
     *    - 受限用户(is_restricted=1): 只能看到用户个人授权的视频 + 角色授权的视频
     *    - 普通用户(is_restricted=0): 可以看到所有公开视频 + 用户个人授权的视频 + 角色授权的视频
     */
    private void applyVisibilityFilter(LambdaQueryWrapper<Video> wrapper, Long currentUserId) {
        if (currentUserId == null) {
            // 未登录用户不能看到任何视频
            wrapper.eq(Video::getId, -1L);
        } else {
            // 已登录用户,获取用户信息
            User user = userMapper.selectById(currentUserId);
            if (user == null) {
                wrapper.eq(Video::getId, -1L);
                return;
            }
            
            // 检查用户是否拥有管理员角色
            boolean isAdmin = false;
            List<UserRole> userRoles = userRoleMapper.selectList(
                new LambdaQueryWrapper<UserRole>().eq(UserRole::getUserId, currentUserId));
            for (UserRole ur : userRoles) {
                Role role = roleMapper.selectById(ur.getRoleId());
                if (role != null && role.getIsAdmin() != null && role.getIsAdmin() == 1) {
                    isAdmin = true;
                    break;
                }
            }
            
            // 管理员角色可以看到所有视频，不需要任何过滤
            if (isAdmin) {
                return;
            }
            
            // 获取用户个人授权的视频ID
            List<Long> userVideoIds = videoMapper.getAuthorizedVideoIds(currentUserId);
            
            // 获取用户所有角色授权的视频ID
            List<Long> roleVideoIds = new java.util.ArrayList<>();
            for (UserRole ur : userRoles) {
                List<Long> roleVids = videoMapper.getAuthorizedVideoIdsByRole(ur.getRoleId());
                if (roleVids != null) {
                    roleVideoIds.addAll(roleVids);
                }
            }
            
            // 合并用户个人权限和所有角色权限
            List<Long> tempVideoIds = new java.util.ArrayList<>();
            if (userVideoIds != null) tempVideoIds.addAll(userVideoIds);
            if (!roleVideoIds.isEmpty()) tempVideoIds.addAll(roleVideoIds);
            // 去重
            final List<Long> authorizedVideoIds = tempVideoIds.stream().distinct().collect(Collectors.toList());
            
            if (user.getIsRestricted() != null && user.getIsRestricted() == 1) {
                // 受限用户:只能看到授权的视频(个人+角色)
                if (!authorizedVideoIds.isEmpty()) {
                    wrapper.in(Video::getId, authorizedVideoIds);
                } else {
                    // 没有任何授权视频,返回空结果
                    wrapper.eq(Video::getId, -1L);
                }
            } else {
                // 普通用户:可以看到所有公开视频 + 授权的视频
                if (!authorizedVideoIds.isEmpty()) {
                    wrapper.and(w -> w
                        .eq(Video::getVisibilityMode, 0)
                        .or()
                        .isNull(Video::getVisibilityMode)
                        .or()
                        .in(Video::getId, authorizedVideoIds)
                    );
                } else {
                    wrapper.and(w -> w
                        .eq(Video::getVisibilityMode, 0)
                        .or()
                        .isNull(Video::getVisibilityMode)
                    );
                }
            }
        }
    }
}
