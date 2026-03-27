# ORBTI — Diretrizes de Animação do Site
**v1.0 — Março 2026**

---

## 1. Filosofia de Animação

Animações na ORBTI são **intencionais, nunca decorativas**. Cada movimento comunica algo: uma ideia que se forma (text reveal), um agente que entra em ação (card emerge), uma transição de contexto (scroll progression). A referência é o observatório: calma, precisão, com momentos de energia quando algo importante acontece.

---

## 2. Stack de Animação

| Ferramenta | Uso | Importação |
|-----------|-----|------------|
| **GSAP** | Animações de scroll, reveals, transições | `gsap`, `ScrollTrigger`, `SplitText`, `Flip` |
| **Lenis** | Smooth scroll global | `@studio-freight/lenis` |
| **CSS Transitions** | Micro-interações (hover, focus, toggle) | Nativo |
| **CSS Keyframes** | Loops simples (glow pulsing, dot rotation) | Nativo |
| **Lottie** | Ícones dos produtos animados | `lottie-web` |
| **Matter.js** | Hero interativo (opcional, diferenciador) | `matter-js` |

---

## 3. Reveals de Texto

### 3.1 Word-by-Word (Headlines)

Inspirado em Anthropic. O texto aparece palavra por palavra como uma ideia se formando.

```js
// GSAP SplitText + ScrollTrigger
const split = new SplitText('.hero-headline', { type: 'words' });

gsap.from(split.words, {
  y: 24,
  opacity: 0,
  duration: 0.8,
  stagger: {
    each: 0.08,           // delay entre palavras
    from: 'start'
  },
  ease: 'cubic-bezier(0.16, 1, 0.3, 1)',  // ease-snappy
  scrollTrigger: {
    trigger: '.hero-headline',
    start: 'top 85%',
    toggleActions: 'play none none none'
  }
});
```

**Quando usar:** Headlines de hero e seções principais
**Duração:** 800ms por palavra, stagger 80-120ms
**Easing:** `--ease-snappy` → `cubic-bezier(0.16, 1, 0.3, 1)`

### 3.2 Line-by-Line (Subtextos)

Inspirado em Habito. Linhas aparecem sequencialmente.

```js
const split = new SplitText('.section-subtitle', { type: 'lines' });

gsap.from(split.lines, {
  y: 20,
  opacity: 0,
  duration: 0.6,
  stagger: 0.12,
  ease: 'power2.out',
  scrollTrigger: {
    trigger: '.section-subtitle',
    start: 'top 80%'
  }
});
```

**Quando usar:** Subtítulos, descrições, parágrafos de destaque
**Duração:** 600ms por linha, stagger 120ms

### 3.3 Char-by-Char (Scramble)

Inspirado em Habito (ScrambTextPlugin). Texto começa "embaralhado" e se resolve.

**Quando usar:** Labels técnicos do tipo "ORBTI FRAMEWORK", "AI-NATIVE"
**Efeito:** Caracteres aleatórios → texto final
**Duração:** 400-600ms

---

## 4. Scroll Animations

### 4.1 Fade-Up (Padrão para Cards/Elementos)

```js
gsap.utils.toArray('.animate-on-scroll').forEach(el => {
  gsap.from(el, {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      toggleActions: 'play none none none'
    }
  });
});
```

**Quando usar:** Cards, blocos de conteúdo, imagens
**Direção:** Sempre de baixo para cima (y positivo → 0)
**Offset:** 30-50px

### 4.2 Stagger Grid (Cards em Grid)

```js
gsap.from('.pillar-card', {
  y: 50,
  opacity: 0,
  duration: 0.7,
  stagger: 0.15,
  ease: 'power2.out',
  scrollTrigger: {
    trigger: '.pillars-grid',
    start: 'top 80%'
  }
});
```

**Quando usar:** Grids de 3-4 cards (pilares, features, voice)
**Stagger:** 150ms entre cards

### 4.3 Parallax Sutil (Imagens de Background)

```js
gsap.to('.hero-image', {
  yPercent: -15,
  ease: 'none',
  scrollTrigger: {
    trigger: '.hero-section',
    start: 'top top',
    end: 'bottom top',
    scrub: 0.8
  }
});
```

**Quando usar:** Imagens de hero e backgrounds de seção
**Movimento:** 10-20% do viewport, sempre vinculado ao scroll (scrub)
**Scrub:** 0.8 para suavidade

### 4.4 Section Background Transition

```js
// Background que expande de container para full-width no scroll
gsap.to('.cta-section', {
  borderRadius: 0,
  width: '100vw',
  ease: 'power2.inOut',
  scrollTrigger: {
    trigger: '.cta-section',
    start: 'top 60%',
    end: 'top 20%',
    scrub: true
  }
});
```

---

## 5. Micro-Interações (CSS)

### 5.1 Botões

```css
.btn-primary {
  transition:
    background-color var(--duration-base) var(--ease-default),
    box-shadow var(--duration-base) var(--ease-default),
    transform var(--duration-fast) var(--ease-default);
}

.btn-primary:hover {
  background-color: var(--color-terracotta-light);
  box-shadow: var(--shadow-glow);
}

.btn-primary:active {
  transform: scale(0.98);
  background-color: var(--color-terracotta);
}
```

