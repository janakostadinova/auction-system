package org.bidwise.auth.controller;

import lombok.RequiredArgsConstructor;
import org.bidwise.auth.entity.dto.AuthenticationRequest;
import org.bidwise.auth.entity.dto.RegisterRequest;
import org.bidwise.auth.service.AuthenticationService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class AuthenticationController {

    private final AuthenticationService authenticationService;

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody RegisterRequest registerRequest) {
        if (authenticationService.register(registerRequest)) {
            return ResponseEntity.ok("Register successful");
        } else {
            return ResponseEntity.status(HttpStatus.CONFLICT).body("Username already exists");
        }
    }

    @PostMapping("/login")
    public ResponseEntity<Object> login(@RequestBody AuthenticationRequest authenticationRequest){
        try {
            return ResponseEntity.ok(authenticationService.authenticate(authenticationRequest));
        } catch (Exception e) {
            return ResponseEntity.status(401).body("Invalid username or password");
        }

    }

    @GetMapping("/check-auth")
    public ResponseEntity<String> checkAuthentication() {
        return ResponseEntity.ok().build();
    }
}
