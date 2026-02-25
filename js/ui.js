import { products } from './data.js';

// Render Product Cards
export const renderProducts = (productsToRender = products) => {
    const container = document.querySelector('.products-grid');
    if (!container) return;

    container.innerHTML = productsToRender.map(product => `
        <div class="product-card">
            <div class="product-img">
                <img src="${product.imageUrl}" alt="${product.title}">
            </div>
            <div class="product-info">
                <h3>${product.title}</h3>
                <p>Price: ${product.price}$</p>
                <div class="product-actions">
                     <span>Category: ${product.category}</span>
                     <button class="add-to-cart-btn" data-id="${product.id}">
                        <i class="fas fa-cart-plus"></i> +
                     </button>
                </div>
                <button class="view-details-btn" onclick="window.location.href='details.html?id=${product.id}'">View Details</button>
            </div>
        </div>
    `).join('');
};

// Search/Filter Logic
export const setupFilters = () => {
    const searchInput = document.getElementById('search-input');
    const categoryBtns = document.querySelectorAll('.cat-btn');

    // Search by Name
    searchInput?.addEventListener('keyup', (e) => {
        const value = e.target.value.toLowerCase();
        const filtered = products.filter(p => p.title.toLowerCase().includes(value));
        renderProducts(filtered);
    });

    // Filter by Category
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.target.dataset.category;
            if (category === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === category);
                renderProducts(filtered);
            }
        });
    });
};