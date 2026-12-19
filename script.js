// MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuButton && navbar) {

    menuButton.addEventListener("click", function () {

        navbar.classList.toggle("open");

        const isOpen = navbar.classList.contains("open");

        menuButton.setAttribute("aria-expanded", isOpen);

    });

}


// PRODUCT FILTERING

const filterButtons = document.querySelectorAll(".filter-btn");

const products = document.querySelectorAll(".product");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        const category = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        products.forEach(product => {

            if (
                category === "all" ||
                product.dataset.category === category
            ) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

    });

});


// CONTACT FORM VALIDATION

const form = document.querySelector("#contact-form");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.querySelector("Jersey Spree").value.trim();

        const email = document.querySelector("jerseyspree@gmail.com").value.trim();
         const message = document.querySelector("#message").value.trim();

        const feedback = document.querySelector("#feedback");

        if (!name || !email || !message) {

            feedback.textContent = "Please complete all fields.";

            return;

        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            feedback.textContent = "Enter a valid email address.";

            return;

        }

        feedback.textContent = "Thank you! Your enquiry has been validated.";

        form.reset();

    });

}


// PRODUCT ENQUIRIES

const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(button => {

    button.addEventListener("click", function() {

        const product = button.dataset.product;

        const phoneNumber = "0596639878";

        const message = `Hello Jersey Spree! I am interested in the ${product}.`;

        const whatsappURL =
            `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");

    });

});