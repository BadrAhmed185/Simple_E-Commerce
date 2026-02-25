import Storage from './storage.js';

export class Cart {
    constructor() {
        this.cart = Storage.getCart();
    }

    addToCart(product) {
        const existingItem = this.cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.qty++;
        } else {
            // Spread operator to create new object with qty property
            this.cart = [...this.cart, { ...product, qty: 1 }];
        }
        
        Storage.saveCart(this.cart);
        this.updateCartCount();
    }

    removeFromCart(id) {
        // Filter creates a new array excluding the item
        this.cart = this.cart.filter(item => item.id !== id);
        Storage.saveCart(this.cart);
        this.updateCartCount();
    }

    updateQty(id, action) {
        this.cart = this.cart.map(item => {
            if (item.id === id) {
                if (action === 'increase') item.qty++;
                if (action === 'decrease' && item.qty > 1) item.qty--;
            }
            return item;
        });
        Storage.saveCart(this.cart);
    }

    getTotal() {
        // Reduce to calculate total price
        return this.cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    }

    updateCartCount() {
        const badge = document.getElementById('cart-count');
        if(badge) {
            const count = this.cart.reduce((acc, item) => acc + item.qty, 0);
            badge.innerText = count;
        }
    }
}