# ORBTI — Design Tokens do Site
**v1.0 — Março 2026**
**Fonte:** Onepage da Marca + Guia de Marca + Research de Design Systems

---

## 1. Cores

### 1.1 Paleta Primária — Vibrant Coral + Terracotta

```css
:root {
  /* ═══ BRAND COLORS ═══ */
  --color-coral-sunset:       #E8704B;   /* Primária — CTAs, destaques, energia */
  --color-terracotta:         #B85C3A;   /* Secundária — links, hover, profundidade */
  --color-terracotta-light:   #D47A56;   /* Variante clara — hover states */
  --color-coral-light:        #F08B63;   /* Variante suave — backgrounds de destaque */

  /* ═══ DARK THEME (DEFAULT) — Near-Black ═══ */
  --color-bg-dark:            #0A0808;   /* Near-black — background principal (seções, body) */
  --color-surface-dark:       #0E0909;   /* Surface — cards, elementos elevados */
  --color-surface-deep-dark:  #120B0B;   /* Surface deep — máx. avermelhado permitido em fundos */
  --color-ink-dark:           #2D1E1E;   /* Ink — bordas fortes (warm/reddish) */
  --color-ink-soft-dark:      #3A2525;   /* Bordas e separadores */
  --color-ink-muted-dark:     #DDD4CE;   /* Texto muted */
  --color-ink-light-dark:     #9E5A5A;   /* Texto terciário (reddish faint) */
  --color-text-primary-dark:  #FDF5F1;   /* Texto principal em dark */
  --color-text-secondary-dark:#EDE4DC;   /* Texto secundário em dark */

  /* ═══ LIGHT THEME (ALTERNATIVO) ═══ */
  --color-bg-light:           #FDF5F1;   /* Red Light — background principal */
  --color-bg-warm:            #F5EDE6;   /* Background warm alternativo */
  --color-surface-light:      #EDE4DC;   /* Surface elevada */
  --color-surface-deep-light: #E5DAD0;   /* Surface mais elevada */
  --color-border-light:       #DDD0C5;   /* Bordas */
  --color-border-subtle-light:#EBE2DA;   /* Bordas sutis */
  --color-text-primary-light: #1E0505;   /* Red Black — texto principal em light */
  --color-text-secondary-light:#4A0E0E;  /* Red Ink — texto secundário */
  --color-text-muted-light:   #8B3A3A;   /* Texto muted */
  --color-text-light-light:   #B85C5C;   /* Texto terciário */

  /* ═══ SEMANTIC / FUNCIONAIS ═══ */
  --color-accent:             var(--color-coral-sunset);
  --color-accent-hover:       var(--color-terracotta-light);
  --color-accent-active:      var(--color-terracotta);
  --color-link:               var(--color-terracotta);
  --color-link-hover:         var(--color-coral-sunset);
  --color-success:            #4A7A5B;   /* Verde muted (não vibrante) */
  --color-error:              #C04040;   /* Vermelho erro */
  --color-warning:            #C08840;   /* Amber muted */

  /* ═══ ALPHA / OVERLAYS ═══ */
  --color-overlay:            rgba(10, 8, 8, 0.85);
  --color-overlay-light:      rgba(10, 8, 8, 0.50);
  --color-coral-bg:           rgba(232, 112, 75, 0.08);
  --color-coral-bg-hover:     rgba(232, 112, 75, 0.14);
  --color-coral-bg-active:    rgba(232, 112, 75, 0.20);
  --color-terracotta-bg:      rgba(184, 92, 58, 0.08);
  --color-text-selection:     rgba(232, 112, 75, 0.35);
  --color-scrollbar-thumb:    rgba(253, 245, 241, 0.3);
  --color-scrollbar-track:    rgba(10, 8, 8, 0.5);
  --color-focus-ring:         rgba(232, 112, 75, 0.5);
}
```

### 1.2 Tema Padrão: Dark Mode
O site da ORBTI usa dark mode como padrão. Light mode é reservado para contextos específicos (impressos, documentação). O dark transmite a personalidade tech-forward, ousada e premium da marca.

