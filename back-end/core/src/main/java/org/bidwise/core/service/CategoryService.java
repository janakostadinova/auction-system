package org.bidwise.core.service;


import org.bidwise.core.entity.CategoryEntity;
import org.bidwise.core.entity.dto.CategoryRequest;
import org.bidwise.core.entity.dto.CategoryResponse;

import java.util.List;

public interface CategoryService {

    List<CategoryResponse> findAll();

    CategoryEntity findById(Long id) throws Exception;

    void addCategory(CategoryRequest categoryRequest) throws Exception;

    void editCategory(Long id, CategoryRequest categoryRequest) throws Exception;

    void deleteCategory(Long id);
}
