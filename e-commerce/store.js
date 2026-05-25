// store.js - LocalStorage Database Wrapper

// Initial Products
const defaultProducts = [
    {
        id: 1,
        title: "HoloWatch X-1",
        category: "Wearable",
        price: 299.99,
        oldPrice: 349.99,
        image: "C:\\Users\\Arthe\\.gemini\\antigravity\\brain\\d5dc7c43-ad1f-4fe5-a004-0ee165c0ed8c\\product_1_1776100854641.png"
    },
    {
        id: 2,
        title: "SonicWave Neural Headphones",
        category: "Audio",        price: 199.99,
        oldPrice: null,
        image: "C:\\Users\\Arthe\\.gemini\\antigravity\\brain\\d5dc7c43-ad1f-4fe5-a004-0ee165c0ed8c\\product_2_1776100871507.png"
    },
    {
        id: 3,
        title: "Levitating Omni Speaker",
        category: "Smart Home",
        price: 149.99,
        oldPrice: 179.99,
        image: "C:\\Users\\Arthe\\.gemini\\antigravity\\brain\\d5dc7c43-ad1f-4fe5-a004-0ee165c0ed8c\\product_3_1776100886801.png"
    },
    {
        id: 4,
        title: "Vision AR Glasses Pro",
        category: "Wearable",
        price: 599.99,
        oldPrice: 699.99,
        image: "C:\\Users\\Arthe\\.gemini\\antigravity\\brain\\d5dc7c43-ad1f-4fe5-a004-0ee165c0ed8c\\product_4_1776100903048.png"
    },
    {
        id: 5,
        title: "Pulse Health Monitor",
        category: "Wearable",
        price: 129.99,
        oldPrice: 159.99,
        image: "C:\\Users\\Arthe\\.gemini\\antigravity\\brain\\885f1efb-64fe-421d-9958-ed37b8897187\\pulse_health_monitor_1776106683163.png"
    },
    {
        id: 6,
        title: "Nebula Projector Pro",
        category: "Smart Home",
        price: 449.99,
        oldPrice: 499.99,
        image: "C:\\Users\\Arthe\\.gemini\\antigravity\\brain\\885f1efb-64fe-421d-9958-ed37b8897187\\nebula_projector_pro_1776106706096.png"
    },
    {
        id: 7,
        title: "Ghost Keyboard K-9",
        category: "Gaming",
        price: 89.99,
        oldPrice: null,
        image: "C:\\Users\\Arthe\\.gemini\\antigravity\\brain\\885f1efb-64fe-421d-9958-ed37b8897187\\ghost_keyboard_k9_1776106725743.png"
    },
    {
        id: 8,
        title: "Echo Drone Mini",
        category: "Gadgets",
        price: 349.99,
        oldPrice: 399.99,
        image: "C:\\Users\\Arthe\\.gemini\\antigravity\\brain\\885f1efb-64fe-421d-9958-ed37b8897187\\echo_drone_mini_1776106745524.png"
    },
    {
        id: 9,
        title: "ZenPods Max",
        category: "Audio",
        price: 249.99,
        oldPrice: 299.99,
        image: "C:\\Users\\Arthe\\.gemini\\antigravity\\brain\\885f1efb-64fe-421d-9958-ed37b8897187\\zenpods_max_1776106764172.png"
    },
    {
        id: 10,
        title: "Vortex Charging Station",
        category: "Accessories",
        price: 79.99,
        oldPrice: 99.99,
        image: "C:\\Users\\Arthe\\.gemini\\antigravity\\brain\\885f1efb-64fe-421d-9958-ed37b8897187\\vortex_charging_station_1776106782796.png"
    }
];

const store = {
    init() {
        if (!localStorage.getItem('products')) {
            localStorage.setItem('products', JSON.stringify(defaultProducts));
        } else {
            // Check for missing default products and add them
            const existingProducts = JSON.parse(localStorage.getItem('products'));
            let updated = false;
            defaultProducts.forEach(defProd => {
                if (!existingProducts.find(p => p.id === defProd.id || p.title === defProd.title)) {
                    existingProducts.push(defProd);
                    updated = true;
                }
            });
            if (updated) {
                localStorage.setItem('products', JSON.stringify(existingProducts));
            }
        }
        if (!localStorage.getItem('users')) {
            // Default admin and user for testing
            localStorage.setItem('users', JSON.stringify([
                { id: 1, name: 'Admin', email: 'admin@test.com', password: 'admin', role: 'admin' },
                { id: 2, name: 'User', email: 'user@test.com', password: 'user', role: 'user' }
            ]));
        }
        if (!localStorage.getItem('orders')) {
            localStorage.setItem('orders', JSON.stringify([]));
        }
        if (!localStorage.getItem('cart')) {
            localStorage.setItem('cart', JSON.stringify([]));
        }
        if (!localStorage.getItem('wishlist')) {
            localStorage.setItem('wishlist', JSON.stringify([]));
        }
    },
    
    // Auth
    login(email, password) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            return user;
        }
        return null;
    },
    signup(name, email, password) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        if(users.find(u => u.email === email)) return false; // email exists
        const newUser = { id: Date.now(), name, email, password, role: 'user' };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        this.login(email, password);
        return true;
    },
    logout() {
        localStorage.removeItem('currentUser');
        localStorage.setItem('cart', JSON.stringify([])); // clear cart on logout
    },
    getCurrentUser() {
        return JSON.parse(localStorage.getItem('currentUser'));
    },
    getUsers() {
        return JSON.parse(localStorage.getItem('users') || '[]');
    },
    
    // Products
    getProducts() {
        return JSON.parse(localStorage.getItem('products') || '[]');
    },
    addProduct(product) {
        const products = this.getProducts();
        product.id = Date.now();
        products.push(product);
        localStorage.setItem('products', JSON.stringify(products));
    },
    updateProduct(product) {
        let products = this.getProducts();
        const idx = products.findIndex(p => p.id === product.id);
        if (idx !== -1) {
            products[idx] = product;
            localStorage.setItem('products', JSON.stringify(products));
        }
    },
    deleteProduct(id) {
        let products = this.getProducts();
        products = products.filter(p => p.id !== id);
        localStorage.setItem('products', JSON.stringify(products));
    },
    
    // Cart
    getCart() {
        return JSON.parse(localStorage.getItem('cart') || '[]');
    },
    setCart(cartObj) {
        localStorage.setItem('cart', JSON.stringify(cartObj));
    },
    
    // Orders
    getOrders() {
        return JSON.parse(localStorage.getItem('orders') || '[]');
    },
    getUserOrders(userId) {
        return this.getOrders().filter(o => o.userId === userId);
    },
    createOrder(order) {
        const orders = this.getOrders();
        order.id = 'ORD-' + Math.floor(Math.random() * 100000);
        order.date = new Date().toISOString();
        order.status = 'Pending';
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
        this.setCart([]); // clear cart
    },
    updateOrderStatus(orderId, status) {
        let orders = this.getOrders();
        const o = orders.find(x => x.id === orderId);
        if (o) {
            o.status = status;
            localStorage.setItem('orders', JSON.stringify(orders));
        }
    },

    // Wishlist
    getWishlist() {
        return JSON.parse(localStorage.getItem('wishlist') || '[]');
    },
    toggleWishlist(productId) {
        let w = this.getWishlist();
        if(w.includes(productId)) {
            w = w.filter(id => id !== productId);
        } else {
            w.push(productId);
        }
        localStorage.setItem('wishlist', JSON.stringify(w));
        return w.includes(productId);
    }
};

store.init();
