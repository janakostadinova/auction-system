package org.bidwise.core.data;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.bidwise.core.entity.UserEntity;
import org.bidwise.core.entity.UserRole;
import org.bidwise.core.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Optional;

@Component
@RequiredArgsConstructor
public class DataInitializr {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @PostConstruct
    public void initializeData() {
        Optional<UserEntity> user = userRepository.findByUsername("admin");
        if(user.isEmpty()) {
            UserEntity adminUser = new UserEntity();
            adminUser.setFirstName("Jana");
            adminUser.setLastName("Kostadinova");
            adminUser.setUsername("admin");
            adminUser.setPassword(passwordEncoder.encode("admin"));
            adminUser.setRole(UserRole.ADMIN);
            userRepository.save(adminUser);
        }
    }
}
