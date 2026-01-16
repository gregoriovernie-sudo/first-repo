document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const userData = {
                fullName: document.getElementById("fullName").value.trim(),
                email: document.getElementById("email").value.trim(),
                password: document.getElementById("password").value,
                confirmPassword: document.getElementById("confirmPassword").value,
                role: "User" // default role
            };

            registerUser(userData);
        });
    }
});

/**
 * Handle user registration
 */
function registerUser(user) {

    if (!user.fullName || !user.email || !user.password || !user.confirmPassword) {
        alert("Please fill in all fields.");
        return;
    }

    if (user.password !== user.confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    const existingUsers = getUsers();

    const isDuplicate = existingUsers.some(u => u.email === user.email);
    if (isDuplicate) {
        alert("This email is already registered.");
        return;
    }

    const { confirmPassword, ...userToSave } = user;
    existingUsers.push(userToSave);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    alert("Registration successful!");
    window.location.href = "login.html";
}


document.addEventListener("DOMContentLoaded", initLogin);

function initLogin() {
    const loginForm = document.getElementById("loginForm");
    if (!loginForm) return;

    loginForm.addEventListener("submit", handleLogin);
}

function handleLogin(e) {
    e.preventDefault();

    const loginData = {
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value
    };

    if (!loginData.email || !loginData.password) {
        alert("Please fill in all fields.");
        return;
    }

    const users = getUsers();
    const user = users.find(
        u => u.email === loginData.email && u.password === loginData.password
    );

    if (!user) {
        alert("Invalid email or password.");
        return;
    }

    // SAVE LOGGED-IN USER
    sessionStorage.setItem("currentUser", JSON.stringify(user));

    alert("Login successful!");
    window.location.href = "dashboard.html";
}


document.addEventListener("DOMContentLoaded", loadDashboard);

function loadDashboard() {
    const user = JSON.parse(sessionStorage.getItem("currentUser"));
    if (!user) return;

    const nameEl = document.getElementById("userName");
    const emailEl = document.getElementById("userEmail");
    const roleEl = document.getElementById("userRole");

    if (nameEl) nameEl.textContent = user.fullName;
    if (emailEl) emailEl.textContent = user.email;
    if (roleEl) roleEl.textContent = user.role;
}

function logout() {
    sessionStorage.removeItem("currentUser");
    window.location.href = "login.html";
}


function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}


