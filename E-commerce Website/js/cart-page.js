document.addEventListener('DOMContentLoaded', () => {
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartSummaryContainer = document.getElementById('cart-summary-container');

  function renderCart() {
    const cart = window.cartState.cart;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="empty-cart">
          <i class="fas fa-shopping-cart"></i>
          <h2>Your Cart is Empty</h2>
          <p style="margin: 15px 0; color: var(--text-secondary);">Looks like you haven't added anything to your cart yet.</p>
          <a href="products.html" class="btn btn-primary">Start Shopping</a>
        </div>
      `;
      cartSummaryContainer.style.display = 'none';
      return;
    }

    cartSummaryContainer.style.display = 'block';

    // Render Items
    let itemsHtml = '<h2>Shopping Cart</h2><hr style="margin: 15px 0; border: none; border-top: 1px solid var(--border-color);">';
    let subtotal = 0;

    cart.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      subtotal += itemTotal;

      itemsHtml += `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-info">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">$${item.price}</div>
          </div>
          <div class="quantity-control">
            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
            <span>${item.quantity}</span>
            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
          </div>
          <div style="font-weight: bold; width: 80px; text-align: right;">
            $${itemTotal}
          </div>
          <button class="remove-btn" onclick="removeItem(${item.id})" title="Remove item"><i class="fas fa-trash"></i></button>
        </div>
      `;
    });

    cartItemsContainer.innerHTML = itemsHtml;

    // Render Summary
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    cartSummaryContainer.innerHTML = `
      <h3>Order Summary</h3>
      <hr style="margin: 15px 0; border: none; border-top: 1px solid var(--border-color);">
      <div class="summary-row">
        <span>Subtotal</span>
        <span>$${subtotal.toFixed(2)}</span>
      </div>
      <div class="summary-row">
        <span>Tax (8%)</span>
        <span>$${tax.toFixed(2)}</span>
      </div>
      <div class="summary-row summary-total">
        <span>Total</span>
        <span>$${total.toFixed(2)}</span>
      </div>
      <button class="btn btn-primary" style="width: 100%; margin-top: 20px; font-size: 1.1rem; padding: 15px;">Checkout</button>
    `;
  }

  // Expose functions globally for inline handlers
  window.updateQuantity = (id, change) => {
    const item = window.cartState.cart.find(i => i.id === id);
    if (item) {
      item.quantity += change;
      if (item.quantity <= 0) {
        window.removeItem(id);
        return;
      }
      localStorage.setItem('shophub_cart', JSON.stringify(window.cartState.cart));
      window.cartState.updateCartBadge();
      renderCart();
    }
  };

  window.removeItem = (id) => {
    window.cartState.cart = window.cartState.cart.filter(i => i.id !== id);
    localStorage.setItem('shophub_cart', JSON.stringify(window.cartState.cart));
    window.cartState.updateCartBadge();
    renderCart();
  };

  renderCart();
});
