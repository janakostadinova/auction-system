package org.bidwise.producer.controller;

import lombok.RequiredArgsConstructor;
import org.bidwise.producer.dto.BidRequest;
import org.bidwise.producer.service.BidService;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class BidController {

    private final BidService bidService;
    private final SimpMessagingTemplate messagingTemplate;

    @PostMapping("/bid")
    public ResponseEntity<String> addBid(@RequestBody BidRequest bidRequest) throws Exception {
        String message = bidService.addBid(bidRequest);
        if (message.equals("Your bid has been registered!")) {

            Long productId = bidRequest.getProductId();
            Integer price = bidRequest.getPrice();

            String messagePayload = String.format(
                    "{\"productId\":%d,\"price\":%d}",
                    productId, price
            );

            messagingTemplate.convertAndSend("/price-update", messagePayload);
        }
        return ResponseEntity.ok(message);
    }
}
