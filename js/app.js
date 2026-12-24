
/* =========================================
   G.S NYANGE A SCHOOL MANAGEMENT SYSTEM
   ONE SHARED JAVASCRIPT FILE
========================================= */


/* =========================================
   1. STORAGE MANAGEMENT
========================================= */

const STORAGE = {
    fees: "gsNyangeFees",
    borrowed: "gsNyangeBorrowed",
    returned: "gsNyangeReturned"
};

function getRecords(key) {
    try {
        const records = JSON.parse(localStorage.getItem(key));
        return Array.isArray(records) ? records : [];
    } catch (error) {
        console.error("Could not read saved records:", error);
        return [];
    }
}

function saveRecords(key, records) {
    try {
        localStorage.setItem(key, JSON.stringify(records));
        return true;
    } catch (error) {
        console.error("Could not save records:", error);
        alert("Unable to save. Check your browser storage.");
        return false;
    }
}


/* =========================================
   2. GENERAL FUNCTIONS
========================================= */

function formatMoney(amount) {
    return Number(amount || 0).toLocaleString("en-RW") + " RWF";
}

function getElement(id) {
    return document.getElementById(id);
}

function showMessage(id, message, success = true) {
    const element = getElement(id);

    if (element) {
        element.textContent = message;
        element.style.color = success ? "green" : "red";
    }
}


/* =========================================
   3. STAFF LOGIN SYSTEM
========================================= */

// Demonstration accounts only.
// Do not use these credentials for real school records.

const staffAccounts = [
    {
        username: "librarian",
        password: "NyangeLib2027",
        role: "Librarian"
    },
    {
        username: "accountant",
        password: "fees123",
        role: "Accountant"
    }
];

const loginButton = getElement("loginButton");
const loginOverlay = getElement("loginOverlay");
const closeLogin = getElement("closeLogin");
const loginForm = getElement("loginForm");


if (loginButton && loginOverlay) {
    loginButton.addEventListener("click", function () {
        loginOverlay.style.display = "flex";
    });
}

if (closeLogin && loginOverlay) {
    closeLogin.addEventListener("click", function () {
        loginOverlay.style.display = "none";
    });
}

if (loginOverlay) {
    loginOverlay.addEventListener("click", function (event) {
        if (event.target === loginOverlay) {
            loginOverlay.style.display = "none";
        }
    });
}


if (loginForm) {
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const username = getElement("username").value.trim();
        const password = getElement("password").value;

        const account = staffAccounts.find(function (staff) {
            return staff.username === username &&
                   staff.password === password;
        });

        if (account) {

            sessionStorage.setItem("staffRole", account.role);
            sessionStorage.setItem("staffUsername", account.username);

            showMessage(
                "loginMessage",
                "Login successful! Welcome " + account.role + "."
            );

            window.location.href = "index.html";

        } else {

            showMessage(
                "loginMessage",
                "Incorrect username or password.",
                false
            );

        }
    });
}


/* =========================================
   4. DISPLAY STAFF DASHBOARD
========================================= */

function displayDashboard() {

    const dashboard = getElement("dashboardHome");

    if (!dashboard) return;

    const role = sessionStorage.getItem("staffRole");
    const username = sessionStorage.getItem("staffUsername");

    if (role) {

        dashboard.hidden = false;

        if (getElement("welcomeMessage")) {
            getElement("welcomeMessage").textContent =
                "Welcome, " + username + "!";
        }

        if (getElement("roleMessage")) {
            getElement("roleMessage").textContent =
                "Your position: " + role;
        }

        if (getElement("libraryLink")) {
            getElement("libraryLink").hidden =
                role !== "Librarian";
        }

        if (getElement("feesLink")) {
            getElement("feesLink").hidden =
                role !== "Accountant";
        }

    } else {

        dashboard.hidden = true;

    }
}

displayDashboard();


/* =========================================
   5. LOGOUT SYSTEM
========================================= */

const logoutButton = getElement("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", function () {

        sessionStorage.removeItem("staffRole");
        sessionStorage.removeItem("staffUsername");

        window.location.href = "index.html";

    });

}


/* =========================================
   6. PROTECT STAFF PAGES
========================================= */

const currentPage = window.location.pathname.toLowerCase();
const currentRole = sessionStorage.getItem("staffRole");

