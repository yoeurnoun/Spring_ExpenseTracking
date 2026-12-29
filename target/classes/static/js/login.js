
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginButton = document.getElementById("loginButton");
const loginMessage = document.getElementById("loginMessage");
const togglePassword = document.getElementById("togglePassword");
const rememberMe = document.getElementById("rememberMe");

// Spring Boot Login API
const LOGIN_API = "/api/userLogin";

// Restore remembered username
const savedUsername = localStorage.getItem("remembered_username");

if (savedUsername) {
    usernameInput.value = savedUsername;
    rememberMe.checked = true;
}

// Show / Hide Password
togglePassword.addEventListener("click", function () {

    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";

    togglePassword.textContent = isPassword ? "Hide" : "Show";
});

// Display Message
function showMessage(message, type) {

    loginMessage.textContent = message;
    loginMessage.className = "message " + type;
}

// Login Process
loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!username || !password) {
        showMessage("Please enter username and password.", "error");
        return;
    }

    loginButton.disabled = true;
    loginButton.textContent = "Logging in...";

    loginMessage.className = "message";

    try {

        const response = await fetch(LOGIN_API, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {

            if (response.status === 401) {
                throw new Error("Invalid username or password.");
            }

            if (response.status === 403) {
                throw new Error(
                    data.message || "Your account is inactive or access is denied."
                );
            }

            throw new Error(
                data.message || "Login failed. Please try again."
            );
        }

        if (!data.token) {
            throw new Error("JWT token was not returned by the server.");
        }

        // Store JWT token for current session
        sessionStorage.setItem("jwt_token", data.token);


        // Save login information
        sessionStorage.setItem("jwt_token", data.token);
        sessionStorage.setItem("user_id", data.userId);
        sessionStorage.setItem("username", data.username);
        sessionStorage.setItem("full_name", data.fullName);
        sessionStorage.setItem("role", data.role);

        // Redirect based on role
        const role = String(data.role).toUpperCase();

        if (role === "ADMIN") {
            window.location.href = "/admin";
        } else if (role === "USER") {
            window.location.href = "/registerExpense";
        } else {
            sessionStorage.clear();
            showError("Your account does not have a valid role.");
        }


        // Remember username only
        if (rememberMe.checked) {
            localStorage.setItem("remembered_username", username);
        } else {
            localStorage.removeItem("remembered_username");
        }

//        showMessage("Login successful! Redirecting...", "success");

    } catch (error) {

        showMessage(
            error.message || "Unable to connect to the server.",
            "error"
        );

        loginButton.disabled = false;
        loginButton.textContent = "Login";
    }
});
