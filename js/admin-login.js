
(() => {
    const API_BASE_URL = "https://bereket-portfolio-api-ur4x.onrender.com";

    const adminLoginForm = document.getElementById("adminLoginForm");
    const loginMessage = document.getElementById("loginMessage");

    if (!adminLoginForm || !loginMessage) {
        console.error("Admin login form or message element not found.");
        return;
    }

    adminLoginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;

        loginMessage.textContent = "Logging in...";
        loginMessage.style.color = "#D4AF37";

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/admin/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ username, password })
                }
            );

            const result = await response.json();

            if (response.ok && result.success && result.token) {
                sessionStorage.setItem("adminToken", result.token);
                loginMessage.textContent = "Login successful!";
                loginMessage.style.color = "lightgreen";

                window.location.href = "admin-dashboard.html";
            } else {
                loginMessage.textContent =
                    result.message || "Invalid username or password.";
                loginMessage.style.color = "red";
            }

        } catch (error) {
            console.error("Admin Login Error:", error);
            loginMessage.textContent = "Cannot connect to server.";
            loginMessage.style.color = "red";
        }
    });
})();
