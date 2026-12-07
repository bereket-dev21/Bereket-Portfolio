
(() => {
    console.log("Contact Form JavaScript Loaded!");

    const API_BASE_URL = "https://bereket-portfolio-api-ur4x.onrender.com";
    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const formData = {
            name: contactForm.querySelector('[name="name"]').value.trim(),
            email: contactForm.querySelector('[name="email"]').value.trim(),
            subject: contactForm.querySelector('[name="subject"]').value.trim(),
            message: contactForm.querySelector('[name="message"]').value.trim()
        };

        if (!formData.name || !formData.email || !formData.message) {
            alert("Please fill in your name, email, and message.");
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/contact`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                alert("Thank you! Your message was sent successfully.");
                contactForm.reset();
            } else {
                alert("Failed: " + (result.message || "Unable to send message."));
            }

        } catch (error) {
            console.error("Contact Form Error:", error);
            alert("Cannot connect to server. Please try again.");
        }
    });
})();
