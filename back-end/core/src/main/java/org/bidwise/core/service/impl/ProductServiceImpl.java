package org.bidwise.core.service.impl;


import lombok.AllArgsConstructor;
import org.bidwise.core.entity.CategoryEntity;
import org.bidwise.core.entity.ProductEntity;
import org.bidwise.core.entity.UserEntity;
import org.bidwise.core.entity.dto.ProductRequest;
import org.bidwise.core.entity.dto.ProductResponse;
import org.bidwise.core.mapper.ProductMapper;
import org.bidwise.core.rabbitmq.BidConsumerRegistrar;
import org.bidwise.core.rabbitmq.QueueComponent;
import org.bidwise.core.repository.CategoryRepository;
import org.bidwise.core.repository.ProductRepository;
import org.bidwise.core.repository.UserRepository;
import org.bidwise.core.service.AuctionService;
import org.bidwise.core.service.ProductService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;

@Service
@AllArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final AuctionService auctionService;
    private final QueueComponent queueComponent;
    private final BidConsumerRegistrar bidConsumerRegistrar;
    private final UserRepository userRepository;

    @Override
    public Page<ProductResponse> findAll(Long categoryId, Pageable pageable) {
        Page<ProductEntity> productEntities;

        if (categoryId != null) {
            productEntities = productRepository.findAllByCategoryIdAndFinishedAuction(categoryId, pageable, false);
        } else {
            productEntities = productRepository.findAllByFinishedAuction(false, pageable);
        }

        return productEntities.map(ProductMapper::toResponse);
    }


    @Override
    public void addProduct(ProductRequest productRequest, MultipartFile image) throws Exception {
        CategoryEntity category = categoryRepository.findById(productRequest.getCategoryId()).orElseThrow(Exception::new);
        UserEntity user = userRepository.findByUsername(productRequest.getUsername()).get();
        ProductEntity product = ProductMapper.toEntity(productRequest);
        product.setUserOwner(user);
        product.setCategory(category);
        product.setImage(image.getBytes());
        productRepository.save(product);
        auctionService.addAuction(product, LocalDateTime.now(), LocalDateTime.now().plusMinutes(1));
        queueComponent.setQueueName("q.product" + product.getId());
        bidConsumerRegistrar.createBidConsumer();
    }


}