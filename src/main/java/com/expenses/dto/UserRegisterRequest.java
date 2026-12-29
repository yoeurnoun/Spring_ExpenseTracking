
package com.expenses.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.jspecify.annotations.Nullable;

public class UserRegisterRequest {

        @NotBlank(message = "Username is required")
        @Size(min = 3, max = 100)
        public String username;

        @NotBlank(message = "Email is required")
        @Email(message = "Invalid email format")
        public String email;

        @NotBlank(message = "Password is required")
        @Size(min = 8, message = "Password must be at least 8 characters")
        public String password;

        @NotBlank(message = "Full name is required")
        public String fullName;

        public String role;

        public String username() {
                return username;
        }

        public String email() {
                return email;
        }

        public String fullName() {
                return fullName;
        }

        public String role() {
                return role;
        }

        public @Nullable CharSequence password() {return  password;}

}
