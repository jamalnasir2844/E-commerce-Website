document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap === 'undefined') return;

  // Register ScrollTrigger
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // ===== NAVBAR =====
  gsap.from('.navbar', { y: -100, opacity: 0, duration: 0.8, ease: "power3.out" });

  // ===== PROMO STRIP =====
  if (document.querySelector('.promo-item')) {
    gsap.from('.promo-item', {
      y: 20, opacity: 0, duration: 0.5, stagger: 0.1, delay: 0.8, ease: "power2.out"
    });
  }

  // ===== SECTION TITLES (Scroll-triggered) =====
  document.querySelectorAll('.section-title').forEach(title => {
    gsap.from(title, {
      scrollTrigger: { trigger: title, start: "top 85%" },
      y: 40, opacity: 0, duration: 0.7, ease: "power3.out"
    });
  });

  document.querySelectorAll('.section-subtitle').forEach(sub => {
    gsap.from(sub, {
      scrollTrigger: { trigger: sub, start: "top 85%" },
      y: 30, opacity: 0, duration: 0.6, delay: 0.15, ease: "power3.out"
    });
  });

  // ===== CATEGORY CARDS =====
  if (document.querySelector('.category-card')) {
    gsap.from('.category-card', {
      scrollTrigger: { trigger: ".categories-grid", start: "top 80%" },
      y: 60, opacity: 0, duration: 0.6, stagger: 0.15, ease: "power3.out"
    });
  }

  // ===== PRODUCT CARDS =====
  if (document.querySelector('.product-card')) {
    gsap.from('.product-card', {
      scrollTrigger: { trigger: ".products-grid", start: "top 80%" },
      y: 50, opacity: 0, scale: 0.95, duration: 0.5, stagger: 0.1, ease: "power3.out"
    });
  }

  // ===== NEWSLETTER =====
  if (document.querySelector('.newsletter-section')) {
    gsap.from('.newsletter-inner', {
      scrollTrigger: { trigger: '.newsletter-section', start: 'top 80%' },
      y: 40, opacity: 0, duration: 0.8, ease: "power3.out"
    });
  }

  // ===== FOOTER =====
  if (document.querySelector('.footer-col')) {
    gsap.from('.footer-col', {
      scrollTrigger: { trigger: '.footer', start: 'top 85%' },
      y: 30, opacity: 0, duration: 0.5, stagger: 0.12, ease: "power2.out"
    });
  }

  // ===== PRODUCTS PAGE: Filter sidebar + product grid =====
  if (document.querySelector('.filters')) {
    gsap.from('.filters', { x: -50, opacity: 0, duration: 0.6, ease: "power3.out" });
    gsap.from('.toolbar', { y: -20, opacity: 0, duration: 0.5, delay: 0.2, ease: "power3.out" });
  }

  // ===== PRODUCT DETAIL PAGE =====
  if (document.querySelector('.product-detail') || document.querySelector('.detail-image')) {
    gsap.from('.detail-image', { x: -60, opacity: 0, duration: 0.8, ease: "power3.out" });
    gsap.from('.detail-info', { x: 60, opacity: 0, duration: 0.8, delay: 0.2, ease: "power3.out" });
  }

  // ===== CART PAGE =====
  if (document.querySelector('.cart-items')) {
    gsap.from('.cart-items', { x: -40, opacity: 0, duration: 0.6, ease: "power3.out" });
    gsap.from('.cart-summary', { x: 40, opacity: 0, duration: 0.6, delay: 0.2, ease: "power3.out" });
  }

  // ===== AUTH PAGES =====
  if (document.querySelector('.auth-container')) {
    gsap.from('.auth-container', { y: 50, opacity: 0, scale: 0.95, duration: 0.7, ease: "power3.out" });
  }

  // ===== ACCOUNT PAGE =====
  if (document.querySelector('.profile-card')) {
    gsap.from('.profile-card', { y: 30, opacity: 0, duration: 0.6, ease: "power3.out" });
    gsap.from('.orders-section', { y: 40, opacity: 0, duration: 0.6, delay: 0.2, ease: "power3.out" });
  }

  // ===== VENDOR PAGE =====
  if (document.querySelector('.vendor-container')) {
    gsap.from('.header-section', { y: -20, opacity: 0, duration: 0.5, ease: "power3.out" });
    gsap.from('.my-products', { y: 40, opacity: 0, duration: 0.6, delay: 0.2, ease: "power3.out" });
  }
});
