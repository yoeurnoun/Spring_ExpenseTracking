package com.expenses.mapper;

import com.expenses.dto.UserLoginData;
import com.expenses.dto.UserRegistrationData;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface UserMapper {

    Integer checkUsername(@Param("username") String username);

    Integer checkEmail(@Param("email") String email);

    void registerUser(UserRegistrationData user);

    void insertUserRole(
            @Param("userId") Long userId,
            @Param("roleName") String roleName
    );

    UserLoginData findUserForLogin(
            @org.apache.ibatis.annotations.Param("username") String username
    );
}
