/* =========================================
   VERSE — PRODUCT PAGE LOGIC
   MULTI IMAGE GALLERY
   SLEEVE PRINT CUSTOMIZATION
========================================= */

const products = {

    1: {
        name: "VERSE EDITION",
        price: 749,
        oldPrice: 1100,
        category: "VERSE / COLLECTION 001",

        description: "A considered everyday essential, designed with a clean silhouette and a focus on comfort. An easy piece to build your everyday look around.",

        details: "Premium cotton fleece. Clean VERSE styling. Choose your preferred size and sleeve print option before adding the piece to your bag.",

        images: [
            "assets/p1.jpg",
            "assets/p1-2.jpg",
            "assets/p1-3.jpg",
            "assets/p1-4.jpg"
        ],

        available: true
    },

    2: {
        name: "D.DOOM EDITION",
        price: 799,
        oldPrice: 1100,
        category: "VERSE / HERO EDITION",

        description: "A statement hoodie made for everyday rotation. A relaxed streetwear look with a comfortable feel and a distinctive VERSE attitude.",

        details: "Premium cotton fleece. Hoodie silhouette. Choose your preferred size before adding the piece to your bag.",

        images: [
            "assets/p2.jpg",
            "assets/p2-2.jpg",
            "assets/p2-3.jpg",
            "assets/p2-4.jpg"
        ],

        available: true
    },

    3: {
        name: "THE PUNISHER",
        price: 799,
        oldPrice: 1100,
        category: "VERSE / COLLECTION 003",

        description: "Made to stand apart without trying too hard. A versatile statement piece that brings a clean, confident edge to your outfit.",

        details: "Premium cotton fleece. VERSE collection design. Choose your preferred size before adding the piece to your bag.",

        images: [
            "assets/p3.jpg",
            "assets/p3-2.jpg",
            "assets/p3-3.jpg",
            "assets/p3-4.jpg"
        ],

        available: true
    },

    4: {
        name: "Basic Crewneck",
        price: 750,
        category: "VERSE / CORE",

        description: "A minimal everyday essential with a focus on simplicity, versatility and the VERSE identity.",

        details: "Core logo design. Check the garment label for fabric and care information.",

        images: [
            "assets/p4.jpg",
            "assets/p4-2.jpg",
            "assets/p4-3.jpg",
            "assets/p4-4.jpg"
        ],

        available: true
    },

    5: {
        name: "Universe Hoodie",
        price: 2550,
        category: "VERSE / COMING SOON",

        description: "A new VERSE piece is on the way. Explore the preview and stay close for its release.",

        details: "Coming soon. Product specifications will be updated when the item is released.",

        images: [
            "assets/p5.jpg",
            "assets/p5-2.jpg",
            "assets/p5-3.jpg"
        ],

        available: false
    },

    6: {
        name: "Origin Sweatshirt",
        price: 3000,
        category: "VERSE / COMING SOON",

        description: "A preview of an upcoming VERSE essential. More details will be announced soon.",

        details: "Coming soon. Product specifications will be updated when the item is released.",

        images: [
            "assets/p6.jpg",
            "assets/p6-2.jpg",
            "assets/p6-3.jpg"
        ],

        available: false
    },

    7: {
        name: "After Hours",
        price: 1900,
        category: "VERSE / COMING SOON",

        description: "An upcoming piece from VERSE. Stay tuned for the full product reveal.",

        details: "Coming soon. Product specifications will be updated when the item is released.",

        images: [
            "assets/p7.jpg",
            "assets/p7-2.jpg",
            "assets/p7-3.jpg"
        ],

        available: false
    },

    8: {
        name: "Future Classic",
        price: 2000,
        category: "VERSE / COMING SOON",

        description: "A future VERSE staple, previewed here ahead of its release.",

        details: "Coming soon. Product specifications will be updated when the item is released.",

        images: [
            "assets/p8.jpg",
            "assets/p8-2.jpg",
            "assets/p8-3.jpg"
        ],

        available: false
    },

    9: {
        name: "Unknown Territory",
        price: 2000,
        category: "VERSE / COMING SOON",

        description: "Something new is coming. This preview is part of the next VERSE direction.",

        details: "Coming soon. Product specifications will be updated when the item is released.",

        images: [
            "assets/p9.jpg",
            "assets/p9-2.jpg",
            "assets/p9-3.jpg"
        ],

        available: false
    }

};


// =========================================
// GET PRODUCT FROM URL
// =========================================

const params = new URLSearchParams(window.location.search);

const productId = Number(params.get("id")) || 1;

const product = products[productId] || products[1];


