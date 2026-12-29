// =====================================
// REGISTER EXPENSE MESSAGE HELPER
// =====================================
function showRegisterExpenseMessage(message, color) {
    const messageElement = document.getElementById("registerExpenseMessage");

    if (messageElement) {
        messageElement.textContent = message;
        messageElement.style.color = color;
    }
}

// =====================================
// REGISTER EXPENSE FORM - API INTEGRATION
// =====================================
const registerExpenseForm = document.getElementById("registerExpenseForm");

if (registerExpenseForm) {
    registerExpenseForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const allowedCurrencies = ["KHR", "USD"];
        const currency = document.getElementById("currency").value;

        const expense = {
            category: Number(document.getElementById("expenseCategory").value),
            paymentType: Number(document.getElementById("paymentType").value),
            amount: Number(document.getElementById("amount").value),
            currency: currency,
            remark: document.getElementById("remark").value.trim()
        };

        // Validate expense
        if (
            !expense.category ||
            !expense.paymentType ||
            !Number.isFinite(expense.amount) ||
            expense.amount <= 0 ||
            !allowedCurrencies.includes(expense.currency)
        ) {
            showRegisterExpenseMessage(
                "Please enter valid expense information.",
                "red"
            );
            return;
        }

        // Get JWT token
        const token = sessionStorage.getItem("jwt_token");

        if (!token) {
            showRegisterExpenseMessage(
                "Your session has expired. Please login again.",
                "red"
            );

            setTimeout(() => {
                window.location.href = "/login";
            }, 1500);

            return;
        }

        try {
            const response = await fetch("/api/registerExpenses", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(expense)
            });

            const result = await response.json().catch(() => ({}));

            if (response.ok) {
                showRegisterExpenseMessage(
                    result.message || "Expense registered successfully!",
                    "green"
                );

                registerExpenseForm.reset();

                // Restore default currency
                document.getElementById("currency").value = "KHR";

            } else if (response.status === 401 || response.status === 403) {
                showRegisterExpenseMessage(
                    "Your session is invalid or you don't have permission.",
                    "red"
                );

                // Redirect to login
                setTimeout(() => {
                    sessionStorage.clear();
                    window.location.href = "/login";
                }, 1500);

            } else {
                showRegisterExpenseMessage(
                    result.message || `Failed to register expense. Error: ${response.status}`,
                    "red"
                );
            }

        } catch (error) {
            console.error("Register Expense Error:", error);

            showRegisterExpenseMessage(
                "Unable to connect to the server. Please try again.",
                "red"
            );
        }
    });
}

// =====================================
// CURRENT DATE & TIME DISPLAY
// =====================================
function formatCurrentDateTime(now = new Date()) {
    const datePart = now.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
    const timePart = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
    return `${datePart} · ${timePart}`;
}

function updateCurrentDateTime() {
    const dateTimeElement = document.getElementById("currentDateTime");
    if (!dateTimeElement) return;

    const now = new Date();
    dateTimeElement.textContent = formatCurrentDateTime(now);
    dateTimeElement.setAttribute("datetime", now.toISOString());
}

updateCurrentDateTime();
setInterval(updateCurrentDateTime, 1000);