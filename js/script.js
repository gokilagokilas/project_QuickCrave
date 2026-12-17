const restaurants = [
    {
        id: 1,
        name: "The Spice Route",
        category: "North Indian",
        location: "Indiranagar",
        deliveryTime: "25-35 min",
        rating: 4.8,
        img: "img/spicy.avif"
    },
    {
        id: 2,
        name: "Green Bowl Co.",
        category: "Healthy and Vegan",
        location: "Koramangala",
        deliveryTime: "20-30 min",
        rating: 4.7,
        img: "img/greenBowl.avif"
    },
    {
        id: 3,
        name: "Crust & Craft",
        category: "Italian Pizza",
        location: "HSR Layout",
        deliveryTime: "30-40 min",
        rating: 4.6,
        img: "img/pizza.avif"
    },
    {
        id: 4,
        name: "Dosa District",
        category: "South Indian",
        location: "Malleshwaram",
        deliveryTime: "20-30 min",
        rating: 4.8,
        img: "img/dosa.avif"
    }
];
const spiceRouteDishes = [
    {
        id: 1,
        name: "Butter Chicken",
        restaurantName:"The Spice Route",
        price: 250,
        img: "img/butterChicken.jpg"
    },
    {
        id: 2,
        name: "Chicken Biryani",
        restaurantName:"The Spice Route",
        price: 220,
        img: "img/chickenBiriyani.avif"
    },
    {
        id: 3,
        name: "Paneer Tikka",
        restaurantName:"The Spice Route",
        price: 180,
        img: "img/paneerTikka.jpg"
    }
];
const greenBowlDishes = [
    {
        id: 4,
        name: "Healthy Salad",
        restaurantName:"Green Bowl Co.",
        price: 150,
        img: "img/healthySalad.jpg"
    },
    {
        id: 5,
        name: "Veggie Bowl",
        restaurantName:"Green Bowl Co.",
        price: 180,
        img: "img/veggieBowl.jpg"
    },
    {
        id: 6,
        name: "Avocado Bowl",
        restaurantName:"Green Bowl Co.",
        price: 200,
        img: "img/avocadoBowl.jpg"
    }
];
const crustCraftDishes = [
    {
        id: 7,
        name: "Margherita Pizza",
        restaurantName:"Crust & Craft",
        price: 250,
        img: "img/margheritaPizza.jpg"
    },
    {
        id: 8,
        name: "Cheese Pizza",
        restaurantName:"Crust & Craft",
        price: 280,
        img: "img/cheesePizza.jpg"
    },
    {
        id: 9,
        name: "Veg Pasta",
        restaurantName:"Crust & Craft",
        price: 200,
        img: "img/vegPasta.jpg"
    }
];
const dosaDistrictDishes = [
    {
        id: 10,
        name: "Masala Dosa",
        restaurantName:"Dosa District",
        price: 90,
        img: "img/masalaDosa.jpg"
    },
    {
        id: 11,
        name: "Idli Sambar",
        restaurantName:"Dosa District",
        price: 60,
        img: "img/idliSambar.jpg"
    },
    {
        id: 12,
        name: "Ghee Roast Dosa",
        restaurantName:"Dosa District",
        price: 120,
        img: "img/gheeRoastDosa.jpg"
    }
];
const restaurantMenus = {
    "The Spice Route": spiceRouteDishes,
    "Green Bowl Co.": greenBowlDishes,
    "Crust & Craft": crustCraftDishes,
    "Dosa District": dosaDistrictDishes
};
const allDishes = [
    ...spiceRouteDishes,
    ...greenBowlDishes,
    ...crustCraftDishes,
    ...dosaDistrictDishes
];
let cart = JSON.parse(localStorage.getItem("freshBiteCart")) || [];
function saveCart() {
    localStorage.setItem("freshBiteCart", JSON.stringify(cart));
}
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);
    document.querySelectorAll(".cart-link span").forEach(span => {
        span.textContent = totalItems;
    });
}
function addToCart(name, price, image,restaurantName) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: Date.now(),
            name: name,
            price: price,
            image: image,
            restaurantName:restaurantName,
            quantity: 1
        });
    }
    saveCart();
    updateCartCount();
    alert(name + " added to cart successfully!");
}

