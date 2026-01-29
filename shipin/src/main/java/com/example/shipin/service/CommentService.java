package com.example.shipin.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.example.shipin.common.PageResult;
import com.example.shipin.dto.CommentDTO;
import com.example.shipin.entity.Comment;
import com.example.shipin.entity.User;
import com.example.shipin.entity.Video;
import com.example.shipin.exception.BusinessException;
import com.example.shipin.mapper.CommentMapper;
import com.example.shipin.mapper.UserMapper;
import com.example.shipin.mapper.VideoMapper;
import com.example.shipin.vo.CommentVO;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CommentService {
    private final CommentMapper commentMapper;
    private final UserMapper userMapper;
    private final VideoMapper videoMapper;

    public CommentService(CommentMapper commentMapper, UserMapper userMapper, VideoMapper videoMapper) {
        this.commentMapper = commentMapper;
        this.userMapper = userMapper;
        this.videoMapper = videoMapper;
    }

    @Transactional
    public void add(CommentDTO dto, Long userId) {
        Video video = videoMapper.selectById(dto.getVideoId());
        if (video == null) throw new BusinessException("视频不存在");
        Comment comment = new Comment();
        comment.setVideoId(dto.getVideoId());
        comment.setUserId(userId);
        comment.setParentId(dto.getParentId());
        comment.setReplyUserId(dto.getReplyUserId());
        comment.setContent(dto.getContent());
        comment.setLikeCount(0L);
        comment.setStatus(1);
        commentMapper.insert(comment);
        video.setCommentCount(video.getCommentCount() + 1);
        videoMapper.updateById(video);
    }

    @Transactional
    public void delete(Long commentId, Long userId) {
        Comment comment = commentMapper.selectById(commentId);
        if (comment == null) throw new BusinessException("评论不存在");
        if (!comment.getUserId().equals(userId)) throw new BusinessException("无权删除该评论");
        commentMapper.deleteById(commentId);
        Video video = videoMapper.selectById(comment.getVideoId());
        if (video != null) {
            video.setCommentCount(Math.max(0, video.getCommentCount() - 1));
            videoMapper.updateById(video);
        }
    }

    public PageResult<CommentVO> list(Long videoId, Integer pageNum, Integer pageSize) {
        Page<Comment> page = new Page<>(pageNum, pageSize);
        Page<Comment> result = commentMapper.selectPage(page, new LambdaQueryWrapper<Comment>()
            .eq(Comment::getVideoId, videoId).isNull(Comment::getParentId)
            .eq(Comment::getStatus, 1).orderByDesc(Comment::getCreateTime));
        List<CommentVO> voList = result.getRecords().stream().map(this::toCommentVO).collect(Collectors.toList());
        for (CommentVO vo : voList) {
            List<Comment> replies = commentMapper.selectList(new LambdaQueryWrapper<Comment>()
                .eq(Comment::getParentId, vo.getId()).eq(Comment::getStatus, 1)
                .orderByAsc(Comment::getCreateTime).last("LIMIT 3"));
            vo.setReplies(replies.stream().map(this::toCommentVO).collect(Collectors.toList()));
        }
        return PageResult.of(result.getTotal(), voList);
    }

    private CommentVO toCommentVO(Comment comment) {
        CommentVO vo = new CommentVO();
        vo.setId(comment.getId());
        vo.setVideoId(comment.getVideoId());
        vo.setUserId(comment.getUserId());
        vo.setParentId(comment.getParentId());
        vo.setReplyUserId(comment.getReplyUserId());
        vo.setContent(comment.getContent());
        vo.setLikeCount(comment.getLikeCount());
        vo.setCreateTime(comment.getCreateTime());
        User user = userMapper.selectById(comment.getUserId());
        if (user != null) { vo.setUserNickname(user.getNickname()); vo.setUserAvatar(user.getAvatar()); }
        if (comment.getReplyUserId() != null) {
            User replyUser = userMapper.selectById(comment.getReplyUserId());
            if (replyUser != null) vo.setReplyUserNickname(replyUser.getNickname());
        }
        return vo;
    }
}
