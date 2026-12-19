
/* =========================================================
   LOVE PLUSH - CART PAGE
========================================================= */


/* =========================================================
   CART DATA
========================================================= */

let cart =
    JSON.parse(localStorage.getItem("cart")) || [];


/* =========================================================
   DELIVERY FEE
========================================================= */

let deliveryFee = 0;


/* =========================================================
   ELEMENTS
========================================================= */

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const totalItems =
    document.getElementById("totalItems");

const originalPriceElement =
    document.getElementById("originalPrice");

const discountAmountElement =
    document.getElementById("discountAmount");

const discountedPriceElement =
    document.getElementById("discountedPrice");

const deliveryFeeElement =
    document.getElementById("deliveryFee");

const totalPrice =
    document.getElementById("totalPrice");

const buyNowBtn =
    document.getElementById("buyNowBtn");


/* =========================================================
   GET ORIGINAL PRICE
========================================================= */

function getOriginalPrice(product) {

    const originalPrice =
        parseInt(
            String(
                product.originalPrice ||
                product.oldPrice ||
                product.regularPrice ||
                ""
            ).replace(/[^\d]/g, "")
        ) || 0;

    return originalPrice;
}


/* =========================================================
   GET DISCOUNT / SALE PRICE
========================================================= */

function getDiscountPrice(product) {

    const discountPrice =
        parseInt(
            String(
                product.discountPrice ||
                product.salePrice ||
                product.price ||
                ""
            ).replace(/[^\d]/g, "")
        ) || 0;

    return discountPrice;
}


/* =========================================================
   DISPLAY CART
========================================================= */

