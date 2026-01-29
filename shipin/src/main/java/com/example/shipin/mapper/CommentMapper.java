package com.example.shipin.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.example.shipin.entity.Comment;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface CommentMapper extends BaseMapper<Comment> {
}
