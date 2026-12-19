/* =========================================================
   LOVE PLUSH - MENU, MESSAGES AND ANIMATIONS
   Loaded on every page, before script.js / cart.js
========================================================= */

(function () {

    const reduceMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;


    /* PHONE MENU */

    const menuToggle = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".nav-links");

    function setMenu(open) {

        menu.classList.toggle("open", open);
        menuToggle.setAttribute("aria-expanded", open);
        menuToggle.querySelector("i").className =
            open ? "fa-solid fa-xmark" : "fa-solid fa-bars";

    }

    menuToggle.addEventListener("click", () =>
        setMenu(!menu.classList.contains("open"))
    );

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") setMenu(false);
    });

    document.addEventListener("click", event => {
        if (!event.target.closest(".navbar")) setMenu(false);
    });


    /* SMALL MESSAGE AT THE BOTTOM (instead of alert) */

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.append(toast);

    let toastTimer;

    window.showToast = function (message) {

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);
        toastTimer = setTimeout(
            () => toast.classList.remove("show"),
            3200
        );

    };


    /* PRODUCT FLIES INTO THE CART */

    window.flyToCart = function (image) {

        if (reduceMotion || !image) return;

        const badge = document.querySelector(".cart-btn span");
        const from = image.getBoundingClientRect();
        const to = badge.parentElement.getBoundingClientRect();
        const copy = image.cloneNode();

        copy.className = "flying-image";
        copy.alt = "";
        copy.style.left = from.left + "px";
        copy.style.top = from.top + "px";
        copy.style.width = from.width + "px";
        copy.style.height = from.height + "px";
        document.body.append(copy);

        const x = to.left + to.width / 2 - from.left - from.width / 2;
        const y = to.top + to.height / 2 - from.top - from.height / 2;

        copy.animate(
            [
                { transform: "none", opacity: 1 },
                {
                    transform: `translate(${x * 0.5}px, ${y * 0.5 - 70}px) scale(0.55) rotate(10deg)`,
                    opacity: 1
                },
                {
                    transform: `translate(${x}px, ${y}px) scale(0.08) rotate(24deg)`,
                    opacity: 0.4
                }
            ],
            { duration: 750, easing: "cubic-bezier(0.5, 0, 0.3, 1)" }
        ).onfinish = () => {

            copy.remove();

            badge.classList.remove("bump");
            void badge.offsetWidth;
            badge.classList.add("bump");

        };

    };


    if (reduceMotion) return;


    /* YARN BALL ROLLS ALONG THE HEADER WHILE SCROLLING */

    const thread = document.createElement("div");
    thread.className = "scroll-thread";
    thread.innerHTML = '<img src="./images/yarn.webp" alt="">';
    document.querySelector(".navbar").append(thread);

    let waiting = false;

    function rollYarn() {

        const distance =
            document.documentElement.scrollHeight - window.innerHeight;

        thread.style.setProperty(
            "--scroll",
            distance > 0 ? Math.min(1, window.scrollY / distance) : 0
        );

        waiting = false;

    }

    window.addEventListener("scroll", () => {

        if (waiting) return;

        waiting = true;
        requestAnimationFrame(rollYarn);

    }, { passive: true });

    rollYarn();


    /* CARDS AND PICTURES APPEAR WHILE SCROLLING */

    const appearing = document.querySelectorAll(
        ".product-card, .category-card, .values-grid > div, .story-image, .story-visual, .contact-item, .contact-form, .custom-order"
    );

    const observer = new IntersectionObserver(entries => {

        entries
            .filter(entry => entry.isIntersecting)
            .forEach((entry, index) => {

                observer.unobserve(entry.target);
                entry.target.style.opacity = "";

                entry.target.animate(
                    [
                        { opacity: 0, transform: "translateY(44px) scale(0.97)" },
                        { opacity: 1, transform: "none" }
                    ],
                    {
                        duration: 750,
                        delay: index * 90,
                        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
                        fill: "backwards"
                    }
                );

            });

    }, { threshold: 0.1 });

    appearing.forEach(element => {
        element.style.opacity = "0";
        observer.observe(element);
    });

})();
