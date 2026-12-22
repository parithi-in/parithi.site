
// ==================================
// PARITHII PORTFOLIO JAVASCRIPT
// ==================================


// 1. PAGE LOAD ANIMATION

document.addEventListener("DOMContentLoaded", function () {

    document.body.classList.add("page-loaded");

});


// 2. SMOOTH SCROLL NAVIGATION

const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId = link.getAttribute("href");

        if (targetId && targetId.startsWith("#")) {

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }

    });

});


// 3. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    "section h2, .education-card, .skill-card, .project-card, .journey-item, .service-card"
);

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


// 4. HANGING ROPE CONTACT ANIMATION

const ropeButton = document.getElementById("ropeButton");

const contactPanel = document.getElementById("contactPanel");

const closePanel = document.getElementById("closePanel");


if (ropeButton && contactPanel && closePanel) {

    ropeButton.addEventListener("click", function() {

        ropeButton.classList.add("pulled");

        contactPanel.classList.add("active");

    });


    closePanel.addEventListener("click", function() {

        contactPanel.classList.remove("active");

        ropeButton.classList.remove("pulled");

    });

}


// 5. ESCAPE KEY TO CLOSE CONTACT PANEL

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && contactPanel) {

        contactPanel.classList.remove("active");

        if (ropeButton) {
            ropeButton.classList.remove("pulled");
        }

    }

});


// 6. SKILL CARD HOVER EFFECT

const skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach(function(card) {

    card.addEventListener("mouseenter", function() {

        card.style.transform = "translateY(-8px) scale(1.04)";

    });

    card.addEventListener("mouseleave", function() {

        card.style.transform = "";

    });

});


// 7. CURRENT YEAR IN FOOTER

const yearElement = document.getElementById("currentYear");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}
// CONTACT FORM SUBMISSION

const contactForm = document.querySelector("#contact form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        const name = contactForm.querySelector(
            'input[name="name"]'
        );

        const email = contactForm.querySelector(
            'input[name="email"]'
        );

        const message = contactForm.querySelector(
            'textarea[name="message"]'
        );

        // Check empty fields
        if (
            !name.value.trim() ||
            !email.value.trim() ||
            !message.value.trim()
        ) {
            event.preventDefault();

            alert("Please fill all the fields!");

            return;
        }

        // Check email format
        if (!email.checkValidity()) {
            event.preventDefault();

            alert("Please enter a valid email address!");

            return;
        }

        // Allow FormSubmit to send the message
        alert("Your message is being submitted!");

    });

}
