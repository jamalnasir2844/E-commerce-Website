// Theme Toggle Logic
const themeToggleBtn = document.getElementById('theme-toggle');

if (themeToggleBtn) {
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

    // Apply initial theme
    document.documentElement.setAttribute('data-theme', initialTheme);
    updateThemeIcon(initialTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    if (themeToggleBtn) {
        themeToggleBtn.innerHTML = theme === 'dark' ? "<i class='bx bx-sun'></i>" : "<i class='bx bx-moon'></i>";
    }
}

// Notification System
function showNotification(message, type = 'success') {
    // Check if a notification already exists and remove it
    let existingNotif = document.getElementById('notification');
    if (existingNotif) {
        existingNotif.remove();
    }

    const notif = document.createElement('div');
    notif.id = 'notification';

    // Add icon based on type
    const icon = type === 'success' ? "<i class='bx bx-check-circle'></i>" : "<i class='bx bx-error-circle'></i>";
    notif.innerHTML = `${icon} <span>${message}</span>`;

    notif.className = `notification ${type}`;
    document.body.appendChild(notif);

    // Trigger animation
    setTimeout(() => {
        notif.classList.add('show');
    }, 10);

    // Hide and remove after 3 seconds
    setTimeout(() => {
        notif.classList.remove('show');
        setTimeout(() => notif.remove(), 400); // Wait for transition
    }, 3000);
}

// Authentication Logic (Firebase Structure Placeholder)
async function signup(event) {
    event.preventDefault();
    const btn = event.target.querySelector('button[type="submit"]');
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }

    // Add loading state
    btn.classList.add('loading');

    try {
        // Simulate network delay for UI feedback
        await new Promise(resolve => setTimeout(resolve, 1500));

        // --- FIREBASE IMPLEMENTATION GOES HERE ---
        // import { getAuth, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
        // const auth = getAuth();
        // const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        // await updateProfile(userCredential.user, { displayName: name });
        // -----------------------------------------

        showNotification('Account created successfully!', 'success');

        // Redirect to sign in or home
        setTimeout(() => {
            window.location.href = 'signin.html';
        }, 1500);

    } catch (error) {
        // Example firebase error handling
        console.error(error);
        showNotification(error.message || 'Failed to create account', 'error');
    } finally {
        btn.classList.remove('loading');
    }
}

async function signin(event) {
    event.preventDefault();
    const btn = event.target.querySelector('button[type="submit"]');
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    btn.classList.add('loading');

    try {
        // Simulate network delay for UI feedback
        await new Promise(resolve => setTimeout(resolve, 1500));

        // --- FIREBASE IMPLEMENTATION GOES HERE ---
        // import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
        // const auth = getAuth();
        // await signInWithEmailAndPassword(auth, email, password);
        // -----------------------------------------

        showNotification('Signed in successfully!', 'success');

        // Redirect to home page
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);

    } catch (error) {
        console.error(error);
        showNotification('Invalid email or password', 'error');
    } finally {
        btn.classList.remove('loading');
    }
}

// Form Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', signup);
    }

    const signinForm = document.getElementById('signin-form');
    if (signinForm) {
        signinForm.addEventListener('submit', signin);
    }
});
