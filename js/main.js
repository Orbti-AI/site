/**
 * ORBTI Landing Page — Main JS
 * Nav dropdowns, hamburger menu, scroll behavior.
 */

(function () {
  'use strict';

  // ─── Nav Scroll Background ───
  function initNavScroll() {
    const nav = document.getElementById('nav');
    if (!nav) return;

    let ticking = false;

    function updateNav() {
      const scrollY = window.scrollY || window.pageYOffset;
      if (scrollY > 80) {
        nav.classList.add('nav-scrolled');
      } else {
        nav.classList.remove('nav-scrolled');
      }
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateNav);
        ticking = true;
      }
    }, { passive: true });

    updateNav();
  }

  // ─── Nav Dropdowns ───
  function initDropdowns() {
    const triggers = document.querySelectorAll('.nav-dropdown-trigger');

    triggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = trigger.getAttribute('aria-expanded') === 'true';

        // Close all dropdowns first
        triggers.forEach(t => t.setAttribute('aria-expanded', 'false'));

        // Toggle clicked
        if (!isOpen) {
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // Close on outside click
    document.addEventListener('click', () => {
      triggers.forEach(t => t.setAttribute('aria-expanded', 'false'));
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        triggers.forEach(t => t.setAttribute('aria-expanded', 'false'));
      }
    });
  }

  // ─── Mobile Hamburger Menu ───
  function initHamburger() {
    const hamburger = document.querySelector('.nav-hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!hamburger || !mobileMenu) return;

    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', !isOpen);
      mobileMenu.dataset.open = !isOpen;

      // Lock body scroll when menu open
      document.body.style.overflow = !isOpen ? 'hidden' : '';
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.dataset.open = 'false';
        document.body.style.overflow = '';
      });
    });
  }

  // ─── Smooth scroll for anchor links ───
  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();

        const navHeight = document.getElementById('nav')?.offsetHeight || 0;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

        // Use Lenis if available, otherwise native
        if (window.ORBTI?.animations?.lenis) {
          window.ORBTI.animations.lenis.scrollTo(targetPosition, { duration: 1.2 });
        } else {
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      });
    });
  }

  // ─── Init ───
  function init() {
    initNavScroll();
    initDropdowns();
    initHamburger();
    initSmoothAnchors();
    initHeroGridReveal();
    initSparkles();
    initCardSpotlight();
    initEvoParticles();
    initEvoScrollProgress();
    initOrbitalStars();
  }

  // ─── Infinite Grid — Mouse Reveal (hero + orbital) ───
  function initHeroGridReveal() {
    const sections = document.querySelectorAll('.hero-orbit, .orbital-section');
    sections.forEach(function(section) {
      section.addEventListener('mousemove', function(e) {
        const rect = section.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        section.style.setProperty('--mouse-x', x + 'px');
        section.style.setProperty('--mouse-y', y + 'px');
      });
    });
  }

  // ─── Sparkles Canvas ───
  function initSparkles() {
    const canvas = document.getElementById('sparkles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    const DENSITY = 120;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width * devicePixelRatio;
      canvas.height = rect.height * devicePixelRatio;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      ctx.scale(devicePixelRatio, devicePixelRatio);
      createParticles(rect.width, rect.height);
    }

    function createParticles(w, h) {
      particles = [];
      for (let i = 0; i < DENSITY; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.2 + 0.3,
          dx: (Math.random() - 0.5) * 0.3,
          dy: (Math.random() - 0.5) * 0.3,
          opacity: Math.random(),
          opacityDir: (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 0.02 + 0.005),
          w: w, h: h
        });
      }
    }

    function draw() {
      const w = canvas.width / devicePixelRatio;
      const h = canvas.height / devicePixelRatio;
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;
        p.opacity += p.opacityDir;
        if (p.opacity <= 0.05 || p.opacity >= 1) p.opacityDir *= -1;
        if (p.x < 0) p.x = p.w;
        if (p.x > p.w) p.x = 0;
        if (p.y < 0) p.y = p.h;
        if (p.y > p.h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253, 245, 241, ${p.opacity * 0.8})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize);
  }

  // ─── Card Spotlight ───
  function initCardSpotlight() {
    document.querySelectorAll('.card-spotlight').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--spot-y', (e.clientY - rect.top) + 'px');
      });
    });
  }

  // ─── Evolução Particles Canvas ───
  function initEvoParticles() {
    const canvas = document.getElementById('evolucao-particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width * devicePixelRatio;
      canvas.height = rect.height * devicePixelRatio;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      ctx.scale(devicePixelRatio, devicePixelRatio);
      createParticles(rect.width, rect.height);
    }

    function createParticles(w, h) {
      const count = Math.floor((w * h) / 8000);
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          speed: Math.random() * 0.2 + 0.1,
          opacity: 0.7,
          fadeDelay: Math.random() * 600 + 100,
          fadeStart: Date.now() + Math.random() * 600 + 100,
          fadingOut: false,
          w: w, h: h
        });
      }
    }

    function draw() {
      const w = canvas.width / devicePixelRatio;
      const h = canvas.height / devicePixelRatio;
      ctx.clearRect(0, 0, w, h);
      const now = Date.now();
      particles.forEach(p => {
        p.y -= p.speed;
        if (p.y < 0) resetParticle(p);
        if (!p.fadingOut && now > p.fadeStart) p.fadingOut = true;
        if (p.fadingOut) {
          p.opacity -= 0.008;
          if (p.opacity <= 0) resetParticle(p);
        }
        ctx.fillStyle = `rgba(253, 245, 241, ${p.opacity})`;
        ctx.fillRect(p.x, p.y, 0.6, Math.random() * 2 + 1);
      });
      requestAnimationFrame(draw);
    }

    function resetParticle(p) {
      p.x = Math.random() * p.w;
      p.y = p.h;
      p.speed = Math.random() * 0.2 + 0.1;
      p.opacity = 0.7;
      p.fadeStart = Date.now() + Math.random() * 600 + 100;
      p.fadingOut = false;
    }

    resize();
    draw();
    window.addEventListener('resize', resize);
  }

  // ─── Evolução Scroll Progress ───
  function initEvoScrollProgress() {
    const timeline = document.getElementById('evo-timeline');
    const fill = document.getElementById('evo-line-fill');
    if (!timeline || !fill) return;

    let ticking = false;
    function update() {
      const rect = timeline.getBoundingClientRect();
      const viewH = window.innerHeight;
      const start = rect.top + window.scrollY;
      const end = start + rect.height;
      const scrollPos = window.scrollY + viewH * 0.5;
      const progress = Math.max(0, Math.min(1, (scrollPos - start) / (end - start)));
      fill.style.height = (progress * 100) + '%';
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  // ─── Orbital Stars — Twinkling dots ───
  function initOrbitalStars() {
    var canvas = document.getElementById('orbital-stars-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var stars = [];
    var COUNT = 80;

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width * devicePixelRatio;
      canvas.height = rect.height * devicePixelRatio;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      createStars(rect.width, rect.height);
    }

    function createStars(w, h) {
      stars = [];
      for (var i = 0; i < COUNT; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.2 + 0.3,
          baseAlpha: Math.random() * 0.4 + 0.1,
          speed: Math.random() * 0.8 + 0.3,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function draw(t) {
      var w = canvas.width / devicePixelRatio;
      var h = canvas.height / devicePixelRatio;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var alpha = s.baseAlpha + Math.sin(t * 0.001 * s.speed + s.phase) * 0.15;
        alpha = Math.max(0.03, Math.min(0.55, alpha));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(253, 245, 241, ' + alpha + ')';
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(draw);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
