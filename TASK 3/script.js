// Select the input fields, buttons, and display elements.
const nameInput = document.getElementById("nameInput");
const priceInput = document.getElementById("priceInput");
const quantityInput = document.getElementById("quantityInput");
const addBtn = document.getElementById("addBtn");
const cartContainer = document.getElementById("cartContainer");
const totalDisplay = document.getElementById("totalDisplay");

// Add a click event listener for adding a new item.
addBtn.addEventListener("click", addItem);

// Use event delegation so dynamically added cart rows respond to button clicks.
cartContainer.addEventListener("click", function (event) {
    const itemElement = event.target.closest(".cart-item");

    if (!itemElement) {
        return;
    }

    if (event.target.classList.contains("plus-btn")) {
        updateQuantity(itemElement, 1);
    } else if (event.target.classList.contains("minus-btn")) {
        updateQuantity(itemElement, -1);
    } else if (event.target.classList.contains("remove-btn")) {
        removeItem(itemElement);
    }
});

// Add a new item to the cart after validating the input values.
function addItem() {
    const name = nameInput.value.trim();
    const price = parseFloat(priceInput.value);
    const quantity = parseInt(quantityInput.value, 10);

    if (name === "" || Number.isNaN(price) || price <= 0 || Number.isNaN(quantity) || quantity <= 0) {
        alert("Please enter a valid product name, price, and quantity.");
        return;
    }

    // Create a new cart row and populate it with the item details.
    const itemElement = document.createElement("div");
    itemElement.className = "cart-item";
    itemElement.innerHTML = `
        <span class="product-name">${name}</span>
        <span class="product-price">${price.toFixed(2)}</span>
        <span class="product-quantity">${quantity}</span>
        <button class="plus-btn" type="button">+</button>
        <button class="minus-btn" type="button">−</button>
        <button class="remove-btn" type="button">Remove</button>
    `;

    cartContainer.appendChild(itemElement);
    calculateTotal();

    // Clear the inputs after successfully adding an item.
    nameInput.value = "";
    priceInput.value = "";
    quantityInput.value = "";
}

// Increase or decrease the quantity of an item and remove it if it reaches zero.
function updateQuantity(itemElement, change) {
    const quantityElement = itemElement.querySelector(".product-quantity");
    let quantity = parseInt(quantityElement.textContent, 10);

    quantity += change;

    if (quantity <= 0) {
        removeItem(itemElement);
        return;
    }

    quantityElement.textContent = quantity;
    calculateTotal();
}

// Remove an item from the cart and recalculate the total.
function removeItem(itemElement) {
    itemElement.remove();
    calculateTotal();
}

// Calculate the total price of all items in the cart.
function calculateTotal() {
    let total = 0;
    const items = document.querySelectorAll(".cart-item");

    items.forEach((item) => {
        const price = parseFloat(item.querySelector(".product-price").textContent);
        const quantity = parseInt(item.querySelector(".product-quantity").textContent, 10);
        total += price * quantity;
    });

    totalDisplay.textContent = `Total: $${total.toFixed(2)}`;
}

// Initialize the display on page load.
calculateTotal();