# PRD — Site ORBTI
**Product Requirements Document**
**v1.0 — Março 2026**
**Status:** Pronto para implementação

---

## 1. Visão Geral

### O que é
Site institucional da ORBTI — empresa de agentes de IA especializados. Dark-first, warm, premium. Inspirado nos melhores padrões de Anthropic, Rootly, Sandbar, Tesoro e Habito, unificados sob o design system proprietário ORBTI.

### Objetivo
Converter visitantes (C-level, heads de operações, CX, BI) em leads qualificados via demonstração agendada. Comunicar expertise em IA com credibilidade técnica e visual premium.

### Stack Técnico
- **HTML/CSS/JS** puro (sem framework)
- **GSAP** + ScrollTrigger + SplitText para animações
- **Lenis** para smooth scroll
- **CSS Custom Properties** para tokens do design system
- **Fontes:** Inter (Google Fonts) + JetBrains Mono (Google Fonts)

### Páginas
1. **Landing Page** (home) — conversão principal
2. **Sobre** — história, time, valores
3. **Core** — serviço de agentes para operações
4. **Pulse** — serviço de agentes para CX
5. **Horizon** — serviço de agentes para inteligência estratégica
6. **Academy** — treinamento em Claude
7. **Framework** — ORBTI methodology (open source)
8. **Blog** — artigos (placeholder)
9. **Contato** — formulário + WhatsApp

---

## 2. Design System — Tokens Completos

### 2.1 Cores

```css
/* Brand */
--color-coral-sunset:       #E8704B;     /* Primary accent, CTAs, links */
--color-terracotta:         #B85C3A;     /* Secondary accent, hover states */
--color-coral-light:        #F08B63;     /* Highlight, badges */

/* Dark Theme (Default) */
--color-bg:                 #1E0505;     /* Page background */
--color-surface:            #2A0A0A;     /* Cards, nav, elevated surfaces */
--color-surface-deep:       #350F0F;     /* Deeper surfaces, dropdowns */
--color-border:             #6B1818;     /* Borders, dividers */
--color-border-subtle:      rgba(107, 24, 24, 0.4);  /* Subtle borders */
--color-text:               #FDF5F1;     /* Primary text */
--color-text-secondary:     #EDE4DC;     /* Secondary text */
--color-text-muted:         #DDD4CE;     /* Labels, placeholders */

/* Functional */
--color-success:            #4A7A5B;
--color-error:              #C04040;
--color-warning:            #C08840;

/* Gradients */
--gradient-hero:            linear-gradient(135deg, #1E0505 0%, #350F0F 40%, #4A0E0E 100%);
--gradient-accent:          linear-gradient(135deg, #E8704B 0%, #B85C3A 100%);
--gradient-overlay-bottom:  linear-gradient(180deg, transparent 0%, rgba(30, 5, 5, 0.85) 100%);
```

### 2.2 Tipografia

```css
/* Families */
--font-sans:  'Inter', -apple-system, sans-serif;
--font-mono:  'JetBrains Mono', monospace;

/* Display Scale (fluid, zero breakpoints) */
--text-display-xxl:   clamp(3rem, 2.388rem + 2.612vw, 5.5rem);    /* Hero headlines */
--text-display-xl:    clamp(2.5rem, 2.041rem + 1.959vw, 4rem);     /* Section headlines */
--text-display-l:     clamp(2rem, 1.694rem + 1.306vw, 3rem);       /* Sub-headlines */
--text-display-m:     clamp(1.75rem, 1.673rem + 0.327vw, 2.25rem); /* Card titles */
--text-display-s:     clamp(1.25rem, 1.173rem + 0.327vw, 1.5rem);  /* Small headings */

/* Body Scale */
--text-body-xl:       clamp(1.25rem, 1.173rem + 0.327vw, 1.5rem);  /* Lead text */
--text-body-l:        clamp(1.125rem, 1.087rem + 0.163vw, 1.25rem); /* Body large */
--text-body-m:        1rem;                                          /* Body default */
--text-body-s:        0.875rem;                                      /* Small text */

/* Label / Mono (section labels, badges, code) */
--text-label-l:       0.875rem;
--text-label-m:       0.75rem;
--text-label-s:       0.625rem;

/* Line Heights */
--leading-display:    1.1;      /* Headlines */
--leading-body:       1.65;     /* Body text */
--leading-mono:       1.5;      /* Code/labels */

/* Letter Spacing */
--tracking-display:   -0.04em;  /* Headlines (tight) */
--tracking-label:     0.12em;   /* Section labels (wide) */
--tracking-wide:      0.3em;    /* All-caps labels */

/* Weights */
--weight-black:       900;      /* Hero display only */
--weight-bold:        700;      /* Section headlines */
--weight-semibold:    600;      /* Card titles */
--weight-medium:      500;      /* CTAs, nav links */
--weight-regular:     400;      /* Body text */
--weight-light:       300;      /* Subtitles, lead text */
```

### 2.3 Espaçamento

