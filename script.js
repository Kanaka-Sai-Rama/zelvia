// 1. GREETING BASED ON TIME

const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) {
    greeting.innerText = "Good Morning! Welcome to ZELIVA";
}
else if (hour < 17) {
    greeting.innerText = "Good Afternoon! Welcome to ZELIVA";
}
else {
    greeting.innerText = "Good Evening! Welcome to ZELIVA";
}


// 2. PRODUCTS USING JAVASCRIPT LOOP

const products = [
    {
        name: "White Dress",
        description: "Elegant Collection",
        price: 799,
        image: "images/dress1.jpg"
    },
    {
        name: "White Top",
        description: "Classic Design",
        price: 499,
        image: "images/dress2.jpg"
    },
    {
        name: "Blue Dress",
        description: "Beautiful Style",
        price: 699,
        image: "images/dress3.jpg"
    },
    {
        name: "Black Outfit",
        description: "Modern Collection",
        price: 899,
        image: "images/dress4.jpg"
    },
    {
        name: "Blue Frock",
        description: "Party Wear",
        price: 749,
        image: "images/dress5.jpg"
    },
    {
        name: "Black Fashion",
        description: "Trendy Design",
        price: 999,
        image: "images/dress6.jpg"
    }
];

const productContainer =
    document.getElementById("product-container");

products.forEach(function(product) {

    const card = document.createElement("div");

    card.className = "product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    const price = document.createElement("h4");
    price.textContent = "₹" + product.price;

    const button = document.createElement("button");
    button.textContent = "Add to Cart";

    button.addEventListener("click", function() {
        addToCart(product.name, product.price);
    });

    card.append(image, name, description, price, button);

    productContainer.appendChild(card);

});


// 3. SHOPPING CART

let cart = [];

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    document.getElementById("cart-count").innerText =
        cart.length;

    alert(name + " added to your cart!");
}


// SHOW CART

function showCart() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "ZELIVA SHOPPING CART\n\n";
    let total = 0;

    cart.forEach(function(item, index) {

        message += (index + 1) + ". " +
            item.name + " - ₹" + item.price + "\n";

        total += item.price;

    });

    message += "\nTotal Amount: ₹" + total;

    alert(message);
}


// 4. CONTACT FORM VALIDATION

const contactForm =
    document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name.length < 2) {
        alert("Please enter a valid name.");
        return;
    }

    if (message.length < 5) {
        alert("Please enter a longer message.");
        return;
    }

    alert("Thank you " + name +
        "! Your enquiry has been received.");

    contactForm.reset();

});


// 5. BACK TO TOP BUTTON AFTER 300PX

const topButton = document.getElementById("top-button");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    }
    else {
        topButton.style.display = "none";
    }

});

function backToTop() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// 6. AUTOMATIC CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();