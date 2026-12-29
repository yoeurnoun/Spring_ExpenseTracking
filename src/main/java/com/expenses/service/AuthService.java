package com.expenses.service;

import com.expenses.dto.LoginRequest;
import com.expenses.dto.LoginResponse;

public interface AuthService {

    LoginResponse login(LoginRequest request);
}