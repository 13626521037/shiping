package com.example.shipin.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.example.shipin.entity.Category;
import com.example.shipin.mapper.CategoryMapper;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CategoryService {
    private final CategoryMapper categoryMapper;

    public CategoryService(CategoryMapper categoryMapper) {
        this.categoryMapper = categoryMapper;
    }

    public List<Category> list() {
        return categoryMapper.selectList(new LambdaQueryWrapper<Category>()
            .eq(Category::getStatus, 1).orderByAsc(Category::getSort));
    }

    public List<Category> tree() {
        List<Category> all = list();
        return all.stream().filter(c -> c.getParentId() == null || c.getParentId() == 0).toList();
    }
}
