// ================================
// ELMA PRODUCT DATA
// ================================

const PRODUCT_IMAGE =
    "https://markermarket.uz/thumb/2/c-Rea1tacrgnsGxrigSUAg/r/d/309.png";

const products = [
    {
        id: 1,
        name: "ELMA Facial Tissue",
        category: "Tissue",
        price: 25000,
        description: "Soft and high quality ELMA tissue.",
        image: PRODUCT_IMAGE
    },
    {
        id: 2,
        name: "ELMA Premium Tissue",
        category: "Tissue",
        price: 30000,
        description: "Comfortable and reliable tissue.",
        image: PRODUCT_IMAGE
    },
    {
        id: 3,
        name: "ELMA Soft Collection",
        category: "Paper",
        price: 35000,
        description: "Everyday quality from ELMA.",
        image: PRODUCT_IMAGE
    },
    {
        id: 4,
        name: "ELMA Paper Pack",
        category: "Paper",
        price: 28000,
        description: "Practical paper products for everyday use.",
        image: PRODUCT_IMAGE
    },
    {
        id: 5,
        name: "ELMA Classic Napkins",
        category: "Napkins",
        price: 22000,
        description: "Clean and comfortable ELMA napkins.",
        image: PRODUCT_IMAGE
    },
    {
        id: 6,
        name: "ELMA Premium Napkins",
        category: "Napkins",
        price: 32000,
        description: "Premium quality napkins from ELMA.",
        image: PRODUCT_IMAGE
    }
];


// ================================
// VARIABLES
// ================================

let cart = [];
let currentCategory = "All";


// ================================
// SCREEN FUNCTIONS
// ================================

function hideAllScreens() {
    const screens = document.querySelectorAll(".screen");

    screens.forEach(function(screen) {
        screen.classList.add("hidden");
    });
}


function showWelcome() {
    hideAllScreens();

    document
        .getElementById("welcomeScreen")
        .classList.remove("hidden");
}


function showProducts() {
    hideAllScreens();

    document
        .getElementById("productsScreen")
        .classList.remove("hidden");

    updateCartCount();
}


function showProductList() {
    hideAllScreens();

    document
        .getElementById("productListScreen")
        .classList.remove("hidden");

    renderProducts();
    updateCartCount();
}


function showCart() {
    hideAllScreens();

    document
        .getElementById("cartScreen")
        .classList.remove("hidden");

    renderCart();
    updateCartCount();
}


// ================================
// RENDER PRODUCTS
// ================================

function renderProducts() {

    const productGrid =
        document.getElementById("productGrid");

    const noProducts =
        document.getElementById("noProducts");

    if (!productGrid) {
        return;
    }

    const searchInput =
        document.getElementById("searchInput");

    let searchText = "";

    if (searchInput) {
        searchText =
            searchInput.value.toLowerCase().trim();
    }


    const filteredProducts = products.filter(
        function(product) {

            const categoryMatch =
                currentCategory === "All" ||
                product.category === currentCategory;

            const searchMatch =
                product.name
                    .toLowerCase()
                    .includes(searchText) ||

                product.category
                    .toLowerCase()
                    .includes(searchText);

            return categoryMatch && searchMatch;
        }
    );


    productGrid.innerHTML = "";


    if (filteredProducts.length === 0) {

        if (noProducts) {
            noProducts.classList.remove("hidden");
        }

        return;
    }


    if (noProducts) {
        noProducts.classList.add("hidden");
    }


    filteredProducts.forEach(
        function(product) {

            const card =
                document.createElement("div");

            card.className = "product-card";


            // Favorite button

            const favoriteButton =
                document.createElement("button");

            favoriteButton.className = "favorite";

            favoriteButton.textContent = "♡";

            favoriteButton.onclick =
                function() {
                    toggleFavorite(
                        product.id,
                        favoriteButton
                    );
                };


            // Product image

            const imageBox =
                document.createElement("div");

            imageBox.className =
                "product-image";


            const image =
                document.createElement("img");

            image.src = product.image;

            image.alt = product.name;

            imageBox.appendChild(image);


            // Product information

            const info =
                document.createElement("div");

            info.className = "product-info";


            const category =
                document.createElement("span");

            category.className =
                "product-category";

            category.textContent =
                product.category;


            const title =
                document.createElement("h3");

            title.textContent =
                product.name;


            const description =
                document.createElement("p");

            description.textContent =
                product.description;


            // Bottom section

            const bottom =
                document.createElement("div");

            bottom.className =
                "product-bottom";


            const price =
                document.createElement("strong");

            price.textContent =
                formatPrice(product.price);


            const addButton =
                document.createElement("button");

            addButton.className =
                "add-btn";

            addButton.textContent = "+";


            addButton.onclick =
                function() {
                    addToCart(product.id);
                };


            bottom.appendChild(price);
            bottom.appendChild(addButton);


            info.appendChild(category);
            info.appendChild(title);
            info.appendChild(description);
            info.appendChild(bottom);


            card.appendChild(favoriteButton);
            card.appendChild(imageBox);
            card.appendChild(info);


            productGrid.appendChild(card);
        }
    );


    updateFilterButtons();
}


