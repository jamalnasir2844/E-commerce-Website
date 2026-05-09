// Initialize local storage cart
let cart = JSON.parse(localStorage.getItem('shophub_cart')) || [];

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (badge) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'block' : 'none';
  }
}

function addToCart(productId) {
  const product = window.productsData.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem('shophub_cart', JSON.stringify(cart));
  updateCartBadge();
  alert(`${product.name} added to cart!`);
}

// Initial badge update
document.addEventListener('DOMContentLoaded', updateCartBadge);
window.cartState = { cart, updateCartBadge, addToCart };
