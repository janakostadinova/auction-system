package org.bidwise.core.service.impl;

import lombok.RequiredArgsConstructor;
import org.bidwise.core.entity.FinishedProductEntity;
import org.bidwise.core.entity.UserEntity;
import org.bidwise.core.entity.dto.AuctionResponse;
import org.bidwise.core.entity.dto.BalanceRequest;
import org.bidwise.core.entity.dto.BalanceResponse;
import org.bidwise.core.mapper.AuctionMapper;
import org.bidwise.core.repository.FinishedProductRepository;
import org.bidwise.core.repository.UserRepository;
import org.bidwise.core.service.UserService;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final FinishedProductRepository finishedProductRepository;


    @Override
    public List<AuctionResponse> getUserAuctions(String username) {
        List<AuctionResponse> auctions = new ArrayList<>();
        List<FinishedProductEntity> products = finishedProductRepository.findAll();

        for (FinishedProductEntity product : products) {
            try {
                if (product.getUserOwner().getUsername().equals(username)) {
                    auctions.add(AuctionMapper.toResponse(product.getAuction(), product, true));
                } else if (product.getAuction().getUserWinner().getUsername().equals(username)) {
                    auctions.add(AuctionMapper.toResponse(product.getAuction(), product, false));
                }
            } catch (Exception ignored) {
            }

        }

        return auctions;
    }

    @Override
    public void addBalance(BalanceRequest balanceRequest) {
        UserEntity user = userRepository.findByUsername(balanceRequest.getUsername()).get();
        user.setBalance(user.getBalance() + balanceRequest.getBalance());
        userRepository.save(user);
    }

    @Override
    public BalanceResponse getUserBalance(String username) {
        return new BalanceResponse(userRepository.findByUsername(username).get().getBalance());
    }
}