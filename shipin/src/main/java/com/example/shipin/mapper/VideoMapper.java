package com.example.shipin.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.example.shipin.entity.Video;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;
import java.util.List;

@Mapper
public interface VideoMapper extends BaseMapper<Video> {
    
    @Select("SELECT video_id FROM user_video_permission WHERE user_id = #{userId}")
    List<Long> getAuthorizedVideoIds(Long userId);
    
    @Select("SELECT video_id FROM role_video_permission WHERE role_id = #{roleId}")
    List<Long> getAuthorizedVideoIdsByRole(Long roleId);
}
