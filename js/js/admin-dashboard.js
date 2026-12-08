
const token = sessionStorage.getItem("adminToken");

if (!token) {
    window.location.href = "admin-login.html";
}

const logoutBtn = document.getElementById("logoutBtn");
const messagesContainer = document.getElementById("messagesContainer");
const totalMessages = document.getElementById("totalMessages");

logoutBtn.addEventListener("click", function () {
    sessionStorage.removeItem("adminToken");
    window.location.href = "admin-login.html";
});

async function loadMessages() {
    try {
        const response = await fetch("https://bereket-portfolio-api-ur4x.onrender.com/api/contact", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (response.status === 401 || response.status === 403) {
            sessionStorage.removeItem("adminToken");
            window.location.href = "admin-login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("Failed to load messages");
        }

       const result = await response.json();
       console.log("API STATUS:", response.status);
console.log("API RESPONSE:", result);

if (!result.success || !Array.isArray(result.data)) {
    throw new Error("Invalid messages response");
}

const messages = result.data;

        totalMessages.textContent = messages.length;
        messagesContainer.innerHTML = "";

        if (messages.length === 0) {
            messagesContainer.innerHTML = "<p>No messages found.</p>";
            return;
        }

        messages.forEach(message => {
            const card = document.createElement("div");
            card.className = "message-card";

            const name = document.createElement("h3");
            name.textContent = message.name || "No name";

            const email = document.createElement("p");
            email.textContent = "Email: " + (message.email || "");

            const content = document.createElement("p");
            content.textContent = "Message: " + (message.message || "");

            const deleteBtn = document.createElement("button");
            deleteBtn.className = "delete-btn";
            deleteBtn.textContent = "Delete";

            deleteBtn.addEventListener("click", () => {
                deleteMessage(message.id);
            });

            card.append(name, email, content, deleteBtn);
            messagesContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Dashboard Error:", error);
        messagesContainer.textContent = "Cannot load messages. Check server connection.";
    }
}

async function deleteMessage(id) {
    if (!confirm("Are you sure you want to delete this message?")) {
        return;
    }

    try {
       const response = await fetch(`https://bereket-portfolio-api-ur4x.onrender.com/api/contact/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        loadMessages();

    } catch (error) {
        console.error("Delete Error:", error);
        alert("Unable to delete message.");
    }
}

loadMessages();
