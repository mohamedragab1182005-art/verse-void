// =====================================
// VERSE — ORDER TRACKING
// =====================================

const loadingState = document.getElementById("loadingState");
const errorState = document.getElementById("errorState");
const cancelledState = document.getElementById("cancelledState");
const trackingContent = document.getElementById("trackingContent");

const errorMessage = document.getElementById("errorMessage");

const orderNumberElement = document.getElementById("orderNumber");
const statusBadge = document.getElementById("statusBadge");

const progressTitle = document.getElementById("progressTitle");
const progressPercentage = document.getElementById("progressPercentage");
const progressFill = document.getElementById("progressFill");
const progressMessage = document.getElementById("progressMessage");

const productsList = document.getElementById("productsList");
const productCount = document.getElementById("productCount");
const orderTotal = document.getElementById("orderTotal");

const cancelledOrderNumber = document.getElementById("cancelledOrderNumber");

const yearElement = document.getElementById("year");


// =====================================
// SETTINGS
// =====================================

const REFRESH_INTERVAL = 5000;

let trackingToken = "";
let refreshTimer = null;
let firstLoad = true;


// =====================================
// HELPERS
// =====================================

function formatPrice(price) {

    return Number(price || 0).toLocaleString("en-EG") + " EGP";

}


function showLoading() {

    loadingState.style.display = "block";
    errorState.style.display = "none";
    cancelledState.style.display = "none";
    trackingContent.style.display = "none";

}


function showError(message) {

    loadingState.style.display = "none";
    errorState.style.display = "block";
    cancelledState.style.display = "none";
    trackingContent.style.display = "none";

    errorMessage.textContent = message;

}


function showCancelled(order) {

    loadingState.style.display = "none";
    errorState.style.display = "none";
    trackingContent.style.display = "none";
    cancelledState.style.display = "block";

    cancelledOrderNumber.textContent =
        order.order_number || "-";

    clearInterval(refreshTimer);

}


// =====================================
// GET TRACKING TOKEN
// =====================================

function getTrackingToken() {

    const params = new URLSearchParams(window.location.search);

    return params.get("token");

}


// =====================================
// UPDATE PROGRESS
// =====================================

function updateProgress(status) {

    const steps = document.querySelectorAll(".progress-step");

    const statusSettings = {

        "Pending": {
            step: 1,
            percentage: 25,
            title: "ORDER CONFIRMED",
            message: "Your order has been received successfully."
        },

        "Processing": {
            step: 2,
            percentage: 50,
            title: "PREPARING YOUR ORDER",
            message: "Your order is being prepared by the VERSE team."
        },

        "Shipped": {
            step: 3,
            percentage: 75,
            title: "ON ITS WAY",
            message: "Your order has been shipped and is on its way to you."
        },

        "Delivered": {
            step: 4,
            percentage: 100,
            title: "ORDER DELIVERED",
            message: "Your order has been successfully delivered. Thank you for choosing VERSE."
        }

    };


    const current = statusSettings[status];

    if (!current) {
        return;
    }


    progressTitle.textContent = current.title;

    progressPercentage.textContent =
        current.percentage + "%";

    progressFill.style.width =
        ((current.step - 1) / 3 * 100) + "%";


    steps.forEach((stepElement, index) => {

        const stepNumber = index + 1;

        stepElement.classList.remove("active", "completed");

        const number = stepElement.querySelector(".step-dot");

        if (stepNumber < current.step) {

            stepElement.classList.add("completed");

            number.innerHTML = "<span>✓</span>";

        } else if (stepNumber === current.step) {

            stepElement.classList.add("active");

            number.textContent = stepNumber;

        } else {

            number.textContent = stepNumber;

        }

    });


    progressMessage.textContent = current.message;

}


// =====================================
// RENDER PRODUCTS
// =====================================

function renderProducts(products) {

    productsList.innerHTML = "";

    const safeProducts = Array.isArray(products) ? products : [];

    productCount.textContent =
        safeProducts.reduce(
            (sum, item) => sum + Number(item.quantity || 1),
            0
        ) + " ITEMS";


    safeProducts.forEach(item => {

        const product = document.createElement("div");

        product.className = "tracking-product";


        const image = document.createElement("img");

        image.className = "product-image";

        image.src = item.image || "assets/verse-logo.png";

        image.alt = item.name || "VERSE Product";


        image.onerror = () => {
            image.src = "assets/verse-logo.png";
        };


        const info = document.createElement("div");

        info.className = "product-info";


        const name = document.createElement("h3");

        name.textContent = item.name || "VERSE PRODUCT";


        const size = document.createElement("p");

        size.textContent = "SIZE: " + (item.size || "N/A");


        const quantity = document.createElement("p");

        quantity.textContent =
            "QUANTITY: " + Number(item.quantity || 1);


        const price = document.createElement("p");

        price.className = "product-price";

        price.textContent = formatPrice(
            Number(item.price || 0) * Number(item.quantity || 1)
        );


        info.append(name, size, quantity, price);

        product.append(image, info);

        productsList.appendChild(product);

    });

}


// =====================================
// RENDER ORDER
// =====================================

function renderOrder(order) {

    if (!order) {

        showError("We couldn't find an order linked to this tracking URL.");

        return;

    }


    if (order.status === "Cancelled") {

        showCancelled(order);

        return;

    }


    loadingState.style.display = "none";

    errorState.style.display = "none";

    cancelledState.style.display = "none";

    trackingContent.style.display = "block";


    orderNumberElement.textContent =
        order.order_number || "-";


    statusBadge.textContent =
        String(order.status || "Pending").toUpperCase();


    updateProgress(order.status || "Pending");


    renderProducts(order.products);


    orderTotal.textContent = formatPrice(order.total);

}


// =====================================
// FETCH ORDER FROM SUPABASE
// =====================================

async function fetchOrder() {

    try {

        if (!window.verseSupabase) {

            throw new Error("Database connection is unavailable.");

        }


        const { data, error } = await window.verseSupabase
            .rpc("get_order_tracking", {
                p_token: trackingToken
            });


        if (error) {

            console.error("TRACKING ERROR:", error);

            throw new Error("Unable to retrieve your order. Please try again later.");

        }


        if (!data) {

            clearInterval(refreshTimer);

            showError("This tracking link is invalid or the order could not be found.");

            return;

        }


        renderOrder(data);

    } catch (error) {

        console.error("VERSE TRACKING ERROR:", error);

        if (firstLoad) {

            showError(error.message || "Something went wrong.");

        }

    } finally {

        firstLoad = false;

    }

}


// =====================================
// INITIALIZE
// =====================================

async function initializeTracking() {

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    trackingToken = getTrackingToken();


    if (!trackingToken) {

        showError("Your tracking link is missing its security token.");

        return;

    }


    showLoading();


    await fetchOrder();


    if (document.getElementById("trackingContent").style.display !== "none") {

        refreshTimer = setInterval(() => {

            fetchOrder();

        }, REFRESH_INTERVAL);

    }

}


// =====================================
// START
// =====================================

initializeTracking();


// Stop automatic requests when the page is hidden.

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        clearInterval(refreshTimer);

    } else if (trackingToken) {

        fetchOrder();

        if (!refreshTimer) {

            refreshTimer = setInterval(fetchOrder, REFRESH_INTERVAL);

        }

    }

});