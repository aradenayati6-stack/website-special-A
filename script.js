
// ============================
// ARAD W. - JAVASCRIPT
// ============================

// Language System

const languageBtn = document.getElementById("languageBtn");

let currentLanguage = "en";

function changeLanguage(language) {

    currentLanguage = language;

    document.documentElement.lang = language;
    document.body.classList.toggle("fa", language === "fa");

    // Change text direction
    document.documentElement.dir =
        language === "fa" ? "rtl" : "ltr";

    // Update all translated elements
    document.querySelectorAll("[data-en]").forEach(element => {

        const text = element.getAttribute(`data-${language}`);

        if (text !== null) {
            element.innerHTML = text;
        }

    });

    // Update button
    languageBtn.textContent =
        language === "en" ? "FA" : "EN";

    // Close mobile menu
    navLinks.classList.remove("active");
}

languageBtn.addEventListener("click", () => {

    const nextLanguage =
        currentLanguage === "en" ? "fa" : "en";

    changeLanguage(nextLanguage);

});


// Mobile Navigation

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });

});


// Scroll Reveal Animation

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});


// Contact Form

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!contactForm.reportValidity()) {
        return;
    }

    const message = currentLanguage === "en"
        ? "Your message is ready. Connect a backend or email service to receive messages."
        : "پیام شما آماده است. برای دریافت واقعی پیام‌ها باید سایت را به بک‌اند یا سرویس ایمیل متصل کنید.";

    formStatus.textContent = message;

});


// Dynamic Copyright Year

const year = new Date().getFullYear();

document.querySelectorAll(".footer p").forEach(element => {

    const englishText = element.getAttribute("data-en");
    const persianText = element.getAttribute("data-fa");

    element.setAttribute(
        "data-en",
        `© ${year} Arad W. All rights reserved.`
    );

    element.setAttribute(
        "data-fa",
        `© ${year} تمامی حقوق برای Arad W. محفوظ است.`
    );

    element.innerHTML =
        currentLanguage === "en"
            ? element.getAttribute("data-en")
            : element.getAttribute("data-fa");

});

console.log("ARAD W. Website Initialized Successfully.");
