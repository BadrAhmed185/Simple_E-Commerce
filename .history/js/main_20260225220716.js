import { registerUser, loginUser, logout } from './auth.js';
import { renderProducts, setupFilters } from './ui.js';
import { Cart } from './cart.js';
import { products } from './data.js';
import Storage from './storage.js';

// Initialize Cart Class
const myCart = new Cart();

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    const user = Storage.getUser();

    // Update User Name in Navbar if logged in
    const userEl = document.getElementById('user-name');
    const logoutBtn = document.getElementById('logout-btn');
    
    if (user) {
        if (userEl) userEl.textContent = user.name;
        if (logoutBtn) logoutBtn.addEventListener('click', logout);
    } else {
        // Redirect to login if not on auth pages
        if (!path.includes('index.html') && !path.includes('register.html')) {
             window.location.href = 'index.html';
        }
    }

    // --- Page Specific Logic ---

    // 1. REGISTER PAGE
    if (path.includes('register.html')) {
        const regForm = document.getElementById('register-form');
        regForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (registerUser(name, email, password)) {
                window.location.href = "index.html";
            }
        });
    }

    // 2. LOGIN PAGE (index.html)
    if (path.includes('index.html') || path === '/') {
        const loginForm = document.getElementById('login-form');
        loginForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            if (loginUser(email, password)) {
                window.location.href = "home.html";
            } else {
                alert("Invalid Credentials");
            }
        });
    }

    // 3. HOME PAGE
    if (path.includes('home.html')) {
        renderProducts();
        setupFilters();
        myCart.updateCartCount();

        // Delegate Click Event for Add To Cart (Dynamic Elements)
        document.querySelector('.products-grid').addEventListener('click', (e) => {
            if (e.target.closest('.add-to-cart-btn')) {
                const id = parseInt(e.target.closest('.add-to-cart-btn').dataset.id);
                const product = products.find(p => p.id === id);
                myCart.addToCart(product);
            }
        });
    }

    // 4. DETAILS PAGE
    if (path.includes('details.html')) {
        const params = new URLSearchParams(window.location.search);
        const id = parseInt(params.get('id'));
        const product = products.find(p => p.id === id);

        if (product) {
            document.getElementById('detail-img').src = product.imageUrl;
            document.getElementById('detail-title').innerText = product.title;
            document.getElementById('detail-price').innerText = product.price + "$";
            document.getElementById('detail-desc').innerText = product.description;
            
            document.getElementById('add-cart-detail').addEventListener('click', () => {
                myCart.addToCart(product);
            });
        }
        myCart.updateCartCount();
    }

    // 5. CART PAGE
    if (path.includes('cart.html')) {
        const renderCart = () => {
            const container = document.getElementById('cart-items');
            const cartItems = Storage.getCart();
            
            container.innerHTML = cartItems.map(item => `
                <div class="cart-item">
                    <span>${item.title}</span>
                    <span>${item.price}$</span>
                    <div class="qty-controls">
                        <button class="qty-btn" data-id="${item.id}" data-action="decrease">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" data-id="${item.id}" data-action="increase">+</button>
                    </div>
                    <button class="remove-btn" data-id="${item.id}">Remove</button>
                </div>
            `).join('');

            document.getElementById('total-amount').innerText = myCart.getTotal() + "$";
        };

        renderCart();

        // Event Delegation for Cart Actions
        document.getElementById('cart-items').addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            if (e.target.classList.contains('remove-btn')) {
                myCart.removeFromCart(id);
                renderCart();
            }
            if (e.target.classList.contains('qty-btn')) {
                const action = e.target.dataset.action;
                myCart.updateQty(id, action);
                renderCart();
            }
        });
    }
});