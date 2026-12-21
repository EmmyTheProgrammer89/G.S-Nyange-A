
// Demonstration accounts
const staffAccounts = [
    {
        username: "librarian",
        password: "lib123",
        role: "librarian"
    },
    {
        username: "accountant",
        password: "acc123",
        role: "accountant"
    }
];

// Get HTML elements
const loginButton = document.getElementById("loginButton");
const loginOverlay = document.getElementById("loginOverlay");
const closeLogin = document.getElementById("closeLogin");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

// Open login window
loginButton.addEventListener("click", function () {
    loginOverlay.style.display = "flex";
});

// Close login window
closeLogin.addEventListener("click", function () {
    loginOverlay.style.display = "none";
});

// Check login details
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document
        .getElementById("username")
        .value.trim();

    const password = document
        .getElementById("password")
        .value;

    const account = staffAccounts.find(function (staff) {
        return staff.username === username &&
               staff.password === password;
    });

    if (account) {
        // Save the demonstration session
        sessionStorage.setItem("staffRole", account.role);
        sessionStorage.setItem("staffUsername", account.username);

        loginMessage.textContent = "Login successful!";
        loginMessage.style.color = "green";

        loginOverlay.style.display = "none";
        loginForm.reset();

        // Display the correct dashboard
        showDashboard(account.role);
    } else {
        loginMessage.textContent =
            "Incorrect username or password. Try again.";

        loginMessage.style.color = "red";
    }
});

// Check whether a staff member is already logged in
window.addEventListener("DOMContentLoaded", function () {
    const role = sessionStorage.getItem("staffRole");

    if (role) {
        showDashboard(role);
    }
});

function showDashboard(role) {
    const dashboard = document.getElementById("dashboardHome");
    const welcome = document.getElementById("welcomeMessage");
    const roleMessage = document.getElementById("roleMessage");

    const libraryLink = document.getElementById("libraryLink");
    const feesLink = document.getElementById("feesLink");
    const loginButton = document.getElementById("loginButton");

    dashboard.hidden = false;
    loginButton.style.display = "none";

    if (role === "librarian") {
        welcome.textContent = "Welcome, Librarian!";
        roleMessage.textContent =
            "You can manage books, students, borrowing and returns.";

        libraryLink.style.display = "inline-block";
        feesLink.style.display = "none";

    } else if (role === "accountant") {
        welcome.textContent = "Welcome, Accountant!";
        roleMessage.textContent =
            "You can manage school fees, payments and student balances.";

        libraryLink.style.display = "none";
        feesLink.style.display = "inline-block";
    }
}

// Logout
document.getElementById("logoutButton")
    .addEventListener("click", function () {

        sessionStorage.removeItem("staffRole");
        sessionStorage.removeItem("staffUsername");

        document.getElementById("dashboardHome").hidden = true;
        document.getElementById("loginButton").style.display = "inline-block";
    });

