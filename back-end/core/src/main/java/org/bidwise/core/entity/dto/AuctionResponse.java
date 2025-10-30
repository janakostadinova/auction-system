package org.bidwise.core.entity.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class AuctionResponse {
    private String productName;
    private int initialPrice;
    private int finalPrice;
    private boolean isUserSeller;
    private LocalDate dateOfAuction;
}
