
// =====================================
// SHOW / HIDE PASSWORD
// =====================================

const toggleButtons = document.querySelectorAll(".toggle-password");

toggleButtons.forEach(button => {

    button.addEventListener("click", function() {

        const targetId = this.dataset.target;
        const passwordInput = document.getElementById(targetId);

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            this.textContent = "Hide";
        } else {
            passwordInput.type = "password";
            this.textContent = "Show";
        }

    });

});


// =====================================
// COMMON MESSAGE FUNCTION
// =====================================

function showMessage(message, color) {

    const messageElement = document.getElementById("message");

    if (messageElement) {
        messageElement.textContent = message;
        messageElement.style.color = color;
    }

}


// =====================================
// LOGIN FORM
// =====================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (password.length < 6) {
            showMessage("Password must be at least 6 characters.", "red");
            return;
        }

        showMessage("Login validation successful!", "green");

    });

}


// =====================================
// REGISTER FORM
// =====================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const username = document.getElementById("username").value.trim();

        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (!fullName || !email || !username || !password || !confirmPassword) {
            showMessage("Please complete all fields.", "red");
            return;
        }

        if (password.length < 6) {
            showMessage("Password must be at least 6 characters.", "red");
            return;
        }

        if (password !== confirmPassword) {
            showMessage("Passwords do not match!", "red");
            return;
        }

        showMessage("Registration validation successful!", "green");

    });

}

const regPasswordInput = document.getElementById("regPassword");

if (regPasswordInput) {

    regPasswordInput.addEventListener("input", function () {

        const password = this.value;

        const bars = document.querySelectorAll(".strength-bar");
        const strengthText = document.getElementById("strengthText");

        let score = 0;

        // Password conditions
        if (password.length >= 8) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        // Default values
        let strength = "";
        let color = "#e2e8f0";
        let activeBars = 0;

        // Determine password strength
        if (password.length === 0) {

            strength = "";
            activeBars = 0;

        } else if (score <= 2) {

            strength = "Weak password";
            color = "#ef4444";
            activeBars = 1;

        } else if (score <= 3) {

            strength = "Medium password";
            color = "#f59e0b";
            activeBars = 2;

        } else {

            strength = "Strong password";
            color = "#16a34a";
            activeBars = 3;

        }

        // Update progress bars
        bars.forEach((bar, index) => {

            bar.style.backgroundColor =
                index < activeBars ? color : "#e2e8f0";

        });

        // Update strength text
        strengthText.textContent = strength;
        strengthText.style.color = color;

    });

}


const expenseForm = document.getElementById("expenseForm");

if (expenseForm) {

    expenseForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const expense = {
            expense_category_id:
                Number(document.getElementById("expenseCategory").value),

            payment_type_id:
                Number(document.getElementById("paymentType").value),

            amount:
                Number(document.getElementById("amount").value),

            remark:
                document.getElementById("remark").value.trim()
        };

        // Validate
        if (!expense.expense_category_id ||
            !expense.payment_type_id ||
            !Number.isFinite(expense.amount) ||
            expense.amount <= 0) {

            showExpenseMessage("Please enter valid expense information.", "red");
            return;
        }

        console.log("Expense Data:", expense);

        showExpenseMessage("Expense submitted successfully!", "green");

    });

}

function showExpenseMessage(message, color) {

    const messageElement = document.getElementById("expenseMessage");

    if (messageElement) {
        messageElement.textContent = message;
        messageElement.style.color = color;
    }

}
