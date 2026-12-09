// 1. DISPLAY GREETING
let greeting = document.getElementById("greeting");
let hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good Morning! Welcome to ZELVIA";
} else if (hour < 17) {
    greeting.textContent = "Good Afternoon! Welcome to ZELVIA";
} else {
    greeting.textContent = "Good Evening! Welcome to ZELVIA";
}


// 2. DISPLAY CURRENT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();


// 3. CREATE PRODUCT COLLECTION
let products = [
    {
        name: "Traditional Kurti",
        price: 799,
        image: "images/dress1.jpg"
    },
    {
        name: "Elegant Saree",
        price: 1499,
        image: "images/dress2.jpg"
    },
    {
        name: "Anarkali Dress",
        price: 1299,
        image: "images/dress3.jpg"
    },
    {
        name: "Designer Lehenga",
        price: 1999,
        image: "images/dress4.jpg"
    },
    {
        name: "Western Maxi Dress",
        price: 1199,
        image: "images/dress5.jpg"
    },
    {
        name: "Modern Casual Dress",
        price: 999,
        image: "images/dress6.jpg"
    }
];

let productContainer =
    document.getElementById("productContainer");

let cartCount = 0;

products.forEach(function(product) {

    let card = document.createElement("div");

    card.className = "product-card";

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>Price: ₹${product.price}</p>
        <button class="add-cart-btn">Add to Cart</button>
    `;

    let cartButton = card.querySelector("button");

    cartButton.addEventListener("click", function() {
        cartCount++;

        document.getElementById("cartBtn").textContent =
            "Cart (" + cartCount + ")";

        alert(product.name + " added to cart!");
    });

    productContainer.appendChild(card);

});


// 4. DARK MODE
let themeButton = document.getElementById("themeBtn");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }

});


// 5. CONTACT FORM VALIDATION
let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let formMessage = document.getElementById("formMessage");

    if (name.length < 3) {
        formMessage.textContent =
            "Name must contain at least 3 characters.";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        formMessage.textContent =
            "Please enter a valid email address.";
        return;
    }

    if (message.length < 10) {
        formMessage.textContent =
            "Message must contain at least 10 characters.";
        return;
    }

    formMessage.textContent =
        "Thank you! Your message has been submitted.";

    contactForm.reset();

});


// 6. BACK TO TOP BUTTON
let backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});