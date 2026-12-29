
package com.expenses.controller;


import com.expenses.common.ApiResponse;
import com.expenses.dto.ExpensesRequest;
import com.expenses.dto.UserRegisterRequest;
import com.expenses.dto.UserRegisterResponse;

import com.expenses.service.UserService;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/api/userRegister")
    public ResponseEntity<?> register(@Valid @RequestBody UserRegisterRequest request) {

        // Call service to process registration
        UserRegisterResponse userInfo = userService.registerUser(request);

        // Create the success message
        ApiResponse<UserRegisterRequest> finalOutput = new ApiResponse<>(
                "User registered successfully with ID: " + request.username,
                HttpStatus.CREATED.value(),
                request
        );

        return new ResponseEntity<>(finalOutput, HttpStatus.CREATED);
    }
}
