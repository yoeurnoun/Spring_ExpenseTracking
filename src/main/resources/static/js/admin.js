
// =====================================================
// PROJECTWEB - ADMIN DASHBOARD
// REAL API INTEGRATION
// =====================================================

const EXPENSE_API_URL = "/api/expensesListInquiry";
const TOKEN_STORAGE_KEY = "jwt_token";

// Dashboard data
let expenses = [];
let users = [];
let categories = [];
let paymentTypes = [];

// =====================================================
// 1. INITIALIZE DASHBOARD
// =====================================================

document.addEventListener("DOMContentLoaded", async () => {
    displayToday();
    setupEvents();
    await loadExpenses();
});

// =====================================================
// 2. LOAD EXPENSES FROM BACKEND
// =====================================================

async function loadExpenses() {
    try {
        const token = sessionStorage.getItem(TOKEN_STORAGE_KEY);

        if (!token) {
            alert("Please login first.");
            window.location.href = "/login";
            return;
        }

        const response = await fetch(EXPENSE_API_URL, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (response.status === 401 || response.status === 403) {
            sessionStorage.removeItem(TOKEN_STORAGE_KEY);
            alert("Session expired. Please login again.");
            window.location.href = "/login";
            return;
        }

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`API Error ${response.status}: ${errorText}`);
        }

        const result = await response.json();

        console.log("API RESULT:", result);

        if (!Array.isArray(result)) {
            throw new Error("Invalid API response. Expected an array.");
        }

        expenses = result.map(item => ({
            id: item.ID ?? item.id ?? "",
            expenseDate: item.expenseDate ?? item.date ?? "",
            category: item.category ?? "Uncategorized",
            amount: Number(item.amount) || 0,
            paymentType: item.paymentType ?? "Unknown",
            remark: item.remark ?? "",
            currency: item.currency ?? "KHR"
        }));

        expenses.sort((a, b) => {
            const dateCompare =
                new Date(b.expenseDate) - new Date(a.expenseDate);

            if (dateCompare !== 0) return dateCompare;

            return Number(b.id) - Number(a.id);
        });

        console.log("Mapped expenses:", expenses);

        generateMasterData();
        displaySummary();
        displayExpenses();
        displayCategoryFilter();
        displayCurrencyFilter();
        displayExpenseChart();

    } catch (error) {
        console.error("Expense inquiry failed:", error);
        alert(error.message);
    }
}

// =====================================================
// 3. GENERATE MASTER DATA
// =====================================================

function generateMasterData() {
    categories = [
        ...new Set(
            expenses
                .map(item => item.category)
                .filter(Boolean)
        )
    ];

    paymentTypes = [
        ...new Set(
            expenses
                .map(item => item.paymentType)
                .filter(Boolean)
        )
    ];
}

// =====================================================
// 4. DISPLAY SUMMARY
// =====================================================

function displaySummary() {
    const totalKHR = expenses
        .filter(e => e.currency === "KHR")
        .reduce((sum, e) => sum + e.amount, 0);

    const totalUSD = expenses
        .filter(e => e.currency === "USD")
        .reduce((sum, e) => sum + e.amount, 0);

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const monthlyExpenses = expenses.filter(e => {
        const date = parseDate(e.expenseDate);

        return date &&
            date.getMonth() === currentMonth &&
            date.getFullYear() === currentYear;
    });

    const monthlyKHR = monthlyExpenses
        .filter(e => e.currency === "KHR")
        .reduce((sum, e) => sum + e.amount, 0);

    const monthlyUSD = monthlyExpenses
        .filter(e => e.currency === "USD")
        .reduce((sum, e) => sum + e.amount, 0);

    const averageKHR = expenses.filter(e => e.currency === "KHR").length
        ? totalKHR / expenses.filter(e => e.currency === "KHR").length
        : 0;

    const averageUSD = expenses.filter(e => e.currency === "USD").length
        ? totalUSD / expenses.filter(e => e.currency === "USD").length
        : 0;

    setText("totalExpensesKHR", formatCurrency(totalKHR, "KHR"));
    setText("totalExpensesUSD", formatCurrency(totalUSD, "USD"));

    setText(
        "monthlyExpenses",
        `${formatCurrency(monthlyKHR, "KHR")} / ${formatCurrency(monthlyUSD, "USD")}`
    );

    setText("totalTransactions", expenses.length);
    setText("totalCategories", categories.length);
    setText("totalPaymentTypes", paymentTypes.length);
    setText(
        "averageExpense",
        `${formatCurrency(averageKHR, "KHR")} / ${formatCurrency(averageUSD, "USD")}`
    );

    // Users API has not been connected yet
    setText("totalUsers", users.length);
}

// =====================================================
// 5. DISPLAY EXPENSE TABLE
// =====================================================