```css
/* Fluid Scale (10 tiers) */
--space-4xs:    clamp(0.125rem, 0.25rem);     /*  2-4px   */
--space-3xs:    clamp(0.25rem, 0.5rem);        /*  4-8px   */
--space-2xs:    clamp(0.5rem, 0.75rem);        /*  8-12px  */
--space-xs:     clamp(0.75rem, 1rem);           /* 12-16px  */
--space-s:      clamp(1rem, 1.25rem);           /* 16-20px  */
--space-m:      clamp(1.5rem, 2rem);            /* 24-32px  */
--space-l:      clamp(2rem, 3rem);              /* 32-48px  */
--space-xl:     clamp(3rem, 4.5rem);            /* 48-72px  */
--space-2xl:    clamp(4rem, 6rem);              /* 64-96px  */
--space-3xl:    clamp(6rem, 9rem);              /* 96-144px */

/* Section */
--section-py:   var(--space-2xl);               /* 64-96px vertical padding */
--section-px:   clamp(1.5rem, 3rem);            /* 24-48px horizontal padding */

/* Container */
--site-max-width:    1280px;
--container-narrow:  720px;     /* Text-only sections */
--container-wide:    1440px;    /* Full-width sections */

/* Grid */
--grid-columns:      12;
--grid-gap:          clamp(1rem, 1.5rem);
```

### 2.4 Border Radius

```css
--radius-xs:     4px;      /* Pills internas, inputs small */
--radius-s:      6px;      /* Badges, tags */
--radius-m:      8px;      /* Inputs, buttons */
--radius-l:      12px;     /* Cards */
--radius-xl:     14px;     /* Cards grandes */
--radius-2xl:    20px;     /* Modais, CTA blocks */
--radius-pill:   100px;    /* Pills, toggles */
```

### 2.5 Sombras

```css
--shadow-xs:          0 1px 2px rgba(30, 5, 5, 0.3);
--shadow-s:           0 2px 4px rgba(30, 5, 5, 0.25);
--shadow-m:           0 4px 12px rgba(30, 5, 5, 0.3);
--shadow-l:           0 8px 24px rgba(30, 5, 5, 0.35);
--shadow-xl:          0 16px 48px rgba(30, 5, 5, 0.4);
--shadow-glow:        0 0 40px rgba(232, 112, 75, 0.20);
--shadow-glow-intense: 0 0 60px rgba(232, 112, 75, 0.35);
```

### 2.6 Z-Index

```css
--z-base:        0;
--z-dropdown:    100;
--z-sticky:      200;
--z-nav:         300;
--z-overlay:     400;
--z-modal:       500;
--z-toast:       600;
```

### 2.7 Transitions & Easing

```css
/* Durações */
--duration-fast:      150ms;
--duration-normal:    300ms;
--duration-slow:      500ms;
--duration-reveal:    800ms;

/* Easings */
--ease-out:           cubic-bezier(0.16, 1, 0.3, 1);     /* Snappy deceleration */
--ease-in-out:        cubic-bezier(0.65, 0, 0.35, 1);    /* Smooth symmetrical */
--ease-expo-out:      cubic-bezier(0.19, 1, 0.22, 1);    /* Expo out (Tesoro) */
--ease-spring:        cubic-bezier(0.34, 1.56, 0.64, 1); /* Spring overshoot */
```

---

## 3. Componentes Globais

### 3.1 Navigation (todas as páginas)

**Ref:** Rootly (mega-menu) + Anthropic (blur backdrop)

```
┌─────────────────────────────────────────────────────────────────┐
│  [ORBTI logo]   Serviços▾  Academy▾  Sobre  Framework  Blog   │
│                                              [Falar com a ORBTI]│
└─────────────────────────────────────────────────────────────────┘
```

- **Tipo:** Sticky, height `--nav-height: 4.25rem`
- **Background:** `rgba(30, 5, 5, 0.8)` com `backdrop-filter: blur(20px)`
- **Logo:** `orbti-wordmark-light.svg` (left)
- **Links:** Inter 500, `--text-body-s`, `--tracking-body`
- **Dropdown "Serviços":** 3 items (Core, Pulse, Horizon) com ícone SVG + descrição
- **Dropdown "Academy":** 2 items (Estratégico, Operacional)
- **CTA:** Button primary coral `--color-accent`, `--radius-m`
- **Scroll behavior:** Background opacity 0→0.8 após 100px scroll (300ms)
- **Mobile:** Hamburger → full-screen overlay com stagger fade (0.08s entre items)
- **Animação hover links:** Underline scale left→right (0.4s `--ease-out`)

### 3.2 Footer (todas as páginas)

**Ref:** Rootly (5-col) + Springboards (animated underline)

```
┌─────────────────────────────────────────────────────────────────┐
│  ORBTI                                                          │
│  Wordmark                                                       │
│                                                                 │
│  Serviços       Academy          Empresa       Recursos         │
│  ORBTI Core     Estratégico      Sobre nós     Blog             │
│  ORBTI Pulse    Operacional      Carreiras     Documentação     │
│  ORBTI Horizon                   Contato       orbti-framework  │
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│  © 2026 ORBTI. Feito com agentes.  Privacidade · Termos · LGPD │
└─────────────────────────────────────────────────────────────────┘
```