// =========================================
// PAGE ELEMENTS
// =========================================

const mainImage = document.getElementById("mainProductImage");

const thumbnailList = document.getElementById("thumbnailList");

const imageCounter = document.getElementById("imageCounter");

const quantityDisplay = document.getElementById("quantity");

const addButton = document.getElementById("addToCart");

const feedback = document.getElementById("cartFeedback");

let currentImageIndex = 0;

let quantity = 1;

let selectedSize = "L";

let usableImages = [];


// =========================================
// SLEEVE PRINT SETTINGS
// =========================================

let sleevePrint = true;

const sleevePrices = {
    withPrint: 749,
    withoutPrint: 699
};


// =========================================
// FORMAT PRICE
// =========================================

function formatPrice(price) {

    return `EGP ${Number(price).toLocaleString("en-US")}`;

}


// =========================================
// GET SELECTED PRICE
// =========================================

function getSelectedPrice() {

    if (productId === 1) {

        return sleevePrint
            ? sleevePrices.withPrint
            : sleevePrices.withoutPrint;

    }

    return product.price;

}


// =========================================
// UPDATE BAG COUNT
// =========================================

function updateBagCount() {

    const cart = JSON.parse(localStorage.getItem("verseCart") || "[]");

    const count = cart.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
    );

    const bagCount = document.getElementById("bagCount");

    if (bagCount) {
        bagCount.textContent = `— ${count}`;
    }

}


// =========================================
// UPDATE SLEEVE SELECTION
// =========================================

function updateSleeveSelection(withPrint) {

    if (productId !== 1) return;

    sleevePrint = withPrint;


    // UPDATE BUTTONS

    document.querySelectorAll(".sleeve-option").forEach(option => {

        const isSelected =
            (option.dataset.print === "yes") === withPrint;

        option.classList.toggle("active", isSelected);

        option.setAttribute(
            "aria-pressed",
            String(isSelected)
        );

    });


    // UPDATE CURRENT PRICE

    document.getElementById("productPrice").textContent =
        formatPrice(getSelectedPrice());


    // UPDATE OLD PRICE

    const oldPriceElement = document.getElementById("oldPrice");

    oldPriceElement.textContent =
        formatPrice(withPrint ? 1100 : 800);


    // UPDATE DISCOUNT

    const discount = document.getElementById("sleeveDiscount");

    if (discount) {

        discount.style.display = withPrint ? "none" : "block";

        discount.textContent = "SAVE EGP 100";

    }


    // UPDATE GALLERY IMAGE

    if (!usableImages.length) return;

    const newImage = withPrint
        ? "assets/p1.jpg"
        : "assets/cp1.jpg";

    const image = new Image();

    image.onload = () => {

        // UPDATE THE ACTUAL GALLERY ARRAY
        usableImages[0] = newImage;

        // UPDATE FIRST THUMBNAIL
        const firstThumbnail =
            thumbnailList.querySelector(".thumbnail img");

        if (firstThumbnail) {
            firstThumbnail.src = newImage;
        }

        // SHOW THE NEW IMAGE
        showImage(0);

    };

    image.onerror = () => {

        console.error("Image not found:", newImage);

    };

    image.src = newImage;

}


// =========================================
// CUSTOMIZATION EVENTS
// =========================================

document.querySelectorAll(".sleeve-option").forEach(button => {

    button.addEventListener("click", () => {

        updateSleeveSelection(
            button.dataset.print === "yes"
        );

    });

});


// =========================================
// RENDER PRODUCT INFORMATION
// =========================================

function renderProduct() {

    document.title = `${product.name} | VERSE`;

    document.getElementById("productName").textContent =
        product.name;

    document.getElementById("breadcrumbName").textContent =
        product.name.toUpperCase();

    document.getElementById("productCategory").textContent =
        product.category;

    document.getElementById("productPrice").textContent =
        formatPrice(product.price);


    // OLD PRICE

    const oldPriceElement = document.getElementById("oldPrice");

    if (product.oldPrice) {

        oldPriceElement.textContent =
            formatPrice(product.oldPrice);

        oldPriceElement.style.display = "inline-block";

    } else {

        oldPriceElement.style.display = "none";

    }


    // DESCRIPTION AND DETAILS

    document.getElementById("productDescription").textContent =
        product.description;

    document.getElementById("detailsText").textContent =
        product.details;


    // CUSTOMIZATION ONLY FOR PRODUCT 1

    const customization =
        document.getElementById("sleeveCustomization");

    if (customization) {

        customization.style.display =
            productId === 1 ? "block" : "none";

    }


    // AVAILABILITY

    const availability = document.getElementById("availability");

    if (!product.available) {

        availability.textContent = "COMING SOON";

        availability.classList.add("sold-out");

        addButton.disabled = true;

        addButton.textContent = "COMING SOON";

        document.querySelectorAll(".option-group").forEach(group => {

            group.style.opacity = "0.45";

            group.style.pointerEvents = "none";

        });

    } else {

        availability.textContent = "IN STOCK";

        availability.classList.remove("sold-out");

        addButton.disabled = false;

        addButton.innerHTML = 'ADD TO BAG <span>↗</span>';

    }


    // SET INITIAL PRICE FOR PRODUCT 1

    if (productId === 1) {

        updateSleevePriceOnly();

    }


    loadProductImages();

}