function displayCart() {

    if (!cartItems) return;


    cartItems.innerHTML = "";


    /* =====================================================
       CHECK TOTAL QUANTITY
    ===================================================== */

    const totalQuantity = cart.reduce(
        (sum, product) =>
            sum + (Number(product.quantity) || 0),
        0
    );


    /* =====================================================
       DELIVERY FEE
    ===================================================== */

    if (totalQuantity > 0) {

        deliveryFee = 200;

    } else {

        deliveryFee = 0;

    }


    /* =====================================================
       EMPTY CART
    ===================================================== */

    if (totalQuantity === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">

                <h2>Your cart is empty 🧶</h2>

                <p>
                    Add some cute handmade products first!
                </p>

                <a href="collection.html">
                    Continue Shopping
                </a>

            </div>
        `;


        if (totalItems) {

            totalItems.textContent = "0";

        }


        if (originalPriceElement) {

            originalPriceElement.textContent = "Rs. 0";

        }


        if (discountAmountElement) {

            discountAmountElement.textContent = "- Rs. 0";

        }


        if (discountedPriceElement) {

            discountedPriceElement.textContent = "Rs. 0";

        }


        if (deliveryFeeElement) {

            deliveryFeeElement.textContent = "Rs. 0";

        }


        if (totalPrice) {

            totalPrice.textContent = "Rs. 0";

        }


        /* SAVE EMPTY PAYMENT SUMMARY */

        localStorage.setItem(
            "paymentSummary",
            JSON.stringify({

                totalItems: 0,

                originalPrice: 0,

                discount: 0,

                discountedPrice: 0,

                deliveryFee: 0,

                finalTotal: 0

            })
        );


        updateCartCount();

        return;
    }


    /* =====================================================
       TOTAL VARIABLES
    ===================================================== */

    let items = 0;

    let originalTotal = 0;

    let discountedTotal = 0;


    /* =====================================================
       DISPLAY EACH PRODUCT
    ===================================================== */

    cart.forEach((product, index) => {

        const originalPrice =
            getOriginalPrice(product);


        const discountPrice =
            getDiscountPrice(product);


        const quantity =
            Number(product.quantity) || 0;


        const productOriginalTotal =
            originalPrice * quantity;


        const productDiscountTotal =
            discountPrice * quantity;


        items += quantity;

        originalTotal +=
            productOriginalTotal;

        discountedTotal +=
            productDiscountTotal;


        /* =================================================
           PRODUCT PRICE HTML
        ================================================= */

        let priceHTML = "";


        if (
            originalPrice > discountPrice &&
            originalPrice > 0
        ) {

            priceHTML = `
                <p class="cart-price">

                    <del>
                        Rs. ${originalPrice.toLocaleString()}
                    </del>

                    <strong>
                        Rs. ${discountPrice.toLocaleString()}
                    </strong>

                </p>
            `;

        } else {

            priceHTML = `
                <p class="cart-price">

                    <strong>
                        Rs. ${discountPrice.toLocaleString()}
                    </strong>

                </p>
            `;
        }


        /* =================================================
           QUANTITY BUTTON
        ================================================= */

        let minusButton = "";


        if (quantity <= 0) {

            minusButton = `
                <button
                    type="button"
                    class="delete-quantity"
                    onclick="removeItem(${index})"
                    title="Delete product"
                    aria-label="Delete product"
                >
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;

        } else {

            minusButton = `
                <button
                    type="button"
                    onclick="decreaseQuantity(${index})"
                    title="Decrease quantity"
                    aria-label="Decrease quantity"
                >
                    −
                </button>
            `;
        }


        /* =================================================
           CART ITEM
        ================================================= */

        cartItems.innerHTML += `

            <div class="cart-item">

                <div class="cart-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </div>


                <div class="cart-info">

                    <h3>
                        ${product.name}
                    </h3>


                    ${priceHTML}


                    <div class="cart-quantity">

                        ${minusButton}


                        <span>
                            ${quantity}
                        </span>


                        <button
                            type="button"
                            onclick="increaseQuantity(${index})"
                            title="Increase quantity"
                            aria-label="Increase quantity"
                        >
                            +
                        </button>

                    </div>


                    <strong class="cart-product-total">

                        Rs.
                        ${productDiscountTotal.toLocaleString()}

                    </strong>

                </div>

            </div>

        `;
    });


    /* =====================================================
       CART SUMMARY
    ===================================================== */

    const discountAmount =
        originalTotal - discountedTotal;


    const grandTotal =
        discountedTotal + deliveryFee;


    /* =====================================================
       SAVE EXACT CART SUMMARY FOR PAYMENT PAGE
    ===================================================== */

    localStorage.setItem(
        "paymentSummary",
        JSON.stringify({

            totalItems:
                items,

            originalPrice:
                originalTotal,

            discount:
                discountAmount,

            discountedPrice:
                discountedTotal,

            deliveryFee:
                deliveryFee,

            finalTotal:
                grandTotal

        })
    );


    /* =====================================================
       TOTAL ITEMS
    ===================================================== */

    if (totalItems) {

        totalItems.textContent =
            items;

    }


    /* =====================================================
       ORIGINAL PRICE
    ===================================================== */

    if (originalPriceElement) {

        originalPriceElement.textContent =
            `Rs. ${originalTotal.toLocaleString()}`;

    }


    /* =====================================================
       DISCOUNT
    ===================================================== */

    if (discountAmountElement) {

        discountAmountElement.textContent =
            `- Rs. ${discountAmount.toLocaleString()}`;

    }


    /* =====================================================
       DISCOUNTED PRICE
    ===================================================== */

    if (discountedPriceElement) {

        discountedPriceElement.textContent =
            `Rs. ${discountedTotal.toLocaleString()}`;

    }


    /* =====================================================
       DELIVERY FEE
    ===================================================== */

    if (deliveryFeeElement) {

        deliveryFeeElement.textContent =
            `Rs. ${deliveryFee.toLocaleString()}`;

    }


    /* =====================================================
       FINAL TOTAL
    ===================================================== */

    if (totalPrice) {

        totalPrice.textContent =
            `Rs. ${grandTotal.toLocaleString()}`;

    }


    /* =====================================================
       UPDATE NAVBAR CART COUNT
    ===================================================== */

    updateCartCount();

}


/* =========================================================
   UPDATE CART COUNT
========================================================= */

function updateCartCount() {

    let count = 0;


    cart.forEach(product => {

        count +=
            Number(product.quantity) || 0;

    });


    if (cartCount) {

        cartCount.textContent =
            count;

    }

}


/* =========================================================
   INCREASE QUANTITY
========================================================= */

function increaseQuantity(index) {

    if (!cart[index]) return;


    let quantity =
        Number(cart[index].quantity) || 0;


    quantity++;


    cart[index].quantity =
        quantity;


    saveCart();

}


/* =========================================================
   DECREASE QUANTITY
========================================================= */

function decreaseQuantity(index) {

    if (!cart[index]) return;


    let quantity =
        Number(cart[index].quantity) || 0;


    if (quantity > 0) {

        quantity--;

        cart[index].quantity =
            quantity;

    }


    saveCart();

}


