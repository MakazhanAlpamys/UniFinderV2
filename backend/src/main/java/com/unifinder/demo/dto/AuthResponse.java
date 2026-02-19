package com.unifinder.demo.dto;

public record AuthResponse(
    String token,
    String email,
    String firstName,
    String lastName,
    String role
) {}
