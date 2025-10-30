package org.bidwise.core.service.impl;

import lombok.AllArgsConstructor;
import org.bidwise.core.entity.AuctionEntity;
import org.bidwise.core.entity.BidEntity;
import org.bidwise.core.entity.ProductEntity;
import org.bidwise.core.entity.UserEntity;
import org.bidwise.core.repository.AuctionRepository;
import org.bidwise.core.repository.BidRepository;
import org.bidwise.core.repository.ProductRepository;
import org.bidwise.core.repository.UserRepository;
import org.bidwise.core.service.BidService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Objects;

@Service
@AllArgsConstructor
public class BidServiceImpl implements BidService {

    private final BidRepository bidRepository;
    private final AuctionRepository auctionRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Override
    public boolean addBid(String username, Long productId, int price) throws Exception {

        ProductEntity product = productRepository.findById(productId).orElseThrow(Exception::new);
        UserEntity user = userRepository.findByUsername(username).orElseThrow(Exception::new);
        AuctionEntity auction = auctionRepository.findByProduct(product);

        if (!LocalDateTime.now().isAfter(auction.getTimeOfFinish()) && user.getBalance() >= price) {

            if (Objects.equals(product.getUserOwner().getId(), user.getId())) {
                return false;
            }

            if (auction.getBids() == null) {
                auction.setBids(new ArrayList<>());
            }

            boolean flag = false;

            for (BidEntity b : auction.getBids()) {
                if (b.getPrice() >= price) {
                    flag = true;
                }
            }

            if (!flag) {
                BidEntity bid = new BidEntity(price, user, auction);
                bidRepository.save(bid);
                auction.getBids().add(bid);
                auctionRepository.save(auction);

                product.setHighestBid(price);
                productRepository.save(product);
                return true;
            }
        }
        return false;
    }

}
