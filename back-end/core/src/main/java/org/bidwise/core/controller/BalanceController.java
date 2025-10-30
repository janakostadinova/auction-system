package org.bidwise.core.controller;

import lombok.RequiredArgsConstructor;
import org.bidwise.core.entity.dto.BalanceRequest;
import org.bidwise.core.entity.dto.BalanceResponse;
import org.bidwise.core.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class BalanceController {

    private final UserService userService;

    @GetMapping("/balance/{username}")
    public ResponseEntity<BalanceResponse> getUserBalance(@PathVariable String username) {
        return ResponseEntity.ok(userService.getUserBalance(username));
    }

    @PostMapping("/addBalance")
    public void addBalance(@RequestBody BalanceRequest balanceRequest) {
        userService.addBalance(balanceRequest);
    }
}
