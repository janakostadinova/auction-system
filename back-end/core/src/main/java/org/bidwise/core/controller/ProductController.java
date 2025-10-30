package org.bidwise.core.controller;

import lombok.RequiredArgsConstructor;
import org.bidwise.core.entity.dto.ProductRequest;
import org.bidwise.core.entity.dto.ProductResponse;
import org.bidwise.core.service.ProductService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class ProductController {

    private final ProductService productService;

    @GetMapping("/product")
    public ResponseEntity<Page<ProductResponse>> getProducts(@RequestParam(required = false) Long categoryId, @RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "3") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<ProductResponse> productResponses = productService.findAll(categoryId, pageable);
        return ResponseEntity.ok(productResponses);
    }

    @PostMapping("/add/product")
    public void addProduct(@RequestPart ProductRequest productRequest, @RequestPart("image") MultipartFile image) throws Exception {
        productService.addProduct(productRequest, image);
    }

}