document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('detail-container');
  const params = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get('id'));

  const product = window.productsData.find(p => p.id === productId);

  if (!product) {
    container.innerHTML = '<h2 style="text-align:center; margin-top:50px;">Product not found</h2><div style="text-align:center;"><a href="products.html" class="btn btn-primary">Back to Products</a></div>';
    return;
  }

  container.innerHTML = `
    <div class="product-detail">
      <div class="detail-image">
        <img src="${product.image}" alt="${product.name}" style="width: 100%; height: auto; object-fit: cover;">
      </div>
      <div class="detail-info">
        <h1 class="detail-title">${product.name}</h1>
        <div class="detail-price">$${product.price}</div>
        <p class="detail-desc">${product.description}</p>
        <div class="actions">
          <button class="btn btn-primary btn-large" onclick="window.cartState.addToCart(${product.id})">
            <i class="fas fa-shopping-cart"></i> Add to Cart
          </button>
          <button class="btn btn-large" style="background: var(--white); border: 1px solid var(--border-color); color: var(--text-primary);" onclick="toggleLike(this)">
            <i class="fas fa-heart"></i> Like
          </button>
        </div>
      </div>
    </div>
  `;
});
