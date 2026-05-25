// script.js
const productsGrid = document.getElementById('products-grid');
const cartIcon = document.getElementById('cart-icon');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountSpan = document.querySelector('.cart-count');
const totalPriceEl = document.getElementById('total-price');
const userMenu = document.getElementById('user-menu');

function init() {
    updateUserMenu();
    renderProducts();
    updateCartUI();
    
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if(!navbar) return;
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });

    if(cartIcon) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            cartOverlay.classList.add('active');
        });
    }

    if(closeCartBtn) {
        closeCartBtn.addEventListener('click', () => {
            cartOverlay.classList.remove('active');
        });
    }

    if(cartOverlay) {
        cartOverlay.addEventListener('click', (e) => {
            if (e.target === cartOverlay) cartOverlay.classList.remove('active');
        });
    }
}

window.showToast = function(message) {
    let container = document.getElementById('toast-container');
    if(!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--accent-color);"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        if(container.contains(toast)) container.removeChild(toast);
    }, 3000);
}

function updateUserMenu() {
    if(!userMenu) return;
    const user = store.getCurrentUser();
    if (user) {
        let adminLink = user.role === 'admin' ? `<a href="admin.html" aria-label="Admin Panel"><i class="fa-solid fa-toolbox"></i> Admin</a>` : '';
        userMenu.innerHTML = `
            ${adminLink}
            <a href="orders.html" aria-label="My Orders"><i class="fa-solid fa-box-open"></i> Orders</a>
            <a href="#" onclick="logout(); return false;" aria-label="Logout"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
        `;
    } else {
        userMenu.innerHTML = `<a href="auth.html" aria-label="Login"><i class="fa-solid fa-user"></i> Login</a>`;
    }
}

window.logout = function() {
    store.logout();
    window.location.reload();
}

window.toggleWishlist = function(productId, event) {
    if(event) event.stopPropagation();
    const user = store.getCurrentUser();
    if(!user) {
        window.location.href = 'auth.html';
        return;
    }
    const isNowLiked = store.toggleWishlist(productId);
    if(isNowLiked) showToast("Added to wishlist!");
    else showToast("Removed from wishlist");
    renderProducts();
    if(window.renderWishlist) window.renderWishlist(); // update wishlist UI if on that page
}

function renderProducts() {
    if(!productsGrid) return;
    const products = store.getProducts();
    const wishlist = store.getWishlist();
    productsGrid.innerHTML = '';
    products.forEach(product => {
        const isLiked = wishlist.includes(product.id);
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');

        productCard.innerHTML = `
            <div class="product-img" style="cursor:pointer;" onclick="window.location.href='product.html?id=${product.id}'">
                <img src="${product.image}" alt="${product.title}">
                <div class="product-actions" onclick="event.stopPropagation()">
                    <button class="action-btn ${isLiked ? 'liked' : ''}" onclick="toggleWishlist(${product.id}, event)" aria-label="Add to wishlist"><i class="${isLiked ? 'fa-solid' : 'fa-regular'} fa-heart"></i></button>
                    <button class="action-btn" onclick="window.location.href='product.html?id=${product.id}'" aria-label="View product"><i class="fa-solid fa-arrow-right"></i></button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title" style="cursor:pointer;" onclick="window.location.href='product.html?id=${product.id}'">${product.title}</h3>
                <div class="product-price">
                    $${parseFloat(product.price).toFixed(2)}
                    ${product.oldPrice ? `<span class="old-price">$${parseFloat(product.oldPrice).toFixed(2)}</span>` : ''}
                </div>
                <button class="btn-add-cart" onclick="addToCart(${product.id}, 1, event)">
                    <i class="fa-solid fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

window.addToCart = function(productId, qty = 1, event) {
    if(event) event.stopPropagation();
    const products = store.getProducts();
    const product = products.find(p => p.id === productId);
    if(!product) return;
    
    let cart = store.getCart();
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        cart.push({ ...product, quantity: qty });
    }

    store.setCart(cart);
    updateCartUI();
    showToast(`Added ${qty} item(s) to Cart!`);
    if(cartOverlay) cartOverlay.classList.add('active');
}

function updateCartUI() {
    if(!cartItemsContainer) return;
    let cart = store.getCart();
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color: #94a3b8; margin-top: 2rem;">Your cart is empty.</p>';
    }

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <i class="fa-solid fa-trash remove-item" onclick="removeFromCart(${item.id})"></i>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    if(cartCountSpan) cartCountSpan.textContent = count;
    if(totalPriceEl) totalPriceEl.textContent = `$${total.toFixed(2)}`;
}

window.updateQuantity = function(productId, change) {
    let cart = store.getCart();
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
        store.setCart(cart);
        updateCartUI();
    }
}

window.removeFromCart = function(productId) {
    let cart = store.getCart();
    cart = cart.filter(item => item.id !== productId);
    store.setCart(cart);
    updateCartUI();
    showToast("Removed from cart");
}

window.checkout = function() {
    const user = store.getCurrentUser();
    if(!user) {
        window.location.href = 'auth.html';
        return;
    }
    const cart = store.getCart();
    if(cart.length === 0) return;
    window.location.href = 'checkout.html';
}

init();