if (currentPage.endsWith("/schoolfees.html") ||
    currentPage.endsWith("schoolfees.html")) {

    if (currentRole !== "Accountant") {
        alert("Please log in as an accountant to access school fees.");
        window.location.replace("index.html");
    }

}

if (currentPage.endsWith("/brow&return.html") ||
    currentPage.endsWith("brow&return.html")) {

    if (currentRole !== "Librarian") {
        alert("Please log in as a librarian to access the library.");
        window.location.replace("index.html");
    }

}


/* =========================================
   7. LIBRARY BOOK BORROWING
========================================= */

const borrowForm = getElement("borrowForm");

if (borrowForm) {

    borrowForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const student = getElement("borrowStudent").value.trim();
        const bookNumber = getElement("borrowNumber").value.trim();
        const bookName = getElement("borrowBook").value.trim();
        const borrowDate = getElement("borrowDate").value;

        if (!student || !bookNumber || !bookName || !borrowDate) {
            alert("Please complete all borrowing fields.");
            return;
        }

        const borrowedBooks = getRecords(STORAGE.borrowed);

        const alreadyBorrowed = borrowedBooks.some(function (record) {
            return record.bookNumber.toLowerCase() ===
                       bookNumber.toLowerCase() &&
                   record.returned === false;
        });

        if (alreadyBorrowed) {
            alert("This book is already recorded as borrowed.");
            return;
        }

        const newBorrow = {
            id: Date.now(),
            student: student,
            bookNumber: bookNumber,
            bookName: bookName,
            borrowDate: borrowDate,
            returned: false
        };

        borrowedBooks.push(newBorrow);

        if (saveRecords(STORAGE.borrowed, borrowedBooks)) {
            alert("Book borrowed successfully!");
            borrowForm.reset();
        }

    });

}


/* =========================================
   8. LIBRARY BOOK RETURN
========================================= */

const returnForm = getElement("returnForm");

if (returnForm) {

    returnForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const student = getElement("returnStudent").value.trim();
        const bookName = getElement("returnBook").value.trim();
        const bookNumber = getElement("returnNumber").value.trim();
        const condition = getElement("condition").value;
        const returnDate = getElement("returnDate").value;

        if (!student || !bookName || !bookNumber ||
            !condition || !returnDate) {

            alert("Please complete all return fields.");
            return;
        }

        const borrowedBooks = getRecords(STORAGE.borrowed);

        const bookIndex = borrowedBooks.findIndex(function (record) {

            return record.student.toLowerCase() === student.toLowerCase() &&
                   record.bookNumber.toLowerCase() === bookNumber.toLowerCase() &&
                   record.returned === false;

        });

        if (bookIndex === -1) {
            alert("No active borrowing record was found for this student and book number.");
            return;
        }

        const borrowedBook = borrowedBooks[bookIndex];

        if (borrowedBook.bookName.toLowerCase() !== bookName.toLowerCase()) {
            alert("The book name does not match the borrowing record.");
            return;
        }

        borrowedBook.returned = true;
        borrowedBook.returnDate = returnDate;
        borrowedBook.condition = condition;

        if (!saveRecords(STORAGE.borrowed, borrowedBooks)) {
            return;
        }

        const returnedBooks = getRecords(STORAGE.returned);

        returnedBooks.push({
            student: student,
            bookName: bookName,
            bookNumber: bookNumber,
            condition: condition,
            returnDate: returnDate
        });

        if (saveRecords(STORAGE.returned, returnedBooks)) {
            alert("Book returned successfully!");
            returnForm.reset();
        }

    });

}


/* =========================================
   9. SCHOOL FEES PAYMENT SYSTEM
========================================= */

const feeForm = getElement("feeForm");

const EXPECTED_SCHOOL_FEES = 11400000;


