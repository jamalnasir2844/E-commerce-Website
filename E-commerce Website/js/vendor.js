import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { setupCloudinaryUpload } from './cloudinary-upload.js';

document.addEventListener('DOMContentLoaded', () => {
    const auth = getAuth();
    
    const toggleBtn = document.getElementById('toggle-add-btn');
    const addPanel = document.getElementById('add-panel');
    const vendorForm = document.getElementById('vendor-form');
    const productsGrid = document.getElementById('vendor-products-grid');

    // Setup Cloudinary
    const dropZone = document.getElementById('vendor-drop-zone');
    const fileInput = document.getElementById('vendor-file-input');
    const hiddenUrlInput = document.getElementById('v-image');
    let clearZone = null;
    if (dropZone && fileInput && hiddenUrlInput) {
        clearZone = setupCloudinaryUpload(dropZone, fileInput, hiddenUrlInput);
    }

    // Currently we use a local array to store vendor products for the session.
    // In a real app, this would be fetched from Firebase tied to the user's UID.
    let vendorListings = [];

    onAuthStateChanged(auth, (user) => {
        if (!user) {
            window.location.href = 'signin.html';
        } else {
            renderVendorProducts();
        }
    });

    toggleBtn.addEventListener('click', () => {
        addPanel.classList.toggle('active');
    });

    vendorForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newProduct = {
            id: window.productsData.length > 0 ? Math.max(...window.productsData.map(p => p.id)) + 1 : 1,
            name: document.getElementById('v-name').value,
            price: parseFloat(document.getElementById('v-price').value),
            category: document.getElementById('v-category').value,
            image: document.getElementById('v-image').value,
            description: document.getElementById('v-desc').value,
            vendorId: auth.currentUser.uid // Tie to seller
        };
        
        // Add to global store so it shows on the main website
        window.productsData.push(newProduct);
        // Add to local vendor store for this page
        vendorListings.push(newProduct);
        
        alert('Product published successfully!');
        vendorForm.reset();
        if (clearZone) clearZone();
        addPanel.classList.remove('active');
        renderVendorProducts();
    });

    function renderVendorProducts() {
        productsGrid.innerHTML = '';
        
        if (vendorListings.length === 0) {
            productsGrid.innerHTML = '<p style="color: var(--text-secondary); grid-column: 1/-1;">You have no active listings yet.</p>';
            return;
        }

        vendorListings.forEach(prod => {
            const card = document.createElement('div');
            card.className = 'vendor-product-card';
            card.innerHTML = `
                <img src="${prod.image}" alt="${prod.name}" class="vendor-product-img">
                <div class="vendor-product-info">
                    <div class="vendor-product-title">${prod.name}</div>
                    <div class="vendor-product-price">$${prod.price}</div>
                    <div style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 5px; text-transform: capitalize;">${prod.category}</div>
                </div>
            `;
            productsGrid.appendChild(card);
        });
    }
});
