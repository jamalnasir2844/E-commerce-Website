import { initializeApp } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyD3H-wpPy8DLwLT1okbyOIj5WV46DYHyDc",
  authDomain: "shophub-876fb.firebaseapp.com",
  projectId: "shophub-876fb",
  storageBucket: "shophub-876fb.firebasestorage.app",
  messagingSenderId: "124038236968",
  appId: "1:124038236968:web:471ea2c9e02213d5ed5e1d",
  measurementId: "G-J4WNYX63VZ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.shophubAuth = {
  user: null,
  signIn: (email, password) => signInWithEmailAndPassword(auth, email, password),
  signUp: (email, password) => createUserWithEmailAndPassword(auth, email, password),
  signOut: () => signOut(auth)
};

// Global function to call from HTML
window.signOutUser = async () => {
    try {
        await window.shophubAuth.signOut();
        window.location.reload();
    } catch (error) {
        console.error("Sign out error", error);
    }
};

onAuthStateChanged(auth, (user) => {
  window.shophubAuth.user = user;
  
  // Update UI dynamically across pages
  const navActions = document.querySelector('.nav-actions');
  if (navActions) {
      // Find the login button if it exists
      const loginBtn = Array.from(navActions.querySelectorAll('.btn')).find(btn => btn.textContent === 'Login' || btn.textContent === 'Logout' || btn.textContent === 'My Account');
      
      if (user) {
          // If user is logged in
          if (loginBtn && loginBtn.textContent === 'Login') {
              loginBtn.textContent = 'Logout';
              loginBtn.href = '#';
              loginBtn.onclick = (e) => {
                  e.preventDefault();
                  window.signOutUser();
              };
              
              // Add 'Seller Portal' link if not exists
              if (!document.getElementById('nav-seller-portal')) {
                  const sellerLink = document.createElement('a');
                  sellerLink.id = 'nav-seller-portal';
                  sellerLink.className = 'btn';
                  sellerLink.style.marginRight = '10px';
                  sellerLink.textContent = 'Seller Portal';
                  const isRoot = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
                  sellerLink.href = isRoot ? 'pages/vendor.html' : 'vendor.html';
                  navActions.insertBefore(sellerLink, loginBtn);
              }
              
              // Add 'My Account' link if not exists
              if (!document.getElementById('nav-my-account')) {
                  const myAccountLink = document.createElement('a');
                  myAccountLink.id = 'nav-my-account';
                  myAccountLink.className = 'btn btn-primary';
                  myAccountLink.style.marginRight = '10px';
                  myAccountLink.textContent = 'My Account';
                  // Handle relative paths
                  const isRoot = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
                  myAccountLink.href = isRoot ? 'pages/account.html' : 'account.html';
                  navActions.insertBefore(myAccountLink, loginBtn);
              }
          }
      } else {
          // If user is logged out
          if (loginBtn && (loginBtn.textContent === 'Logout' || loginBtn.textContent === 'My Account')) {
              loginBtn.textContent = 'Login';
              const isRoot = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
              loginBtn.href = isRoot ? 'pages/signin.html' : 'signin.html';
              loginBtn.onclick = null;
              
              const accLink = document.getElementById('nav-my-account');
              if (accLink) accLink.remove();
              
              const sellerLink = document.getElementById('nav-seller-portal');
              if (sellerLink) sellerLink.remove();
          }
      }
  }
});
