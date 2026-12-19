/* LOVE PLUSH - COMPLETE SCRIPT.JS */


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector("nav");
const navLinks = document.querySelectorAll(".nav-links a");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        if (nav) {
            nav.classList.toggle("active");
        }

        const icon = menuBtn.querySelector("i");

        if (icon && nav) {

            if (nav.classList.contains("active")) {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");

            } else {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        }

    });

}


navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (nav) {
            nav.classList.remove("active");
        }

        const icon =
            menuBtn?.querySelector("i");

        if (icon) {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });

});


/* =========================================================
   ENVELOPE ANIMATION
========================================================= */

const envelope =
    document.getElementById("envelope");

const envelopeArea =
    document.getElementById("envelopeArea");

let envelopeOpened = false;


if (envelope && envelopeArea) {

    envelope.addEventListener("click", () => {

        if (envelopeOpened) return;

        envelopeOpened = true;

        envelopeArea.classList.add("opened");

        createSparkles();

    });

}


/* =========================================================
   CREATE SMALL SPARKLES
========================================================= */

function createSparkles() {

    if (!envelopeArea) return;

    const sparkleContainer =
        document.createElement("div");

    sparkleContainer.className =
        "sparkle-container";

    sparkleContainer.style.position =
        "absolute";

    sparkleContainer.style.inset =
        "0";

    sparkleContainer.style.pointerEvents =
        "none";

    sparkleContainer.style.zIndex =
        "100";


    envelopeArea.appendChild(
        sparkleContainer
    );


    for (let i = 0; i < 20; i++) {

        const sparkle =
            document.createElement("span");

        sparkle.innerHTML = "✦";

        sparkle.style.position =
            "absolute";

        sparkle.style.left =
            Math.random() * 100 + "%";

        sparkle.style.top =
            Math.random() * 100 + "%";

        sparkle.style.color =
            Math.random() > 0.5
                ? "#FFC300"
                : "#FFFFFF";

        sparkle.style.fontSize =
            Math.floor(
                Math.random() * 12 + 8
            ) + "px";

        sparkle.style.opacity =
            "0";

        sparkle.style.animation =
            `sparklePop ${
                Math.random() * 1 + 0.8
            }s ease forwards`;

        sparkle.style.animationDelay =
            Math.random() * 0.5 + "s";


        sparkleContainer.appendChild(
            sparkle
        );

    }


    setTimeout(() => {

        if (sparkleContainer) {
            sparkleContainer.remove();
        }

    }, 2500);

}


/* =========================================================
   DYNAMIC SPARKLE ANIMATION
========================================================= */

const sparkleStyle =
    document.createElement("style");

sparkleStyle.innerHTML = `

@keyframes sparklePop {

    0% {

        opacity: 0;

        transform:
            scale(0)
            rotate(0deg);

    }

    40% {

        opacity: 1;

        transform:
            scale(1.3)
            rotate(90deg);

    }

    100% {

        opacity: 0;

        transform:
            scale(0.3)
            rotate(180deg)
            translateY(-30px);

    }

}

`;

document.head.appendChild(
    sparkleStyle
);


/* =========================================================
   PRODUCT HOVER EFFECT
========================================================= */

const products =
    document.querySelectorAll(
        ".collection-photo"
    );


products.forEach(product => {

    product.addEventListener(
        "mouseenter",
        () => {

            product.style.zIndex =
                "200";

        }
    );


    product.addEventListener(
        "mouseleave",
        () => {

            product.style.zIndex =
                "";

        }
    );

});


/* =========================================================
   ANIMAL PARALLAX EFFECT
========================================================= */

const animals =
    document.querySelectorAll(".animal");


window.addEventListener(
    "scroll",
    () => {

        const scrollPosition =
            window.scrollY;


        animals.forEach(
            (animal, index) => {

                if (
                    window.innerWidth > 850
                ) {

                    const speed =
                        index % 2 === 0
                            ? 0.015
                            : -0.01;


                    animal.style.transform =
                        `translateY(${
                            scrollPosition *
                            speed
                        }px)`;

                }

            }
        );

    }
);