function displayExpenses(data = expenses) {
    const tableBody = document.getElementById("expenseTableBody");

    if (!tableBody) return;

    // IMPORTANT: Clear old rows before rendering
    tableBody.innerHTML = "";

    if (!Array.isArray(data) || data.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7">No expenses found.</td>
            </tr>
        `;
        return;
    }

    data.forEach(expense => {
        const row = document.createElement("tr");

        const values = [
            expense.id,
            expense.category,
            expense.amount,
//            formatCurrency(expense.amount, expense.currency),
            expense.currency,
            expense.paymentType,
            formatDate(expense.expenseDate),
            expense.remark
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        tableBody.appendChild(row);
    });

    console.log("API records:", expenses.length);
    console.log("Displayed records:", data.length);
    console.log("Actual table rows:", tableBody.querySelectorAll("tr").length);
}

// =====================================================
// 6. CATEGORY FILTER
// =====================================================

function displayCategoryFilter() {
    const filter = document.getElementById("categoryFilter");

    if (!filter) return;

    const selectedValue = filter.value;

    filter.innerHTML = '<option value="">All Categories</option>';

    categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        filter.appendChild(option);
    });

    filter.value = categories.includes(selectedValue)
        ? selectedValue
        : "";
}

// =====================================================
// 7. CURRENCY FILTER
// =====================================================

function displayCurrencyFilter() {
    const filter = document.getElementById("currencyFilter");

    if (!filter) return;

    const selectedValue = filter.value;

    filter.innerHTML = `
        <option value="">All Currencies</option>
        <option value="KHR">KHR</option>
        <option value="USD">USD</option>
    `;

    filter.value = selectedValue;
}

// =====================================================
// 8. SEARCH AND FILTER
// =====================================================

function filterExpenses() {
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const currencyFilter = document.getElementById("currencyFilter");

    const keyword = searchInput?.value.toLowerCase().trim() || "";
    const selectedCategory = categoryFilter?.value || "";
    const selectedCurrency = currencyFilter?.value || "";

    const filtered = expenses.filter(expense => {
        const matchesKeyword = [
            expense.id,
            expense.category,
            expense.paymentType,
            expense.remark,
            expense.currency
        ].some(value =>
            String(value ?? "").toLowerCase().includes(keyword)
        );

        const matchesCategory =
            !selectedCategory ||
            expense.category === selectedCategory;

        const matchesCurrency =
            !selectedCurrency ||
            expense.currency === selectedCurrency;

        return matchesKeyword &&
            matchesCategory &&
            matchesCurrency;
    });

    displayExpenses(filtered);
}

// =====================================================
// 9. EXPENSE CHART
// =====================================================

let expenseChartInstance = null;

function displayExpenseChart() {
    const canvas = document.getElementById("expenseChart");

    if (!canvas || typeof Chart === "undefined") return;

    const months = [];
    const values = [];

    const today = new Date();

    for (let i = 5; i >= 0; i--) {
        const date = new Date(
            today.getFullYear(),
            today.getMonth() - i,
            1
        );

        const month = date.toLocaleString("en-US", {
            month: "short",
            year: "numeric"
        });

        const total = expenses
            .filter(e => {
                const expenseDate = parseDate(e.expenseDate);

                return expenseDate &&
                    expenseDate.getMonth() === date.getMonth() &&
                    expenseDate.getFullYear() === date.getFullYear() &&
                    e.currency === "KHR";
            })
            .reduce((sum, e) => sum + e.amount, 0);

        months.push(month);
        values.push(total);
    }

    if (expenseChartInstance) {
        expenseChartInstance.destroy();
    }

    expenseChartInstance = new Chart(canvas, {
        type: "bar",
        data: {
            labels: months,
            datasets: [{
                label: "Monthly Expenses (KHR)",
                data: values,
                backgroundColor: "#4f46e5",
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// =====================================================
// 10. TODAY
// =====================================================

function displayToday() {
    const todayElement = document.getElementById("today");

    if (todayElement) {
        todayElement.textContent =
            new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric"
            });
    }
}

// =====================================================
// 11. EVENT LISTENERS
// =====================================================

function setupEvents() {

    document.getElementById("searchInput")
        ?.addEventListener("input", filterExpenses);

    document.getElementById("categoryFilter")
        ?.addEventListener("change", filterExpenses);

    document.getElementById("currencyFilter")
        ?.addEventListener("change", filterExpenses);

    document.getElementById("menuToggle")
        ?.addEventListener("click", () => {
            document.getElementById("sidebar")
                ?.classList.toggle("active");
        });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".nav-link")
                .forEach(item => item.classList.remove("active"));

            link.classList.add("active");

            const pageTitle = document.getElementById("pageTitle");

            if (pageTitle) {
                pageTitle.textContent =
                    link.textContent.trim();
            }
        });
    });

    document.getElementById("addExpenseBtn")
        ?.addEventListener("click", () => {
            window.open("/registerExpense", "_blank");
        });

    document.getElementById("viewAllBtn")
        ?.addEventListener("click", () => {
            displayExpenses(expenses);
        });

    document.getElementById("logoutBtn")
        ?.addEventListener("click", () => {
            sessionStorage.removeItem(TOKEN_STORAGE_KEY);
            window.location.href = "/login";
        });
}

// =====================================================
// 12. HELPER FUNCTIONS
// =====================================================

function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value ?? "";
    }
}

function formatCurrency(amount, currency) {
    const value = Number(amount) || 0;

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency || "KHR",
        minimumFractionDigits: currency === "KHR" ? 0 : 2,
        maximumFractionDigits: currency === "KHR" ? 0 : 2
    }).format(value);
}

function parseDate(value) {
    if (!value) return null;

    const parts = String(value).split("-");

    if (parts.length !== 3) return null;

    const [year, month, day] = parts.map(Number);

    if (!year || !month || !day) return null;

    return new Date(year, month - 1, day);
}

function formatDate(value) {
    const date = parseDate(value);

    if (!date) return "";

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}