**Regra de fundos:** O preto neutro `#0A0808` é o fundo principal (body, hero, seções). O máximo de tom avermelhado permitido em backgrounds de seção é `#120B0B` (usado em `section-deep`). Cards e surfaces usam `#0E0909`. Nunca usar vermelho mais forte que `#120B0B` em fundos — fica enjoativo.

### 1.3 Gradientes

```css
:root {
  --gradient-hero:            linear-gradient(135deg, #0A0808 0%, #120B0B 40%, #1A1515 100%);
  --gradient-accent:          linear-gradient(135deg, #E8704B 0%, #B85C3A 100%);
  --gradient-glow:            radial-gradient(circle, rgba(232, 112, 75, 0.15) 0%, transparent 70%);
  --gradient-surface:         linear-gradient(180deg, #0E0909 0%, #0A0808 100%);
  --gradient-overlay-bottom:  linear-gradient(180deg, transparent 0%, rgba(10, 8, 8, 0.85) 100%);
  --gradient-overlay-top:     linear-gradient(0deg, transparent 0%, rgba(10, 8, 8, 0.6) 100%);
}
```

---

## 2. Tipografia

### 2.1 Famílias

```css
:root {
  --font-sans:  'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono:  'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace;
}
```

- **Inter** (300–900): Headlines, corpo, interface, navegação
- **JetBrains Mono** (400–700): Código, dados, labels técnicos, framework, tags

### 2.2 Escala Tipográfica — Sistema Fluid com clamp()

Zero breakpoints tradicionais. Todas as escalas são responsivas via `clamp()`.

```css
:root {
  /* ═══ DISPLAY (compact scale) ═══ */
  --text-display-xxl:   clamp(2.5rem, 2rem + 2.1vw, 4.5rem);          /* Hero principal */
  --text-display-xl:    clamp(2rem, 1.65rem + 1.5vw, 3.25rem);        /* Hero secundário */
  --text-display-l:     clamp(1.625rem, 1.4rem + 0.95vw, 2.375rem);   /* Section headlines */
  --text-display-m:     clamp(1.375rem, 1.3rem + 0.327vw, 1.75rem);   /* Sub-headlines */
  --text-display-s:     clamp(1.125rem, 1.06rem + 0.27vw, 1.3rem);    /* Card titles */

  /* ═══ BODY (compact scale) ═══ */
  --text-body-xl:       clamp(1.125rem, 1.06rem + 0.27vw, 1.3rem);    /* Lead paragraphs */
  --text-body-l:        clamp(1rem, 0.97rem + 0.13vw, 1.1rem);        /* Corpo principal */
  --text-body-m:        0.9375rem;                                      /* Corpo padrão (15px) */
  --text-body-s:        0.8125rem;                                      /* Captions, metadata */
  --text-body-xs:       0.6875rem;                                      /* Fine print */

  /* ═══ LABELS / MONO ═══ */
  --text-label-l:       0.875rem;   /* Labels grandes */
  --text-label-m:       0.75rem;    /* Labels padrão */
  --text-label-s:       0.625rem;   /* Micro labels */
  --text-mono:          clamp(0.8rem, 0.531rem + 1.469vw, 1rem);      /* Código inline */

  /* ═══ LINE HEIGHTS ═══ */
  --leading-display:    1.1;    /* Headlines */
  --leading-heading:    1.25;   /* Sub-headlines */
  --leading-body:       1.65;   /* Corpo de texto */
  --leading-tight:      1.3;    /* Cards e listas */
  --leading-mono:       1.5;    /* Código */

  /* ═══ LETTER SPACING ═══ */
  --tracking-display:   -0.04em;  /* Headlines grandes */
  --tracking-heading:   -0.02em;  /* Sub-headlines */
  --tracking-body:      0;        /* Corpo */
  --tracking-label:     0.12em;   /* Labels uppercase */
  --tracking-mono:      0.02em;   /* Código */
  --tracking-wide:      0.3em;    /* Section labels, breadcrumbs */

  /* ═══ FONT WEIGHTS ═══ */
  --weight-light:       300;
  --weight-regular:     400;
  --weight-medium:      500;
  --weight-semibold:    600;
  --weight-bold:        700;
  --weight-extrabold:   800;
  --weight-black:       900;
}
```

