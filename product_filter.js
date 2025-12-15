// ============================================
// PRODUCT SORTING & PAGINATION
// ============================================

const ITEMS_PER_PAGE = 16;
let currentPage = 1;
let currentSort = 'default';
let allProducts = [];

document.addEventListener("DOMContentLoaded", function () {
    // Only run on product page
    const productContainer = document.getElementById("productContainer");
    if (!productContainer) return;

    // 1. Initialize Products
    // Convert NodeList to Array for sorting
    const productNodes = productContainer.querySelectorAll(".col-3");
    allProducts = Array.from(productNodes);

    // Assign initial index for default sort
    allProducts.forEach((prod, index) => {
        prod.dataset.defaultIndex = index;

        // Ensure data attributes exist for sorting
        if (!prod.dataset.price) {
            const priceText = prod.querySelector("p").innerText;
            prod.dataset.price = priceText.replace(/[^0-9]/g, '');
        }
        if (!prod.dataset.rating) {
            // Calculate rating from stars if not present
            const fullStars = prod.querySelectorAll(".fa-star").length;
            const halfStars = prod.querySelectorAll(".fa-star-half-stroke").length;
            prod.dataset.rating = fullStars + (halfStars * 0.5);
        }
        if (!prod.dataset.name) {
            prod.dataset.name = prod.querySelector("h4").innerText;
        }
    });

    // 2. Setup Sorting
    const sortSelect = document.getElementById("sortSelect");
    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            currentSort = e.target.value;
            sortProducts();
            currentPage = 1; // Reset to page 1 on sort
            renderPage();
        });
    }

    // 3. Setup Pagination
    const pageBtns = document.querySelectorAll(".page-btn span");
    pageBtns.forEach(btn => {
        btn.addEventListener("click", function () {
            const val = this.innerText;
            if (val === '→') {
                const maxPage = Math.ceil(allProducts.length / ITEMS_PER_PAGE);
                if (currentPage < maxPage) currentPage++;
            } else {
                currentPage = parseInt(val);
            }
            renderPage();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // Initial Render
    renderPage();
});

function sortProducts() {
    switch (currentSort) {
        case 'price': // Low to High
            allProducts.sort((a, b) => parseFloat(a.dataset.price) - parseFloat(b.dataset.price));
            break;
        case 'rating': // High to Low
            allProducts.sort((a, b) => parseFloat(b.dataset.rating) - parseFloat(a.dataset.rating));
            break;
        case 'popularity': // Simulated by default index for now, or random
            allProducts.sort((a, b) => 0.5 - Math.random());
            break;
        case 'sale': // Simulated: items < 1000 first
            allProducts.sort((a, b) => parseFloat(a.dataset.price) - parseFloat(b.dataset.price));
            break;
        default: // Default index
            allProducts.sort((a, b) => parseInt(a.dataset.defaultIndex) - parseInt(b.dataset.defaultIndex));
    }
}

function renderPage() {
    const productContainer = document.getElementById("productContainer");
    productContainer.innerHTML = "";

    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    const pageItems = allProducts.slice(start, end);

    // Append items for current page
    pageItems.forEach(item => productContainer.appendChild(item));

    // Update pagination UI
    updatePaginationUI();

    // Re-initialize popups for newly added elements
    if (window.initializeProductPopups) {
        window.initializeProductPopups();
    }
}

function updatePaginationUI() {
    const pageBtns = document.querySelectorAll(".page-btn span");
    const maxPage = Math.ceil(allProducts.length / ITEMS_PER_PAGE);

    pageBtns.forEach(btn => {
        const val = btn.innerText;

        // Reset styles
        btn.style.background = "none";
        btn.style.color = "#555";
        btn.style.border = "1px solid #ff523b";

        if (val === '→') return;

        const pageNum = parseInt(val);
        if (pageNum === currentPage) {
            btn.style.background = "#ff523b";
            btn.style.color = "#fff";
        }

        // Hide buttons for non-existent pages
        if (pageNum > maxPage) {
            btn.style.display = "none";
        } else {
            btn.style.display = "inline-block";
        }
    });
}
