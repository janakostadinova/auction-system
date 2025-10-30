package org.bidwise.core.controller;

import lombok.RequiredArgsConstructor;
import org.bidwise.core.entity.dto.AuctionResponse;
import org.bidwise.core.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class AuctionController {

    private final UserService userService;

    @GetMapping("/user/auctions/{username}")
    public ResponseEntity<List<AuctionResponse>> getUserAuctions(@PathVariable(name = "username") String username) {
        System.out.println("CALLED");
        return ResponseEntity.ok(userService.getUserAuctions(username));
    }

}
