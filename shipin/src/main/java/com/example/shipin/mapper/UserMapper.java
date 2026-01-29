package com.example.shipin.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.example.shipin.entity.User;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface UserMapper extends BaseMapper<User> {
}