// ================================
// SEARCH
// ================================

function searchProducts() {
    renderProducts();
}


// ================================
// CATEGORY FILTER
// ================================

function filterCategory(category) {

    currentCategory = category;

    const searchInput =
        document.getElementById("searchInput");

    if (searchInput) {
        searchInput.value = "";
    }

    updateFilterButtons();

    showProductList();
}


function updateFilterButtons() {

    const buttons =
        document.querySelectorAll(".filter-btn");


    buttons.forEach(
        function(button) {

            button.classList.remove("active");

            const buttonText =
                button.textContent.trim();


            if (buttonText === currentCategory) {
                button.classList.add("active");
            }
        }
    );
}


// ================================
// FAVORITES
// ================================

function toggleFavorite(productId, button) {

    const key =
        "elma-favorite-" + productId;

    const saved =
        localStorage.getItem(key);


    if (saved === "true") {

        localStorage.setItem(key, "false");

        button.classList.remove("active");

        button.textContent = "♡";

    } else {

        localStorage.setItem(key, "true");

        button.classList.add("active");

        button.textContent = "♥";
    }
}


// ================================
// ADD TO CART
// ================================

function addToCart(productId) {

    const product =
        products.find(
            function(item) {
                return item.id === productId;
            }
        );


    if (!product) {
        return;
    }


    const existing =
        cart.find(
            function(item) {
                return item.id === productId;
            }
        );


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }


    updateCartCount();

    showAddedMessage();
}


// ================================
// INCREASE QUANTITY
// ================================

function increaseQuantity(productId) {

    const item =
        cart.find(
            function(product) {
                return product.id === productId;
            }
        );


    if (item) {
        item.quantity++;
    }


    renderCart();
    updateCartCount();
}


// ================================
// DECREASE QUANTITY
// ================================

function decreaseQuantity(productId) {

    const item =
        cart.find(
            function(product) {
                return product.id === productId;
            }
        );


    if (!item) {
        return;
    }


    item.quantity--;


    if (item.quantity <= 0) {

        cart =
            cart.filter(
                function(product) {
                    return product.id !== productId;
                }
            );
    }


    renderCart();
    updateCartCount();
}


// ================================
// REMOVE FROM CART
// ================================

function removeFromCart(productId) {

    cart =
        cart.filter(
            function(product) {
                return product.id !== productId;
            }
        );


    renderCart();
    updateCartCount();
}


// ================================
// RENDER CART
// ================================

function renderCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartSummary =
        document.getElementById("cartSummary");


    if (!cartItems) {
        return;
    }


    if (cart.length === 0) {

        cartItems.innerHTML = "";


        const empty =
            document.createElement("div");

        empty.className = "empty-cart";


        const icon =
            document.createElement("div");

        icon.className =
            "empty-cart-icon";

        icon.textContent = "🛒";


        const title =
            document.createElement("h2");

        title.textContent =
            "Your cart is empty";


        const text =
            document.createElement("p");

        text.textContent =
            "Add some ELMA products to your cart.";


        const button =
            document.createElement("button");

        button.textContent =
            "Browse Products";

        button.onclick =
            function() {
                showProductList();
            };


        empty.appendChild(icon);
        empty.appendChild(title);
        empty.appendChild(text);
        empty.appendChild(button);


        cartItems.appendChild(empty);


        if (cartSummary) {
            cartSummary.classList.add("hidden");
        }


        return;
    }


    if (cartSummary) {
        cartSummary.classList.remove("hidden");
    }


    cartItems.innerHTML = "";


    cart.forEach(
        function(product) {

            const item =
                document.createElement("div");

            item.className = "cart-item";


            // Image

            const imageBox =
                document.createElement("div");

            imageBox.className =
                "cart-item-image";


            const image =
                document.createElement("img");

            image.src = product.image;

            image.alt = product.name;


            imageBox.appendChild(image);


            // Info

            const info =
                document.createElement("div");

            info.className =
                "cart-item-info";


            const title =
                document.createElement("h3");

            title.textContent =
                product.name;


            const price =
                document.createElement("p");

            price.textContent =
                formatPrice(product.price);


            // Quantity

            const quantity =
                document.createElement("div");

            quantity.className =
                "quantity";


            const minus =
                document.createElement("button");

            minus.textContent = "−";

            minus.onclick =
                function() {
                    decreaseQuantity(product.id);
                };


            const number =
                document.createElement("span");

            number.textContent =
                product.quantity;


            const plus =
                document.createElement("button");

            plus.textContent = "+";

            plus.onclick =
                function() {
                    increaseQuantity(product.id);
                };


            quantity.appendChild(minus);
            quantity.appendChild(number);
            quantity.appendChild(plus);


            info.appendChild(title);
            info.appendChild(price);
            info.appendChild(quantity);


            // Remove button

            const remove =
                document.createElement("button");

            remove.className =
                "remove-btn";

            remove.textContent = "✕";


            remove.onclick =
                function() {
                    removeFromCart(product.id);
                };


            item.appendChild(imageBox);
            item.appendChild(info);
            item.appendChild(remove);


            cartItems.appendChild(item);
        }
    );


    updateCartSummary();
}


// ================================
// CART SUMMARY
// ================================

function updateCartSummary() {

    let total = 0;


    cart.forEach(
        function(product) {

            total +=
                product.price *
                product.quantity;
        }
    );


    const subtotal =
        document.getElementById(
            "cartSubtotal"
        );


    const cartTotal =
        document.getElementById(
            "cartTotal"
        );


    if (subtotal) {
        subtotal.textContent =
            formatPrice(total);
    }


    if (cartTotal) {
        cartTotal.textContent =
            formatPrice(total);
    }
}


// ================================
// CART COUNT
// ================================

function updateCartCount() {

    let count = 0;


    cart.forEach(
        function(product) {

            count += product.quantity;
        }
    );


    const elements =
        document.querySelectorAll(
            "#cartCount, #cartCountList"
        );


    elements.forEach(
        function(element) {

            element.textContent = count;
        }
    );
}


// ================================
// PRICE FORMAT
// ================================

function formatPrice(price) {

    return (
        new Intl.NumberFormat("uz-UZ")
            .format(price)
        + " UZS"
    );
}


// ================================
// MESSAGE
// ================================

function showAddedMessage() {

    const message =
        document.createElement("div");

    message.textContent =
        "✓ Product added to cart";


    message.style.position = "fixed";

    message.style.bottom = "25px";

    message.style.left = "50%";

    message.style.transform =
        "translateX(-50%)";

    message.style.background =
        "#101020";

    message.style.color =
        "#ffffff";

    message.style.padding =
        "12px 20px";

    message.style.borderRadius =
        "25px";

    message.style.fontSize =
        "12px";

    message.style.zIndex =
        "9999";


    document.body.appendChild(message);


    setTimeout(
        function() {
            message.remove();
        },
        1500
    );
}


// ================================
// CHECKOUT
// ================================

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;
    }


    alert(
        "Thank you! Your order has been received."
    );


    cart = [];

    renderCart();

    updateCartCount();
}


// ================================
// START
// ================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateCartCount();
    }
);