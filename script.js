/* ==============================
   VERSE - MAIN JAVASCRIPT
================================ */


/* 1. MOBILE MENU */

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (menuButton && nav) {

    menuButton.addEventListener('click', () => {

        const isOpen = nav.classList.toggle('open');

        menuButton.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

    });

    // Close menu after clicking a link
    nav.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            nav.classList.remove('open');

            menuButton.setAttribute(
                'aria-expanded',
                'false'
            );

        });

    });

}


/* 2. SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('visible');

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add('visible');

    });

}


/* 3. PRODUCT IMAGE FALLBACK */

const productImages = document.querySelectorAll('.product-image img');

productImages.forEach(image => {

    image.addEventListener('error', () => {

        image.style.display = 'none';

        console.warn(
            'Product image could not be loaded:',
            image.src
        );

    });

});


/* 4. FOOTER COPYRIGHT YEAR */

const copyrightText = document.querySelector('.footer-bottom p');

if (copyrightText) {

    copyrightText.textContent =
        `© ${new Date().getFullYear()} VERSE. ALL RIGHTS RESERVED.`;

}


/* 5. SMOOTH SCROLL FOR INTERNAL LINKS */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function(event) {

        const targetId = this.getAttribute('href');

        if (!targetId || targetId === '#') return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

        }

    });

});


/* 6. CONSOLE MESSAGE */

console.log(
    '%c VERSE ',
    'background: #080808; color: white; font-size: 24px; font-weight: bold; padding: 10px;'
);

console.log(
    'ANY ONE CAN BE A HERO.'
);


/* =========================================
   VERSE SALE POPUP - SHOW ON SHOP SCROLL
========================================= */

const salePopup = document.getElementById('salePopup');
const closeSale = document.getElementById('closeSale');
const shopSection = document.getElementById('shop');

const saleAlreadyShown = sessionStorage.getItem('verseSaleShown');

if (salePopup && closeSale && shopSection && !saleAlreadyShown) {

    const saleObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                salePopup.classList.add('active');

                sessionStorage.setItem('verseSaleShown', 'true');

                saleObserver.disconnect();

            }

        });

    }, {
        threshold: 0.15
    });

    saleObserver.observe(shopSection);

    closeSale.addEventListener('click', () => {

        salePopup.classList.remove('active');

    });

    salePopup.addEventListener('click', (event) => {

        if (event.target === salePopup) {
            salePopup.classList.remove('active');
        }

    });

}


/* =========================================
   VERSE - SYNC BAG COUNT
========================================= */

function updateBagCount() {

    const cart = JSON.parse(localStorage.getItem("verseCart") || "[]");

    const count = cart.reduce((sum, item) => {
        return sum + Number(item.quantity || 0);
    }, 0);

    const bagCount = document.getElementById("bagCount");

    if (bagCount) {
        bagCount.textContent = `— ${count}`;
    }

}


// Update count when page loads
updateBagCount();


// Update count when cart changes in another page
window.addEventListener("storage", (event) => {

    if (event.key === "verseCart") {
        updateBagCount();
    }

});