/* =========================================================
   REMOVE PRODUCT
========================================================= */

function removeItem(index) {

    if (!cart[index]) return;


    cart.splice(index, 1);


    saveCart();

}


/* =========================================================
   SAVE CART
========================================================= */

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    displayCart();

}


/* =========================================================
   ORDER FORM ELEMENTS
========================================================= */

const orderModal =
    document.getElementById("orderModal");

const orderForm =
    document.getElementById("orderForm");

const closeOrderModal =
    document.getElementById("closeOrderModal");

const orderProducts =
    document.getElementById("orderProducts");

const orderTotal =
    document.getElementById("orderTotal");


/* =========================================================
   LOCATION ELEMENTS
========================================================= */

const getLocationBtn =
    document.getElementById("getLocationBtn");

const locationStatus =
    document.getElementById("locationStatus");

const latitudeInput =
    document.getElementById("latitude");

const longitudeInput =
    document.getElementById("longitude");

const customerLocation =
    document.getElementById("customerLocation");


/* =========================================================
   SELECTED LOCATION
========================================================= */

let selectedLatitude = "";

let selectedLongitude = "";


/* =========================================================
   BUY NOW BUTTON
========================================================= */

if (buyNowBtn) {

    buyNowBtn.addEventListener(
        "click",
        () => {

            const totalQuantity = cart.reduce(
                (sum, product) =>
                    sum + (Number(product.quantity) || 0),
                0
            );


            if (totalQuantity === 0) {

                showToast(
                    "Your cart is empty!"
                );

                return;
            }


            showOrderDetails();

            resetLocation();


            if (orderModal) {

                orderModal.classList.add(
                    "show"
                );

            }

        }
    );

}


/* =========================================================
   SHOW ORDER DETAILS
========================================================= */

function showOrderDetails() {

    if (!orderProducts) return;


    orderProducts.innerHTML = "";


    let total = 0;

    let originalTotal = 0;


    /* =====================================================
       CHECK TOTAL QUANTITY
    ===================================================== */

    const totalQuantity = cart.reduce(
        (sum, product) =>
            sum + (Number(product.quantity) || 0),
        0
    );


    /* =====================================================
       DELIVERY FEE
    ===================================================== */

    if (totalQuantity > 0) {

        deliveryFee = 200;

    } else {

        deliveryFee = 0;

    }


    /* =====================================================
       PRODUCTS
    ===================================================== */

    cart.forEach(product => {

        const originalPrice =
            getOriginalPrice(product);


        const discountPrice =
            getDiscountPrice(product);


        const quantity =
            Number(product.quantity) || 0;


        const productOriginalTotal =
            originalPrice * quantity;


        const productTotal =
            discountPrice * quantity;


        originalTotal +=
            productOriginalTotal;


        total +=
            productTotal;


        orderProducts.innerHTML += `

            <div class="order-product">

                <div>

                    <strong>
                        ${product.name}
                    </strong>

                    <span>
                        Qty: ${quantity}
                    </span>

                </div>


                <div>

                    ${
                        originalPrice > discountPrice
                        ?
                        `
                        <del>
                            Rs.
                            ${productOriginalTotal.toLocaleString()}
                        </del>
                        `
                        :
                        ""
                    }


                    <strong>
                        Rs.
                        ${productTotal.toLocaleString()}
                    </strong>

                </div>

            </div>

        `;
    });


    /* =====================================================
       DISCOUNT
    ===================================================== */

    const discount =
        originalTotal - total;


    /* =====================================================
       GRAND TOTAL
    ===================================================== */

    const grandTotal =
        total + deliveryFee;


    /* =====================================================
       SAVE PAYMENT SUMMARY
    ===================================================== */

    localStorage.setItem(
        "paymentSummary",
        JSON.stringify({

            totalItems:
                totalQuantity,

            originalPrice:
                originalTotal,

            discount:
                discount,

            discountedPrice:
                total,

            deliveryFee:
                deliveryFee,

            finalTotal:
                grandTotal

        })
    );


    /* =====================================================
       ORDER TOTAL
    ===================================================== */

    if (orderTotal) {

        orderTotal.innerHTML = `

            <div class="order-summary-prices">

                <div class="price-line">

                    <span>
                        Original Price
                    </span>

                    <del>
                        Rs.
                        ${originalTotal.toLocaleString()}
                    </del>

                </div>


                <div class="price-line discount-line">

                    <span>
                        Discount
                    </span>

                    <strong>
                        - Rs.
                        ${discount.toLocaleString()}
                    </strong>

                </div>


                <div class="price-line">

                    <span>
                        Discounted Price
                    </span>

                    <strong>
                        Rs.
                        ${total.toLocaleString()}
                    </strong>

                </div>


                <div class="price-line">

                    <span>
                        Delivery Fee
                    </span>

                    <strong>
                        Rs.
                        ${deliveryFee.toLocaleString()}
                    </strong>

                </div>


                <div class="final-order-total">

                    <span>
                        Total
                    </span>

                    <strong>
                        Rs.
                        ${grandTotal.toLocaleString()}
                    </strong>

                </div>

            </div>

        `;
    }

}


