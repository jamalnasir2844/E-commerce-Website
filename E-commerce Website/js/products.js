document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('products-grid');
  const count = document.getElementById('results-count');
  const sortSelect = document.getElementById('sort-select');
  const searchInput = document.getElementById('search-input');
  
  const categoryRadios = document.querySelectorAll('input[name="category"]');
  const priceRadios = document.querySelectorAll('input[name="price"]');

  // Parse URL for initial category
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get('category');
  if (initialCategory) {
    const radio = document.querySelector(`input[name="category"][value="${initialCategory}"]`);
    if (radio) radio.checked = true;
  }

  function renderProducts(products) {
    grid.innerHTML = '';
    count.textContent = `Showing ${products.length} results`;
    
    if (products.length === 0) {
      grid.innerHTML = '<p>No products found matching your criteria.</p>';
      return;
    }

    products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <button class="like-btn" onclick="event.stopPropagation(); toggleLike(this)"><i class="fas fa-heart"></i></button>
        <img src="${product.image}" alt="${product.name}" class="product-image" style="cursor:pointer;" onclick="window.handleProductClick('product-detail.html?id=${product.id}')">
        <div class="product-info">
          <div class="product-title">${product.name}</div>
          <div class="product-price">$${product.price}</div>
          <button class="btn btn-primary" style="width: 100%; margin-top: 10px;" onclick="window.handleAddToCart(${product.id}, '${product.name.replace(/'/g, "\\'")}')">Add to Cart</button>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function filterAndSort() {
    let filtered = [...window.productsData];

    // Search
    const search = searchInput.value.toLowerCase();
    if (search) {
      filtered = filtered.filter(p => p.name.toLowerCase().includes(search));
    }

    // Category Filter
    const category = document.querySelector('input[name="category"]:checked').value;
    if (category !== 'all') {
      filtered = filtered.filter(p => p.category === category);
    }

    // Price Filter
    const priceRange = document.querySelector('input[name="price"]:checked').value;
    if (priceRange !== 'all') {
      if (priceRange === '0-100') filtered = filtered.filter(p => p.price < 100);
      else if (priceRange === '100-200') filtered = filtered.filter(p => p.price >= 100 && p.price <= 200);
      else if (priceRange === '200-500') filtered = filtered.filter(p => p.price > 200 && p.price <= 500);
      else if (priceRange === '500+') filtered = filtered.filter(p => p.price > 500);
    }

    // Sorting
    const sort = sortSelect.value;
    if (sort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    }

    renderProducts(filtered);
  }

  // Event Listeners
  categoryRadios.forEach(radio => radio.addEventListener('change', filterAndSort));
  priceRadios.forEach(radio => radio.addEventListener('change', filterAndSort));
  sortSelect.addEventListener('change', filterAndSort);
  searchInput.addEventListener('input', filterAndSort);

  // Initial render
  filterAndSort();
});
