// ---- OPEN PRODUCT POPUP ----
const products = document.querySelectorAll(".product");
const popup = document.getElementById("productPopup");

let selectedProduct = {};

products.forEach(prod => {
    prod.addEventListener("click", () => {

        selectedProduct = {
            name: prod.dataset.name,
            price: prod.dataset.price,
            img: prod.dataset.img,
            description: prod.dataset.description
        };

        document.getElementById("popupImg").src = selectedProduct.img;
        document.getElementById("popupName").innerText = selectedProduct.name;
        document.getElementById("popupDescription").innerText = selectedProduct.description;
        document.getElementById("popupPrice").innerText = "৳ " + selectedProduct.price;

        popup.style.display = "flex";
    });
});

// ---- CLOSE POPUP ----
document.getElementById("popupClose").onclick = () => {
    popup.style.display = "none";
};

// ---- ADD TO CART ----
document.getElementById("popupAddToCart").onclick = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(selectedProduct);
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Item added to cart!");
    popup.style.display = "none";
};
