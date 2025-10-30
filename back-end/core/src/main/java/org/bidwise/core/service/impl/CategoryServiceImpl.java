package org.bidwise.core.service.impl;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.bidwise.core.entity.CategoryEntity;
import org.bidwise.core.entity.dto.CategoryRequest;
import org.bidwise.core.entity.dto.CategoryResponse;
import org.bidwise.core.mapper.CategoryMapper;
import org.bidwise.core.repository.CategoryRepository;
import org.bidwise.core.service.CategoryService;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    @PostConstruct
    private void setServiceToMapper() {
        CategoryMapper.setCategoryService(this);
    }

    @Override
    public List<CategoryResponse> findAll() {
        List<CategoryResponse> categories = new ArrayList<>();
        List<CategoryEntity> categoryEntities = categoryRepository.findAll();
        for (CategoryEntity category : categoryEntities) {
            categories.add(CategoryMapper.toResponse(category));
        }
        return categories;
    }

    @Override
    public CategoryEntity findById(Long id) throws Exception {
        return categoryRepository.findById(id).orElseThrow(Exception::new);
    }

    @Override
    public void addCategory(CategoryRequest categoryRequest) throws Exception {
        CategoryEntity category = CategoryMapper.toEntity(categoryRequest);
        categoryRepository.save(category);
    }

    @Override
    public void editCategory(Long id, CategoryRequest categoryRequest) throws Exception {
        CategoryEntity category = categoryRepository.findById(id).orElseThrow(Exception::new);
        category.setName(categoryRequest.getName());

        if (categoryRequest.getParentCategoryId() == null) {
            category.setCategory(null);
        }

        if (category.getCategory().getId() != categoryRequest.getParentCategoryId() && categoryRequest.getParentCategoryId() != null) {
            CategoryEntity parentCategory = categoryRepository.findById(categoryRequest.getParentCategoryId()).orElseThrow(Exception::new);
            category.setCategory(parentCategory);
        }

        categoryRepository.save(category);

    }

    @Override
    public void deleteCategory(Long id) {
        categoryRepository.deleteById(id);
    }
}