package com.expenses.dto;

public record LoginRequest(
        String username,
        String password
) {}