### 5.2 Cards

```css
.card {
  transition:
    border-color var(--duration-base) var(--ease-default),
    background-color var(--duration-base) var(--ease-default);
}

.card:hover {
  border-color: rgba(232, 112, 75, 0.3);
  background-color: var(--color-coral-bg);
}
```

### 5.3 Links

```css
.link {
  text-decoration: underline;
  text-underline-offset: 0.2em;
  text-decoration-thickness: 0.06em;
  text-decoration-color: var(--color-terracotta);
  transition: text-decoration-color var(--duration-fast) var(--ease-default);
}

.link:hover {
  text-decoration-color: var(--color-coral-sunset);
}
```

### 5.4 Nav Links

```css
.nav-link {
  position: relative;
  transition: color var(--duration-fast) var(--ease-default);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--color-coral-sunset);
  transition: width var(--duration-base) var(--ease-snappy);
}

.nav-link:hover::after {
  width: 100%;
}
```

---

## 6. Animações Especiais

### 6.1 Hero Interativo — Orbital Dot Grid

Elemento proprietário inspirado em Springboards (dot grid com mouse tracking):

- Canvas com grid de pontos
- Pontos reagem à posição do mouse (repulsão suave)
- Cor dos pontos: `var(--color-coral-sunset)` com opacidade variável
- Performance: requestAnimationFrame, throttle de 16ms
- Fallback: imagem estática para `prefers-reduced-motion`

### 6.2 Framework Letters Animation

As 5 letras O-R-B-I-T podem animar sequencialmente:

```js
gsap.from('.fw-letter', {
  scale: 0,
  opacity: 0,
  rotation: -90,
  duration: 0.5,
  stagger: 0.1,
  ease: 'back.out(1.7)',
  scrollTrigger: {
    trigger: '.framework-bar',
    start: 'top 80%'
  }
});
```

### 6.3 Glow Pulse (Decorativo)

```css
@keyframes glow-pulse {
  0%, 100% { opacity: 0.15; transform: scale(1); }
  50% { opacity: 0.25; transform: scale(1.05); }
}

.hero-glow {
  animation: glow-pulse 4s ease-in-out infinite;
}
```

Uso: radial-gradient de coral atrás do hero, pulsando suavemente.

### 6.4 Counter Animation (Stats)

```js
// Números que contam de 0 ao valor final
gsap.from('.stat-number', {
  textContent: 0,
  duration: 2,
  snap: { textContent: 1 },
  ease: 'power1.inOut',
  scrollTrigger: {
    trigger: '.stats-section',
    start: 'top 75%'
  }
});
```

Uso: ROI, percentuais, métricas na landing page.

---

## 7. Tabs com Auto-Rotate

Inspirado em Rootly — componente para showcasing de features:

```
┌──────────────────────────────────┐
│  Tab 1  │  Tab 2  │  Tab 3      │  ← tabs com progress bar
│  ████░░ │  ░░░░░░ │  ░░░░░░░░  │  ← barra coral preenchendo
├──────────────────────────────────┤
│                                  │
│  Conteúdo do tab ativo           │
│  (texto + imagem/animação)       │
│                                  │
└──────────────────────────────────┘
```

- Intervalo: 5 segundos por tab
- Progress bar: coral que preenche da esquerda para a direita
- Hover: pausa o timer (respeita a leitura do usuário)
- Transição: fade + slide horizontal (200ms)

---

## 8. Smooth Scroll (Lenis)

```js
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
```

---

## 9. Performance e Acessibilidade

### 9.1 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

```js
// Em JS
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
  // Desabilitar GSAP animations
  gsap.globalTimeline.timeScale(100); // Skip para o final
  // Desabilitar Lenis
  lenis.destroy();
}
```

### 9.2 Performance

- Usar `will-change` apenas em elementos que vão animar
- Preferir `transform` e `opacity` (GPU-accelerated)
- Throttle de mouse events a 16ms (60fps)
- Lazy-init de animações pesadas (hero interativo)
- `IntersectionObserver` para triggers (não animar o que não é visível)

---

## 10. Referência Rápida de Timing

| Tipo | Duração | Easing |
|------|---------|--------|
| Hover em botão | 150-250ms | ease-default |
| Card hover | 250ms | ease-default |
| Text reveal (palavra) | 800ms | ease-snappy |
| Text reveal (linha) | 600ms | power2.out |
| Fade-up element | 700-800ms | power2.out |
| Stagger entre cards | 150ms | — |
| Parallax scrub | — | none (linear) |
| Menu mobile | 400ms | ease-in-out |
| Nav underline | 250ms | ease-snappy |
| Glow pulse | 4000ms | ease-in-out |
| Tab auto-rotate | 5000ms | linear (progress) |
| Counter/Stats | 2000ms | power1.inOut |

---

*Diretrizes de animação da ORBTI. Documento vivo.*
*Stack: GSAP + Lenis + CSS + Lottie + Matter.js*
