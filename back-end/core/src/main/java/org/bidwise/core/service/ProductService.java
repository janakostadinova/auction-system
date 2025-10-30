package org.bidwise.core.service;

import org.bidwise.core.entity.dto.ProductRequest;
import org.bidwise.core.entity.dto.ProductResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

public interface ProductService {

    Page<ProductResponse> findAll(Long categoryId, Pageable pageable);

    void addProduct(ProductRequest productRequest, MultipartFile image) throws Exception;
}
