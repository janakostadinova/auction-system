package org.bidwise.producer.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BidRequest {
    private Long productId;
    private String username;
    private int price;
}