- **Background:** `--color-bg` com border-top `--color-border-subtle`
- **Layout:** 4 colunas + logo column = 5 colunas
- **Links:** Inter 400, `--text-body-s`, hover underline animada (::after scaleX 0→1, 0.4s)
- **Bottom bar:** JetBrains Mono, `--text-label-s`, `--color-text-muted`
- **Padding:** `--space-2xl` top, `--space-xl` bottom

### 3.3 Buttons

| Variante | Background | Text | Border | Hover | Height |
|----------|-----------|------|--------|-------|--------|
| **Primary** | `--gradient-accent` | white | none | brightness(1.1) + scale(1.02) | `--btn-height-l` (48px) |
| **Secondary** | transparent | `--color-text` | 1px `--color-border` | bg `--color-coral-bg` | `--btn-height-l` |
| **Ghost** | transparent | `--color-accent` | none | bg `--color-coral-bg` | `--btn-height-m` (40px) |
| **Pill/Badge** | `--color-coral-bg` | `--color-accent` | 1px `rgba(232,112,75,0.2)` | bg `--color-coral-bg-hover` | auto |

- **Border-radius:** `--radius-m` (8px) para buttons, `--radius-pill` para pills
- **Font:** Inter 500, `--text-body-s`, `--tracking-cta`
- **Padding:** `--space-xs` `--space-m`
- **Transition:** all 300ms `--ease-out`
- **Arrow icon:** `→` translateX(0→4px) on hover

### 3.4 Cards

**Ref:** Rootly (accent bar) + Ruul (icon + badges)

```
┌──────────────────────────────────────┐
│ ▔▔▔▔▔▔▔▔▔▔▔▔▔ (accent bar coral)    │
│                                      │
│  [icon]  SERVIÇO                     │
│                                      │
│  ORBTI Core                          │
│  O núcleo que mantém tudo girando    │
│                                      │
│  Agentes para operações...           │
│                                      │
│  [Operações] [Financeiro] [RH]       │
│                                      │
│  Conhecer o Core →                   │
└──────────────────────────────────────┘
```

- **Background:** `--color-surface` com border 1px `--color-border-subtle`
- **Border-radius:** `--radius-l` (12px)
- **Accent bar:** 3px top, `--gradient-accent`, border-radius top
- **Padding:** `--space-l` (32-48px)
- **Hover:** border-color `--color-accent`, shadow `--shadow-glow-subtle`, translateY(-2px)
- **Transition:** 300ms `--ease-out`
- **Pills de audiência:** `--radius-pill`, background `--color-coral-bg`, font JetBrains Mono `--text-label-s`

### 3.5 Section Labels

```
SERVIÇOS
```

- **Font:** JetBrains Mono, `--weight-medium`, `--text-label-l`
- **Letter-spacing:** `--tracking-wide` (0.3em)
- **Text-transform:** uppercase
- **Color:** `--color-accent`
- **Margin-bottom:** `--space-s`

### 3.6 Inputs & Forms

**Ref:** Habito (toggle) + design system existente

| Componente | Background | Border | Focus | Error |
|-----------|-----------|--------|-------|-------|
| **Text Input** | `--color-surface` | 1px `--color-border-subtle` | border `--color-accent` + glow | border `--color-error` |
| **Textarea** | `--color-surface` | same | same | same |
| **Checkbox** | transparent | 2px `--color-border` | ring `--color-focus-ring` | — |
| **Toggle** | `--color-surface-deep` | none | — | — |
| **Select** | `--color-surface` | same as input | same | same |

- **Label:** JetBrains Mono, `--text-label-m`, `--tracking-label`, uppercase, `--color-accent`
- **Input height:** `--btn-height-l` (48px)
- **Border-radius:** `--radius-m`
- **Padding:** `--space-xs` `--space-s`
- **Error message:** `--text-body-s`, `--color-error`

---

## 4. Guia de Animações

### 4.1 Scroll Reveal (GSAP + ScrollTrigger)

| Efeito | Classe | Propriedades | Trigger |
|--------|--------|-------------|---------|
| **Fade Up** | `data-animate="fade-up"` | opacity 0→1, y 40px→0 | 80% viewport |
| **Fade Down** | `data-animate="fade-down"` | opacity 0→1, y -40px→0 | 80% viewport |
| **Scale Up** | `data-animate="scale-up"` | opacity 0→1, scale 0.92→1 | 80% viewport |
| **Stagger** | `data-stagger` | children fade-up com 100ms delay | 80% viewport |

- **Duration:** 0.8s
- **Easing:** `power2.out`
- **Progressive enhancement:** CSS `.js-ready` class gates hidden states

### 4.2 Text Animations

