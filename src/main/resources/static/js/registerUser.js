const form = document.getElementById("registerForm");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const strengthMeter = document.querySelector(".strength-meter");
const formStatus = document.getElementById("formStatus");

// Toggle Show / Hide for both password fields
document.querySelectorAll(".toggle-password").forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.dataset.target;
    const input = document.getElementById(targetId);
    const isHidden = input.type === "password";

    input.type = isHidden ? "text" : "password";
    button.textContent = isHidden ? "Hide" : "Show";
    button.setAttribute("aria-pressed", String(isHidden));
  });
});

// Calculate 0-3 password strength for the 3 bars
function getPasswordStrength(value) {
  if (!value) return 0;

  let score = 0;
  if (value.length >= 8) score++;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
  if (/\d/.test(value) && /[^A-Za-z0-9]/.test(value)) score++;

  if (value.length >= 6 && score === 0) return 1;
  return score;
}

function setFieldError(input, errorId, message) {
  const errorEl = document.getElementById(errorId);
  errorEl.textContent = message;
  input.classList.toggle("invalid", Boolean(message));
}

passwordInput.addEventListener("input", () => {
  const level = getPasswordStrength(passwordInput.value);
  strengthMeter.dataset.level = String(level);

  if (passwordInput.value) {
    setFieldError(passwordInput, "passwordError", "");
  }
  if (confirmPasswordInput.value) {
    validateConfirmPassword();
  }
});

function validateFullName() {
  const value = fullNameInput.value.trim();
  if (!value) {
    setFieldError(fullNameInput, "fullNameError", "Full name is required.");
    return false;
  }
  setFieldError(fullNameInput, "fullNameError", "");
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!value) {
    setFieldError(emailInput, "emailError", "Email address is required.");
    return false;
  }
  if (!emailRegex.test(value)) {
    setFieldError(emailInput, "emailError", "Enter a valid email address.");
    return false;
  }
  setFieldError(emailInput, "emailError", "");
  return true;
}

function validateUsername() {
  const value = usernameInput.value.trim();
  if (value.length < 3) {
    setFieldError(usernameInput, "usernameError", "Username must be at least 3 characters.");
    return false;
  }
  setFieldError(usernameInput, "usernameError", "");
  return true;
}

function validatePassword() {
  const value = passwordInput.value;
  if (value.length < 8) {
    setFieldError(passwordInput, "passwordError", "Password must be at least 8 characters.");
    return false;
  }
  setFieldError(passwordInput, "passwordError", "");
  return true;
}

function validateConfirmPassword() {
  const value = confirmPasswordInput.value;
  if (!value) {
    setFieldError(confirmPasswordInput, "confirmPasswordError", "Please confirm your password.");
    return false;
  }
  if (value !== passwordInput.value) {
    setFieldError(confirmPasswordInput, "confirmPasswordError", "Passwords do not match.");
    return false;
  }
  setFieldError(confirmPasswordInput, "confirmPasswordError", "");
  return true;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  const isValid =
    validateFullName() &
    validateEmail() &
    validateUsername() &
    validatePassword() &
    validateConfirmPassword();

  if (!isValid) return;

  // Replace this block with your real API request (e.g., fetch('/api/register', ...))
  const payload = {
    fullName: fullNameInput.value.trim(),
    email: emailInput.value.trim(),
    username: usernameInput.value.trim(),
  };

  console.log("Ready to submit:", payload);
  formStatus.textContent = "Account validated! Connect your backend API to finish.";
  form.reset();
  strengthMeter.dataset.level = "0";
  document.querySelectorAll(".toggle-password").forEach((btn) => {
    btn.textContent = "Show";
    btn.setAttribute("aria-pressed", "false");
  });
});