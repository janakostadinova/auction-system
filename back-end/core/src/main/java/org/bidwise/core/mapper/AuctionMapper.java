package org.bidwise.core.mapper;

import org.bidwise.core.entity.AuctionEntity;
import org.bidwise.core.entity.FinishedProductEntity;
import org.bidwise.core.entity.dto.AuctionResponse;

public class AuctionMapper {

    public static AuctionResponse toResponse(AuctionEntity auction, FinishedProductEntity product, boolean isUserSeller) {
        AuctionResponse auctionResponse = new AuctionResponse();
        auctionResponse.setProductName(product.getName());
        auctionResponse.setInitialPrice(product.getPrice());
        auctionResponse.setFinalPrice(product.getHighestBid());
        auctionResponse.setDateOfAuction(auction.getTimeOfStart().toLocalDate());
        auctionResponse.setUserSeller(isUserSeller);
        return auctionResponse;
    }
}
