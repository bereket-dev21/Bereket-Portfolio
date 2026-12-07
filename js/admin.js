const token = sessionStorage.getItem("adminToken");

if (!token) {
    window.location.href = "admin-login.html";
    throw new Error("Admin login required");
}
const messagesList = document.getElementById("messagesList");
const totalMessages = document.getElementById("totalMessages");
const newMessages = document.getElementById("newMessages");
const searchInput = document.getElementById("searchMessages");
// Load Contact Messages
async function loadMessages() {
    try {
        const response = await fetch("http://localhost:5000/api/contact", {
    method: "GET",
    headers: {
        "Authorization": `Bearer ${token}`
    }
});
        const result = await response.json();

        if (!result.success) {
            messagesList.textContent = "Failed to load messages.";
            return;
        }

        const messages = result.data;

        totalMessages.textContent = messages.length;
        newMessages.textContent = messages.length;

        if (messages.length === 0) {
            messagesList.textContent = "No messages found.";
            return;
        }

        messagesList.innerHTML = "";

        messages.forEach(message => {
            const card = document.createElement("div");
            card.className = "message-card";

            const name = document.createElement("h3");
            name.textContent = message.name;

            const email = document.createElement("p");
            email.textContent = "Email: " + message.email;

            const subject = document.createElement("p");
            subject.textContent = "Subject: " + (message.subject || "No subject");

            const content = document.createElement("p");
            content.textContent = message.message;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete Message";
            deleteButton.className = "delete-btn";
            // Reply Button
const replyButton = document.createElement("button");

replyButton.textContent = "Reply";
replyButton.className = "reply-btn";

replyButton.addEventListener("click", () => {
    const subject = encodeURIComponent("Re: " + (message.subject || "Portfolio Contact"));
    const body = encodeURIComponent(
        "Hello " + message.name + ",\n\nThank you for contacting me.\n\nBest regards,\nBereket Yaregal"
    );

    window.location.href =
        `mailto:${message.email}?subject=${subject}&body=${body}`;
});

            deleteButton.addEventListener("click", () => {
                deleteMessage(message.id);
            });

            card.append(name, email, subject, content, replyButton, deleteButton);
            messagesList.appendChild(card);
        });

    } catch (error) {
        console.error("Error:", error);
        messagesList.textContent = "Cannot connect to server.";
    }
}
// Search Messages
searchInput.addEventListener("input", function () {
    const searchValue = this.value.toLowerCase().trim();

    const messageCards = document.querySelectorAll(".message-card");

    messageCards.forEach(card => {
        const messageText = card.textContent.toLowerCase();

        card.style.display = messageText.includes(searchValue)
            ? "block"
            : "none";
    });
});
// Delete Message
async function deleteMessage(id) {
    const confirmDelete = confirm("Are you sure you want to delete this message?");

    if (!confirmDelete) return;

    try {
       const response = await fetch(`http://localhost:5000/api/contact/${id}`, {
    method: "DELETE",
    headers: {
        "Authorization": `Bearer ${token}`
    }
});

        const result = await response.json();

        if (result.success) {
            alert("Message deleted successfully!");
            loadMessages();
        } else {
            alert("Failed: " + result.message);
        }

    } catch (error) {
        console.error("Delete Error:", error);
        alert("Cannot connect to server.");
    }
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", function(event) {
    event.preventDefault();

    sessionStorage.removeItem("adminToken");

    window.location.href = "admin-login.html";
});

loadMessages();
