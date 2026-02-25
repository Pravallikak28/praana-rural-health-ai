/**
 * auth.js — Authentication helpers (phone-first login)
 */
const Auth = (() => {
    let currentUser = DB.getCurrentUser();

    // Login by phone OR email + password
    const login = (phoneOrEmail, password) => {
        const user = DB.findUser(phoneOrEmail, password);
        if (!user) return null;
        currentUser = user;
        DB.setCurrentUser(user);
        return user;
    };

    const register = (data) => {
        // Phone must be unique (primary identifier)
        if (data.phone && DB.getUsers().find(u => u.phone === data.phone)) {
            return { error: 'This mobile number is already registered. Please login.' };
        }
        // Email uniqueness (optional field)
        if (data.email && DB.getUsers().find(u => u.email === data.email)) {
            return { error: 'Email already registered. Use a different email or leave it blank.' };
        }
        const user = {
            id: 'u' + Date.now(),
            ...data,
            history: [],
        };
        DB.addUser(user);
        currentUser = user;
        DB.setCurrentUser(user);
        return { user };
    };

    const logout = () => {
        currentUser = null;
        DB.clearCurrentUser();
        Router.navigate('login');
    };

    const getUser = () => currentUser || DB.getCurrentUser();
    const isLoggedIn = () => !!getUser();

    return { login, register, logout, getUser, isLoggedIn };
})();
