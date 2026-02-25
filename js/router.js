/**
 * router.js — Simple hash-based SPA router
 */
const Router = (() => {
    let routes = {};
    let currentPath = '';

    const register = (path, handler) => { routes[path] = handler; };

    const navigate = (path, params = {}) => {
        window.location.hash = '#/' + path;
    };

    const handle = () => {
        const hash = window.location.hash || '#/login';
        const path = hash.replace('#/', '');
        currentPath = path;

        const user = Auth.getUser();
        // Auth guard
        if (!user && path !== 'login' && path !== 'register') {
            navigate('login');
            return;
        }
        // Role guards
        if (user) {
            if ((path.startsWith('patient') || path === 'home') && user.role !== 'patient' && path !== 'login') {
                redirectByRole(user.role);
                return;
            }
            if (path.startsWith('asha') && user.role !== 'asha') {
                redirectByRole(user.role);
                return;
            }
            if (path.startsWith('admin') && user.role !== 'admin') {
                redirectByRole(user.role);
                return;
            }
        }

        const handler = routes[path];
        if (handler) {
            handler();
        } else {
            // Try prefix match
            const prefix = Object.keys(routes).find(r => path.startsWith(r) && r !== 'login' && r !== 'register');
            if (prefix) routes[prefix]();
            else navigate('login');
        }
    };

    const redirectByRole = (role) => {
        if (role === 'patient') navigate('patient/home');
        else if (role === 'asha') navigate('asha/home');
        else if (role === 'admin') navigate('admin/home');
        else navigate('login');
    };

    const getCurrent = () => currentPath;

    window.addEventListener('hashchange', handle);

    return { register, navigate, handle, redirectByRole, getCurrent };
})();

// Utility helpers
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
};

const showToast = (msg, type = '') => {
    const t = el('div', `toast ${type}`, msg);
    $('#toast-container').appendChild(t);
    setTimeout(() => t.remove(), 3500);
};

const uid = () => 'id_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);

const speak = (text, langOverride) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    const lang = langOverride || (typeof LangManager !== 'undefined' ? LangManager.get() : 'en-IN');
    utt.lang = lang;
    utt.rate = lang.startsWith('en') ? 0.85 : 0.8;
    utt.pitch = 1;
    // Find best voice for the language
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find(v => v.lang === lang)
        || voices.find(v => v.lang.startsWith(lang.split('-')[0]))
        || voices.find(v => v.lang.includes('en-IN') || v.name.includes('India'))
        || null;
    if (match) utt.voice = match;
    window.speechSynthesis.speak(utt);
};
