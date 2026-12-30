
let cart = [];
let total = 0;

// Add product to cart
function addToCart(name, price) {

    let item = cart.find(product => product.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
}

// Display cart items
function updateCart() {

    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";
    total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        let li = document.createElement("li");

        li.innerHTML = `
            ${item.name} - ₹${item.price}
            (Quantity: ${item.quantity})
            <button onclick="changeQuantity(${index}, 1)">+</button>
            <button onclick="changeQuantity(${index}, -1)">-</button>
            <button onclick="removeItem(${index})">Remove</button>
        `;

        cartItems.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

// Change quantity
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// Remove product
function removeItem(index) {

    cart.splice(index, 1);
    updateCart();
}

// Search products
function searchProducts() {

    let input = document.getElementById("search")
        .value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(product => {

        let name = product.querySelector("h3")
            .innerText.toLowerCase();

        product.style.display =
            name.includes(input) ? "block" : "none";
    });
}

// Shop Now button
function showProducts() {
    document.getElementById("products")
        .scrollIntoView({behavior: "smooth"});
}

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Order placed successfully! Total: ₹" + total);
        cart = [];
        updateCart();
    }
}
