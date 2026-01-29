package com.example.shipin.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.example.shipin.dto.DanmakuDTO;
import com.example.shipin.entity.Danmaku;
import com.example.shipin.entity.Video;
import com.example.shipin.exception.BusinessException;
import com.example.shipin.mapper.DanmakuMapper;
import com.example.shipin.mapper.VideoMapper;
import com.example.shipin.vo.DanmakuVO;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DanmakuService {
    private final DanmakuMapper danmakuMapper;
    private final VideoMapper videoMapper;

    public DanmakuService(DanmakuMapper danmakuMapper, VideoMapper videoMapper) {
        this.danmakuMapper = danmakuMapper;
        this.videoMapper = videoMapper;
    }

    @Transactional
    public void send(DanmakuDTO dto, Long userId) {
        Video video = videoMapper.selectById(dto.getVideoId());
        if (video == null) throw new BusinessException("视频不存在");
        Danmaku danmaku = new Danmaku();
        BeanUtils.copyProperties(dto, danmaku);
        danmaku.setUserId(userId);
        danmakuMapper.insert(danmaku);
        video.setDanmakuCount(video.getDanmakuCount() + 1);
        videoMapper.updateById(video);
    }

    public List<DanmakuVO> list(Long videoId) {
        List<Danmaku> list = danmakuMapper.selectList(new LambdaQueryWrapper<Danmaku>()
            .eq(Danmaku::getVideoId, videoId).orderByAsc(Danmaku::getTime));
        return list.stream().map(d -> {
            DanmakuVO vo = new DanmakuVO();
            BeanUtils.copyProperties(d, vo);
            return vo;
        }).collect(Collectors.toList());
    }
}
