/* ============================================================
   main.js — Shared functionality for all pages
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ========== Mobile Navigation ========== */
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');
  const body = document.body;

  if (hamburger && mainNav) {
    hamburger.addEventListener('click', function () {
      const isOpen = mainNav.classList.toggle('nav--open');
      hamburger.classList.toggle('is-active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close nav when clicking a link (mobile)
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('nav--open');
        hamburger.classList.remove('is-active');
        hamburger.setAttribute('aria-expanded', 'false');
        body.style.overflow = '';
      });
    });

    // Close nav when clicking outside
    document.addEventListener('click', function (e) {
      if (mainNav.classList.contains('nav--open') &&
          !mainNav.contains(e.target) &&
          !hamburger.contains(e.target)) {
        mainNav.classList.remove('nav--open');
        hamburger.classList.remove('is-active');
        hamburger.setAttribute('aria-expanded', 'false');
        body.style.overflow = '';
      }
    });
  }

  /* ========== Header Scroll Effect ========== */
  const header = document.getElementById('header');
  if (header) {
    function updateHeader() {
      if (window.scrollY > 80) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }
    }
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader(); // initial check
  }

  /* ========== Active Nav Link ========== */
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav__list a');
  navLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPath || (href === '/' && currentPath === '/index.html')) {
      link.classList.add('active');
    } else if (href && currentPath.includes(href.split('/').pop()) && href !== '/') {
      link.classList.add('active');
    }
  });

  /* ========== Smooth Scroll for Anchor Links ========== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const targetEl = document.querySelector(href);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ========== Scroll-triggered Animations ========== */
  const animatedElements = document.querySelectorAll('.animate');
  if (animatedElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1
    });

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback for browsers without IntersectionObserver
    animatedElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ========== Toast Notification ========== */
  window.showToast = function (message, type) {
    type = type || 'success';
    // Remove any existing toast
    var existing = document.querySelector('.toast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.className = 'toast toast--' + type;
    toast.textContent = message;
    toast.setAttribute('role', 'alert');
    document.body.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(function () {
      toast.classList.add('toast--visible');
    });

    // Auto-dismiss after 5s
    setTimeout(function () {
      toast.classList.remove('toast--visible');
      setTimeout(function () { toast.remove(); }, 350);
    }, 5000);
  };

  /* ========== Check for success parameter in URL ========== */
  if (window.location.search.includes('success=true')) {
    window.showToast('Your booking request has been submitted successfully! We will contact you within 24 hours.', 'success');
    // Clean URL without reloading
    if (window.history && window.history.replaceState) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }
});
