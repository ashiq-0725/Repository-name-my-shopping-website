/* =====================================================
   NEXORA PRODUCT DATABASE
===================================================== */

const products = [

    {
        id: 1,
        name: "Apple iPhone 15",
        brand: "Apple",
        category: "Mobiles",
        price: 69900,
        mrp: 79900,
        rating: 4.6,
        reviews: "2.3k",
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 2,
        name: "Samsung Galaxy S24",
        brand: "Samsung",
        category: "Mobiles",
        price: 54999,
        mrp: 66999,
        rating: 4.5,
        reviews: "1.8k",
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 3,
        name: "OnePlus 12",
        brand: "OnePlus",
        category: "Mobiles",
        price: 39999,
        mrp: 46999,
        rating: 4.4,
        reviews: "1.2k",
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 4,
        name: "Google Pixel Smartphone",
        brand: "Google",
        category: "Mobiles",
        price: 42999,
        mrp: 49999,
        rating: 4.5,
        reviews: "890",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 5,
        name: "MacBook Air",
        brand: "Apple",
        category: "Laptops",
        price: 99990,
        mrp: 114990,
        rating: 4.8,
        reviews: "956",
        image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 6,
        name: "Dell Inspiron Laptop",
        brand: "Dell",
        category: "Laptops",
        price: 64990,
        mrp: 72990,
        rating: 4.4,
        reviews: "740",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 7,
        name: "HP Pavilion Laptop",
        brand: "HP",
        category: "Laptops",
        price: 57990,
        mrp: 64990,
        rating: 4.3,
        reviews: "620",
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 8,
        name: "Sony WH-1000XM5",
        brand: "Sony",
        category: "Audio",
        price: 29990,
        mrp: 34990,
        rating: 4.7,
        reviews: "1.1k",
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 9,
        name: "AirPods Pro",
        brand: "Apple",
        category: "Audio",
        price: 21990,
        mrp: 24900,
        rating: 4.6,
        reviews: "3.4k",
        image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 10,
        name: "JBL Portable Speaker",
        brand: "JBL",
        category: "Audio",
        price: 5999,
        mrp: 7999,
        rating: 4.5,
        reviews: "980",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 11,
        name: "Premium Cotton T-Shirt",
        brand: "NEXORA Wear",
        category: "Fashion",
        price: 799,
        mrp: 1299,
        rating: 4.3,
        reviews: "2.1k",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 12,
        name: "Classic Denim Jacket",
        brand: "Urban Style",
        category: "Fashion",
        price: 1899,
        mrp: 2999,
        rating: 4.4,
        reviews: "760",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 13,
        name: "Nike Air Max",
        brand: "Nike",
        category: "Shoes",
        price: 9599,
        mrp: 11999,
        rating: 4.5,
        reviews: "890",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 14,
        name: "Running Sports Shoes",
        brand: "Adidas",
        category: "Shoes",
        price: 4999,
        mrp: 6999,
        rating: 4.4,
        reviews: "1.3k",
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 15,
        name: "Apple Watch Series",
        brand: "Apple",
        category: "Watches",
        price: 39900,
        mrp: 44900,
        rating: 4.7,
        reviews: "1.1k",
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 16,
        name: "Classic Smart Watch",
        brand: "Noise",
        category: "Watches",
        price: 2999,
        mrp: 4999,
        rating: 4.2,
        reviews: "3.2k",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 17,
        name: "Travel Backpack",
        brand: "American Tourister",
        category: "Bags",
        price: 1599,
        mrp: 2499,
        rating: 4.4,
        reviews: "1.5k",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 18,
        name: "Premium Leather Bag",
        brand: "Urban Carry",
        category: "Bags",
        price: 2499,
        mrp: 3999,
        rating: 4.3,
        reviews: "680",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 19,
        name: "Modern Desk Lamp",
        brand: "HomeGlow",
        category: "Home",
        price: 1299,
        mrp: 1999,
        rating: 4.4,
        reviews: "520",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 20,
        name: "Modern Lounge Chair",
        brand: "HomeCraft",
        category: "Home",
        price: 8999,
        mrp: 11999,
        rating: 4.5,
        reviews: "340",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=85"
    }

];


/* =====================================================
   STATE
===================================================== */

