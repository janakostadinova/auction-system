package org.bidwise.core.service;

import org.bidwise.core.entity.FinishedProductEntity;
import org.bidwise.core.entity.dto.AuctionResponse;
import org.bidwise.core.entity.dto.BalanceRequest;
import org.bidwise.core.entity.dto.BalanceResponse;

import java.util.List;

public interface UserService {

    List<AuctionResponse> getUserAuctions(String username);

    void addBalance(BalanceRequest balanceRequest);

    BalanceResponse getUserBalance(String username);

}
