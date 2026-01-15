// DOM Elements
const quantityInput = document.getElementById('quantityInput');
const minusBtn = document.getElementById('minusBtn');
const plusBtn = document.getElementById('plusBtn');
const addToCartBtn = document.getElementById('addToCartBtn');
const wishlistBtn = document.getElementById('wishlistBtn');
const cartIcon = document.getElementById('cartIcon');
const cartSidebar = document.getElementById('cartSidebar');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartOverlay = document.getElementById('cartOverlay');
const continueShopping = document.getElementById('continueShopping');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const notification = document.getElementById('notification');
const mainImage = document.getElementById('mainImage');
const thumbnails = document.querySelectorAll('.thumbnail');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const colorOptions = document.querySelectorAll('input[name="color"]');

// Cart Data
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeCart();
    updateCartCount();
});

// ==================== QUANTITY SELECTOR ====================
minusBtn.addEventListener('click', () => {
    let current = parseInt(quantityInput.value);
    if (current > 1) {
        quantityInput.value = current - 1;
    }
});

plusBtn.addEventListener('click', () => {
    let current = parseInt(quantityInput.value);
    if (current < 10) {
        quantityInput.value = current + 1;
    }
});

// ==================== ADD TO CART ====================
addToCartBtn.addEventListener('click', () => {
    const product = {
        id: 1,
        name: 'Premium Wireless Headphones Pro',
        price: 299.99,
        originalPrice: 374.99,
        image: 'assets/images/product-main.svg',
        color: document.querySelector('input[name="color"]:checked').value,
        quantity: parseInt(quantityInput.value)
    };

    // Check if item already in cart
    const existingItem = cart.find(item => item.id === product.id && item.color === product.color);
    
    if (existingItem) {
        existingItem.quantity += product.quantity;
    } else {
        cart.push(product);
    }

    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update UI
    updateCartCount();
    updateCartDisplay();
    showNotification(`${product.quantity} item(s) added to cart!`);
    
    // Reset quantity
    quantityInput.value = 1;
});

// ==================== CART SIDEBAR ====================
cartIcon.addEventListener('click', (e) => {
    e.preventDefault();
    openCart();
});

closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
continueShopping.addEventListener('click', closeCart);

function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
}

// ==================== CART DISPLAY ====================
function updateCartDisplay() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        updateCartTotals();
        return;
    }

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-color">Color: ${item.color.charAt(0).toUpperCase() + item.color.slice(1)}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-qty">
                    <button onclick="decrementQuantity(${index})">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="incrementQuantity(${index})">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${index})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    updateCartTotals();
}

function incrementQuantity(index) {
    if (cart[index].quantity < 10) {
        cart[index].quantity++;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        updateCartCount();
    }
}

function decrementQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        updateCartCount();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    updateCartCount();
    showNotification('Item removed from cart');
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 0; // Free shipping over $50
    const total = subtotal + shipping;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

function initializeCart() {
    updateCartDisplay();
}

// ==================== IMAGE GALLERY ====================
thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => {
        // Update main image
        mainImage.src = thumbnail.dataset.full;
        
        // Update active thumbnail
        thumbnails.forEach(t => t.classList.remove('active'));
        thumbnail.classList.add('active');
    });
});

// Gallery navigation (for mobile)
let currentImageIndex = 0;
prevBtn.addEventListener('click', () => {
    currentImageIndex = (currentImageIndex - 1 + thumbnails.length) % thumbnails.length;
    thumbnails[currentImageIndex].click();
});

nextBtn.addEventListener('click', () => {
    currentImageIndex = (currentImageIndex + 1) % thumbnails.length;
    thumbnails[currentImageIndex].click();
});

// ==================== WISHLIST ====================
wishlistBtn.addEventListener('click', (e) => {
    e.preventDefault();
    wishlistBtn.classList.toggle('active');
    
    if (wishlistBtn.classList.contains('active')) {
        showNotification('Added to wishlist!');
    } else {
        showNotification('Removed from wishlist');
    }
});

// ==================== TABS ====================
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));

        // Add active class to clicked button
        btn.classList.add('active');

        // Show corresponding tab content
        const tabId = btn.dataset.tab;
        document.getElementById(tabId).classList.add('active');
    });
});

// ==================== NOTIFICATIONS ====================
function showNotification(message) {
    const notificationText = document.getElementById('notificationText');
    notificationText.textContent = message;
    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// ==================== COLOR SELECTION ====================
colorOptions.forEach(option => {
    option.addEventListener('change', (e) => {
        console.log(`Selected color: ${e.target.value}`);
    });
});

// ==================== CHECKOUT SIMULATION ====================
document.querySelector('.btn-checkout').addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showNotification(`Proceeding to checkout - Total: $${total.toFixed(2)}`);
    
    // Simulate checkout
    setTimeout(() => {
        showNotification('Order placed successfully!');
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        updateCartCount();
        closeCart();
    }, 1500);
});

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', (e) => {
    // Close cart with Escape key
    if (e.key === 'Escape') {
        closeCart();
    }
    
    // Open cart with 'C' key
    if (e.key === 'c' || e.key === 'C') {
        if (cartSidebar.classList.contains('active')) {
            closeCart();
        } else {
            openCart();
        }
    }
});

// ==================== PRICE ANIMATION ====================
const priceElement = document.querySelector('.current-price');
if (priceElement) {
    priceElement.addEventListener('mouseenter', function() {
        this.style.animation = 'pulse 0.5s ease';
    });
    
    priceElement.addEventListener('animationend', function() {
        this.style.animation = '';
    });
}

// ==================== ADD PULSE ANIMATION TO CSS ====================
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
`;
document.head.appendChild(style);

// ==================== UTILITY FUNCTIONS ====================

// Format currency
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

// Check if product is in cart
function isInCart(productId, color) {
    return cart.some(item => item.id === productId && item.color === color);
}

// Log cart contents (for debugging)
function logCart() {
    console.log('Current Cart:', cart);
    console.log('Cart Total Items:', cart.reduce((sum, item) => sum + item.quantity, 0));
    console.log('Cart Total Price:', cart.reduce((sum, item) => sum + (item.price * item.quantity), 0));
}

// Export cart data
function exportCartAsJSON() {
    const dataStr = JSON.stringify(cart, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cart.json';
    link.click();
}

// Clear cart
function clearCart() {
    if (confirm('Are you sure you want to clear the cart?')) {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        updateCartCount();
        showNotification('Cart cleared');
    }
}

// ==================== PAGE LOAD ANIMATION ====================
window.addEventListener('load', () => {
    // Add slight animation to main elements
    const productContainer = document.querySelector('.product-container');
    if (productContainer) {
        productContainer.style.opacity = '0';
        productContainer.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            productContainer.style.transition = 'all 0.5s ease';
            productContainer.style.opacity = '1';
            productContainer.style.transform = 'translateY(0)';
        }, 100);
    }
});

// ==================== CONSOLE WELCOME MESSAGE ====================
console.log('%c Welcome to ShopHub E-commerce Store! ', 'background: #2563eb; color: white; font-size: 16px; padding: 10px; border-radius: 5px;');
console.log('%c Use logCart() to see cart contents', 'color: #2563eb; font-size: 12px;');
console.log('%c Use clearCart() to clear the cart', 'color: #2563eb; font-size: 12px;');
console.log('%c Use exportCartAsJSON() to download cart data', 'color: #2563eb; font-size: 12px;');
