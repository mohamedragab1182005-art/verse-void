// =====================================
// VERSE - SHOPPING BAG & CHECKOUT
// =====================================

let cart = JSON.parse(localStorage.getItem("verseCart") || "[]");
let discountPercent = 0;

const cartItems = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");

const bagCount = document.getElementById("bagCount");
const itemsCount = document.getElementById("itemsCount");

const subtotalElement = document.getElementById("subtotal");
const discountElement = document.getElementById("discount");
const totalElement = document.getElementById("total");

const couponInput = document.getElementById("couponCode");
const couponMessage = document.getElementById("couponMessage");

const placeOrderButton = document.getElementById("placeOrder");
const checkoutForm = document.getElementById("checkoutForm");

const successPopup = document.getElementById("successPopup");
const successOrderNumber = document.getElementById("successOrderNumber");
const successOrderTotal = document.getElementById("successOrderTotal");
const closeSuccess = document.getElementById("closeSuccess");
const trackOrderButton = document.getElementById("trackOrderButton");

let appliedCoupon = "";


// =====================================
// HELPERS
// =====================================

function formatPrice(price) {
    return Number(price).toLocaleString("en-EG") + " EGP";
}

function saveCart() {
    localStorage.setItem("verseCart", JSON.stringify(cart));
}

function updateBagCount() {

    const count = cart.reduce(
        (total, item) => total + Number(item.quantity || 1),
        0
    );

    if (bagCount) bagCount.textContent = count;
    if (itemsCount) itemsCount.textContent = count;
}


// =====================================
// GENERATE SECURE TRACKING TOKEN
// =====================================

function generateTrackingToken() {

    if (window.crypto && crypto.randomUUID) {
        return crypto.randomUUID();
    }

    const array = new Uint8Array(32);
    crypto.getRandomValues(array);

    return Array.from(array)
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}


// =====================================
// RENDER CART
// =====================================