/* =========================================================
   GET CURRENT LOCATION
========================================================= */

if (getLocationBtn) {

    getLocationBtn.addEventListener(
        "click",
        getCurrentLocation
    );

}


function getCurrentLocation() {

    if (!navigator.geolocation) {

        showLocationError(
            "Your browser does not support location."
        );

        return;
    }


    getLocationBtn.disabled =
        true;


    getLocationBtn.textContent =
        "📍 Getting your location...";


    if (locationStatus) {

        locationStatus.className =
            "location-status";

        locationStatus.textContent =
            "Please allow location access.";

    }


    navigator.geolocation.getCurrentPosition(

        function(position) {

            selectedLatitude =
                position.coords.latitude;


            selectedLongitude =
                position.coords.longitude;


            if (latitudeInput) {

                latitudeInput.value =
                    selectedLatitude;

            }


            if (longitudeInput) {

                longitudeInput.value =
                    selectedLongitude;

            }


            const mapLink =
                `https://www.google.com/maps?q=${selectedLatitude},${selectedLongitude}`;


            if (locationStatus) {

                locationStatus.className =
                    "location-status success";


                locationStatus.innerHTML = `

                    ✅ <strong>
                        Location Selected!
                    </strong>

                    <br>

                    📍 Latitude:
                    ${selectedLatitude.toFixed(6)}

                    <br>

                    📍 Longitude:
                    ${selectedLongitude.toFixed(6)}

                    <br><br>

                    <a
                        href="${mapLink}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        🗺️ View Selected Location on Google Maps
                    </a>

                `;
            }


            if (customerLocation) {

                customerLocation.value =
                    `GPS Location: ${selectedLatitude.toFixed(6)}, ${selectedLongitude.toFixed(6)}`;

            }


            getLocationBtn.textContent =
                "✅ Location Selected";


            getLocationBtn.disabled =
                false;

        },


        function(error) {

            getLocationBtn.disabled =
                false;


            getLocationBtn.textContent =
                "📍 Use My Current Location";


            let errorMessage =
                "Unable to get your location.";


            if (error.code === 1) {

                errorMessage =
                    "Location permission was denied. Please allow location access.";

            }

            else if (error.code === 2) {

                errorMessage =
                    "Your location could not be detected.";

            }

            else if (error.code === 3) {

                errorMessage =
                    "Location request timed out. Please try again.";

            }


            showLocationError(
                errorMessage
            );

        },


        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }

    );

}


/* =========================================================
   LOCATION ERROR
========================================================= */

function showLocationError(message) {

    if (!locationStatus) return;


    locationStatus.className =
        "location-status error";


    locationStatus.textContent =
        "❌ " + message;

}


/* =========================================================
   RESET LOCATION
========================================================= */

function resetLocation() {

    selectedLatitude = "";

    selectedLongitude = "";


    if (latitudeInput) {

        latitudeInput.value = "";

    }


    if (longitudeInput) {

        longitudeInput.value = "";

    }


    if (customerLocation) {

        customerLocation.value = "";

    }


    if (locationStatus) {

        locationStatus.className =
            "location-status";

        locationStatus.textContent =
            "";

    }


    if (getLocationBtn) {

        getLocationBtn.disabled =
            false;

        getLocationBtn.textContent =
            "📍 Use My Current Location";

    }

}


/* =========================================================
   CLOSE ORDER FORM
========================================================= */

if (closeOrderModal) {

    closeOrderModal.addEventListener(
        "click",
        () => {

            if (orderModal) {

                orderModal.classList.remove(
                    "show"
                );

            }

        }
    );

}