// =========================================
// UPDATE SLEEVE PRICE WITHOUT CHANGING IMAGE
// =========================================

function updateSleevePriceOnly() {

    document.getElementById("productPrice").textContent =
        formatPrice(getSelectedPrice());

    const oldPriceElement = document.getElementById("oldPrice");

    oldPriceElement.textContent =
        formatPrice(sleevePrint ? 1100 : 800);

    const discount = document.getElementById("sleeveDiscount");

    if (discount) {

        discount.style.display = sleevePrint ? "none" : "block";

        discount.textContent = "SAVE EGP 25";

    }

}


// =========================================
// LOAD PRODUCT IMAGES
// =========================================

function loadProductImages() {

    const checks = product.images.map(src => {

        return new Promise(resolve => {

            const img = new Image();

            img.onload = () => resolve(src);

            img.onerror = () => resolve(null);

            img.src = src;

        });

    });


    Promise.all(checks).then(results => {

        usableImages = results.filter(Boolean);

        if (!usableImages.length) {

            usableImages = [product.images[0]];

        }


        // FIRST IMAGE FOR PRODUCT 1

        if (productId === 1) {

            usableImages[0] = sleevePrint
                ? "assets/p1.jpg"
                : "assets/cp1.jpg";

        }


        buildGallery();

    });

}


// =========================================
// BUILD IMAGE GALLERY
// =========================================

function buildGallery() {

    thumbnailList.innerHTML = "";


    usableImages.forEach((src, index) => {

        const button = document.createElement("button");

        button.type = "button";

        button.className =
            `thumbnail${index === 0 ? " active" : ""}`;

        button.setAttribute(
            "aria-label",
            `Show product image ${index + 1}`
        );


        const image = document.createElement("img");

        image.src = src;

        image.alt = `${product.name} view ${index + 1}`;


        button.appendChild(image);


        button.addEventListener("click", () => {

            showImage(index);

        });


        thumbnailList.appendChild(button);

    });


    showImage(0);


    const hasMultipleImages = usableImages.length > 1;

    document.getElementById("previousImage").hidden =
        !hasMultipleImages;

    document.getElementById("nextImage").hidden =
        !hasMultipleImages;

}


// =========================================
// SHOW SELECTED IMAGE
// =========================================

function showImage(index) {

    if (!usableImages.length) return;


    currentImageIndex =
        (index + usableImages.length) % usableImages.length;


    mainImage.style.opacity = "0";


    window.setTimeout(() => {

        mainImage.src = usableImages[currentImageIndex];

        mainImage.alt =
            `${product.name} — image ${currentImageIndex + 1}`;

        mainImage.style.opacity = "1";

    }, 100);


    imageCounter.textContent =

        `${String(currentImageIndex + 1).padStart(2, "0")} / ${String(usableImages.length).padStart(2, "0")}`;


    thumbnailList.querySelectorAll(".thumbnail").forEach((thumb, i) => {

        thumb.classList.toggle(
            "active",
            i === currentImageIndex
        );

    });

}


// =========================================
// PREVIOUS / NEXT IMAGE
// =========================================

document.getElementById("previousImage").addEventListener("click", () => {

    showImage(currentImageIndex - 1);

});


document.getElementById("nextImage").addEventListener("click", () => {

    showImage(currentImageIndex + 1);

});


// =========================================
// QUANTITY CONTROLS
// =========================================

document.getElementById("decreaseQty").addEventListener("click", () => {

    quantity = Math.max(1, quantity - 1);

    quantityDisplay.textContent = quantity;

});


document.getElementById("increaseQty").addEventListener("click", () => {

    quantity = Math.min(10, quantity + 1);

    quantityDisplay.textContent = quantity;

});


// =========================================
// SIZE SELECTION
// =========================================

