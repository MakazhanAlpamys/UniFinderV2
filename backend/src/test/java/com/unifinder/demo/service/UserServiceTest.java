package com.unifinder.demo.service;

import com.unifinder.demo.config.JwtService;
import com.unifinder.demo.dto.AuthRequest;
import com.unifinder.demo.dto.AuthResponse;
import com.unifinder.demo.dto.RegisterRequest;
import com.unifinder.demo.entity.Role;
import com.unifinder.demo.entity.User;
import com.unifinder.demo.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;
    @Mock
    private PasswordEncoder passwordEncoder;
    @Mock
    private JwtService jwtService;

    @InjectMocks
    private UserService userService;

    @Test
    void register_shouldReturnAuthResponse() {
        RegisterRequest request = new RegisterRequest("test@example.com", "password123", "John", "Doe");
        when(userRepository.existsByEmail("test@example.com")).thenReturn(false);
        when(passwordEncoder.encode("password123")).thenReturn("encoded");
        when(userRepository.save(any(User.class))).thenAnswer(inv -> inv.getArgument(0));
        when(jwtService.generateToken(eq("test@example.com"), eq("USER"))).thenReturn("jwt-token");

        AuthResponse response = userService.register(request);

        assertThat(response.token()).isEqualTo("jwt-token");
        assertThat(response.email()).isEqualTo("test@example.com");
        assertThat(response.firstName()).isEqualTo("John");
        assertThat(response.role()).isEqualTo("USER");
    }

    @Test
    void register_shouldThrow_whenEmailAlreadyExists() {
        RegisterRequest request = new RegisterRequest("existing@example.com", "password123", "John", "Doe");
        when(userRepository.existsByEmail("existing@example.com")).thenReturn(true);

        assertThatThrownBy(() -> userService.register(request))
                .isInstanceOf(RuntimeException.class)
                .hasMessage("Email already registered");
    }

    @Test
    void login_shouldReturnAuthResponse() {
        AuthRequest request = new AuthRequest("test@example.com", "password123");
        User user = User.builder()
                .email("test@example.com")
                .password("encoded")
                .firstName("John")
                .lastName("Doe")
                .role(Role.USER)
                .build();
        when(userRepository.findByEmail("test@example.com")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("password123", "encoded")).thenReturn(true);
        when(jwtService.generateToken("test@example.com", "USER")).thenReturn("jwt-token");

        AuthResponse response = userService.login(request);

        assertThat(response.token()).isEqualTo("jwt-token");
        assertThat(response.email()).isEqualTo("test@example.com");
    }

    @Test
    void login_shouldThrow_whenPasswordDoesNotMatch() {
        AuthRequest request = new AuthRequest("test@example.com", "wrong");
        User user = User.builder().email("test@example.com").password("encoded").role(Role.USER).build();
        when(userRepository.findByEmail("test@example.com")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("wrong", "encoded")).thenReturn(false);

        assertThatThrownBy(() -> userService.login(request))
                .isInstanceOf(BadCredentialsException.class);
    }

    @Test
    void login_shouldThrow_whenUserNotFound() {
        AuthRequest request = new AuthRequest("nobody@example.com", "password");
        when(userRepository.findByEmail("nobody@example.com")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> userService.login(request))
                .isInstanceOf(BadCredentialsException.class);
    }

    @Test
    void getCurrentUser_shouldReturnUser() {
        User user = User.builder().email("test@example.com").firstName("John").build();
        when(userRepository.findByEmail("test@example.com")).thenReturn(Optional.of(user));

        User result = userService.getCurrentUser("test@example.com");

        assertThat(result.getEmail()).isEqualTo("test@example.com");
    }

    @Test
    void getCurrentUser_shouldThrow_whenNotFound() {
        when(userRepository.findByEmail("nobody@example.com")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> userService.getCurrentUser("nobody@example.com"))
                .isInstanceOf(UsernameNotFoundException.class);
    }
}
