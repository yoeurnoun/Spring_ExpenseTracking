package com.expenses.dto;

public record LoginResponse(
        String message,
        String token,
        String tokenType,
        Long userId,
        String username,
        String fullName,
        String role
) {}