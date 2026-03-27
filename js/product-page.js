/* ═══════════════════════════════════════════════════════════════
   ORBTI Product Pages — Shared JS
   Tabs, nav interactions, smooth scroll
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── Feature Tabs ─── */
  const tabNav = document.querySelector('.features-tab-nav');
  const tabPanels = document.querySelectorAll('.features-tab-panel');

  if (tabNav && tabPanels.length) {
    const buttons = tabNav.querySelectorAll('.features-tab-btn');
    let autoRotateInterval = null;
    let currentIndex = 0;

    function activateTab(index) {
      buttons.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      buttons[index].classList.add('active');
      tabPanels[index].classList.add('active');
      currentIndex = index;
    }

    buttons.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        activateTab(i);
        // Reset auto-rotate on manual click
        clearInterval(autoRotateInterval);
        startAutoRotate();
      });
    });

    function startAutoRotate() {
      autoRotateInterval = setInterval(() => {
        const next = (currentIndex + 1) % buttons.length;
        activateTab(next);
      }, 5000);
    }

    // Initialize first tab
    activateTab(0);
    startAutoRotate();

    // Pause on hover
    const tabsContainer = document.querySelector('.features-tabs');
    if (tabsContainer) {
      tabsContainer.addEventListener('mouseenter', () => clearInterval(autoRotateInterval));
      tabsContainer.addEventListener('mouseleave', startAutoRotate);
    }
  }

  /* ─── Nav scroll (same as landing) ─── */
  const nav = document.getElementById('nav');
  if (nav) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      nav.classList.toggle('nav-scrolled', y > 80);
      lastScroll = y;
    }, { passive: true });
  }

  /* ─── Nav dropdowns ─── */
  document.querySelectorAll('.nav-dropdown-trigger').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      // Close all first
      document.querySelectorAll('.nav-dropdown-trigger').forEach(t => t.setAttribute('aria-expanded', 'false'));
      if (!expanded) trigger.setAttribute('aria-expanded', 'true');
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) {
      document.querySelectorAll('.nav-dropdown-trigger').forEach(t => t.setAttribute('aria-expanded', 'false'));
    }
  });

  /* ─── Mobile hamburger ─── */
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const open = mobileMenu.dataset.open === 'true';
      mobileMenu.dataset.open = open ? 'false' : 'true';
      hamburger.setAttribute('aria-expanded', !open);
      document.body.style.overflow = open ? '' : 'hidden';
    });
  }

  /* ─── Smooth scroll for anchor links ─── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile menu if open
        if (mobileMenu) mobileMenu.dataset.open = 'false';
        if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  });

})();
