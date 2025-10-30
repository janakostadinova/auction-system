package org.bidwise.core.controller;

import lombok.RequiredArgsConstructor;
import org.bidwise.core.entity.dto.CategoryRequest;
import org.bidwise.core.entity.dto.CategoryResponse;
import org.bidwise.core.mapper.CategoryMapper;
import org.bidwise.core.service.CategoryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class CategoryController {

    private final CategoryService categoryService;

    @GetMapping("/category")
    public ResponseEntity<List<CategoryResponse>> getCategories() {
        return ResponseEntity.ok(categoryService.findAll());
    }

    @GetMapping("/edit/category/{id}")
    public ResponseEntity<CategoryResponse> findById(@PathVariable(name = "id") Long id) throws Exception {
        return ResponseEntity.ok(CategoryMapper.toResponse(categoryService.findById(id)));
    }


    @PostMapping("/add/category")
    public void addCategory(@RequestBody CategoryRequest categoryRequest) throws Exception {
        categoryService.addCategory(categoryRequest);
    }

    @PostMapping("/edit/category/{id}")
    public void editCategory(@PathVariable(name = "id") Long id, @RequestBody CategoryRequest categoryRequest) throws Exception {
        categoryService.editCategory(id, categoryRequest);
    }

    @PostMapping("/delete/category/{id}")
    public void deleteCategory(@PathVariable(name = "id") Long id) {
        categoryService.deleteCategory(id);
    }
}