### 2.3 Regras de Uso

| Contexto | Família | Peso | Tracking | Exemplo |
|----------|---------|------|----------|---------|
| Hero wordmark | Inter | 900 (Black) | -0.04em | "ORBTI" |
| Hero subtitle | Inter | 300 (Light) | 0 | Descrições longas |
| Section headline | Inter | 700 (Bold) | -0.02em | "O núcleo que mantém tudo girando" |
| Body text | Inter | 400 (Regular) | 0 | Parágrafos |
| Emphasis | Inter | 600 (Semibold) | 0 | Palavras-chave no corpo |
| Section label | JetBrains Mono | 700 | 0.3em uppercase | "O QUE FAZEMOS" |
| Code/Data | JetBrains Mono | 400 | 0.02em | `npx orbti-framework` |
| Tags/Pills | JetBrains Mono | 500 | 0.05em | "AI-Native", "v1.0.3" |
| CTAs | Inter | 600 (Semibold) | 0.02em | "Agendar demonstração" |

---

## 3. Espaçamento

### 3.1 Escala de Espaçamento — Fluid

```css
:root {
  --space-4xs:    clamp(0.125rem, 0.1rem + 0.1vw, 0.25rem);    /* 2-4px */
  --space-3xs:    clamp(0.25rem, 0.2rem + 0.2vw, 0.5rem);      /* 4-8px */
  --space-2xs:    clamp(0.5rem, 0.4rem + 0.4vw, 0.75rem);      /* 8-12px */
  --space-xs:     clamp(0.75rem, 0.65rem + 0.4vw, 1rem);       /* 12-16px */
  --space-s:      clamp(1rem, 0.9rem + 0.4vw, 1.25rem);        /* 16-20px */
  --space-m:      clamp(1.5rem, 1.3rem + 0.8vw, 2rem);         /* 24-32px */
  --space-l:      clamp(2rem, 1.6rem + 1.6vw, 3rem);           /* 32-48px */
  --space-xl:     clamp(3rem, 2.4rem + 2.4vw, 4.5rem);         /* 48-72px */
  --space-2xl:    clamp(4rem, 3.2rem + 3.2vw, 6rem);           /* 64-96px */
  --space-3xl:    clamp(6rem, 4.8rem + 4.8vw, 9rem);           /* 96-144px */

  /* ═══ SECTION PADDING ═══ */
  --section-padding-y:  var(--space-2xl);
  --section-padding-x:  clamp(1.5rem, 1rem + 2vw, 3rem);

  /* ═══ SITE MARGINS ═══ */
  --site-margin:        clamp(1.5rem, 1.082rem + 3.918vw, 5rem);
  --site-max-width:     1280px;
  --site-content-width:  calc(min(var(--site-max-width), 100vw) - var(--site-margin) * 2);
}
```

---

## 4. Grid / Layout

```css
:root {
  /* ═══ GRID ═══ */
  --grid-columns:       12;
  --grid-gap:           clamp(1rem, 0.8rem + 0.8vw, 1.5rem);
  --grid-main:          repeat(12, minmax(0, 1fr));

  /* ═══ CONTAINER ═══ */
  --container-max:      1280px;
  --container-narrow:   720px;   /* Para textos longos */
  --container-wide:     1440px;  /* Para seções full-bleed */

  /* ═══ BREAKPOINTS (referência, usar clamp preferencialmente) ═══ */
  /* --bp-mobile:  480px   */
  /* --bp-tablet:  768px   */
  /* --bp-desktop: 1024px  */
  /* --bp-wide:    1440px  */
}
```

---

## 5. Border Radius

