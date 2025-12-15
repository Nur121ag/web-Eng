// ============================================
// PRODUCT POPUP SYSTEM
// ============================================

// Get popup elements
const popup = document.getElementById("productPopup");
const popupClose = document.getElementById("popupClose");
const popupImg = document.getElementById("popupImg");
const popupName = document.getElementById("popupName");
const popupDescription = document.getElementById("popupDescription");
const popupPrice = document.getElementById("popupPrice");
const popupAddToCart = document.getElementById("popupAddToCart");

let selectedProduct = null;

// Initialize product click handlers
function initializeProductPopups() {
    const products = document.querySelectorAll(".col-3");

    products.forEach(product => {
        // Make product clickable
        product.style.cursor = "pointer";

        product.addEventListener("click", function (e) {
            // Prevent triggering if clicking on a link or button
            if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
                return;
            }

            // Extract product data
            const img = this.querySelector("img");
            const name = this.querySelector("h4");
            const priceElement = this.querySelector("p");

            if (!img || !name || !priceElement) return;

            // Get price (remove currency symbol and parse)
            const priceText = priceElement.textContent.trim();
            const price = priceText.replace(/[^0-9]/g, '');

            // Get description from data attribute or create default
            let description = this.dataset.description ||
                `High-quality ${name.textContent} available at an amazing price. Perfect for your wardrobe!`;

            // Store selected product
            selectedProduct = {
                name: name.textContent.trim(),
                price: price,
                img: img.src,
                description: description
            };

            // Update popup content
            popupImg.src = selectedProduct.img;
            popupName.textContent = selectedProduct.name;
            popupDescription.textContent = selectedProduct.description;
            popupPrice.innerHTML = `<i class="fa-solid fa-bangladeshi-taka-sign"></i> ${selectedProduct.price}`;

            // Show popup
            popup.style.display = "flex";
        });
    });

    // Handle exclusive buy button
    const exclusiveBtn = document.getElementById("exclusiveBuyBtn");
    if (exclusiveBtn) {
        exclusiveBtn.addEventListener("click", function () {
            selectedProduct = {
                name: this.dataset.name,
                price: this.dataset.price,
                img: this.dataset.img,
                description: this.dataset.description
            };

            popupImg.src = selectedProduct.img;
            popupName.textContent = selectedProduct.name;
            popupDescription.textContent = selectedProduct.description;
            popupPrice.innerHTML = `<i class="fa-solid fa-bangladeshi-taka-sign"></i> ${selectedProduct.price}`;

            popup.style.display = "flex";
        });
    }
}

// Close popup when clicking X
if (popupClose) {
    popupClose.addEventListener("click", function () {
        popup.style.display = "none";
    });
}

// Close popup when clicking outside
if (popup) {
    popup.addEventListener("click", function (e) {
        if (e.target === popup) {
            popup.style.display = "none";
        }
    });
}

// Add to cart functionality
if (popupAddToCart) {
    popupAddToCart.addEventListener("click", function () {
        if (!selectedProduct) return;

        // Get existing cart from localStorage
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        // Check if product already exists in cart
        const existingIndex = cart.findIndex(item => item.name === selectedProduct.name);

        if (existingIndex !== -1) {
            // Product exists, increase quantity
            cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + 1;
        } else {
            // New product, add to cart
            cart.push({
                ...selectedProduct,
                quantity: 1
            });
        }

        // Save to localStorage
        localStorage.setItem("cart", JSON.stringify(cart));

        // Show success message
        showNotification(`${selectedProduct.name} added to cart!`);

        // Update cart count if exists
        updateCartCount();

        // Close popup
        popup.style.display = "none";
    });
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message) {
    // Remove existing notification if any
    const existing = document.querySelector('.cart-notification');
    if (existing) {
        existing.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.textContent = message;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 50px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        font-family: 'Ubuntu', sans-serif;
        font-size: 14px;
        animation: slideIn 0.3s ease-out;
    `;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Add to page
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// CART COUNT BADGE
// ============================================

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

    // Find cart icon
    const cartLinks = document.querySelectorAll('a[href="cart.html"]');

    cartLinks.forEach(cartLink => {
        // Remove existing badge
        const existingBadge = cartLink.querySelector('.cart-badge');
        if (existingBadge) {
            existingBadge.remove();
        }

        // Add new badge if items exist
        if (totalItems > 0) {
            const badge = document.createElement('span');
            badge.className = 'cart-badge';
            badge.textContent = totalItems;
            badge.style.cssText = `
                position: absolute;
                top: -8px;
                right: -8px;
                background: rgb(255, 44, 58);
                color: white;
                border-radius: 50%;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 11px;
                font-weight: bold;
                font-family: 'Ubuntu', sans-serif;
            `;

            cartLink.style.position = 'relative';
            cartLink.appendChild(badge);
        }
    });
}

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================

document.addEventListener("DOMContentLoaded", function () {
    // Initialize product popups if popup exists
    if (popup) {
        initializeProductPopups();
    }

    // Update cart count
    updateCartCount();
});
