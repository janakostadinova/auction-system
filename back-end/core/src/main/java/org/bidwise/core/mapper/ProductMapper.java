package org.bidwise.core.mapper;

import org.bidwise.core.entity.ProductEntity;
import org.bidwise.core.entity.dto.ProductRequest;
import org.bidwise.core.entity.dto.ProductResponse;
import org.bidwise.core.service.AuctionService;

import java.io.IOException;

public class ProductMapper {

    private static AuctionService auctionService;

    public static void setAuctionService(AuctionService service) {
        ProductMapper.auctionService = service;
    }

    public static ProductEntity toEntity(ProductRequest productRequest) throws IOException {
        ProductEntity product = new ProductEntity();
        product.setName(productRequest.getName());
        product.setDescription(productRequest.getDescription());
        product.setPrice(productRequest.getPrice());
        product.setHighestBid(productRequest.getPrice());
        return product;
    }

    public static ProductResponse toResponse(ProductEntity productEntity) {
        ProductResponse productResponse = new ProductResponse();
        productResponse.setId(productEntity.getId());
        productResponse.setName(productEntity.getName());
        productResponse.setDescription(productEntity.getDescription());
        productResponse.setPrice(productEntity.getHighestBid());
        productResponse.setCategoryName(productEntity.getCategory().getName());
        productResponse.setUserOwner(productEntity.getUserOwner().getUsername());
        productResponse.setImage(productEntity.getImage());
        productResponse.setTimeOfStart(auctionService.findAuctionTimeOfStart(productEntity));
        return productResponse;
    }
}
