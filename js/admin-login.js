const adminLoginForm = document.getElementById("adminLoginForm");
const loginMessage = document.getElementById("loginMessage");

adminLoginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    loginMessage.textContent = "Logging in...";
    loginMessage.style.color = "#D4AF37";

    try {
        const response = await fetch("http://localhost:5000/api/admin/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const result = await response.json();

        if (result.success) {
            sessionStorage.setItem("adminToken", result.token);

            loginMessage.textContent = "Login successful!";
            loginMessage.style.color = "lightgreen";

            window.location.href = "admin-dashboard.html";
        } else {
            loginMessage.textContent = result.message;
            loginMessage.style.color = "red";
        }

    } catch (error) {
        console.error("Admin Login Error:", error);

        loginMessage.textContent = "Cannot connect to server.";
        loginMessage.style.color = "red";
    }
});