package com.unifinder.demo.service;

import com.unifinder.demo.entity.Role;
import com.unifinder.demo.entity.User;
import com.unifinder.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("admin@unifinder.com")) {
            userRepository.save(User.builder()
                    .email("admin@unifinder.com")
                    .password(passwordEncoder.encode("admin123"))
                    .firstName("Admin")
                    .lastName("User")
                    .role(Role.ADMIN)
                    .build());
            log.info("Default admin created: admin@unifinder.com / admin123");
        }
    }
}
