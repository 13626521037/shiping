package com.example.shipin.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.example.shipin.entity.RoleVideoPermission;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;
import java.util.List;

@Mapper
public interface RoleVideoPermissionMapper extends BaseMapper<RoleVideoPermission> {
    
    @Select("SELECT video_id FROM role_video_permission WHERE role_id = #{roleId}")
    List<Long> getVideoIdsByRoleId(Long roleId);
}