if (feeForm) {

    feeForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const studentId = getElement("studentId").value.trim();
        const studentName = getElement("studentName").value.trim();
        const grade = getElement("grade").value;
        const academicYear = getElement("academicYear").value;
        const term = getElement("termSelect").value;
        const purpose = getElement("purpose").value;
        const parentName = getElement("parentName").value.trim();
        const parentPhone = getElement("parentPhone").value.trim();
        const amount = Number(getElement("amountPaid").value);
        const paymentDate = getElement("paymentDate").value;

        if (
            !studentId ||
            !studentName ||
            !grade ||
            !academicYear ||
            !term ||
            !purpose ||
            !parentName ||
            !parentPhone ||
            !paymentDate
        ) {
            alert("Please complete all payment fields.");
            return;
        }

        if (!Number.isSafeInteger(amount) || amount <= 0) {
            alert("Enter a valid payment amount.");
            return;
        }

        const payments = getRecords(STORAGE.fees);

        const newPayment = {
            id: Date.now(),
            studentId: studentId,
            studentName: studentName,
            grade: grade,
            academicYear: academicYear,
            term: term,
            purpose: purpose,
            parentName: parentName,
            parentPhone: parentPhone,
            amount: amount,
            paymentDate: paymentDate
        };

        payments.push(newPayment);

        if (saveRecords(STORAGE.fees, payments)) {

            alert("Payment recorded successfully!");

            feeForm.reset();

            updateFeeDashboard();
            displayPaymentHistory();

        }

    });

}


/* =========================================
   10. UPDATE SCHOOL FEES DASHBOARD
========================================= */

function updateFeeDashboard() {

    const payments = getRecords(STORAGE.fees);

    // Count only payments for school fees.
    // Uniform and other payments are not included.

    const schoolFeePayments = payments.filter(function (payment) {
        return payment.purpose === "School Fees";
    });

    const totalPaid = schoolFeePayments.reduce(
        function (total, payment) {
            return total + Number(payment.amount || 0);
        },
        0
    );

    const remaining = Math.max(
        EXPECTED_SCHOOL_FEES - totalPaid,
        0
    );

    if (getElement("totalExpected")) {
        getElement("totalExpected").textContent =
            formatMoney(EXPECTED_SCHOOL_FEES);
    }

    if (getElement("totalPaid")) {
        getElement("totalPaid").textContent =
            formatMoney(totalPaid);
    }

    if (getElement("totalRemaining")) {
        getElement("totalRemaining").textContent =
            formatMoney(remaining);
    }

}

updateFeeDashboard();


/* =========================================
   11. DISPLAY PAYMENT HISTORY
========================================= */

function displayPaymentHistory(searchText = "") {

    const tableBody = getElement("paymentHistoryBody");

    if (!tableBody) return;

    const payments = getRecords(STORAGE.fees);

    const search = searchText.toLowerCase().trim();

    const filteredPayments = payments.filter(function (payment) {

        return payment.studentName.toLowerCase().includes(search) ||
               payment.studentId.toLowerCase().includes(search);

    });

    tableBody.replaceChildren();

    if (filteredPayments.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 7;
        cell.textContent = "No matching payment records found.";

        row.appendChild(cell);
        tableBody.appendChild(row);

        return;
    }

    filteredPayments.slice().reverse().forEach(function (payment) {

        const row = document.createElement("tr");

        const values = [
            payment.studentId,
            payment.studentName,
            payment.grade,
            payment.purpose,
            payment.term + " (" + payment.academicYear + ")",
            formatMoney(payment.amount),
            payment.paymentDate
        ];

        values.forEach(function (value) {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        tableBody.appendChild(row);

    });

}

displayPaymentHistory();


/* =========================================
   12. SEARCH PAYMENT HISTORY
========================================= */

const paymentSearch = getElement("paymentSearch");

if (paymentSearch) {

    paymentSearch.addEventListener("input", function () {

        displayPaymentHistory(paymentSearch.value);

    });

}


/* =========================================
   13. LIBRARY STATISTICS
========================================= */

function getLibraryStatistics() {

    const borrowedBooks = getRecords(STORAGE.borrowed);
    const returnedBooks = getRecords(STORAGE.returned);

    const currentlyBorrowed = borrowedBooks.filter(function (book) {
        return book.returned === false;
    });

    return {
        totalBorrowingRecords: borrowedBooks.length,
        currentlyBorrowed: currentlyBorrowed.length,
        totalReturned: returnedBooks.length
    };

}

console.log("Library Statistics:", getLibraryStatistics());


/* =========================================
   14. SYSTEM INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    displayDashboard();
    updateFeeDashboard();
    displayPaymentHistory();

    console.log("G.S Nyange A School Management System loaded.");

});