function displayRestaurants() {
    const container = document.getElementById("featuredSectionContainer");

    if (!container) return;

    container.innerHTML = restaurants.map((restaurant) => {
        return `
            <div class="col-md-6 col-lg-4">
                <div class="card restaurant-card h-100">
                    <img src="${restaurant.img}" class="card-img-top restaurant-img" alt="${restaurant.name}">

                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="featured-badge">Featured</span>
                            <span class="rating">★ ${restaurant.rating}</span>
                        </div>

                        <h3 class="card-title">${restaurant.name}</h3>
                        <p class="restaurant-type">${restaurant.category}</p>

                        <div class="d-flex justify-content-between mb-2">
                            <span>$$ · ${restaurant.deliveryTime}</span>
                            <span>${restaurant.location}</span>
                        </div>

                        <a href="menu.html?id=${restaurant.id}" class="btn btn-menu">
                            View Menu
                        </a>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}
function displayAllRestaurants() {
    const container = document.getElementById("restaurantsContainer");
    if (!container) return;
    container.innerHTML = restaurants.map((restaurant) => {
        return `
            <div class="col-md-6 col-lg-4">
                <div class="card restaurant-card h-100">
                    <img src="${restaurant.img}" class="card-img-top restaurant-img" alt="${restaurant.name}">

                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="featured-badge">Featured</span>
                            <span class="rating">★ ${restaurant.rating}</span>
                        </div>

                        <h3 class="card-title">${restaurant.name}</h3>
                        <p class="restaurant-type">${restaurant.category}</p>

                        <div class="d-flex justify-content-between mb-2">
                            <span>$$ · ${restaurant.deliveryTime}</span>
                            <span>${restaurant.location}</span>
                        </div>

                        <a href="menu.html?id=${restaurant.id}" class="btn btn-menu">
                            View Menu
                        </a>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}
function displayMenu() {
    const container = document.getElementById("menuContainer");
    if (!container) return;
    const params = new URLSearchParams(window.location.search);
    const selectedId = Number(params.get("id"));
    const selectedRestaurant = restaurants.find(restaurant => {
        return restaurant.id === selectedId;
    });
    const heading = document.getElementById("restaurantName");
    if (!selectedRestaurant) {
        if (heading) heading.textContent = "Restaurant Not Found";
        container.innerHTML = `
            <div class="col-12 text-center">
                <h3>No restaurant found!</h3>
            </div>
        `;
        return;
    }

    if (heading) {
        heading.textContent = selectedRestaurant.name;
    }
    const selectedDishes = restaurantMenus[selectedRestaurant.name] || [];
    container.innerHTML = selectedDishes.map(dish => {
        return `
            <div class="col-md-6 col-lg-4">
                <div class="card h-100 shadow-sm">
                    <img src="${dish.img}" class="card-img-top" style="height:220px; object-fit:cover;" alt="${dish.name}">
                    <div class="card-body">
                        <h5 class="card-title">${dish.name}</h5>
                        <h6>${dish.restaurantName}</h6>
                        <h5 class="text-success mb-3">₹${dish.price}</h5>
                        <button class="btn btn-primary w-100"
                            onclick='addToCart(${JSON.stringify(dish.name)}, ${dish.price}, ${JSON.stringify(dish.img)},${JSON.stringify(dish.restaurantName)})'>
                            <i class="fa-solid fa-cart-shopping"></i>Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;

    }).join("");
}

function displayPopularDishes() {
    const container = document.getElementById("popularDishesContainer");
    if (!container) return;
    const popularDishes = [...allDishes]
        .sort(() => Math.random() - 0.5)
        .slice(0, 6);
    container.innerHTML = popularDishes.map(dish => {
        return `
            <div class="col-md-6 col-lg-4">
                <div class="card dish-card h-100">
                    <img src="${dish.img}" class="card-img-top" style="height:220px; object-fit:cover;" alt="${dish.name}">
                    <div class="card-body">
                        <h5 class="card-title">${dish.name}</h5>
                        <h6>${dish.restaurantName}</h6>
                        <p class="dish-price">₹${dish.price}</p>
                        <button class="btn btn-primary w-100"
                            onclick='addToCart(${JSON.stringify(dish.name)}, ${dish.price}, ${JSON.stringify(dish.img)},${JSON.stringify(dish.restaurantName)})'>
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function displayCart() {
    const container = document.getElementById("cartContainer");
    if (!container) return;
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center p-5 shadow-sm">
                <i class="fa-solid fa-cart-shopping fa-3x text-secondary mb-3"></i>
                <h4>Your cart is empty!</h4>
                <p class="text-muted">Add some delicious dishes.</p>
                <a href="index.html" class="btn btn-success">Explore Restaurants</a>
            </div>
        `;
        updateCartSummary();
        return;
    }
    container.innerHTML = cart.map(item => {
        return `
            <div class="card mb-3 shadow-sm">
                <div class="card-body">
                    <div class="row align-items-center">
                        <div class="col-3">
                            <img src="${item.image}" class="img-fluid rounded" style="height:100px; width:100%; object-fit:cover;">
                        </div>
                        <div class="col-5">
                            <h5>${item.name}</h5>
                            <h6 style="color:#718078;">${item.restaurantName}</h6>
                            <p class="text-success fw-bold">₹${item.price}</p>
                        </div>
                        <div class="col-4 text-end">
                            <div class="btn-group mb-2">
                                <button class="btn btn-outline-secondary"
                                    onclick="changeQuantity(${item.id}, -1)">
                                    -
                                </button>
                                <button class="btn btn-light" disabled>
                                    ${item.quantity}
                                </button>
                                <button class="btn btn-outline-secondary"
                                    onclick="changeQuantity(${item.id}, 1)">
                                    +
                                </button>
                            </div>
                            <button class="btn btn-danger btn-sm"
                                onclick="removeFromCart(${item.id})">
                                <i class="fa-solid fa-trash"></i> Remove
                            </button>

                        </div>
                    </div>
                </div>
            </div>
        `;

    }).join("");
    updateCartSummary();
}

function changeQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }
    saveCart();
    displayCart();
    updateCartCount();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    displayCart();
    updateCartCount();
}
function updateCartSummary() {
    const subtotalElement = document.getElementById("subtotal");
    const deliveryElement = document.getElementById("deliveryFee");
    const totalElement = document.getElementById("totalAmount");
    const subtotal = cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);
    const deliveryFee = cart.length > 0 ? 40 : 0;
    const total = subtotal + deliveryFee;
    if (subtotalElement) subtotalElement.textContent = "₹" + subtotal;
    if (deliveryElement) deliveryElement.textContent = "₹" + deliveryFee;
    if (totalElement) totalElement.textContent = "₹" + total;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    var grandtotal= cart.reduce((sum,value)=>{

            return sum + (value.price * value.quantity)
        },0)+40
    var options = {
        key: "rzp_test_U7Tr8EKfUIwHae",
        amount: `${grandtotal*100}`,
        currency: "INR",
        name: "My E-Commerce",
        description: "Product Payment",
        handler: function (response) {
            alert("Payment Successful!");
            alert("Your order has been placed successfully!");
            console.log(response.razorpay_payment_id);
        }
    };

    var rzp = new Razorpay(options);

    rzp.open();
    cart = [];
    saveCart();
    displayCart();
    updateCartCount();
}
function getRestaurantDetails(card) {
    const name = card.querySelector(".card-title")?.textContent.trim() || "";
    const cuisine = card.querySelector(".restaurant-type")?.textContent.trim() || "";
    const ratingText = card.querySelector(".rating")?.textContent || "0";
    let rating = 0;

    if (ratingText.includes("4.8")) {
        rating = 4.8;
    } else if (ratingText.includes("4.7")) {
        rating = 4.7;
    } else if (ratingText.includes("4.6")) {
        rating = 4.6;
    }
    let price = "$$";

    if (card.textContent.includes("$$$")) {
        price = "$$$";
    } else if (card.textContent.includes("$$")) {
        price = "$$";
    } else if (card.textContent.includes("$")) {
        price = "$";
    }
    return {
        name,
        cuisine,
        rating,
        price,
        searchText: card.textContent.toLowerCase()
    };
}

function checkCuisine(cuisine, selectedCuisine) {
    if (selectedCuisine === "all") return true;
    cuisine = cuisine.toLowerCase();

    if (selectedCuisine === "indian") {
        return cuisine.includes("indian");
    }
    if (selectedCuisine === "italian") {
        return cuisine.includes("italian");
    }
    if (selectedCuisine === "chinese") {
        return cuisine.includes("chinese");
    }
    if (selectedCuisine === "mexican") {
        return cuisine.includes("mexican");
    }
    if (selectedCuisine === "american") {
        return cuisine.includes("american");
    }
    return cuisine.includes(selectedCuisine);
}

function checkPrice(price, selectedPrice) {
    if (selectedPrice === "all") return true;
    if (selectedPrice === "budget") return price === "$";
    if (selectedPrice === "moderate") return price === "$$";
    if (selectedPrice === "premium") return price === "$$$";
    return true;
}

function filterRestaurants() {
    const searchInput = document.getElementById("searchRestaurant");
    const cuisineSelect = document.getElementById("cuisine");
    const ratingSelect = document.getElementById("rating");
    const priceSelect = document.getElementById("price");
    const sortSelect = document.getElementById("sort");
    const restaurantCount = document.getElementById("restaurantCount");
    let searchValue = "";
    let selectedCuisine = "all";
    let selectedRating = 0;
    let selectedPrice = "all";
    let sortValue = "name";
    if (searchInput) {
        searchValue = searchInput.value.toLowerCase().trim();
    }
    if (cuisineSelect) {
        selectedCuisine = cuisineSelect.value;
    }
    if (ratingSelect) {
        selectedRating = Number(ratingSelect.value);
    }
    if (priceSelect) {
        selectedPrice = priceSelect.value;
    }
    if (sortSelect) {
        sortValue = sortSelect.value;
    }
    const cards = document.querySelectorAll(
        "#featuredSectionContainer .restaurant-card, #restaurantsContainer .restaurant-card"
    );
    let restaurantList = [];
    let count = 0;
     cards.forEach(function(card) {
        const details = getRestaurantDetails(card);
        let matchesSearch = details.searchText.includes(searchValue);
        let matchesCuisine = checkCuisine(details.cuisine, selectedCuisine);
        let matchesRating = details.rating >= selectedRating;
        let matchesPrice = checkPrice(details.price, selectedPrice);
        let parent = card.parentElement;
        if (
            matchesSearch &&
            matchesCuisine &&
            matchesRating &&
            matchesPrice
        ) {
            parent.style.display = "";
            count++;

            restaurantList.push({
                element: parent,
                name: details.name,
                rating: details.rating,
                price: details.price
            });
        } else {
            parent.style.display = "none";
        }
    });

    if (sortValue === "name") {
        restaurantList.sort(function(a, b) {
            if (a.name < b.name) return -1;
            if (a.name > b.name) return 1;
            return 0;
        });
    }
    else if (sortValue === "rating") {
        restaurantList.sort(function(a, b) {
            return b.rating - a.rating;
        });
    }
    else if (sortValue === "price") {
        restaurantList.sort(function(a, b) {
            return a.price.length - b.price.length;
        });
    }
    for (let i = 0; i < restaurantList.length; i++) {

        const item = restaurantList[i];

        item.element.parentElement.appendChild(item.element);

    }
    if (restaurantCount) {
        restaurantCount.textContent = count + " restaurants";
    }
}

function setupRestaurantFilters() {
    const searchInput = document.getElementById("searchRestaurant");
    const cuisineSelect = document.getElementById("cuisine");
    const ratingSelect = document.getElementById("rating");
    const priceSelect = document.getElementById("price");
    const sortSelect = document.getElementById("sort");
    const clearButton = document.getElementById("clearFilters");
    if (searchInput) {
        searchInput.addEventListener("input", function () {
            filterRestaurants();
        });
    }
    if (cuisineSelect) {
        cuisineSelect.addEventListener("change", function () {
            filterRestaurants();
        });
    }
    if (ratingSelect) {
        ratingSelect.addEventListener("change", function () {
            filterRestaurants();
        });
    }
    if (priceSelect) {
        priceSelect.addEventListener("change", function () {
            filterRestaurants();
        });
    }
    if (sortSelect) {
        sortSelect.addEventListener("change", function () {
            filterRestaurants();
        });
    }
    if (clearButton) {
        clearButton.addEventListener("click", function () {
            searchInput.value = "";
            cuisineSelect.value = "all";
            ratingSelect.value = "0";
            priceSelect.value = "all";
            sortSelect.value = "name";
            filterRestaurants();
        });
    }
}

function setupRegistration() {
    const form = document.getElementById("loginForm");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    if (!form || !confirmPasswordInput) return;
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const confirmPassword = confirmPasswordInput.value;
        if (name.length < 3) {
            alert("Name must contain at least 3 characters.");
            return;
        }
        if (!email.includes("@") || !email.includes(".") || email.startsWith("@") ||
        email.endsWith("@") || email.startsWith(".") || email.endsWith(".")) {
            alert("Please enter a valid email address.");
            return;
        }        if (password.length < 6) {
            alert("Password must contain at least 6 characters.");
            return;
        }
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        const users = JSON.parse(localStorage.getItem("freshBiteUsers")) || [];
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            alert("Email already registered!");
            return;
        }
        users.push({
            id: Date.now(),
            name,
            email,
            password
        });
        localStorage.setItem("freshBiteUsers", JSON.stringify(users));
        alert("Registration successful!");
        form.reset();
        window.location.href = "login.html";
    });
}

function setupLogin() {
    const form = document.getElementById("loginForm");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    if (!form || confirmPasswordInput) return;
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        const users = JSON.parse(localStorage.getItem("freshBiteUsers")) || [];

        const loggedUser = users.find(user => {
            return user.email === email && user.password === password;
        });

        if (!loggedUser) {
            alert("Invalid email or password!");
            return;
        }
        const currentUser = {
            id: loggedUser.id,
            name: loggedUser.name,
            email: loggedUser.email
        };

        localStorage.setItem(
            "freshBiteCurrentUser",
            JSON.stringify(currentUser)
        );
        alert("Welcome " + loggedUser.name + "!");
        window.location.href = "index.html";
    });
}

function logoutUser() {
    localStorage.removeItem("freshBiteCurrentUser");
    alert("You have logged out successfully!");
    window.location.href = "login.html";
}

function setupLogout() {
    const authBtn = document.getElementById("authBtn");
    if (!authBtn) return;
    let currentUser = localStorage.getItem("freshBiteCurrentUser");
    if (currentUser) {
        authBtn.textContent = "Logout";
        authBtn.href = "#";
        authBtn.onclick = function(event) {
            event.preventDefault();
            localStorage.removeItem("freshBiteCurrentUser");
            alert("Logged out successfully!");
            window.location.href = "index.html";
        };
    } else {
        authBtn.textContent = "Login";
        authBtn.href = "login.html";
        authBtn.onclick = null;
    }
}
function setupContactForm() {
    const form = document.querySelector(".contact-form form");
    if (!form) return;
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = form.querySelector("#name").value.trim();
        const email = form.querySelector("#email").value.trim().toLowerCase();
        const subject = form.querySelector("#subject").value.trim();
        const message = form.querySelector("#message").value.trim();
        if (!name || !email || !subject || !message) {
            alert("Please fill all the fields!");
            return;
        }
        if (name.length < 3) {
            alert("Please enter a valid name.");
            return;
        }
        if (!email.includes("@") || !email.includes(".") || email.startsWith("@") || email.endsWith("@") ||
            email.startsWith(".") ||email.endsWith(".")) {
            alert("Please enter a valid email address.");
            return;
        }
        const messages = JSON.parse(localStorage.getItem("freshBiteMessages")) || [];
        messages.push({
            id: Date.now(),
            name,
            email,
            subject,
            message,
            submittedAt: new Date().toLocaleString()
        });
        localStorage.setItem("freshBiteMessages", JSON.stringify(messages));
        alert("Thank you " + name + "! Your message has been submitted successfully.");
        form.reset();
    });
}

function setupCategoryItems() {
    const categoryItems = document.querySelectorAll(".category-section-item");
    categoryItems.forEach(item => {
        item.addEventListener("click", function () {
            const categoryName = item.textContent.trim();
            console.log("Selected category:", categoryName);
        });
    });
}

function setupScrollAnimation() {
    const elements = document.querySelectorAll(
        ".scroll-animation, .scroll-left, .scroll-right, .scroll-zoom"
    );
    window.addEventListener("scroll", function() {
        elements.forEach(function(element) {
            const position = element.getBoundingClientRect().top;
            const screenHeight = window.innerHeight;
            if (position < screenHeight - 100) {
                element.classList.add("show");
            }
        });
    });

    window.dispatchEvent(new Event("scroll"));
}

document.addEventListener("DOMContentLoaded", function () {
    displayRestaurants();
    displayAllRestaurants();
    displayMenu();
    displayPopularDishes();
    displayCart();
    updateCartCount();
    setupRestaurantFilters();
    setupRegistration();
    setupLogin();
    setupLogout();
    setupContactForm();
    setupCategoryItems();
    filterRestaurants();
    setupScrollAnimation();
    console.log("FreshBite JavaScript loaded successfully!");
});
