package org.bidwise.core.rabbitmq;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class BidMessage {

    private String username;

    private Long productId;

    private int price;

    private String response;

    private String responseQueueName;
}