function renderCart() {

    if (!cartItems || !emptyCart) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        emptyCart.style.display = "block";

        document.querySelectorAll(
            ".customer-section, .payment-section, .order-sidebar"
        ).forEach(section => {
            section.style.display = "none";
        });

        updateBagCount();
        updateSummary();

        return;
    }

    emptyCart.style.display = "none";

    document.querySelectorAll(
        ".customer-section, .payment-section, .order-sidebar"
    ).forEach(section => {
        section.style.display = "block";
    });

    cart.forEach((item, index) => {

        const row = document.createElement("div");
        row.className = "cart-item";

        const image = document.createElement("img");
        image.src = item.image || "assets/verse-logo.png";
        image.alt = item.name || "VERSE Product";

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = item.name || "VERSE PRODUCT";

        const size = document.createElement("p");
        size.textContent = "SIZE: " + (item.size || "N/A");

        const price = document.createElement("p");
        price.className = "cart-item-price";

        price.textContent = formatPrice(
            Number(item.price) * Number(item.quantity)
        );

        details.appendChild(title);
        details.appendChild(size);
        details.appendChild(price);

        const actions = document.createElement("div");
        actions.className = "cart-actions";

        const quantityControl = document.createElement("div");
        quantityControl.className = "quantity-control";

        const minus = document.createElement("button");
        minus.type = "button";
        minus.textContent = "-";

        minus.addEventListener("click", () => {
            changeQuantity(index, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const plus = document.createElement("button");
        plus.type = "button";
        plus.textContent = "+";

        plus.addEventListener("click", () => {
            changeQuantity(index, 1);
        });

        quantityControl.append(minus, quantity, plus);

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-btn";
        remove.textContent = "REMOVE";

        remove.addEventListener("click", () => {
            removeItem(index);
        });

        actions.append(quantityControl, remove);

        info.append(details, actions);
        row.append(image, info);

        cartItems.appendChild(row);

    });

    updateBagCount();
    updateSummary();
}


// =====================================
// QUANTITY
// =====================================

function changeQuantity(index, amount) {

    if (!cart[index]) return;

    cart[index].quantity = Number(cart[index].quantity) + amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    renderCart();
}


// =====================================
// REMOVE ITEM
// =====================================

function removeItem(index) {

    cart.splice(index, 1);

    saveCart();
    renderCart();
}


// =====================================
// SUMMARY
// =====================================

function updateSummary() {

    const subtotal = cart.reduce((total, item) => {
        return total + Number(item.price) * Number(item.quantity);
    }, 0);

    const discount = subtotal * (discountPercent / 100);
    const total = subtotal - discount;

    if (subtotalElement) {
        subtotalElement.textContent = formatPrice(subtotal);
    }

    if (discountElement) {
        discountElement.textContent = "-" + formatPrice(discount);
    }

    if (totalElement) {
        totalElement.textContent = formatPrice(total);
    }

    return {
        subtotal,
        discount,
        total
    };
}


// =====================================
// COUPON
// =====================================

const applyCouponButton = document.getElementById("applyCoupon");

if (applyCouponButton) {

    applyCouponButton.addEventListener("click", () => {

        const code = couponInput.value.trim().toUpperCase();

        if (code === "VERSE10") {

            discountPercent = 10;
            appliedCoupon = code;

            couponMessage.textContent = "Coupon applied successfully!";
            couponMessage.style.color = "#278348";

        } else {

            discountPercent = 0;
            appliedCoupon = "";

            couponMessage.textContent = "Invalid coupon code.";
            couponMessage.style.color = "#c0392b";

        }

        updateSummary();

    });

}


// =====================================
// SUCCESS POPUP
// =====================================

function showSuccessPopup(order) {

    if (!successPopup) {

        alert(
            "Your order was placed successfully!\nOrder: " + order.id
        );

        return;
    }

    successOrderNumber.textContent = order.id;
    successOrderTotal.textContent = formatPrice(order.total);

    if (trackOrderButton && order.trackingToken) {

        trackOrderButton.href =
            "tracking.html?token=" +
            encodeURIComponent(order.trackingToken);

        trackOrderButton.style.display = "block";

    }

    successPopup.classList.add("show");

}


// =====================================
// CLOSE SUCCESS POPUP
// =====================================

if (closeSuccess) {

    closeSuccess.addEventListener("click", () => {

        successPopup.classList.remove("show");

    });

}


// =====================================
// PLACE ORDER - SUPABASE
// =====================================

if (placeOrderButton) {

    placeOrderButton.addEventListener("click", async () => {

        if (cart.length === 0) {

            alert("Your bag is empty.");
            return;

        }

        if (!checkoutForm.reportValidity()) {
            return;
        }

        const selectedPayment = document.querySelector(
            'input[name="payment"]:checked'
        );

        if (!selectedPayment) {

            alert("Please select a payment method.");
            return;

        }

        if (!window.verseSupabase) {

            alert("Database connection is unavailable.");
            return;

        }

        const summary = updateSummary();

        const orderNumber = "VERSE-" + Date.now();

        const trackingToken = generateTrackingToken();

        const order = {

            order_number: orderNumber,

            tracking_token: trackingToken,

            status: "Pending",

            customer: {

                name: document.getElementById("customerName").value.trim(),

                phone: document.getElementById("customerPhone").value.trim(),

                whatsapp: document.getElementById("customerWhatsapp").value.trim(),

                governorate: document.getElementById("governorate").value,

                address: document.getElementById("customerAddress").value.trim(),

                notes: document.getElementById("orderNotes").value.trim()

            },

            products: cart.map(item => ({ ...item })),

            payment_method: selectedPayment.value,

            subtotal: summary.subtotal,

            discount: summary.discount,

            total: summary.total

        };


        placeOrderButton.disabled = true;
        placeOrderButton.textContent = "PROCESSING...";


        try {

            // Save order to Supabase

            const { error } = await window.verseSupabase
                .from("orders")
                .insert([order]);

            if (error) {
                throw error;
            }


            // Save last order locally

            localStorage.setItem(
                "verseLastOrder",
                JSON.stringify(order)
            );


            // Clear cart only after successful save

            cart = [];

            saveCart();

            checkoutForm.reset();

            discountPercent = 0;
            appliedCoupon = "";

            if (couponInput) {
                couponInput.value = "";
            }

            if (couponMessage) {
                couponMessage.textContent = "";
            }

            renderCart();


            // Show success popup with tracking link

            showSuccessPopup({

                id: order.order_number,

                total: order.total,

                trackingToken: order.tracking_token

            });


        } catch (error) {

            console.error("VERSE ORDER ERROR:", error);

            alert(
                "Your order could not be submitted.\nPlease try again."
            );

        } finally {

            placeOrderButton.disabled = false;

            placeOrderButton.textContent = "PLACE ORDER";

        }

    });

}


// =====================================
// FOOTER
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// =====================================
// INITIALIZE
// =====================================

renderCart();