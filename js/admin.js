
(() => {
    "use strict";

    // =====================================
    // BACKEND API
    // =====================================
   const API_BASE_URL =
    "https://bereket-portfolio-api-ur4x.onrender.com";

    // =====================================
    // HTML ELEMENTS
    // =====================================
    const messagesList =
        document.getElementById("messagesList");

    const totalMessages =
        document.getElementById("totalMessages");

    const newMessages =
        document.getElementById("newMessages");

    const searchInput =
        document.getElementById("searchMessages");

    const logoutBtn =
        document.getElementById("logoutBtn");

    // =====================================
    // ADMIN TOKEN
    // =====================================
    const token = sessionStorage.getItem("adminToken");

    let allMessages = [];

    // =====================================
    // CHECK ADMIN LOGIN
    // =====================================
    if (!token) {
        window.location.href = "admin-login.html";
        return;
    }

    if (!messagesList) {
        console.error("messagesList element not found!");
        return;
    }

    // =====================================
    // LOAD CONTACT MESSAGES
    // =====================================
    async function loadMessages() {
        messagesList.textContent = "Loading messages...";

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/contact`,
                {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (response.status === 401) {
                sessionStorage.removeItem("adminToken");

                alert("Your session expired. Please login again.");

                window.location.href = "admin-login.html";
                return;
            }

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Failed to load messages."
                );
            }

            allMessages = Array.isArray(result.data)
                ? result.data
                : [];

            updateStatistics();
            displayMessages(allMessages);

        } catch (error) {
            console.error("Load Messages Error:", error);

            messagesList.textContent =
                "Unable to load messages. Please refresh the page.";
        }
    }

    // =====================================
    // UPDATE STATISTICS
    // =====================================
    function updateStatistics() {
        if (totalMessages) {
            totalMessages.textContent = allMessages.length;
        }

        if (newMessages) {
            newMessages.textContent = allMessages.length;
        }
    }

    // =====================================
    // DISPLAY MESSAGES
    // =====================================
    function displayMessages(messages) {
        messagesList.innerHTML = "";

        if (!messages.length) {
            messagesList.textContent = "No contact messages found.";
            return;
        }

        messages.forEach((message) => {
            const card = document.createElement("div");
            card.className = "message-card";

            card.style.cssText = `
                background: #12233D;
                color: #ffffff;
                border: 1px solid #D4AF37;
                border-radius: 10px;
                padding: 20px;
                margin-bottom: 20px;
            `;

            const name = document.createElement("h3");
            name.textContent = message.name || "No name";
            name.style.color = "#D4AF37";

            const email = document.createElement("p");
            email.textContent = "Email: " + (message.email || "No email");

            const subject = document.createElement("p");
            subject.textContent =
                "Subject: " + (message.subject || "No subject");

            const content = document.createElement("p");
            content.textContent =
                "Message: " + (message.message || "");
            content.style.whiteSpace = "pre-wrap";

            const date = document.createElement("p");
            date.textContent = message.created_at
                ? "Date: " + new Date(message.created_at).toLocaleString()
                : "";
            date.style.color = "#D4AF37";

            // REPLY BUTTON
            const replyBtn = document.createElement("button");
            replyBtn.textContent = "Reply";

            replyBtn.style.cssText = `
                background: #D4AF37;
                color: #081426;
                border: none;
                padding: 10px 18px;
                border-radius: 6px;
                cursor: pointer;
                margin-right: 10px;
                font-weight: bold;
            `;

            replyBtn.addEventListener("click", () => {
                const replySubject = encodeURIComponent(
                    "Re: " + (message.subject || "Portfolio Contact")
                );

                const body = encodeURIComponent(
                    "Hello " + (message.name || "") +
                    ",\n\nThank you for contacting me.\n\n" +
                    "Best regards,\nBereket Yaregal"
                );

                window.location.href =
                    `mailto:${message.email}?subject=${replySubject}&body=${body}`;
            });

            // DELETE BUTTON
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete Message";

            deleteBtn.style.cssText = `
                background: #b83232;
                color: white;
                border: none;
                padding: 10px 18px;
                border-radius: 6px;
                cursor: pointer;
                margin-top: 10px;
                font-weight: bold;
            `;

            deleteBtn.addEventListener("click", () => {
                deleteMessage(message.id);
            });

            card.append(
                name,
                email,
                subject,
                content,
                date,
                replyBtn,
                deleteBtn
            );

            messagesList.appendChild(card);
        });
    }

    // =====================================
    // SEARCH MESSAGES
    // =====================================
    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const searchTerm = this.value.toLowerCase().trim();

            const filteredMessages = allMessages.filter(message => {
                return (
                    String(message.name || "").toLowerCase().includes(searchTerm) ||
                    String(message.email || "").toLowerCase().includes(searchTerm) ||
                    String(message.subject || "").toLowerCase().includes(searchTerm) ||
                    String(message.message || "").toLowerCase().includes(searchTerm)
                );
            });

            displayMessages(filteredMessages);
        });
    }

    // =====================================
    // DELETE MESSAGE
    // =====================================
    async function deleteMessage(id) {
        const confirmDelete = confirm(
            "Are you sure you want to delete this message?"
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/contact/${encodeURIComponent(id)}`,
                {
                    method: "DELETE",
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (response.status === 401) {
                sessionStorage.removeItem("adminToken");
                window.location.href = "admin-login.html";
                return;
            }

            if (response.ok && result.success) {
                alert("Message deleted successfully!");
                await loadMessages();
            } else {
                alert(result.message || "Failed to delete message.");
            }

        } catch (error) {
            console.error("Delete Message Error:", error);
            alert("Cannot connect to server.");
        }
    }

    // =====================================
    // LOGOUT
    // =====================================
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            sessionStorage.removeItem("adminToken");
            window.location.href = "admin-login.html";
        });
    }

    // =====================================
    // START DASHBOARD
    // =====================================
    loadMessages();

})();