let cart =
    JSON.parse(
        localStorage.getItem("nexoraCart")
    ) || [];


let wishlist =
    JSON.parse(
        localStorage.getItem("nexoraWishlist")
    ) || [];


let currentCategory = "All";

let couponDiscount = 0;

let addressData = {};


/* =====================================================
   DISPLAY PRODUCTS
===================================================== */

function displayProducts(list) {

    const container =
        document.getElementById("products");

    const empty =
        document.getElementById("noProducts");


    container.innerHTML = "";


    if (list.length === 0) {

        empty.style.display = "block";

        return;

    }


    empty.style.display = "none";


    list.forEach(product => {

        const discount =
            Math.round(
                (
                    (product.mrp - product.price)
                    /
                    product.mrp
                ) * 100
            );


        const liked =
            wishlist.includes(product.id);


        container.innerHTML += `

            <article class="product">

                <div class="product-image">

                    <span class="discount-badge">
                        ${discount}% OFF
                    </span>


                    <button
                        class="
                            wishlist-btn
                            ${liked ? "liked" : ""}
                        "
                        onclick="
                            toggleWishlist(
                                ${product.id}
                            )
                        "
                    >
                        ${liked ? "♥" : "♡"}
                    </button>


                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </div>


                <div class="product-info">

                    <div class="product-brand">
                        ${product.brand}
                    </div>


                    <h3>
                        ${product.name}
                    </h3>


                    <div>

                        <span class="rating">
                            ★ ${product.rating}
                        </span>

                        <span class="reviews">
                            ${product.reviews} Reviews
                        </span>

                    </div>


                    <div class="price-row">

                        <span class="sale-price">
                            ₹${product.price.toLocaleString("en-IN")}
                        </span>

                        <span class="mrp">
                            ₹${product.mrp.toLocaleString("en-IN")}
                        </span>

                        <span class="off">
                            ${discount}% off
                        </span>

                    </div>


                    <button
                        class="add-cart"
                        onclick="
                            addToCart(
                                ${product.id}
                            )
                        "
                    >
                        Add to Cart
                    </button>

                </div>

            </article>

        `;

    });

}


/* =====================================================
   CATEGORY
===================================================== */

function selectFilter(
    category,
    button
) {

    currentCategory = category;


    document
        .querySelectorAll(".filter")
        .forEach(btn => {

            btn.classList.remove("active");

        });


    button.classList.add("active");


    searchProducts();

}


