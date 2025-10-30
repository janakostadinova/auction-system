package org.bidwise.core.service;

public interface BidService {

    boolean addBid(String username, Long productId, int price) throws Exception;
}