| Efeito | Attr | Descrição | Ref |
|--------|------|-----------|-----|
| **Word-by-word** | `data-text-reveal="words"` | Cada palavra revela sequencialmente, stagger 0.08s | Anthropic |
| **Line-by-line** | `data-text-reveal="lines"` | Cada linha revela com overflow mask, stagger 0.15s | Rootly |
| **Scramble** | `data-text-reveal="scramble"` | Caracteres randomizam antes de revelar | Habito |

- **Duration:** 0.6-0.8s por unidade
- **Easing:** `power2.out`
- **ScrollTrigger:** start "top 80%"

### 4.3 Counter Animation

| Attr | Descrição |
|------|-----------|
| `data-counter="150"` | Anima de 0 até 150 |
| `data-counter-suffix="%"` | Adiciona sufixo |
| `data-counter-prefix="$"` | Adiciona prefixo |

- **Duration:** 1.5s
- **Easing:** `power2.out`
- **Trigger:** IntersectionObserver a 80%

### 4.4 Parallax

| Attr | Descrição |
|------|-----------|
| `data-parallax="-15"` | Move -15% Y durante scroll |
| `data-parallax="10"` | Move +10% Y durante scroll |

- **Scrub:** true (vinculado ao scroll)
- **Smooth:** Integrado com Lenis

### 4.5 Hover Micro-interactions

| Componente | Efeito | Duration |
|-----------|--------|----------|
| **Button Primary** | brightness(1.1) + scale(1.02) | 300ms |
| **Button arrow** | translateX(0→4px) | 300ms |
| **Card** | border glow + translateY(-2px) | 300ms |
| **Nav link** | underline scaleX(0→1) left-to-right | 400ms |
| **Image card** | scale(1→1.04) + overlay fade-in | 400ms |

### 4.6 Tab Auto-Rotate (Rootly Pattern)

**Ref:** Rootly — o melhor pattern de feature showcase identificado

- **Tabs:** 4 abas com progress bar
- **Auto-advance:** 5s por tab
- **Progress bar:** width 0→100% linear 5s
- **Content transition:** opacity 0→1, 0.5s power2.out
- **Pausa:** no hover + no click
- **Resume:** ao sair do hover
- **Observer:** IntersectionObserver start/stop quando fora do viewport

