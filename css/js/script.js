
// CONTACT FORM

console.log("Contact Form JavaScript Loaded!");

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const formData = {
        name: contactForm.querySelector('[name="name"]').value,
        email: contactForm.querySelector('[name="email"]').value,
        subject: contactForm.querySelector('[name="subject"]').value,
        message: contactForm.querySelector('[name="message"]').value
    };

    try {
        const response = await fetch("http://localhost:5000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (result.success) {
            alert("Thank you! Your message was sent successfully.");
            contactForm.reset();
        } else {
            alert("Failed: " + result.message);
        }

    } catch (error) {
        console.error("Error:", error);
        alert("Cannot connect to server. Please try again.");
    }
});

// MOBILE HAMBURGER MENU

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuToggle.innerHTML = "✕";
    } else {
        menuToggle.innerHTML = "☰";
    }
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.innerHTML = "☰";
    });
});

// PROFESSIONAL SCROLL ANIMATIONS

const animatedSections = document.querySelectorAll(
    ".about-section, .skills-section, .projects-section, .services-section, .contact-section"
);

animatedSections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(35px)";
    section.style.transition = "opacity 0.8s ease, transform 0.8s ease";
});

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            animationObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

animatedSections.forEach((section) => {
    animationObserver.observe(section);
});
