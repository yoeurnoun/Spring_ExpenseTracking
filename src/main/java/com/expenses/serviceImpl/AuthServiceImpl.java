package com.expenses.serviceImpl;

import com.expenses.dto.LoginRequest;
import com.expenses.dto.LoginResponse;
import com.expenses.dto.UserLoginData;
import com.expenses.mapper.UserMapper;
import com.expenses.service.AuthService;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthServiceImpl(
            UserMapper userMapper,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Override
    @Transactional(readOnly = true)
    public LoginResponse login(LoginRequest request) {

        UserLoginData user =
                userMapper.findUserForLogin(request.username().trim());

        if (user == null ||
                !passwordEncoder.matches(
                        request.password(),
                        user.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid username or password"
            );
        }

        if (!"ACTIVE".equalsIgnoreCase(user.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Your account is not active"
            );
        }

        if (user.getRoleName() == null) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "No role assigned to this account"
            );
        }

        String token = jwtService.generateToken(
                user.getId(),
                user.getUsername(),
                user.getRoleName()
        );

        return new LoginResponse(
                "Login successful",
                token,
                "Bearer",
                user.getId(),
                user.getUsername(),
                user.getFullName(),
                user.getRoleName()
        );
    }
}