### 4.7 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  /* Todas as animações desativadas */
  /* Elementos revelados imediatamente */
  /* Counters mostram valor final */
  /* Parallax desabilitado */
}
```

---

## 5. Assets & Imagens

### 5.1 Logos (SVG)

| Arquivo | Uso |
|---------|-----|
| `orbti-wordmark-light.svg` | Nav (dark bg), footer |
| `orbti-wordmark-dark.svg` | Light theme contexts |
| `orbti-wordmark-coral.svg` | Accent contexts |
| `orbti-core-lockup.svg` | Página Core, cards Core |
| `orbti-pulse-lockup.svg` | Página Pulse, cards Pulse |
| `orbti-horizon-lockup.svg` | Página Horizon, cards Horizon |

### 5.2 Ícones (SVG)

| Arquivo | Uso |
|---------|-----|
| `icon-orbti-core.svg` | Card Core (dark bg) |
| `icon-orbti-core-light.svg` | Card Core (light bg) |
| `icon-orbti-pulse.svg` | Card Pulse (dark bg) |
| `icon-orbti-pulse-light.svg` | Card Pulse (light bg) |
| `icon-orbti-horizon.svg` | Card Horizon (dark bg) |
| `icon-orbti-horizon-light.svg` | Card Horizon (light bg) |

### 5.3 Imagens (PNG)

| Arquivo | Seção | Tratamento |
|---------|-------|-----------|
| `hero/01-hero-epic-mars-landscape.png` | Hero landing | Full-width, overlay `--gradient-overlay-bottom` |
| `hero/01-hero-astronauta-canyon.png` | Hero alternativo | Full-width, overlay gradient |
| `hero/02-hero-exploracao-marte.png` | Hero About page | Full-width |
| `about/03-about-team-astronauts.png` | About team section | 2/3 width, border-radius `--radius-xl` |
| `cta/04-cta-astronaut-sunrise.png` | CTA final | Full-width, overlay dark |
| `produtos/02-features-rover-precision.png` | Core page feature | Card image, object-fit cover |
| `produtos/03-operacional-rover.png` | Core page detail | Section image |
| `produtos/05-humana-capacete-reflexo.png` | Pulse page feature | Card image |
| `produtos/07-horizon-observatorio.png` | Horizon page feature | Card image |
| `produtos/08-horizon-expedicao.png` | Horizon page detail | Section image |
| `produtos/09-horizon-orbital.png` | Horizon page hero | Full-width |
| `backgrounds/01-orbital-glow-abstract.png` | Decorative sections | background-image, opacity 0.3 |
| `backgrounds/02-mars-surface-texture.png` | Texture overlay | mix-blend-mode: overlay, opacity 0.15 |
| `backgrounds/11-noturna-estacao.png` | Framework section bg | background-image, opacity 0.2 |
| `social/01-astronaut-hand-reaching.png` | Blog/social sharing | og:image |
| `social/02-data-hologram-mars.png` | Blog/social sharing | og:image |
| `materiais/01-blog-astronaut-observatorio.png` | Blog posts | Post thumbnail |
| `materiais/02-email-header-sunrise.png` | Email integration | Email header |

---

## 6. Páginas — Especificação Seção por Seção

---

### PÁGINA 1: LANDING PAGE (HOME)

#### LP-S0: Navigation
- **Componente:** Nav global (seção 3.1)
- **Estado inicial:** Background transparente, logo light

---

#### LP-S1: Hero
**Ref:** Anthropic (word-by-word) + Rootly (stagger timeline)
**Background:** `hero/01-hero-epic-mars-landscape.png` com `--gradient-overlay-bottom` em cima

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│            AI-NATIVE · SERVIÇOS · ACADEMY · FRAMEWORK           │
│                                                                 │
│       Não melhoramos processos com IA.                          │
│       Repensamos eles do zero.                                  │
│                                                                 │
│       Agentes de IA que redefinem operações, transformam        │
│       a experiência do cliente e entregam inteligência           │
│       estratégica. AI-native, não AI-enabled.                   │
│                                                                 │
│       [Agendar demonstração →]  [Conhecer os produtos]          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

- **Layout:** Centrado, max-width `--container-narrow` (720px)
- **Height:** 90vh min, flex column justify-center
- **Badge:** Pill component, JetBrains Mono `--text-label-m`
- **Headline:** Inter 900, `--text-display-xxl`, `--tracking-display`, `--leading-display`
- **Subtitle:** Inter 300, `--text-body-xl`, `--color-text-secondary`, `--leading-body`
- **CTAs:** Primary + Secondary side by side, gap `--space-s`
- **Animação GSAP timeline:**
  1. Badge: opacity 0→1, y 20→0 (0.4s, power2.out)
  2. Headline: `data-text-reveal="words"` word-by-word (0.08s stagger)
  3. Subtitle: `data-text-reveal="lines"` line-by-line (0.15s stagger)
  4. CTAs: opacity 0→1, y 20→0, stagger 0.15s (0.5s, power2.out)
- **Background image:** `background-size: cover`, `background-position: center 30%`

---

#### LP-S2: Provocação
**Ref:** Anthropic (mission statement) + Habito (ScrambText)

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│                    POR QUE EXISTIMOS                            │
│                                                                 │
│     A maioria das empresas tenta encaixar IA em                 │
│     processos desenhados para humanos.                          │
│     Nós fazemos o contrário.                                    │
│                                                                 │
│     Desenhamos processos para agentes, com humanos              │
│     no comando. Serviços especializados, produtos               │
│     digitais e capacitação...                                   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

- **Layout:** Centrado, max-width `--container-narrow` (720px)
- **Background:** `--color-bg` (sem imagem)
- **Label:** Section Label component (JetBrains Mono, coral, uppercase)
- **Headline:** Inter 700, `--text-display-l`, `--tracking-heading`
- **Body:** Inter 400, `--text-body-l`, `--color-text-secondary`, max-width 720px
- **Padding:** `--section-py` (64-96px) top/bottom
- **Animação:** Label `data-text-reveal="scramble"`, headline `data-animate="fade-up"`, body `data-animate="fade-up"` (200ms delay)

---

#### LP-S3: Serviços (3 Cards)
**Ref:** Ruul (3-card grid) + Rootly (accent bar)

```
┌─────────────────────────────────────────────────────────────────┐
│                       SERVIÇOS                                  │
│        Três frentes. Profundidade real em cada uma.             │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ ▔▔▔ CORE ▔▔▔ │  │ ▔▔▔ PULSE ▔▔ │  │ ▔▔ HORIZON ▔ │          │
│  │              │  │              │  │              │          │
│  │  O núcleo    │  │  O pulso de  │  │  Enxergue    │          │
│  │  que mantém  │  │  cada        │  │  além do     │          │
│  │  tudo...     │  │  interação   │  │  óbvio       │          │
│  │              │  │              │  │              │          │
│  │  [pills]     │  │  [pills]     │  │  [pills]     │          │
│  │  Conhecer →  │  │  Conhecer →  │  │  Conhecer →  │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└─────────────────────────────────────────────────────────────────┘
```

- **Layout:** Grid 3 colunas, gap `--space-m`, responsive (1 col mobile)
- **Label:** "SERVIÇOS" Section Label
- **Headline:** Inter 700, `--text-display-m`
- **Subtitle:** Inter 400, `--text-body-l`, `--color-text-secondary`
- **Cards:** Card component (seção 3.4) com:
  - Ícone SVG (32px, `--color-accent`)
  - Badge "Serviço" (pill)
  - Título Inter 600, `--text-display-s`
  - Tagline Inter 400, `--text-body-m`, `--color-text-secondary`
  - Body Inter 400, `--text-body-s`, `--color-text-muted`
  - Audience pills (JetBrains Mono, `--text-label-s`)
  - CTA ghost button
- **Animação:** `data-stagger` nos cards (150ms entre cada)
- **Imagens:** Ícones `icon-orbti-core.svg`, `icon-orbti-pulse.svg`, `icon-orbti-horizon.svg`

---

#### LP-S4: Framework ORBTI
**Ref:** Custom + Tesoro (character stagger)

```
┌─────────────────────────────────────────────────────────────────┐
│  ╔═══════════════════════════════════════════════════════╗      │
│  ║                                                       ║      │
│  ║  ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐    ORBTI FRAMEWORK   ║      │
│  ║  │ O │ │ R │ │ B │ │ I │ │ T │    Observe, Refine,   ║      │
│  ║  └───┘ └───┘ └───┘ └───┘ └───┘    Build, Integrate,  ║      │
│  ║                                    Test               ║      │
│  ║  Enquanto outros constroem          $ npx orbti-fw    ║      │
│  ║  agentes jogando código...                            ║      │
│  ║                                                       ║      │
│  ╚═══════════════════════════════════════════════════════╝      │
└─────────────────────────────────────────────────────────────────┘
```

- **Layout:** Full-width dark bar (`--color-surface-deep`) com inner content max-width
- **Background:** `backgrounds/11-noturna-estacao.png` com opacity 0.15, blend overlay
- **Label:** "COMO FAZEMOS" Section Label
- **Headline:** "O nome é o método." Inter 700, `--text-display-m`
- **Framework Block:** Card com border `--color-border`, `--radius-xl`
  - 5 letter blocks (64px square each, `--color-surface`, `--radius-m`, text Inter 800 `--text-display-s`)
  - Expansion text: JetBrains Mono, `--text-label-m`
  - Body text: Inter 400, `--text-body-m`
  - NPM badge: JetBrains Mono, `--text-label-s`, border `--color-border-subtle`
- **Animação:** Letters stagger `data-animate="scale-up"` (100ms), text `data-animate="fade-up"`

---

#### LP-S5: Resultados / Métricas
**Ref:** Ruul (stats grid) + PurposeTalent (counter animation)

```
┌─────────────────────────────────────────────────────────────────┐
│                      RESULTADOS                                 │
│       Ninguém compra agentes de IA. Compram resultados.         │
│                                                                 │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐  │
│  │   60-80%   │ │    3-5x    │ │   50-70%   │ │  Minutos   │  │
│  │  Redução   │ │    ROI     │ │  Redução   │ │  Insights  │  │
│  │  de tempo  │ │ 1º ano     │ │ custo/tkt  │ │  não dias  │  │
│  └────────────┘ └────────────┘ └────────────┘ └────────────┘  │
│                                                                 │
│       Resultados reais de agentes reais. Payback 2-6 meses.    │
└─────────────────────────────────────────────────────────────────┘
```

- **Layout:** Grid 4 colunas (2 cols tablet, 1 col mobile), gap `--space-m`
- **Stat Card:** `--color-surface`, border `--color-border-subtle`, `--radius-l`, padding `--space-l`
  - Number: Inter 800, `--text-display-xl`, `--color-accent`, `data-counter`
  - Label: Inter 600, `--text-body-m`, `--color-text`
  - Context: JetBrains Mono, `--text-label-s`, `--color-text-muted`
- **Animação:** Counter animation 1.5s, cards `data-stagger` (100ms)

---

#### LP-S6: Princípios
**Ref:** PurposeTalent (3×2 grid) + Rootly (values)

```
┌─────────────────────────────────────────────────────────────────┐
│                  NO QUE ACREDITAMOS                             │
│                                                                 │
│  ┌───────────────────┐  ┌───────────────────┐  ┌─────────────┐│
│  │ AI-Native, não    │  │ Especialização    │  │ Parceiro,   ││
│  │ AI-Enabled        │  │ com Profundidade  │  │ não Fornec. ││
│  └───────────────────┘  └───────────────────┘  └─────────────┘│
│  ┌───────────────────┐  ┌───────────────────┐  ┌─────────────┐│
│  │ Ousadia com       │  │ Resultado antes   │  │ Loop        ││
│  │ Responsabilidade  │  │ de Tecnologia     │  │ Fechado     ││
│  └───────────────────┘  └───────────────────┘  └─────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

