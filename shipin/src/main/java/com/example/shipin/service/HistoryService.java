package com.example.shipin.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.example.shipin.common.PageResult;
import com.example.shipin.entity.Video;
import com.example.shipin.entity.VideoHistory;
import com.example.shipin.entity.User;
import com.example.shipin.mapper.VideoHistoryMapper;
import com.example.shipin.mapper.VideoMapper;
import com.example.shipin.mapper.UserMapper;
import com.example.shipin.vo.HistoryItemVO;
import com.example.shipin.vo.HistoryVO;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class HistoryService {
    private final VideoHistoryMapper videoHistoryMapper;
    private final VideoMapper videoMapper;
    private final UserMapper userMapper;
    private final VideoService videoService;

    public HistoryService(VideoHistoryMapper videoHistoryMapper, VideoMapper videoMapper, UserMapper userMapper, VideoService videoService) {
        this.videoHistoryMapper = videoHistoryMapper;
        this.videoMapper = videoMapper;
        this.userMapper = userMapper;
        this.videoService = videoService;
    }

    public HistoryVO getHistory(Long userId, Long videoId) {
        VideoHistory history = videoHistoryMapper.selectOne(
            new LambdaQueryWrapper<VideoHistory>()
                .eq(VideoHistory::getUserId, userId)
                .eq(VideoHistory::getVideoId, videoId));
        if (history == null) return null;
        HistoryVO vo = new HistoryVO();
        vo.setProgress(history.getProgress());
        vo.setLastEpisode(history.getLastEpisode());
        return vo;
    }

    public PageResult<HistoryItemVO> getHistoryList(Long userId, Integer pageNum, Integer pageSize) {
        Page<VideoHistory> page = new Page<>(pageNum, pageSize);
        Page<VideoHistory> result = videoHistoryMapper.selectPage(page,
            new LambdaQueryWrapper<VideoHistory>()
                .eq(VideoHistory::getUserId, userId)
                .orderByDesc(VideoHistory::getUpdateTime));
        
        List<HistoryItemVO> list = result.getRecords().stream().map(h -> {
            HistoryItemVO vo = new HistoryItemVO();
            vo.setId(h.getId());
            vo.setVideoId(h.getVideoId());
            vo.setWatchProgress(h.getProgress());
            vo.setLastEpisode(h.getLastEpisode());
            vo.setUpdateTime(h.getUpdateTime());
            
            Video video = videoMapper.selectById(h.getVideoId());
            if (video != null) {
                vo.setTitle(video.getTitle());
                vo.setCoverUrl(videoService.toPlayableVideoUrl(video.getCoverUrl()));
                vo.setDuration(video.getDuration());
                User user = userMapper.selectById(video.getUserId());
                if (user != null) vo.setUserNickname(user.getNickname());
            }
            return vo;
        }).collect(Collectors.toList());
        
        return PageResult.of(result.getTotal(), list);
    }

    public void saveHistory(Long userId, Long videoId, Long progress, Integer episode) {
        VideoHistory history = videoHistoryMapper.selectOne(
            new LambdaQueryWrapper<VideoHistory>()
                .eq(VideoHistory::getUserId, userId)
                .eq(VideoHistory::getVideoId, videoId));
        if (history == null) {
            history = new VideoHistory();
            history.setUserId(userId);
            history.setVideoId(videoId);
            history.setProgress(progress);
            history.setLastEpisode(episode != null ? episode : 1);
            history.setWatchDuration(progress != null ? progress : 0L);
            videoHistoryMapper.insert(history);
        } else {
            history.setProgress(progress);
            if (episode != null) history.setLastEpisode(episode);
            Long currentDuration = history.getWatchDuration() != null ? history.getWatchDuration() : 0L;
            history.setWatchDuration(currentDuration + (progress != null ? progress : 0L));
            videoHistoryMapper.updateById(history);
        }
    }

    public void deleteHistory(Long userId, Long historyId) {
        videoHistoryMapper.delete(new LambdaQueryWrapper<VideoHistory>()
            .eq(VideoHistory::getId, historyId)
            .eq(VideoHistory::getUserId, userId));
    }
}
