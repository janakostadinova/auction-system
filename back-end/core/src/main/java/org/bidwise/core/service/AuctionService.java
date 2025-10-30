package org.bidwise.core.service;


import org.bidwise.core.entity.ProductEntity;

import java.time.LocalDateTime;

public interface AuctionService {

    LocalDateTime findAuctionTimeOfStart(ProductEntity product);

    void addAuction(ProductEntity product, LocalDateTime timeOfStart, LocalDateTime timeOfFinish);
}