/* =========================================================
   ACTIVE NAV LINK
========================================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


window.addEventListener(
    "scroll",
    () => {

        let currentSection = "";


        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            const sectionHeight =
                section.offsetHeight;


            if (
                window.scrollY >= sectionTop &&
                window.scrollY <
                    sectionTop +
                    sectionHeight
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });


        navLinks.forEach(link => {

            link.classList.remove(
                "active"
            );


            const target =
                link.getAttribute("href");


            if (
                target ===
                "#" + currentSection
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }
);


/* =========================================================
   ACTIVE LINK STYLE
========================================================= */

const activeStyle =
    document.createElement("style");

activeStyle.innerHTML = `

.nav-links a.active {

    color: #111111;

}


.nav-links a.active::after {

    width: 100%;

}

`;

document.head.appendChild(
    activeStyle
);


/* =========================================================
   BUTTON / LINK SMOOTH SCROLL
========================================================= */

document
    .querySelectorAll('a[href^="#"]')
    .forEach(link => {

        link.addEventListener(
            "click",
            function(event) {

                const targetId =
                    this.getAttribute("href");


                if (
                    targetId === "#" ||
                    !document.querySelector(
                        targetId
                    )
                ) {

                    return;

                }


                event.preventDefault();


                const target =
                    document.querySelector(
                        targetId
                    );


                const navbarHeight =
                    70;


                const targetPosition =
                    target.getBoundingClientRect()
                        .top +
                    window.scrollY -
                    navbarHeight;


                window.scrollTo({

                    top:
                        targetPosition,

                    behavior:
                        "smooth"

                });

            }
        );

    });


/* =========================================================
   ENVELOPE AUTO OPEN WHEN SCROLLED INTO VIEW
========================================================= */

let envelopeAutoOpened = false;


if (
    envelopeArea &&
    "IntersectionObserver" in window
) {

    const envelopeObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting &&
                        !envelopeAutoOpened
                    ) {

                        envelopeAutoOpened =
                            true;


                        setTimeout(() => {

                            if (
                                !envelopeOpened
                            ) {

                                envelopeArea
                                    .classList
                                    .add("opened");


                                envelopeOpened =
                                    true;


                                createSparkles();

                            }

                        }, 900);

                    }

                });

            },
            {
                threshold: 0.45
            }
        );


    envelopeObserver.observe(
        envelopeArea
    );

}


/* =========================================================
   ENVELOPE ACCESSIBILITY
========================================================= */

if (envelope) {

    envelope.setAttribute(
        "aria-label",
        "Open Love Plush collection"
    );

}


/* =========================================================
   ESCAPE KEY
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            if (nav) {

                nav.classList.remove(
                    "active"
                );

            }


            const icon =
                menuBtn?.querySelector("i");


            if (icon) {

                icon.classList.remove(
                    "fa-xmark"
                );

                icon.classList.add(
                    "fa-bars"
                );

            }

        }

    }
);


/* =========================================================
   COLLECTION FILTER
========================================================= */

const filterButtons =
    document.querySelectorAll(
        ".filter-btn"
    );


const productCards =
    document.querySelectorAll(
        ".product-card"
    );


if (
    filterButtons.length > 0 &&
    productCards.length > 0
) {

    filterButtons.forEach(button => {

        button.addEventListener(
            "click",
            function() {

                const category =
                    this.dataset.category;


                filterButtons.forEach(btn => {

                    btn.classList.remove(
                        "active"
                    );

                });


                this.classList.add(
                    "active"
                );


                productCards.forEach(card => {

                    const cardCategory =
                        card.dataset.category;


                    if (
                        category === "all" ||
                        cardCategory ===
                            category
                    ) {

                        card.style.display =
                            "";

                    } else {

                        card.style.display =
                            "none";

                    }

                });

            }
        );

    });


    /* Open the category chosen on the categories page */

    const chosenButton =
        Array.from(filterButtons).find(
            button =>
                "#" + button.dataset.category ===
                window.location.hash
        );

    if (chosenButton) {

        chosenButton.click();

    }

}