document.querySelectorAll(".size-option").forEach(button => {

    button.addEventListener("click", () => {

        if (button.disabled) return;

        document.querySelectorAll(".size-option").forEach(item => {

            item.classList.remove("active");

        });


        button.classList.add("active");

        selectedSize = button.dataset.size;

    });

});


// =========================================
// ADD TO BAG POPUP
// =========================================

function createBagPopup() {

    if (document.getElementById("verseBagPopup")) return;


    const popup = document.createElement("div");

    popup.id = "verseBagPopup";

    popup.className = "verse-popup-overlay";

    popup.setAttribute("aria-hidden", "true");


    popup.innerHTML = `

        <div class="verse-popup">

            <button class="verse-popup-close" id="closeBagPopup" aria-label="Close">
                &times;
            </button>

            <img
                src="assets/verse-logo.png"
                alt="VERSE"
                class="verse-popup-logo"
            >

            <div class="verse-popup-line"></div>

            <p class="verse-popup-eyebrow">
                VERSE / YOUR SELECTION
            </p>

            <h2>ADDED TO YOUR BAG</h2>

            <p class="verse-popup-description">
                Your selected piece is waiting for you.
            </p>

            <div class="verse-popup-buttons">

                <button
                    type="button"
                    class="verse-popup-btn continue-btn"
                    id="continueShopping">
                    CONTINUE SHOPPING
                </button>

                <button
                    type="button"
                    class="verse-popup-btn bag-btn"
                    id="goToBag">
                    GO TO BAG
                    <span>→</span>
                </button>

            </div>

            <p class="verse-popup-footer">
                ANY ONE CAN BE A HERO.
            </p>

        </div>

    `;


    document.body.appendChild(popup);


    const closeButton =
        document.getElementById("closeBagPopup");

    const continueButton =
        document.getElementById("continueShopping");

    const goToBagButton =
        document.getElementById("goToBag");


    function closePopup() {

        popup.classList.remove("active");

        popup.setAttribute("aria-hidden", "true");

        document.body.classList.remove("popup-open");

    }


    closeButton.addEventListener("click", closePopup);

    continueButton.addEventListener("click", closePopup);


    goToBagButton.addEventListener("click", () => {

        window.location.href = "cart.html";

    });


    popup.addEventListener("click", (event) => {

        if (event.target === popup) {

            closePopup();

        }

    });


    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            popup.classList.contains("active")
        ) {

            closePopup();

        }

    });

}


function showBagPopup() {

    createBagPopup();

    const popup = document.getElementById("verseBagPopup");

    popup.classList.add("active");

    popup.setAttribute("aria-hidden", "false");

    document.body.classList.add("popup-open");

}


// =========================================
// ADD TO BAG
// =========================================

addButton.addEventListener("click", () => {

    if (!product.available) return;


    const cart = JSON.parse(
        localStorage.getItem("verseCart") || "[]"
    );

    const selectedPrice = getSelectedPrice();

    const selectedImage = productId === 1
        ? (sleevePrint ? "assets/p1.jpg" : "assets/cp1.jpg")
        : (usableImages[0] || product.images[0]);


    // MATCH PRODUCT BY ID, SIZE AND SLEEVE SELECTION

    const existing = cart.find(item =>

        Number(item.id) === productId &&

        item.size === selectedSize &&

        (
            productId !== 1 ||
            item.sleevePrint === sleevePrint
        )

    );


    if (existing) {

        existing.quantity =
            Number(existing.quantity || 0) + quantity;

        existing.name = product.name;

        existing.price = selectedPrice;

        existing.image = selectedImage;

        existing.sleevePrint = productId === 1
            ? sleevePrint
            : null;

        existing.sleevePrintText = productId === 1
            ? (sleevePrint ? "WITH SLEEVE PRINT" : "WITHOUT SLEEVE PRINT")
            : null;

    } else {

        cart.push({

            id: productId,

            name: product.name,

            price: selectedPrice,

            image: selectedImage,

            size: selectedSize,

            quantity: quantity,

            sleevePrint: productId === 1
                ? sleevePrint
                : null,

            sleevePrintText: productId === 1
                ? (sleevePrint ? "WITH SLEEVE PRINT" : "WITHOUT SLEEVE PRINT")
                : null

        });

    }


    localStorage.setItem(
        "verseCart",
        JSON.stringify(cart)
    );


    updateBagCount();


    feedback.textContent =
        `${quantity} × ${product.name} (Size ${selectedSize}) added to your bag.`;


    quantity = 1;

    quantityDisplay.textContent = quantity;


    showBagPopup();

});


// =========================================
// FOOTER YEAR
// =========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =========================================
// INITIALIZE PAGE
// =========================================

renderProduct();

updateBagCount();