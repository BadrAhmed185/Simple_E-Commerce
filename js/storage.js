export default class Storage {
    static getUser() {
        return JSON.parse(localStorage.getItem("user"));
    }

    static saveUser(user) {
        localStorage.setItem("user", JSON.stringify(user));
    }

    static getCart() {
        return JSON.parse(localStorage.getItem("cart")) || [];
    }

    static saveCart(cart) {
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    static clearUser() {
        localStorage.removeItem("user");
    }
}