- **Layout:** Grid 3 colunas × 2 rows, gap `--space-m`
- **Card:** `--color-surface`, border `--color-border-subtle`, `--radius-l`, padding `--space-l`
  - Title: Inter 600, `--text-display-s`
  - Body: Inter 400, `--text-body-s`, `--color-text-secondary`
- **Animação:** `data-stagger` (100ms entre cards)

---

#### LP-S7: Academy
**Ref:** Rootly (badge + cards) + Habito (tab toggle)

```
┌─────────────────────────────────────────────────────────────────┐
│  ╔═══════════════════════════════════════════════════════╗      │
│  ║  [ESPECIALISTAS EM CLAUDE]     ORBTI ACADEMY          ║      │
│  ║                                                       ║      │
│  ║  Seu time tem acesso à IA. Mas sabe usar de verdade?  ║      │
│  ║                                                       ║      │
│  ║  ┌──────────────┐  ┌──────────────┐                   ║      │
│  ║  │ Estratégico  │  │ Operacional  │                   ║      │
│  ║  │ Claude para  │  │ Claude para  │                   ║      │
│  ║  │ líderes      │  │ times        │                   ║      │
│  ║  │ C-level VPs  │  │ Analistas    │                   ║      │
│  ║  └──────────────┘  └──────────────┘                   ║      │
│  ║                                                       ║      │
│  ║  Workshops · Consultoria · Programas Contínuos        ║      │
│  ║  [Conhecer a Academy →]                               ║      │
│  ╚═══════════════════════════════════════════════════════╝      │
└─────────────────────────────────────────────────────────────────┘
```

