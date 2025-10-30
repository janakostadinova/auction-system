package org.bidwise.core.service.impl;

import lombok.AllArgsConstructor;
import org.bidwise.core.entity.FinishedProductEntity;
import org.bidwise.core.entity.ProductEntity;
import org.bidwise.core.repository.FinishedProductRepository;
import org.bidwise.core.repository.ProductRepository;
import org.bidwise.core.service.AuctionTransferService;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class AuctionTransferServiceImpl implements AuctionTransferService {

    private final ProductRepository productRepository;
    private final FinishedProductRepository finishedProductRepository;


    // Run every dat at 1 AM
    @Scheduled(cron = "0 0 1 * * ?")
    @Override
    public void transferFinishedAuctions() {
        List<ProductEntity> products = productRepository.findAllByFinishedAuction(true);


        for (ProductEntity p : products) {
            FinishedProductEntity finishedProduct = new FinishedProductEntity();
            finishedProduct.setName(p.getName());
            finishedProduct.setDescription(p.getDescription());
            finishedProduct.setPrice(p.getPrice());
            finishedProduct.setImage(p.getImage());
            finishedProduct.setCategory(p.getCategory());
            finishedProduct.setAuction(p.getAuction());
            finishedProduct.setUserOwner(p.getUserOwner());
            finishedProduct.setHighestBid(p.getHighestBid());
            finishedProduct.setFinishedAuction(p.isFinishedAuction());
            productRepository.delete(p);
            finishedProductRepository.save(finishedProduct);
        }

    }
}