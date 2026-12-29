
package com.expenses.serviceImpl;

import com.expenses.dto.UserRegisterRequest;
import com.expenses.dto.UserRegisterResponse;
import com.expenses.dto.UserRegistrationData;
import com.expenses.mapper.UserMapper;
import com.expenses.service.UserService;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class UserServiceImpl implements UserService {

    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(
            UserMapper userMapper,
            PasswordEncoder passwordEncoder) {

        this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public UserRegisterResponse registerUser(UserRegisterRequest request) {

        String username = request.username().trim();
        String email = request.email().trim().toLowerCase();
        String role = request.role().trim().toUpperCase();

        // Check username
        if (userMapper.checkUsername(username) > 0) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Username already exists"
            );
        }

        // Check email
        if (userMapper.checkEmail(email) > 0) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already exists"
            );
        }

        // Prepare user data
        UserRegistrationData user = new UserRegistrationData();

        user.setUsername(username);
        user.setEmail(email);
        user.setEncodedPassword(
                passwordEncoder.encode(request.password())
        );
        user.setFullName(request.fullName().trim());

        // Insert user
        userMapper.registerUser(user);

        // Assign default USER role
        userMapper.insertUserRole(
                user.getUserId(),
                role
        );

        return new UserRegisterResponse(
                "User registered successfully",
                user.getUserId(),
                username,
                email,
                role
        );
    }
}