- **Layout:** Full-width dark bar (`--color-surface-deep`), inner 2-col grid
- **Badge:** Pill "ESPECIALISTAS EM CLAUDE" (`--color-coral-bg`, JetBrains Mono)
- **Headline:** Inter 700, `--text-display-l`
- **Cards (2):** Side by side, grid 2-col, same Card component
- **Footer text:** JetBrains Mono, `--text-label-m`
- **CTA:** Primary button "Conhecer a Academy →"

---

#### LP-S8: Social Proof
**Ref:** Rootly (stack cards) — placeholder

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│     "A ORBTI não entregou um bot. Entregou um agente que        │
│      entende nosso negócio melhor do que a maioria dos          │
│      nossos analistas juniors."                                 │
│                                                                 │
│     — Head de Operações, Empresa de Tecnologia                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

- **Layout:** Centrado, max-width `--container-narrow`
- **Quote:** Inter 300, `--text-display-s`, italic, `--color-text`
- **Attribution:** JetBrains Mono, `--text-label-m`, `--color-text-muted`
- **Decorative:** Large `"` quotes em `--color-accent` opacity 0.2
- **Animação:** `data-animate="fade-up"`
- **Futuro:** Expandir para carousel quando tiver depoimentos reais

---

#### LP-S9: CTA Final
**Ref:** Anthropic (Mars CTA expand) + Sandbar (minimal)