/* =========================================================
   CLICK OUTSIDE MODAL
========================================================= */

if (orderModal) {

    orderModal.addEventListener(
        "click",
        event => {

            if (
                event.target === orderModal
            ) {

                orderModal.classList.remove(
                    "show"
                );

            }

        }
    );

}


/* =========================================================
   CONTINUE PAYMENT
========================================================= */

function continueToPayment() {

    /* =====================================================
       CHECK CART
    ===================================================== */

    const totalQuantity = cart.reduce(
        (sum, product) =>
            sum + (Number(product.quantity) || 0),
        0
    );


    if (totalQuantity === 0) {

        showToast(
            "Your cart is empty!"
        );

        return;
    }


    /* =====================================================
       CHECK PAYMENT METHOD
    ===================================================== */

    const paymentMethodSelect =
        document.getElementById("paymentMethod");


    if (
        paymentMethodSelect &&
        !paymentMethodSelect.value
    ) {

        showToast(
            "Please select a payment method."
        );

        paymentMethodSelect.focus();

        return;
    }


    /* =====================================================
       CUSTOMER INPUTS
    ===================================================== */

    const nameInput =
        document.getElementById("customerNameInput") ||
        document.getElementById("customerName") ||
        document.querySelector('[name="customerName"]');


    const phoneInput =
        document.getElementById("customerPhoneInput") ||
        document.getElementById("customerPhone") ||
        document.querySelector('[name="customerPhone"]');


    const addressInput =
        document.getElementById("customerAddress") ||
        document.getElementById("address") ||
        document.querySelector('[name="address"]');


    /* =====================================================
       CUSTOMER VALUES
    ===================================================== */

    const customerNameValue =
        nameInput
            ? nameInput.value.trim()
            : "";


    const customerPhoneValue =
        phoneInput
            ? phoneInput.value.trim()
            : "";


    let locationValue =
        addressInput
            ? addressInput.value.trim()
            : "";


    /* =====================================================
       GPS LOCATION
    ===================================================== */

    if (
        selectedLatitude !== "" &&
        selectedLongitude !== ""
    ) {

        locationValue =
            `GPS Location: ${selectedLatitude.toFixed(6)}, ${selectedLongitude.toFixed(6)}`;

    }


    /* =====================================================
       SAVE CUSTOMER DATA
    ===================================================== */

    localStorage.setItem(
        "customerName",
        customerNameValue
    );


    localStorage.setItem(
        "customerPhone",
        customerPhoneValue
    );


    localStorage.setItem(
        "customerLocation",
        locationValue
    );


    /* =====================================================
       SAVE GPS COORDINATES
    ===================================================== */

    localStorage.setItem(
        "customerLatitude",
        selectedLatitude
    );


    localStorage.setItem(
        "customerLongitude",
        selectedLongitude
    );


    /* =====================================================
       SAVE PAYMENT METHOD
    ===================================================== */

    localStorage.setItem(
        "selectedPaymentMethod",
        paymentMethodSelect
            ? paymentMethodSelect.value
            : "cod"
    );


    /* =====================================================
       UPDATE PAYMENT SUMMARY
    ===================================================== */

    displayCart();


    /* =====================================================
       CLOSE MODAL
    ===================================================== */

    if (orderModal) {

        orderModal.classList.remove(
            "show"
        );

    }


    /* =====================================================
       GO TO PAYMENT PAGE
    ===================================================== */

    window.location.href =
        "payment.html";

}


/* =========================================================
   ORDER FORM SUBMIT
========================================================= */

if (orderForm) {

    orderForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            continueToPayment();

        }
    );

}


/* =========================================================
   CONTINUE PAYMENT BUTTON
========================================================= */

const continuePaymentBtn =
    document.getElementById(
        "continuePaymentBtn"
    );


if (continuePaymentBtn) {

    continuePaymentBtn.addEventListener(
        "click",
        event => {

            event.preventDefault();

            continueToPayment();

        }
    );

}


/* =========================================================
   CART ICON
========================================================= */

const cartButton =
    document.querySelector(".cart-btn");


if (cartButton) {

    cartButton.addEventListener(
        "click",
        () => {

            /* Already on cart page */

        }
    );

}


/* =========================================================
   INITIAL LOAD
========================================================= */

displayCart();


/* =========================================================
   CONSOLE MESSAGE
========================================================= */

console.log(
    "💗 Love Plush Cart loaded successfully!"
);