```css
:root {
  --radius-xs:     4px;     /* Badges, tags */
  --radius-s:      6px;     /* Botões pequenos, inputs */
  --radius-m:      8px;     /* Cards menores */
  --radius-l:      12px;    /* Cards padrão */
  --radius-xl:     14px;    /* Cards grandes, modais */
  --radius-2xl:    20px;    /* Containers hero */
  --radius-pill:   100px;   /* Pills, keywords */
  --radius-full:   50%;     /* Círculos (dots, avatars) */
}
```

---

## 6. Sombras

```css
:root {
  /* Dark theme — sombras near-black */
  --shadow-xs:     0 1px 2px rgba(0, 0, 0, 0.4);
  --shadow-s:      0 2px 4px rgba(0, 0, 0, 0.35);
  --shadow-m:      0 4px 12px rgba(0, 0, 0, 0.4);
  --shadow-l:      0 8px 24px rgba(0, 0, 0, 0.45);
  --shadow-xl:     0 16px 48px rgba(0, 0, 0, 0.5);

  /* Glow effect (para CTAs e destaques) */
  --shadow-glow:   0 0 40px rgba(232, 112, 75, 0.18);
  --shadow-glow-intense: 0 0 60px rgba(232, 112, 75, 0.30);
  --shadow-glow-subtle:  0 0 20px rgba(232, 112, 75, 0.10);
}
```

---

## 7. Transições e Easing

```css
:root {
  /* ═══ DURAÇÕES ═══ */
  --duration-fast:      150ms;
  --duration-base:      250ms;
  --duration-slow:      400ms;
  --duration-slower:    600ms;
  --duration-animation: 800ms;

  /* ═══ EASING CURVES ═══ */
  --ease-default:       cubic-bezier(0.25, 0.1, 0.25, 1);
  --ease-in:            cubic-bezier(0.55, 0, 1, 0.45);
  --ease-out:           cubic-bezier(0, 0.55, 0.45, 1);
  --ease-in-out:        cubic-bezier(0.65, 0, 0.35, 1);
  --ease-snappy:        cubic-bezier(0.16, 1, 0.3, 1);    /* Para reveals de texto */
  --ease-spring:        cubic-bezier(0.34, 1.56, 0.64, 1); /* Para micro-interações */

  /* ═══ TRANSIÇÕES COMPOSTAS ═══ */
  --transition-color:   color var(--duration-base) var(--ease-default);
  --transition-bg:      background-color var(--duration-base) var(--ease-default);
  --transition-transform: transform var(--duration-slow) var(--ease-out);
  --transition-opacity: opacity var(--duration-slow) var(--ease-default);
  --transition-all:     all var(--duration-base) var(--ease-default);
}
```

---

## 8. Z-Index

```css
:root {
  --z-base:        0;
  --z-dropdown:    100;
  --z-sticky:      200;
  --z-nav:         300;
  --z-overlay:     400;
  --z-modal:       500;
  --z-toast:       600;
  --z-tooltip:     700;
}
```

---

## 9. Navegação

```css
:root {
  --nav-height:          4.25rem;    /* 68px */
  --nav-banner-height:   2.75rem;    /* 44px — para banners promocionais */
}
```

---

## 10. Botões

```css
/* Tamanhos */
:root {
  --btn-height-s:     2rem;       /* 32px */
  --btn-height-m:     2.5rem;     /* 40px */
  --btn-height-l:     3rem;       /* 48px */
  --btn-height-xl:    3.5rem;     /* 56px */

  --btn-padding-x-s:  0.75rem;
  --btn-padding-x-m:  1.25rem;
  --btn-padding-x-l:  1.75rem;
  --btn-padding-x-xl: 2.25rem;

  --btn-font-s:       0.8125rem;  /* 13px */
  --btn-font-m:       0.875rem;   /* 14px */
  --btn-font-l:       1rem;       /* 16px */
}
```

---

*Design tokens da ORBTI. Documento vivo — atualizar conforme o site evolui.*
*Baseado em: Onepage da Marca v2.0, Guia de Marca, Research de Design Systems (Anthropic, Tesoro, Rootly).*
