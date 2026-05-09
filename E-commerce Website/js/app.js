document.addEventListener('DOMContentLoaded', () => {

  // ===========================
  // Categories and Featured Products are now hardcoded in index.html to ensure they are visible immediately and permanently without JS dependence.

  // ===========================
  // FEATURED PRODUCTS
  // ===========================
  
  // Global click handlers for products
  window.handleProductClick = function(url) {
    if (!window.shophubAuth || !window.shophubAuth.user) {
      const isRoot = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
      window.location.href = isRoot ? 'pages/signin.html' : 'signin.html';
      return;
    }
    window.location.href = url;
  };

  window.handleAddToCart = function(productId, productName) {
    if (!window.shophubAuth || !window.shophubAuth.user) {
      const isRoot = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
      window.location.href = isRoot ? 'pages/signin.html' : 'signin.html';
      return;
    }
    if (window.cartState && window.cartState.addToCart) {
      window.cartState.addToCart(productId);
    }
    if (window.showPopup) {
      window.showPopup('Added to Cart', productName + ' has been added to your cart.', 'success');
    }
  };

  // End global click handlers

  // ===========================
  // DARK MODE TOGGLE
  // ===========================
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    const isDark = localStorage.getItem('shophub_theme') === 'dark';
    if (isDark) document.body.classList.add('dark-mode');
    
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      localStorage.setItem('shophub_theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
      const icon = themeToggle.querySelector('i');
      icon.className = document.body.classList.contains('dark-mode') ? 'fas fa-sun' : 'fas fa-moon';
    });
  }

  // ===========================
  // HERO CAROUSEL
  // ===========================
  const heroCarousel = document.getElementById('hero-carousel');
  if (heroCarousel) {
    const slides = heroCarousel.querySelectorAll('.hero-slide');
    const dotsContainer = document.getElementById('carousel-dots');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    let currentIndex = 0;
    let autoplayInterval;

    if (dotsContainer) {
      slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
      });
    }

    function goToSlide(index) {
      slides[currentIndex].classList.remove('active');
      if (dotsContainer) dotsContainer.children[currentIndex].classList.remove('active');
      currentIndex = index;
      slides[currentIndex].classList.add('active');
      if (dotsContainer) dotsContainer.children[currentIndex].classList.add('active');

      if (typeof gsap !== 'undefined') {
        const content = slides[currentIndex].querySelector('.hero-slide-content');
        if (content) {
          gsap.fromTo(content.querySelector('.hero-tag'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" });
          gsap.fromTo(content.querySelector('h1'), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.15, ease: "power3.out" });
          gsap.fromTo(content.querySelector('p'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: "power3.out" });
          gsap.fromTo(content.querySelector('.btn'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.45, ease: "power3.out" });
        }
      }
    }

    function nextSlide() { goToSlide((currentIndex + 1) % slides.length); }
    function prevSlide() { goToSlide((currentIndex - 1 + slides.length) % slides.length); }

    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoplay(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoplay(); });

    function startAutoplay() { autoplayInterval = setInterval(nextSlide, 5000); }
    function resetAutoplay() { clearInterval(autoplayInterval); startAutoplay(); }
    startAutoplay();
    goToSlide(0);
  }

  // ===========================
  // MOBILE HAMBURGER MENU
  // ===========================
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksEl = document.getElementById('nav-links');
  if (mobileToggle && navLinksEl) {
    mobileToggle.addEventListener('click', () => {
      navLinksEl.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      icon.className = navLinksEl.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
    });
  }
});

function toggleLike(btn) {
  if (!window.shophubAuth || !window.shophubAuth.user) {
    const isRoot = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
    window.location.href = isRoot ? 'pages/signin.html' : 'signin.html';
    return;
  }
  btn.classList.toggle('liked');
  if (btn.classList.contains('liked') && window.showPopup) {
    window.showPopup('Added to Wishlist', 'Product saved to your favorites.', 'info', 2500);
  }
}
