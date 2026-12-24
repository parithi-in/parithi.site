
// ==========================================
// PARITHII PORTFOLIO
// PROFESSIONAL BLACK + RED JAVASCRIPT
// ==========================================


// 1. PAGE LOAD

document.addEventListener("DOMContentLoaded", function () {

    document.body.classList.add("page-loaded");

});


// 2. SMOOTH SCROLL

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        if (targetId && targetId.startsWith("#")) {

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        }

    });

});


// 3. TYPING ANIMATION

const typingText = document.querySelector(".typing-text");

if (typingText) {

    const originalText = typingText.textContent.trim();

    typingText.textContent = "";

    let index = 0;

    function typeEffect() {

        if (index < originalText.length) {

            typingText.textContent += originalText.charAt(index);

            index++;

            setTimeout(typeEffect, 65);

        }

    }

    typeEffect();

}


// 4. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    "section h2, section > h3, section > p, " +
    ".education-card, .skill-card, .project-card, " +
    ".journey-content, .service-card, .about-details"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("show");

    });

}


// 5. HANGING ROPE ANIMATION

const ropeButton = document.getElementById("ropeButton");

const contactPanel = document.getElementById("contactPanel");

const closePanel = document.getElementById("closePanel");


function openContactPanel() {

    if (contactPanel && ropeButton) {

        contactPanel.classList.add("active");

        ropeButton.classList.add("pulled");

    }

}


function closeContactPanel() {

    if (contactPanel && ropeButton) {

        contactPanel.classList.remove("active");

        ropeButton.classList.remove("pulled");

    }

}


if (ropeButton) {

    ropeButton.addEventListener("click", openContactPanel);

}


if (closePanel) {

    closePanel.addEventListener("click", closeContactPanel);

}


// 6. ESCAPE KEY TO CLOSE PANEL

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeContactPanel();

    }

});


// 7. SKILL CARD ANIMATION

const skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {

        card.style.transform = "translateY(-10px) scale(1.04)";

    });

    card.addEventListener("mouseleave", function () {

        card.style.transform = "";

    });

});


// 8. ACTIVE NAVIGATION

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                navLinks.forEach(function (link) {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {

                        link.classList.add("active");

                    }

                });

            }

        });

    },

    {
        threshold: 0.4
    }

);

sections.forEach(function (section) {

    sectionObserver.observe(section);

});


// 9. CURRENT YEAR

const yearElement = document.getElementById("currentYear");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 10. CONTACT FORM VALIDATION

const contactForm = document.querySelector("#contact form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        const name = contactForm.querySelector(
            'input[name="name"]'
        );

        const email = contactForm.querySelector(
            'input[name="email"]'
        );

        const message = contactForm.querySelector(
            'textarea[name="message"]'
        );

        if (
            !name.value.trim() ||
            !email.value.trim() ||
            !message.value.trim()
        ) {

            event.preventDefault();

            alert("Please fill all the fields!");

            return;

        }

        if (!email.checkValidity()) {

            event.preventDefault();

            alert("Please enter a valid email address!");

            return;

        }

        alert("Your message is being submitted!");

    });

}


// 11. CLOSE PANEL WHEN CONTACT LINK IS CLICKED

const panelContactLink = contactPanel
    ? contactPanel.querySelector('a[href="#contact"]')
    : null;

if (panelContactLink) {

    panelContactLink.addEventListener("click", function () {

        closeContactPanel();

    });

}


