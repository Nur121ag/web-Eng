// ============================================
// CART PAGE MANAGEMENT
// ============================================

let cart = [];

// Load cart from localStorage
function loadCart() {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
    renderCart();
    updateCartCount();
}

// Render cart items
function renderCart() {
    const cartTableBody = document.querySelector(".cart-table tbody");

    if (!cartTableBody) return;

    // Clear existing rows except header
    const rows = cartTableBody.querySelectorAll("tr:not(:first-child)");
    rows.forEach(row => row.remove());

    if (cart.length === 0) {
        // Show empty cart message
        const emptyRow = document.createElement("tr");
        emptyRow.innerHTML = `
            <td colspan="3" style="text-align: center; padding: 40px; color: #555;">
                <i class="fa fa-shopping-cart" style="font-size: 48px; color: #ccc; margin-bottom: 20px;"></i>
                <p style="font-size: 18px;">Your cart is empty</p>
                <a href="product.html" style="color: rgb(255, 44, 58); text-decoration: none;">Continue Shopping</a>
            </td>
        `;
        cartTableBody.appendChild(emptyRow);

        // Update totals to zero
        updateTotals();
        return;
    }

    // Render each cart item
    cart.forEach((item, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>
                <div class="cart_info">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="product_info">
                        <p>${item.name}</p>
                        <small>Price: <i class="fa-solid fa-bangladeshi-taka-sign"></i>${item.price}</small><br>
                        <a href="#" class="remove-item" data-index="${index}">Remove</a>
                    </div>
                </div>
            </td>
            <td><input type="number" value="${item.quantity || 1}" min="1" class="quantity-input" data-index="${index}"></td>
            <td><i class="fa-solid fa-bangladeshi-taka-sign"></i><span class="item-subtotal">${(item.price * (item.quantity || 1))}</span></td>
        `;

        cartTableBody.appendChild(row);
    });

    // Add event listeners
    addCartEventListeners();

    // Update totals
    updateTotals();
}

// Add event listeners to cart items
function addCartEventListeners() {
    // Remove item listeners
    const removeButtons = document.querySelectorAll(".remove-item");
    removeButtons.forEach(button => {
        button.addEventListener("click", function (e) {
            e.preventDefault();
            const index = parseInt(this.dataset.index);
            removeFromCart(index);
        });
    });

    // Quantity change listeners
    const quantityInputs = document.querySelectorAll(".quantity-input");
    quantityInputs.forEach(input => {
        input.addEventListener("change", function () {
            const index = parseInt(this.dataset.index);
            const newQuantity = parseInt(this.value);

            if (newQuantity < 1) {
                this.value = 1;
                return;
            }

            updateQuantity(index, newQuantity);
        });
    });
}

// Remove item from cart
function removeFromCart(index) {
    const itemName = cart[index].name;
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));

    showNotification(`${itemName} removed from cart`);
    renderCart();
    updateCartCount();
}

// Update item quantity
function updateQuantity(index, quantity) {
    cart[index].quantity = quantity;
    localStorage.setItem("cart", JSON.stringify(cart));

    // Update the row's subtotal
    const rows = document.querySelectorAll(".cart-table tbody tr:not(:first-child)");
    if (rows[index]) {
        const subtotalElement = rows[index].querySelector(".item-subtotal");
        if (subtotalElement) {
            subtotalElement.textContent = cart[index].price * quantity;
        }
    }

    updateTotals();
    updateCartCount();
}

// Update cart totals
function updateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const tax = Math.round(subtotal * 0.05); // 5% tax
    const total = subtotal + tax;

    // Update total price table
    const totalTable = document.querySelector(".total-price table");
    if (totalTable) {
        totalTable.innerHTML = `
            <tr>
                <td>Subtotal</td>
                <td><i class="fa-solid fa-bangladeshi-taka-sign"></i> ${subtotal}</td>
            </tr>
            <tr>
                <td>Tax (5%)</td>
                <td><i class="fa-solid fa-bangladeshi-taka-sign"></i>${tax}</td>
            </tr>
            <tr>
                <td><strong>Total</strong></td>
                <td><strong><i class="fa-solid fa-bangladeshi-taka-sign"></i>${total}</strong></td>
            </tr>
        `;
    }
}

// Update cart count badge
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

    const cartLinks = document.querySelectorAll('a[href="cart.html"]');

    cartLinks.forEach(cartLink => {
        const existingBadge = cartLink.querySelector('.cart-badge');
        if (existingBadge) {
            existingBadge.remove();
        }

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

// Notification system
function showNotification(message) {
    const existing = document.querySelector('.cart-notification');
    if (existing) {
        existing.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.textContent = message;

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

    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(400px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(400px); opacity: 0; }
        }
    `;
    if (!document.querySelector('style[data-cart-animation]')) {
        style.setAttribute('data-cart-animation', 'true');
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Clear cart functionality
function clearCart() {
    if (confirm("Are you sure you want to clear your cart?")) {
        cart = [];
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
        updateCartCount();
        showNotification("Cart cleared");
    }
}

// Initialize cart page
document.addEventListener("DOMContentLoaded", function () {
    loadCart();
});
