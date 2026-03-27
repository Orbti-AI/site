/**
 * ORBTI Design System — Animation Engine
 * v1.0 — Março 2026
 *
 * Dependencies: GSAP, ScrollTrigger, SplitText, Lenis
 * CDN:
 *   <script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
 *   <script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>
 *   <script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/SplitText.min.js"></script>
 *   <script src="https://cdn.jsdelivr.net/npm/lenis@1/dist/lenis.min.js"></script>
 *
 * Usage:
 *   Add data attributes to HTML elements:
 *   - data-animate="fade-up"       → Fade up on scroll
 *   - data-animate="fade-down"     → Fade down on scroll
 *   - data-animate="scale-up"      → Scale up on scroll
 *   - data-text-reveal="words"     → Word-by-word text reveal
 *   - data-text-reveal="lines"     → Line-by-line text reveal
 *   - data-text-reveal="scramble"  → Char scramble reveal
 *   - data-stagger                 → Stagger children on scroll
 *   - data-parallax="-15"          → Parallax scroll (yPercent)
 *   - data-counter="150"           → Counter animation to value
 */

(function () {
  'use strict';

  // ─── Reduced Motion Check ───
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (prefersReducedMotion.matches) {
    // Show all elements immediately
    document.querySelectorAll('[data-animate], [data-stagger] > *').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  // ─── Register GSAP Plugins ───
  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    if (typeof SplitText !== 'undefined') {
      gsap.registerPlugin(SplitText);
    }
    // Signal CSS that JS animations are ready
    document.documentElement.classList.add('js-ready');
  } else {
    console.warn('[ORBTI] GSAP not loaded. Animations disabled — elements stay visible.');
    // No js-ready class = CSS keeps elements visible (progressive enhancement)
    document.querySelectorAll('[data-animate], [data-stagger] > *').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  // ─── Lenis Smooth Scroll ───
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // ─── Easing Constants ───
  const EASE_SNAPPY = 'cubic-bezier(0.16, 1, 0.3, 1)';
  const EASE_SPRING = 'back.out(1.7)';

  // ─── Scroll-Triggered Fade Animations ───
  function initScrollAnimations() {
    const animateElements = document.querySelectorAll('[data-animate]');

    animateElements.forEach(el => {
      const type = el.dataset.animate;
      const delay = parseFloat(el.dataset.delay) || 0;

      const fromProps = { opacity: 0, duration: 0.8, delay, ease: 'power2.out' };

      switch (type) {
        case 'fade-up':    fromProps.y = 40; break;
        case 'fade-down':  fromProps.y = -40; break;
        case 'fade-left':  fromProps.x = 40; break;
        case 'fade-right': fromProps.x = -40; break;
        case 'scale-up':   fromProps.scale = 0.92; break;
        case 'scale-rotate':
          fromProps.scale = 0;
          fromProps.rotation = -90;
          fromProps.ease = EASE_SPRING;
          fromProps.duration = 0.5;
          break;
        default: break;
      }

      fromProps.scrollTrigger = {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
        onEnter: () => el.classList.add('is-revealed'),
      };

      gsap.from(el, fromProps);
    });
  }

  // ─── Stagger Grid Animations ───
  function initStaggerAnimations() {
    document.querySelectorAll('[data-stagger]').forEach(container => {
      const staggerDelay = parseFloat(container.dataset.stagger) || 0.15;

      gsap.from(container.children, {
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: staggerDelay,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play none none none',
          onEnter: () => container.classList.add('is-revealed'),
        },
      });
    });
  }

  // ─── Text Reveal Animations ───
  function initTextReveals() {
    if (typeof SplitText === 'undefined') return;

    document.querySelectorAll('[data-text-reveal]').forEach(el => {
      const type = el.dataset.textReveal;

      switch (type) {
        case 'words': {
          const split = new SplitText(el, { type: 'words' });
          gsap.from(split.words, {
            y: 24,
            opacity: 0,
            duration: 0.8,
            stagger: { each: 0.08, from: 'start' },
            ease: EASE_SNAPPY,
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          });
          break;
        }

        case 'lines': {
          const split = new SplitText(el, { type: 'lines' });
          gsap.from(split.lines, {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          });
          break;
        }

        case 'scramble': {
          // Scramble effect: random chars → final text
          const finalText = el.textContent;
          const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%';
          let iterations = 0;

          const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                const interval = setInterval(() => {
                  el.textContent = finalText
                    .split('')
                    .map((char, index) => {
                      if (index < iterations) return finalText[index];
                      return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join('');

                  if (iterations >= finalText.length) clearInterval(interval);
                  iterations += 1 / 2;
                }, 30);

                observer.unobserve(el);
              }
            });
          }, { threshold: 0.5 });

          observer.observe(el);
          break;
        }
      }
    });
  }

  // ─── Parallax ───
  function initParallax() {
    document.querySelectorAll('[data-parallax]').forEach(el => {
      const yPercent = parseFloat(el.dataset.parallax) || -15;

      gsap.to(el, {
        yPercent,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    });
  }

  // ─── Counter Animation ───
  function initCounters() {
    document.querySelectorAll('[data-counter]').forEach(el => {
      const target = parseFloat(el.dataset.counter) || 0;
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';

      gsap.from(el, {
        textContent: 0,
        duration: 2,
        snap: { textContent: 1 },
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: el,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
        onUpdate: function () {
          el.textContent = prefix + Math.round(parseFloat(el.textContent)) + suffix;
        },
      });

      el.textContent = prefix + target + suffix;
    });
  }

  // ─── Framework Letters (O-R-B-I-T) ───
  function initFrameworkLetters() {
    const letters = document.querySelectorAll('.fw-letter');
    if (!letters.length) return;

    gsap.from(letters, {
      scale: 0,
      opacity: 0,
      rotation: -90,
      duration: 0.5,
      stagger: 0.1,
      ease: EASE_SPRING,
      scrollTrigger: {
        trigger: '.framework-bar',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
  }

  // ─── Tabs Auto-Rotate ───
  function initAutoRotateTabs() {
    document.querySelectorAll('.tabs[data-auto-rotate]').forEach(tabsContainer => {
      const interval = parseInt(tabsContainer.dataset.autoRotate, 10) || 5000;
      const buttons = tabsContainer.querySelectorAll('.tab-btn');
      const panels = tabsContainer.querySelectorAll('.tab-panel');
      let currentIndex = 0;
      let timer = null;
      let isPaused = false;

      function activateTab(index) {
        buttons.forEach((btn, i) => {
          const isActive = i === index;
          btn.setAttribute('aria-selected', isActive);
          btn.classList.toggle('tab-progress', isActive);
        });

        panels.forEach((panel, i) => {
          panel.dataset.active = i === index ? 'true' : 'false';
        });

        currentIndex = index;
      }

      function nextTab() {
        if (isPaused) return;
        activateTab((currentIndex + 1) % buttons.length);
      }

      function startTimer() {
        timer = setInterval(nextTab, interval);
      }

      function stopTimer() {
        clearInterval(timer);
      }

      // Click handler
      buttons.forEach((btn, i) => {
        btn.addEventListener('click', () => {
          stopTimer();
          activateTab(i);
          startTimer();
        });
      });

      // Pause on hover
      tabsContainer.addEventListener('mouseenter', () => {
        isPaused = true;
      });

      tabsContainer.addEventListener('mouseleave', () => {
        isPaused = false;
      });

      // Init
      activateTab(0);
      startTimer();
    });
  }

  // ─── Initialize All ───
  function init() {
    initScrollAnimations();
    initStaggerAnimations();
    initTextReveals();
    initParallax();
    initCounters();
    initFrameworkLetters();
    initAutoRotateTabs();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose for external use
  window.ORBTI = window.ORBTI || {};
  window.ORBTI.animations = {
    init,
    lenis,
    initScrollAnimations,
    initStaggerAnimations,
    initTextReveals,
    initParallax,
    initCounters,
    initAutoRotateTabs,
  };
})();
