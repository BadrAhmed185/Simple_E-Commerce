import Storage from './storage.js';

export const registerUser = (name, email, password) => {
    if (!name || !email || !password) {
        alert("Please fill all fields");
        return false;
    }

    // In a real app, we would check if user exists. 
    // Here we act as if registration logs you in immediately.
    const user = { name, email, password }; // ES6 Object Property Shorthand
    Storage.saveUser(user);
    return true;
};

export const loginUser = (email, password) => {
    const storedUser = Storage.getUser();
    
    // Optional chaining (?.) to safely access properties
    if (storedUser?.email === email && storedUser?.password === password) {
        return true;
    }
    return false;
};

export const logout = () => {
    Storage.clearUser();
    window.location.href = "index.html";
};