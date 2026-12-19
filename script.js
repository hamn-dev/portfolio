// LOGO + SIDEBAR

const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");

// The sidebar is commented out in index.html, so check that it exists
if (menuToggle && sidebar) {

    menuToggle.addEventListener("click", function () {

        // Sidebar open / close
        sidebar.classList.toggle("show");

        // Animation on logo HF
        menuToggle.classList.remove("animate");

        // Animation restart
        void menuToggle.offsetWidth;

        menuToggle.classList.add("animate");

    });

}


// PHONE MENU

const navBtn = document.getElementById("nav-btn");
const navLinks = document.getElementById("nav-links");

function setMenu(open) {

    navLinks.classList.toggle("open", open);
    navBtn.setAttribute("aria-expanded", open);
    navBtn.querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";

}

navBtn.addEventListener("click", function () {
    setMenu(!navLinks.classList.contains("open"));
});

// Close after choosing a link, or clicking outside the menu
document.addEventListener("click", function (e) {
    if (e.target.closest(".nav-links a") || !e.target.closest(".navbar")) {
        setMenu(false);
    }
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        setMenu(false);
    }
});


// CONTACT ME

function openWhatsApp() {

    window.open(
        "https://wa.me/923332405510?text=Hello%20Hamna,%20I%20want%20to%20discuss%20a%20project.",
        "_blank"
    );

}


// FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    // Form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();


    // Check empty fields

    if (
        name === "" ||
        email === "" ||
        subject === "" ||
        message === ""
    ) {

        alert("Please fill in all fields!");

        return;
    }


    // Your WhatsApp Number

    const phoneNumber = "923332405510";


    // Message that will be sent to WhatsApp

    const whatsappMessage =
        `Hello Hamna! 👋

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}`;


    // Create WhatsApp link

    const whatsappURL =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;


    // Open WhatsApp

    window.open(whatsappURL, "_blank");


    // Clear form

    contactForm.reset();

});


// ANIMATIONS WHILE SCROLLING
// (the first screen is animated in style.css)

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const smooth = "cubic-bezier(0.2, 0.8, 0.2, 1)";

// Runs the action once, when the element comes on screen
function whenVisible(element, action) {

    const observer = new IntersectionObserver(function (entries) {

        if (entries[0].isIntersecting) {
            observer.disconnect();
            action();
        }

    }, { threshold: 0.15 });

    observer.observe(element);

}

// Elements come up one after another
function comeUp(trigger, elements) {

    elements.forEach(element => element.style.opacity = "0");

    whenVisible(trigger, function () {

        elements.forEach(function (element, index) {

            element.style.opacity = "";

            element.animate(
                [
                    { opacity: 0, transform: "translateY(50px)" },
                    { opacity: 1, transform: "none" }
                ],
                { duration: 800, delay: index * 130, easing: smooth, fill: "backwards" }
            );

        });

    });

}

if (!reduceMotion) {

    // Single blocks
    document.querySelectorAll(
        ".about-image, .about-content, .highlight-card, " +
        ".skills-heading, .skills-image, .technical-card, .skills-quote, " +
        ".heading-text, .project-illustration, .project-btn, " +
        ".contact-hero-text, .contact-hero-image, .contact-info, .contact-form, .contact-bottom"
    ).forEach(element => comeUp(element, [element]));

    // Groups
    document.querySelectorAll(".right-skills, .tools-list, .soft-skills, .containere")
        .forEach(group => comeUp(group, [...group.children]));

    // Skill bars fill up and the numbers count
    document.querySelectorAll(".skill-row").forEach(function (row) {

        const bar = row.querySelector(".progress");
        const number = row.querySelector(".percentage");
        const end = parseInt(number.textContent);

        bar.style.transform = "scaleX(0)";
        number.textContent = "0%";

        whenVisible(row, function () {

            bar.style.transform = "";
            bar.animate(
                [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
                { duration: 1400, easing: smooth }
            );

            const start = performance.now();

            function count(now) {
                const part = Math.min(Math.max((now - start) / 1100, 0), 1);
                number.textContent = Math.round(end * part) + "%";
                if (part < 1) requestAnimationFrame(count);
            }

            requestAnimationFrame(count);

        });

    });

}
