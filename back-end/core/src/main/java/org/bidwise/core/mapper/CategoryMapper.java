package org.bidwise.core.mapper;

import org.bidwise.core.entity.CategoryEntity;
import org.bidwise.core.entity.dto.CategoryRequest;
import org.bidwise.core.entity.dto.CategoryResponse;
import org.bidwise.core.service.CategoryService;

public class CategoryMapper {

    private static CategoryService categoryService;

    public static void setCategoryService(CategoryService service) {
        CategoryMapper.categoryService = service;
    }

    public static CategoryEntity toEntity(CategoryRequest categoryRequest) throws Exception {
        CategoryEntity categoryEntity = new CategoryEntity();
        categoryEntity.setName(categoryRequest.getName());
        if (categoryRequest.getParentCategoryId() != null) {
            categoryEntity.setCategory(categoryService.findById(categoryRequest.getParentCategoryId()));
        }
        return categoryEntity;
    }

    public static CategoryResponse toResponse(CategoryEntity categoryEntity) {
        CategoryResponse categoryResponse = new CategoryResponse();
        categoryResponse.setId(categoryEntity.getId());
        categoryResponse.setName(categoryEntity.getName());
        if (categoryEntity.getCategory() != null) {
            CategoryResponse parentCategory = new CategoryResponse();
            parentCategory.setId(categoryEntity.getCategory().getId());
            parentCategory.setName(categoryEntity.getCategory().getName());
            categoryResponse.setParentCategory(parentCategory);
        }
        return categoryResponse;
    }

}