/* =========================================================
   CONSOLE MESSAGE
========================================================= */

console.log(
    "💛 Love Plush — Handmade with love!"
);


/* =========================================================
   PRODUCT QUANTITY CONTROL
========================================================= */

const quantityControls =
    document.querySelectorAll(
        ".quantity-control"
    );


quantityControls.forEach(control => {

    const minusBtn =
        control.querySelector(
            ".qty-minus"
        );


    const plusBtn =
        control.querySelector(
            ".qty-plus"
        );


    const quantityText =
        control.querySelector(
            ".quantity"
        );


    /* Always read the number shown on the card */

    const readQuantity = () =>
        parseInt(quantityText.textContent) || 1;


    if (plusBtn && quantityText) {

        plusBtn.addEventListener(
            "click",
            () => {

                quantityText.textContent =
                    readQuantity() + 1;

            }
        );

    }


    if (minusBtn && quantityText) {

        minusBtn.addEventListener(
            "click",
            () => {

                quantityText.textContent =
                    Math.max(1, readQuantity() - 1);

            }
        );

    }

});


/* =========================================================
   ADD TO CART
========================================================= */

const addCartButtons =
    document.querySelectorAll(
        ".add-cart"
    );


const cartCount =
    document.querySelector(
        ".cart-btn span"
    );


let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];


/* =========================================================
   UPDATE CART COUNT
========================================================= */

function updateCartCount() {

    let totalItems = 0;


    cart.forEach(item => {

        totalItems +=
            Number(item.quantity) || 0;

    });


    if (cartCount) {

        cartCount.textContent =
            totalItems;

    }

}


/* =========================================================
   ADD PRODUCT TO CART
========================================================= */

addCartButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const productCard =
                button.closest(
                    ".product-card"
                );


            if (!productCard) return;


            /* =================================================
               PRODUCT NAME
            ================================================= */

            const nameElement =
                productCard.querySelector(
                    "h3"
                );


            const productName =
                nameElement
                    ? nameElement
                        .textContent
                        .trim()
                    : "Product";


            /* =================================================
               PRODUCT IMAGE
            ================================================= */

            const imageElement =
                productCard.querySelector(
                    "img"
                );


            const productImage =
                imageElement
                    ? imageElement.src
                    : "";


            /* =================================================
               GET ORIGINAL PRICE
            ================================================= */

            let originalPrice = 0;


            const oldPriceElement =
                productCard.querySelector(
                    ".old-price, .original-price, del"
                );


            if (oldPriceElement) {

                originalPrice =
                    parseInt(
                        oldPriceElement
                            .textContent
                            .replace(
                                /[^\d]/g,
                                ""
                            )
                    ) || 0;

            }


            /* =================================================
               GET DISCOUNT PRICE
            ================================================= */

            let discountPrice = 0;


            const priceElement =
                productCard.querySelector(
                    ".product-price strong"
                ) ||
                productCard.querySelector(
                    ".product-price"
                ) ||
                productCard.querySelector(
                    "strong"
                );


            if (priceElement) {

                discountPrice =
                    parseInt(
                        priceElement
                            .textContent
                            .replace(
                                /[^\d]/g,
                                ""
                            )
                    ) || 0;

            }


            /* =================================================
               IF THERE IS NO DISCOUNT
            ================================================= */

            if (!originalPrice) {

                originalPrice =
                    discountPrice;

            }


            /* =================================================
               QUANTITY
            ================================================= */

            const quantityElement =
                productCard.querySelector(
                    ".quantity"
                );


            const quantity =
                parseInt(
                    quantityElement
                        ? quantityElement
                            .textContent
                        : "0"
                ) || 0;


            if (
                !quantity ||
                quantity <= 0
            ) {

                showToast(
                    "Please select at least 1 item."
                );

                return;

            }


            /* =================================================
               CHECK EXISTING PRODUCT
            ================================================= */

            const existingProduct =
                cart.find(
                    item =>
                        item.name ===
                            productName &&
                        item.image ===
                            productImage
                );


            if (existingProduct) {

                existingProduct.quantity =
                    Number(
                        existingProduct.quantity
                    ) + quantity;


                /*
                   IMPORTANT:
                   Always keep latest prices
                */

                existingProduct.originalPrice =
                    originalPrice;


                existingProduct.discountPrice =
                    discountPrice;


                existingProduct.price =
                    `Rs. ${discountPrice}`;

            }

            else {

                /*
                   SAVE BOTH PRICES
                   INTO LOCAL STORAGE
                */

                cart.push({

                    name:
                        productName,

                    image:
                        productImage,

                    originalPrice:
                        originalPrice,

                    discountPrice:
                        discountPrice,

                    price:
                        `Rs. ${discountPrice}`,

                    quantity:
                        quantity

                });

            }


            /* =================================================
               SAVE CART
            ================================================= */

            localStorage.setItem(
                "cart",
                JSON.stringify(cart)
            );


            /* =================================================
               UPDATE CART COUNT
            ================================================= */

            updateCartCount();


            /* =================================================
               RESET QUANTITY
            ================================================= */

            quantityTextReset(
                productCard
            );


            /* =================================================
               SUCCESS MESSAGE
            ================================================= */

            flyToCart(imageElement);

            showToast(
                `${productName} added to cart!`
            );

        }
    );

});


/* =========================================================
   RESET QUANTITY AFTER ADD TO CART
========================================================= */

function quantityTextReset(
    productCard
) {

    const quantityElement =
        productCard.querySelector(
            ".quantity"
        );


    if (quantityElement) {

        quantityElement.textContent =
            "1";

    }

}


/* =========================================================
   SHOW CART COUNT ON PAGE LOAD
========================================================= */

updateCartCount();


/* =========================================================
   OPEN CART PAGE
========================================================= */

const cartButton =
    document.querySelector(
        ".cart-btn"
    );


if (cartButton) {

    cartButton.addEventListener(
        "click",
        () => {

            window.location.href =
                "cart.html";

        }
    );

}


/* =========================================================
   CONTACT FORM → WHATSAPP
========================================================= */

const contactForm =
    document.getElementById(
        "contactForm"
    );


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function(e) {

            e.preventDefault();


            const nameElement =
                document.getElementById(
                    "name"
                );


            const emailElement =
                document.getElementById(
                    "email"
                );


            const subjectElement =
                document.getElementById(
                    "subject"
                );


            const messageElement =
                document.getElementById(
                    "message"
                );


            const name =
                nameElement
                    ? nameElement.value.trim()
                    : "";


            const email =
                emailElement
                    ? emailElement.value.trim()
                    : "";


            const subject =
                subjectElement
                    ? subjectElement.value.trim()
                    : "";


            const message =
                messageElement
                    ? messageElement.value.trim()
                    : "";


            /* YOUR WHATSAPP NUMBER */

            const whatsappNumber =
                "923332405510";


            const whatsappMessage =

`♡ Love Plush - New Message

Name: ${name}

Email: ${email}

Subject: ${subject || "No Subject"}

Message:
${message}`;


            const whatsappURL =
                `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    whatsappMessage
                )}`;


            window.open(
                whatsappURL,
                "_blank"
            );

        }
    );

}


/* =========================================================
   END OF LOVE PLUSH SCRIPT
========================================================= */

console.log(
    "💗 Love Plush script loaded successfully!"
);