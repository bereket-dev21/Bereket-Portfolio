
(() => {
    console.log("Contact Form JavaScript Loaded!");

    // BACKEND API URL
    const API_BASE_URL = "https://bereket-portfolio-api-ur4x.onrender.com";

    // CONTACT FORM
    const contactForm = document.getElementById("contactForm");

    if (!contactForm) {
        console.error("Contact form not found!");
        return;
    }

    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        // GET FORM DATA
        const formData = {
            name: contactForm.querySelector('[name="name"]').value.trim(),
            email: contactForm.querySelector('[name="email"]').value.trim(),
            subject: contactForm.querySelector('[name="subject"]').value.trim(),
            message: contactForm.querySelector('[name="message"]').value.trim()
        };

        // VALIDATION
        if (!formData.name || !formData.email || !formData.message) {
            alert("Please fill in your name, email, and message.");
            return;
        }

        const submitButton = contactForm.querySelector(
            'button[type="submit"], input[type="submit"]'
        );

        const originalText = submitButton
            ? submitButton.textContent
            : "";

        if (submitButton) {
            submitButton.disabled = true;
            if (submitButton.tagName === "BUTTON") {
                submitButton.textContent = "Sending...";
            }
        }

        try {
            console.log("Sending contact message to backend...");

            const response = await fetch(
                `${API_BASE_URL}/api/contact`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const result = await response.json();

            if (response.ok && result.success) {
                alert("Thank you! Your message was sent successfully!");
                contactForm.reset();
            } else {
                console.error("Server Error:", result);
                alert(
                    "Failed: " +
                    (result.message || "Unable to send message.")
                );
            }

        } catch (error) {
            console.error("Contact Form Error:", error);

            alert(
                "Cannot connect to server. Please check your internet connection and try again."
            );

        } finally {
            if (submitButton) {
                submitButton.disabled = false;

                if (submitButton.tagName === "BUTTON") {
                    submitButton.textContent = originalText || "Send Message";
                }
            }
        }
    });
})();
