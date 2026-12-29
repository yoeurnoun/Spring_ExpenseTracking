package com.expenses.service;

import com.expenses.dto.UserRegisterRequest;
import com.expenses.dto.UserRegisterResponse;
import org.springframework.stereotype.Service;

@Service
public interface UserService {
    UserRegisterResponse registerUser(UserRegisterRequest request);
}