```
┌─────────────────────────────────────────────────────────────────┐
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  [Background: astronaut-sunrise.png com overlay dark]     │  │
│  │                                                           │  │
│  │            Pronto para repensar?                          │  │
│  │                                                           │  │
│  │    Vamos entender seu negócio antes de falar de           │  │
│  │    tecnologia. 30 min. Sem compromisso.                   │  │
│  │                                                           │  │
│  │    [Agendar demonstração →]  [Falar no WhatsApp]          │  │
│  │                                                           │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

- **Layout:** Centrado, full-width background image
- **Background:** `cta/04-cta-astronaut-sunrise.png` com `--gradient-overlay-bottom` + `--gradient-overlay-top`
- **Container:** `--radius-2xl` (20px), overflow hidden
- **Headline:** Inter 700, `--text-display-l`
- **Body:** Inter 400, `--text-body-l`, `--color-text-secondary`
- **CTAs:** Primary + Secondary, gap `--space-s`
- **Padding:** `--space-3xl` top/bottom (96-144px)
- **Animação:** Background `data-animate="scale-up"`, text `data-animate="fade-up"`

---

#### LP-S10: Footer
- **Componente:** Footer global (seção 3.2)

---

### PÁGINA 2: SOBRE

| Seção | Tipo | Conteúdo |
|-------|------|----------|
| S1 | Hero | "A inteligência que faltava." + image `hero/02-hero-exploracao-marte.png` |
| S2 | Mission | Statement: "Construímos agentes de IA que realmente funcionam em produção." |
| S3 | Team | Image `about/03-about-team-astronauts.png` + bio fundador |
| S4 | Values | Grid 3×2 dos princípios (reutiliza LP-S6) |
| S5 | Timeline | Marcos da empresa (2024→2026) |
| S6 | CTA | Reutiliza LP-S9 |

---

### PÁGINA 3-5: SERVIÇOS (Core / Pulse / Horizon)

Estrutura idêntica para as 3 páginas, variando conteúdo:

| Seção | Tipo | Descrição |
|-------|------|-----------|
| S1 | Hero | Headline do serviço + ícone product lockup + background específico |
| S2 | Problem | "O problema que resolvemos" — provocação centrada |
| S3 | Feature Tabs | **Tab Auto-Rotate** (Rootly pattern) com 4 features do serviço |
| S4 | How It Works | Process 4-step (ORBTI framework aplicado ao serviço) |
| S5 | Results | Stats grid específicos do serviço (counter animation) |
| S6 | Use Cases | Grid de 3 cases/cenários de uso |
| S7 | Testimonial | Quote placeholder (ou real quando disponível) |
| S8 | CTA | "Pronto para..." + dual CTA |

**Imagens por página:**
- **Core:** `produtos/02-features-rover-precision.png`, `produtos/03-operacional-rover.png`
- **Pulse:** `produtos/05-humana-capacete-reflexo.png`, `produtos/06-humana-capacete-02.png`
- **Horizon:** `produtos/07-horizon-observatorio.png`, `produtos/09-horizon-orbital.png`

---

### PÁGINA 6: ACADEMY

| Seção | Tipo | Descrição |
|-------|------|-----------|
| S1 | Hero | "Seu time tem acesso à IA. Mas sabe usar de verdade?" + badge "Especialistas em Claude" |
| S2 | Why | "Por que treinar" — provocação |
| S3 | Programs | 2 cards (Estratégico + Operacional) em grid 2-col |
| S4 | What You Learn | Tab toggle (Habito pattern) entre Estratégico/Operacional |
| S5 | Format | Process 3-step (Workshop → Consultoria → Programa Contínuo) |
| S6 | Testimonial | Quote placeholder |
| S7 | CTA | "Conhecer a Academy →" |

---

### PÁGINA 7: FRAMEWORK

| Seção | Tipo | Descrição |
|-------|------|-----------|
| S1 | Hero | "O nome é o método." com ORBTI letter blocks animados |
| S2 | Each Letter | 5 seções (O, R, B, I, T) com explicação detalhada, alternating layout |
| S3 | Open Source | NPM badge + GitHub link + "MIT License" |
| S4 | How to Use | Code snippet + process steps |
| S5 | CTA | Link to GitHub + "Agendar demonstração" |

---

### PÁGINA 8: BLOG (Placeholder)

| Seção | Tipo | Descrição |
|-------|------|-----------|
| S1 | Header | "Blog" + filter tabs (All, Core, Pulse, Horizon, Academy) |
| S2 | Grid | 3-col grid de post cards (thumbnail + title + date + category + read time) |
| S3 | Newsletter | Email capture "Receba insights sobre IA" |

---

### PÁGINA 9: CONTATO

| Seção | Tipo | Descrição |
|-------|------|-----------|
| S1 | Hero | "Vamos conversar." centrado |
| S2 | Form | Contact form (Nome + Email + Empresa + Mensagem + Submit) |
| S3 | Alternatives | WhatsApp link + Email direto + Calendly embed |
| S4 | FAQ | 5 perguntas frequentes em accordion |

---

## 7. Responsividade

### Breakpoints (via container queries, não media queries)

| Threshold | Width | Adaptações |
|-----------|-------|-----------|
| **Mobile** | < 480px | 1 coluna, nav hamburger, display-xxl reduz, CTA stack vertical |
| **Tablet** | 480-768px | 2 colunas, cards empilham 2×N |
| **Desktop** | 768-1280px | 3-4 colunas, layout completo |
| **Wide** | 1280px+ | Max-width container, espaçamento expande |

### Regras de adaptação
- **Grid 3-col → 1-col** mobile (cards empilham)
- **Grid 4-col → 2-col** tablet, **1-col** mobile
- **Hero height:** 90vh desktop, auto mobile (min-height 80vh)
- **Display-xxl:** `clamp(3rem, 5.5rem)` — reduz naturalmente
- **Section padding:** `clamp(4rem, 6rem)` — comprime naturalmente
- **Nav:** Hamburger abaixo de 768px

---

## 8. Performance

- **Imagens:** Lazy loading nativo (`loading="lazy"`) exceto hero
- **Fonts:** `font-display: swap` para Inter e JetBrains Mono
- **GSAP:** Carregar ScrollTrigger e SplitText via CDN com defer
- **Lenis:** Carregar após DOMContentLoaded
- **CSS:** Single `main.css` que importa todos os token files
- **Reduced motion:** Todas as animações respeitam `prefers-reduced-motion`
- **Progressive enhancement:** Site funcional sem JS (conteúdo visível, links funcionam)

---

## 9. SEO & Meta

```html
<title>ORBTI — Agentes de IA que Redefinem Operações</title>
<meta name="description" content="Agentes de IA AI-native para operações, experiência do cliente e inteligência estratégica. Framework proprietário. Resultados reais.">
<meta property="og:image" content="social/01-astronaut-hand-reaching.png">
<meta property="og:type" content="website">
<link rel="canonical" href="https://orbti.com.br">
```

- **Structured data:** Organization (JSON-LD)
- **Sitemap:** XML gerado
- **Robots:** Allow all
- **Language:** pt-BR

---

## 10. Acessibilidade

- **WCAG 2.1 AA** target
- **Focus visible:** Ring `--color-focus-ring` com offset 3px
- **Skip to content:** Link hidden até focus
- **ARIA labels:** Em todos os buttons, nav, forms, carousels
- **Contrast:** Todos os textos ≥ 4.5:1 contra background
- **Keyboard:** Tab navigation completa, Escape fecha modals/menus
- **Screen reader:** `sr-only` class para labels adicionais
- **Reduced motion:** Respeitado em todas as animações

---

*PRD completo para implementação do site ORBTI. Cada seção referencia padrões específicos dos 10 sites de referência, tokens exatos do design system, e assets disponíveis.*