function selectCategory(category) {

    currentCategory = category;


    document
        .querySelectorAll(".filter")
        .forEach(btn => {

            btn.classList.toggle(
                "active",
                btn.textContent.trim() === category
            );

        });


    searchProducts();


    document
        .getElementById("productsSection")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =====================================================
   SEARCH
===================================================== */

function searchProducts() {

    const query =
        document
            .getElementById("search")
            .value
            .toLowerCase();


    let result =
        products.filter(product => {

            const categoryMatch =
                currentCategory === "All" ||
                product.category === currentCategory;


            const searchMatch =
                product.name
                    .toLowerCase()
                    .includes(query) ||

                product.brand
                    .toLowerCase()
                    .includes(query) ||

                product.category
                    .toLowerCase()
                    .includes(query);


            return (
                categoryMatch &&
                searchMatch
            );

        });


    displayProducts(result);

}


/* =====================================================
   SORT
===================================================== */

function sortProducts() {

    const value =
        document.getElementById("sort").value;


    let list = [...products];


    if (currentCategory !== "All") {

        list =
            list.filter(
                product =>
                    product.category ===
                    currentCategory
            );

    }


    if (value === "low") {

        list.sort(
            (a,b) =>
                a.price - b.price
        );

    }


    if (value === "high") {

        list.sort(
            (a,b) =>
                b.price - a.price
        );

    }


    if (value === "rating") {

        list.sort(
            (a,b) =>
                b.rating - a.rating
        );

    }


    const query =
        document
            .getElementById("search")
            .value
            .toLowerCase();


    if (query) {

        list =
            list.filter(
                product =>
                    product.name
                        .toLowerCase()
                        .includes(query)
            );

    }


    displayProducts(list);

}


/* =====================================================
   CART
===================================================== */

function addToCart(id) {

    const product =
        products.find(
            item =>
                item.id === id
        );


    const existing =
        cart.find(
            item =>
                item.id === id
        );


    if (existing) {

        existing.quantity++;

    }
    else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    saveCart();

    updateCart();

    showToast(
        "Added to cart ✓"
    );

}


function updateCart() {

    const container =
        document.getElementById(
            "cartItems"
        );


    container.innerHTML = "";


    let subtotal = 0;

    let count = 0;


    if (cart.length === 0) {

        container.innerHTML = `

            <div style="
                text-align:center;
                padding:70px 20px;
                color:#94a3b8;
            ">

                <div style="
                    font-size:45px;
                    margin-bottom:15px;
                ">
                    🛒
                </div>

                Your cart is empty.

            </div>

        `;

    }


    cart.forEach(item => {

        subtotal +=
            item.price *
            item.quantity;


        count +=
            item.quantity;


        container.innerHTML += `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >


                <div class="cart-info">

                    <h4>
                        ${item.name}
                    </h4>


                    <p>
                        ₹${item.price.toLocaleString("en-IN")}
                    </p>


                    <div class="qty">

                        <button
                            onclick="
                                changeQuantity(
                                    ${item.id},
                                    -1
                                )
                            "
                        >
                            −
                        </button>


                        <span>
                            ${item.quantity}
                        </span>


                        <button
                            onclick="
                                changeQuantity(
                                    ${item.id},
                                    1
                                )
                            "
                        >
                            +
                        </button>

                    </div>

                </div>


                <button
                    class="remove"
                    onclick="
                        removeFromCart(
                            ${item.id}
                        )
                    "
                >
                    🗑
                </button>

            </div>

        `;

    });


    const discountAmount =
        Math.round(
            subtotal *
            couponDiscount
        );


    const delivery =
        subtotal === 0 ||
        subtotal >= 499
            ? 0
            : 49;


    const total =
        subtotal -
        discountAmount +
        delivery;


    document.getElementById(
        "cartCount"
    ).textContent = count;


    document.getElementById(
        "subtotal"
    ).textContent =
        "₹" +
        subtotal.toLocaleString("en-IN");


    document.getElementById(
        "discount"
    ).textContent =
        "- ₹" +
        discountAmount.toLocaleString("en-IN");


    document.getElementById(
        "delivery"
    ).textContent =
        delivery === 0
            ? "FREE"
            : "₹" + delivery;


    document.getElementById(
        "cartTotal"
    ).textContent =
        "₹" +
        total.toLocaleString("en-IN");


    document.getElementById(
        "wishCount"
    ).textContent =
        wishlist.length;

}


function changeQuantity(
    id,
    amount
) {

    const item =
        cart.find(
            product =>
                product.id === id
        );


    if (!item) return;


    item.quantity += amount;


    if (item.quantity <= 0) {

        cart =
            cart.filter(
                product =>
                    product.id !== id
            );

    }


    saveCart();

    updateCart();

}


function removeFromCart(id) {

    cart =
        cart.filter(
            item =>
                item.id !== id
        );


    saveCart();

    updateCart();

    showToast(
        "Product removed"
    );

}


/* =====================================================
   CART OPEN / CLOSE
===================================================== */

function openCart() {

    document
        .getElementById("cartPanel")
        .classList.add("open");


    document
        .getElementById("overlay")
        .classList.add("show");

}


function closeCart() {

    document
        .getElementById("cartPanel")
        .classList.remove("open");


    document
        .getElementById("overlay")
        .classList.remove("show");

}


/* =====================================================
   COUPON
===================================================== */

function applyCoupon() {

    const code =
        document
            .getElementById("coupon")
            .value
            .trim()
            .toUpperCase();


    if (code === "NEXORA10") {

        couponDiscount = 0.10;

        showToast(
            "10% discount applied 🎉"
        );

    }
    else {

        couponDiscount = 0;

        showToast(
            "Invalid coupon code"
        );

    }


    updateCart();

}


/* =====================================================
   CHECKOUT START
===================================================== */

function startCheckout() {

    if (cart.length === 0) {

        showToast(
            "Your cart is empty"
        );

        return;

    }


    closeCart();

    renderAddressSummary();


    document
        .getElementById("checkoutModal")
        .classList.add("show");


    showAddressPage();

}


/* =====================================================
   ADDRESS SUMMARY
===================================================== */

function renderAddressSummary() {

    const container =
        document.getElementById(
            "addressCart"
        );


    container.innerHTML = "";


    cart.forEach(item => {

        container.innerHTML += `

            <div class="summary-product">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div>

                    <strong>
                        ${item.name}
                    </strong>

                    <small>
                        Qty: ${item.quantity}
                    </small>

                </div>

                <b>
                    ₹${(
                        item.price *
                        item.quantity
                    ).toLocaleString("en-IN")}
                </b>

            </div>

        `;

    });


    document.getElementById(
        "addressTotal"
    ).textContent =
        calculateTotal();

}


/* =====================================================
   SAVE ADDRESS
===================================================== */

function saveAddress() {

    const name =
        document
            .getElementById("fullName")
            .value.trim();


    const mobile =
        document
            .getElementById("mobile")
            .value.trim();


    const pincode =
        document
            .getElementById("pincode")
            .value.trim();


    const city =
        document
            .getElementById("city")
            .value.trim();


    const address =
        document
            .getElementById("address")
            .value.trim();


    const state =
        document
            .getElementById("state")
            .value;


    const landmark =
        document
            .getElementById("landmark")
            .value.trim();


    if (
        !name ||
        !mobile ||
        !pincode ||
        !city ||
        !address ||
        !state
    ) {

        showToast(
            "Please fill all required details"
        );

        return;

    }


    if (
        !/^[0-9]{10}$/.test(mobile)
    ) {

        showToast(
            "Enter a valid 10-digit mobile number"
        );

        return;

    }


    if (
        !/^[0-9]{6}$/.test(pincode)
    ) {

        showToast(
            "Enter a valid 6-digit PIN code"
        );

        return;

    }


    addressData = {

        name,

        mobile,

        pincode,

        city,

        address,

        state,

        landmark

    };


    document.getElementById(
        "savedAddress"
    ).innerHTML = `

        <strong>
            ${name}
        </strong><br>

        ${address},
        ${city},
        ${state}
        - ${pincode}<br>

        Mobile:
        ${mobile}

        ${
            landmark
                ? `<br>Landmark: ${landmark}`
                : ""
        }

    `;


    renderSummaryItems();

    showSummaryPage();

}


/* =====================================================
   SUMMARY ITEMS
===================================================== */

function renderSummaryItems() {

    const container =
        document.getElementById(
            "summaryItems"
        );


    container.innerHTML = "";


    cart.forEach(item => {

        container.innerHTML += `

            <div class="summary-product">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div>

                    <strong>
                        ${item.name}
                    </strong>

                    <small>
                        Qty: ${item.quantity}
                    </small>

                </div>

                <b>
                    ₹${(
                        item.price *
                        item.quantity
                    ).toLocaleString("en-IN")}
                </b>

            </div>

        `;

    });


    let subtotal = calculateSubtotal();

    let discount =
        Math.round(
            subtotal *
            couponDiscount
        );


    document.getElementById(
        "summarySubtotal"
    ).textContent =
        "₹" +
        subtotal.toLocaleString("en-IN");


    document.getElementById(
        "summaryDiscount"
    ).textContent =
        "- ₹" +
        discount.toLocaleString("en-IN");


    document.getElementById(
        "summaryTotal"
    ).textContent =
        calculateTotal();

}


/* =====================================================
   CHECKOUT PAGE NAVIGATION
===================================================== */

function showAddressPage() {

    document
        .getElementById("addressPage")
        .classList.remove("hidden");


    document
        .getElementById("summaryPage")
        .classList.add("hidden");


    document
        .getElementById("successPage")
        .classList.add("hidden");

}


function showSummaryPage() {

    document
        .getElementById("addressPage")
        .classList.add("hidden");


    document
        .getElementById("summaryPage")
        .classList.remove("hidden");


    document
        .getElementById("successPage")
        .classList.add("hidden");

}


function closeCheckout() {

    document
        .getElementById("checkoutModal")
        .classList.remove("show");

}


/* =====================================================
   PLACE ORDER
===================================================== */

function placeOrder() {

    if (!addressData.name) {

        showToast(
            "Please enter delivery address"
        );

        showAddressPage();

        return;

    }


    const payment =
        document.querySelector(
            'input[name="payment"]:checked'
        ).value;


    const orderId =
        "NXR" +
        Math.floor(
            100000000 +
            Math.random() *
            900000000
        );


    const date =
        new Date();


    const delivery =
        new Date();


    delivery.setDate(
        date.getDate() + 5
    );


    document.getElementById(
        "orderId"
    ).textContent =
        orderId;


    document.getElementById(
        "deliveryDate"
    ).textContent =
        delivery.toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "short",
                year: "numeric"
            }
        );


    document.getElementById(
        "successAddress"
    ).innerHTML = `

        <strong>
            ${addressData.name}
        </strong><br>

        ${addressData.address},
        ${addressData.city},
        ${addressData.state}
        - ${addressData.pincode}<br>

        Mobile:
        ${addressData.mobile}

        ${
            addressData.landmark
                ? `<br>Landmark:
                   ${addressData.landmark}`
                : ""
        }

    `;


    document
        .getElementById("summaryPage")
        .classList.add("hidden");


    document
        .getElementById("addressPage")
        .classList.add("hidden");


    document
        .getElementById("successPage")
        .classList.remove("hidden");


    showToast(
        payment === "cod"
            ? "Order placed successfully!"
            : "Payment processed successfully!"
    );


    cart = [];

    couponDiscount = 0;

    saveCart();

    updateCart();

}


