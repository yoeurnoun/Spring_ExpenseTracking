
// ========================================
// PROJECTWEB - ADMIN DASHBOARD
// ========================================

// Sample data for frontend testing
const expenses = [
    {
        id: 1001,
        category: "Food",
        amount: 25.50,
        paymentType: "Cash",
        date: "2026-12-28",
        remark: "Lunch"
    },
    {
        id: 1002,
        category: "Transportation",
        amount: 12.00,
        paymentType: "ABA Pay",
        date: "2026-12-27",
        remark: "Taxi"
    },
    {
        id: 1003,
        category: "Shopping",
        amount: 85.00,
        paymentType: "Credit Card",
        date: "2026-12-26",
        remark: "Clothes"
    },
    {
        id: 1004,
        category: "Food",
        amount: 18.50,
        paymentType: "Cash",
        date: "2026-12-25",
        remark: "Dinner"
    },
    {
        id: 1005,
        category: "Entertainment",
        amount: 35.00,
        paymentType: "ABA Pay",
        date: "2026-12-24",
        remark: "Movie"
    }
];

const users = [
    { id: 1, name: "Admin" },
    { id: 2, name: "User 1" },
    { id: 3, name: "User 2" },
    { id: 4, name: "User 3" }
];

const paymentTypes = ["Cash", "ABA Pay", "Credit Card"];

const categories = [
    "Food",
    "Transportation",
    "Shopping",
    "Entertainment"
];

// ========================================
// 1. INITIALIZE DASHBOARD
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    displayToday();
    displaySummary();
    displayExpenseChart();
    displayExpenses(expenses);
    displayCategoryFilter();

    setupEvents();

});

// ========================================
// 2. DISPLAY TODAY
// ========================================

function displayToday() {

    const today = new Date();

    document.getElementById("today").textContent =
        today.toLocaleDateString("en-US", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
}

// ========================================
// 3. DISPLAY SUMMARY
// ========================================

function displaySummary() {

    const total = expenses.reduce(
        (sum, expense) => sum + expense.amount, 0
    );

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const monthlyTotal = expenses
        .filter(expense => {
            const date = new Date(expense.date + "T00:00:00");

            return date.getMonth() === currentMonth &&
                   date.getFullYear() === currentYear;
        })
        .reduce((sum, expense) => sum + expense.amount, 0);

    const average = expenses.length > 0
        ? total / expenses.length
        : 0;

    document.getElementById("totalExpenses").textContent =
        formatCurrency(total);

    document.getElementById("monthlyExpenses").textContent =
        formatCurrency(monthlyTotal);

    document.getElementById("totalUsers").textContent =
        users.length;

    document.getElementById("totalTransactions").textContent =
        expenses.length;

    document.getElementById("totalCategories").textContent =
        categories.length;

    document.getElementById("totalPaymentTypes").textContent =
        paymentTypes.length;

    document.getElementById("averageExpense").textContent =
        formatCurrency(average);
}

// ========================================
// 4. DISPLAY EXPENSE TABLE
// ========================================

function displayExpenses(data) {

    const tableBody =
        document.getElementById("expenseTableBody");

    tableBody.innerHTML = "";

    if (data.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-row">
                    No expenses found.
                </td>
            </tr>
        `;

        return;
    }

    data.forEach(expense => {

        const row = document.createElement("tr");

        const values = [
            "#" + expense.id,
            expense.category,
            formatCurrency(expense.amount),
            expense.paymentType,
            expense.date,
            expense.remark || "-"
        ];

        values.forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        tableBody.appendChild(row);

    });
}

// ========================================
// 5. DISPLAY CATEGORY FILTER
// ========================================

function displayCategoryFilter() {

    const filter =
        document.getElementById("categoryFilter");

    categories.forEach(category => {

        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        filter.appendChild(option);

    });
}

// ========================================
// 6. SEARCH AND FILTER
// ========================================

function filterExpenses() {

    const keyword = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const selectedCategory =
        document.getElementById("categoryFilter").value;

    const filteredData = expenses.filter(expense => {

        const matchesSearch =
            String(expense.id).includes(keyword) ||
            expense.category.toLowerCase().includes(keyword) ||
            expense.paymentType.toLowerCase().includes(keyword) ||
            expense.remark.toLowerCase().includes(keyword);

        const matchesCategory =
            selectedCategory === "" ||
            expense.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayExpenses(filteredData);
}

// ========================================
// 7. EXPENSE CHART
// ========================================

function displayExpenseChart() {

    const chart = document.getElementById("expenseChart");

    const now = new Date();

    const monthlyData = [];

    for (let i = 5; i >= 0; i--) {

        const date = new Date(
            now.getFullYear(),
            now.getMonth() - i,
            1
        );

        const month = date.getMonth();
        const year = date.getFullYear();

        const total = expenses
            .filter(expense => {

                const expenseDate =
                    new Date(expense.date + "T00:00:00");

                return expenseDate.getMonth() === month &&
                       expenseDate.getFullYear() === year;

            })
            .reduce((sum, expense) => sum + expense.amount, 0);

        monthlyData.push({
            month: date.toLocaleDateString("en-US", {
                month: "short"
            }),
            total: total
        });
    }

    const maxAmount = Math.max(
        ...monthlyData.map(item => item.total),
        1
    );

    chart.innerHTML = "";

    monthlyData.forEach(item => {

        const height = (item.total / maxAmount) * 100;

        const column = document.createElement("div");
        column.className = "chart-column";

        column.innerHTML = `
            <div class="bar"
                 title="${formatCurrency(item.total)}"
                 style="height: ${height}%">
            </div>
            <small>${item.month}</small>
        `;

        chart.appendChild(column);

    });
}

// ========================================
// 8. EVENT LISTENERS
// ========================================

function setupEvents() {

    document.getElementById("searchInput")
        .addEventListener("input", filterExpenses);

    document.getElementById("categoryFilter")
        .addEventListener("change", filterExpenses);

    document.getElementById("menuToggle")
        .addEventListener("click", function () {

            document.getElementById("sidebar")
                .classList.toggle("show");

        });

    // Sidebar navigation
    document.querySelectorAll(".nav-item[data-page]")
        .forEach(item => {

            item.addEventListener("click", function (event) {

                event.preventDefault();

                document.querySelectorAll(".nav-item")
                    .forEach(nav => nav.classList.remove("active"));

                this.classList.add("active");

                const page = this.dataset.page;

                document.getElementById("pageTitle")
                    .textContent = page;

                document.getElementById("sidebar")
                    .classList.remove("show");

                if (page !== "Dashboard") {
                    alert(page + " page will be developed next.");
                }

            });

        });

    document.getElementById("addExpenseBtn")
        .addEventListener("click", function () {

            alert("Expense form will be implemented next.");

        });

    document.getElementById("viewAllBtn")
        .addEventListener("click", function () {

            document.querySelector('[data-page="Expenses"]').click();

        });

    document.getElementById("logoutBtn")
        .addEventListener("click", function (event) {

            event.preventDefault();

            if (confirm("Are you sure you want to logout?")) {
                alert("Connect this action to your logout API.");
            }

        });
}

// ========================================
// 9. HELPER FUNCTION
// ========================================

function formatCurrency(amount) {

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(amount);

}
