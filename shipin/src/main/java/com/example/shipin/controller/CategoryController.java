package com.example.shipin.controller;

import com.example.shipin.common.Result;
import com.example.shipin.entity.Category;
import com.example.shipin.service.CategoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@Tag(name = "分类接口")
@RestController
@RequestMapping("/api/category")
public class CategoryController {
    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) { this.categoryService = categoryService; }

    @Operation(summary = "分类列表")
    @GetMapping("/list")
    public Result<List<Category>> list() { return Result.success(categoryService.list()); }

    @Operation(summary = "分类树")
    @GetMapping("/tree")
    public Result<List<Category>> tree() { return Result.success(categoryService.tree()); }
}