/* =====================================================
   FINISH SHOPPING
===================================================== */

function finishShopping() {

    closeCheckout();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================================
   CALCULATIONS
===================================================== */

function calculateSubtotal() {

    return cart.reduce(
        (total,item) =>
            total +
            item.price *
            item.quantity,
        0
    );

}


function calculateTotal() {

    const subtotal =
        calculateSubtotal();


    const discount =
        Math.round(
            subtotal *
            couponDiscount
        );


    const delivery =
        subtotal >= 499
            ? 0
            : 49;


    return (
        "₹" +
        (
            subtotal -
            discount +
            delivery
        ).toLocaleString("en-IN")
    );

}


/* =====================================================
   WISHLIST
===================================================== */

function toggleWishlist(id) {

    if (
        wishlist.includes(id)
    ) {

        wishlist =
            wishlist.filter(
                item =>
                    item !== id
            );

        showToast(
            "Removed from wishlist"
        );

    }
    else {

        wishlist.push(id);

        showToast(
            "Added to wishlist ♥"
        );

    }


    localStorage.setItem(
        "nexoraWishlist",
        JSON.stringify(wishlist)
    );


    searchProducts();

    updateCart();

}


function openWishlist() {

    const modal =
        document.getElementById(
            "wishlistModal"
        );


    const container =
        document.getElementById(
            "wishlistItems"
        );


    container.innerHTML = "";


    if (wishlist.length === 0) {

        container.innerHTML = `

            <div style="
                text-align:center;
                padding:50px;
                color:#94a3b8;
            ">

                ♡

                <br><br>

                Your wishlist is empty.

            </div>

        `;

    }


    wishlist.forEach(id => {

        const product =
            products.find(
                item =>
                    item.id === id
            );


        if (!product) return;


        container.innerHTML += `

            <div class="wishlist-item">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >


                <div>

                    <strong>
                        ${product.name}
                    </strong>

                    <p>
                        ₹${product.price.toLocaleString("en-IN")}
                    </p>

                </div>


                <button
                    class="add-cart"
                    onclick="
                        addToCart(
                            ${product.id}
                        )
                    "
                >
                    Add
                </button>

            </div>

        `;

    });


    modal.classList.add("show");

}


function closeWishlist() {

    document
        .getElementById(
            "wishlistModal"
        )
        .classList.remove("show");

}


/* =====================================================
   LOCAL STORAGE
===================================================== */

function saveCart() {

    localStorage.setItem(
        "nexoraCart",
        JSON.stringify(cart)
    );

}


/* =====================================================
   TOAST
===================================================== */

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );


    toast.textContent =
        message;


    toast.classList.add("show");


    clearTimeout(
        window.toastTimer
    );


    window.toastTimer =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 2200);

}


/* =====================================================
   START WEBSITE
===================================================== */

displayProducts(products);

updateCart();