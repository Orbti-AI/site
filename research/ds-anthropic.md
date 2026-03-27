# Design System Analysis: Anthropic
**URL:** https://anthropic.com
**Tendencia representada:** Sistema visual ilustrativo completo
**Data:** 16 de marco de 2026

---

## 1. Paleta de Cores

**Cores Primarias:**
- Dark slate: `#131314` (foreground principal)
- Accent orange: `#d97757` (heroes, CTAs)
- Selection highlight: `rgba(204,120,92,.5)` (laranja queimado quente)

**Sistema de Temas (CSS Variables):**
- `--_theme---background`: background principal
- `--_theme---text`: texto principal
- `--_theme---foreground-primary`: texto/foreground escuro
- `--_theme---heroes-accent`: accent laranja para CTAs

**Funcionais:**
- Overlays transparentes: `color-mix(in srgb, var(--swatch--slate-dark) 80%, transparent)`
- Scrollbar: `rgba(250, 249, 240, 0.3)` (creme, sutil)

---

## 2. Tipografia

**Sistema Responsivo com Clamp (sem breakpoints tradicionais):**
- Display XXL: `clamp(3rem, 2.388rem + 2.612vw, 5rem)`
- Display XL: `clamp(2.5rem, 2.041rem + 1.959vw, 4rem)`
- Display L: `clamp(2rem, 1.694rem + 1.306vw, 3rem)`
- Display M: `clamp(1.75rem, 1.673rem + 0.327vw, 2rem)`
- Display S: `clamp(1.25rem, 1.173rem + 0.327vw, 1.5rem)`
- Display XS: `clamp(1.125rem, 1.087rem + 0.163vw, 1.25rem)`
- Paragraph M: `clamp(1.125rem, 1.087rem + 0.163vw, 1.25rem)`
- Monospace: `clamp(0.875rem, 0.531rem + 1.469vw, 2rem)`

**Detalhes:**
- Line-height trimming via `::before`/`::after`
- Text underline offset: `0.2em`, thickness: `0.06em`

---

## 3. Layout / Grid

**Container:**
```
--site--max-width: min(var(--site--width), 100vw)
--container--main: calc(--site--max-width - --site--margin x 2)
--site--margin: clamp(2rem, 1.082rem + 3.918vw, 5rem)
```

**Grid 12 Colunas:**
- `--grid-main: repeat(12, minmax(0, 1fr))`
- Column widths: `--column-width--1` ate `--column-width--12`
- Breakout patterns para secoes full-width

**Breakpoints:**
- Mobile: `width < 56em`
- Desktop: `@container (min-width: 56em)`

**Espacamento:** 60+ CSS custom properties com clamp, todos responsivos sem breakpoints tradicionais

---

## 4. Animacoes

**Scroll (GSAP + ScrollTrigger):**
- Mars CTA: background expande de largura restrita para 100%
- Elemento planeta: fade in + translate Y
- Subtitle/button: stagger fade-in com 10% Y offset
- Scrub: `0.8` para animacao suave vinculada ao scroll
- Easing: `power2.out`, `power2.inOut`

**Texto (Word-by-word):**
- Translate Y `24px` com delays staggerados 100-500ms
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (desaceleracao snappy)
- Duracao: `800ms`
- Respeita `prefers-reduced-motion: reduce`

**Texto Rotativo:**
- Intervalo de 3s com transicoes de 500ms
- Entrada/saida: translate Y ±16px
- Gerenciado via atributo `data-rotate`

**Hover:**
- Card images: `scale(1.05)` com `0.2s ease`
- Marquee logos: pausa no hover
- Slider dots: mudanca de opacidade

**Menu:**
- Mobile: keyframes `menuOpen`/`menuClose` com clip-path polygon
- Duracao: 400ms
- Hamburger: rotate 45° + translate

---

## 5. Componentes UI

**Navegacao:**
- Altura fixa: `--nav--height: 4.25rem`
- Banner: `--nav--banner-height: 2.75rem`
- Dropdown com grid-template-rows animado
- Seta de banner rotaciona `-45deg` para links externos

**Botoes:**
- Reset completo de estilo
- Focus: outline com offset customizado
- CTA usa accent laranja `#d97757`

**Cards:**
- Hover: imagem scale 1.05
- Slider: dots 12px x 12px com 6px margem

**Modal:**
- Fade-in: `400ms ease-out`
- Backdrop: `color-mix(srgb, slate-dark 80%, transparent)`

**Terminal/Code Block:**
- Scrollbar thin (6px), thumb creme com 3px border-radius

---

## 6. Estilo Grafico

**Lottie Animations:**
- Elementos `data-lottie` carregam SVG animations
- Segmentos: intro (play once) + loop (continuo)
- Color swap dinamico: preto `#131314` → CSS variable, laranja `#d97757` → CSS variable
- Respeita reduced-motion (estatico no primeiro frame)

**Imagens:**
- Max-width 100% com `object-fit: cover`
- Lazy loading nativo
- Selection transparente

**Asset Hero:**
- "Four Hundred Meters on Mars" com imagem mascarada (webp)
- ~1200x800px, scaling responsivo via clamp

---

## 7. Identidade Visual

**Tom:** Profissional, forward-thinking, safety-conscious
**Mensagem:** "AI research and products that put safety at the frontier"
**Transparencia:** "Core views on AI safety", "Claude's Constitution"

**Linguagem Visual:**
- Estetica limpa e minimalista com accent laranja
- Dark mode default (slate `#131314`)
- Whitespace generoso
- Animacoes suaves e intencionais (nunca bruscas)
- Foco em hierarquia de conteudo sobre decoracao

---

## 8. Elementos Proprietarios

1. **Arquitetura de animacao GSAP customizada** — Orquestracao ScrollTrigger para Mars CTA
2. **Animacao word-by-word** com gerador de delay randomizado (100-500ms)
3. **Sistema de color-swapping Lottie** que substitui RGB hardcoded por CSS theme variables
4. **Custom Web Component `<custom-video-player>`** — Estende HTMLElement com abstracao YouTube
5. **Design Token System** — 60+ CSS custom properties responsivos (todos com clamp)
6. **Acessibilidade** — Focus-visible, screen-reader-only text, ARIA labels

---

## 9. Blueprint de Seções (Topo → Rodapé)

### S1 — Navigation Bar
- **Tipo:** Header fixo, altura 4.25rem (68px)
- **Layout:** Flex horizontal — logo (esquerda) · links primários (centro) · CTA "Try Claude" (direita)
- **Links:** Research, Economic Futures, Commitments, Learn, News
- **Dropdowns:** Grid-template-rows animado (0fr → 1fr) com seta rotacionando -180°
- **Mobile:** Hamburger com linhas rotacionando ±45° + opacity fade
- **Background:** Transparente → blur on scroll
- **Componentes:** Language selector (EN), login/auth

### S2 — Hero: Globe Visualization
- **Tipo:** Full-viewport interativo (100vh)
- **Layout:** Centrado, canvas SVG 1400×1000px
- **Background:** `#e8e6dc` (cream claro)
- **Headline:** "What 81,000 people want from AI"
- **Subtitle:** "The largest study ever done on AI..."
- **CTA:** "Read more" button
- **Componentes:** Globo SVG rotativo com graticule grid (5° spacing, alpha 0.18), dots coloridos por sentimento (verde/positivo, azul/neutro), painel de quote overlay (520px, 65% viewport height), step dot indicators (7 dots), skip button, legend
- **Animações:** Auto-rotação visitando 10 países (7s dwell), typewriter effect (15ms/caractere), crossfade entre steps, fade-in scroll-triggered no título
- **Padrão ORBTI:** Hero interativo com SVG/Canvas > imagem estática

### S3 — Latest Releases
- **Tipo:** Grid de notícias/blog
- **Layout:** 3 colunas responsivas (1 col mobile, 3 col desktop)
- **Background:** Branco/tema default
- **Spacing:** `--site--margin` clamp(2rem, 1.08vw + 3.92vw, 5rem)
- **Card structure:** Headline (bold display) + data + badge de categoria + CTA "Read the post"
- **Animações:** Fade-in on scroll (opacity 0→1, translateY 10%→0%)
- **Hover:** Subtle scale/shadow no card

### S4 — Mission Statement
- **Tipo:** Value proposition centralizada
- **Layout:** Single column, texto centrado
- **Background:** Branco
- **Headline:** "At Anthropic, we build AI to serve humanity's long-term well-being."
- **Subtext:** Link para statement completo
- **Padrão ORBTI:** Bloco de provocação — texto grande centralizado sem distrações

### S5 — Core Values Grid
- **Tipo:** Grid de 4 cards de feature
- **Layout:** Flex grid responsivo (1-2-3-4 colunas)
- **Cards (4):** Ícone + título + label de categoria + seta de link
- **Conteúdo:** "Core views on AI safety" · "Responsible Scaling Policy" · "Academy" · "Economic Index"
- **Padrão ORBTI:** Cards de princípios/valores com ícone + título + CTA

### S6 — Footer
- **Tipo:** Multi-coluna com navegação completa
- **Layout:** 6 colunas flex (responsive para 1-2 cols mobile)
- **Background:** Dark (`#141413`)
- **Texto:** Cream claro
- **Colunas:** Products (11 links) · Models (3) · Solutions (11) · Claude Platform (8) · Resources (12) · Company (8)
- **Bottom bar:** Cookie Settings, Privacy/Terms, social (LinkedIn, X, YouTube), copyright dinâmico
- **Cookie Banner:** Modal com toggles (Necessary/Analytics/Marketing) + Save/Reject/Accept

---

## 9. Mapa de Seções (Section Blueprint)

### SEÇÃO 1 — NAVIGATION BAR
- **Tipo:** Fixed header, height 4.25rem (68px)
- **Layout:** Flex horizontal, logo left, nav links center, CTA right
- **Conteúdo:** Logo Anthropic · Research · Economic Futures · Commitments · Learn · News · "Try Claude" CTA · Language selector
- **Componentes:** Dropdowns com `grid-template-rows: 0fr → 1fr` transition, sub-menus aninhados (Commitments: Constitution, Transparency, RSP), mobile hamburger com rotate ±45°
- **Background:** Transparente, scroll muda opacidade
- **Animação:** Arrow rotation -180° no toggle, hamburger lines rotate + fade
- **Banner:** Top bar com altura `--nav--banner-height: 2.75rem`, seta rotaciona -45° para links externos

### SEÇÃO 2 — HERO (Globe Visualization)
- **Tipo:** Full-viewport, SVG interactive (1400×1000px canvas)
- **Layout:** Centrado, globe SVG com overlay de quote panel (520px width, 65% viewport height)
- **Conteúdo:** "What 81,000 people want from AI" · Subtitle · "Read more" CTA
- **Componentes:** Globe com graticule grid (5° spacing, alpha 0.18), dots coloridos por sentimento (verde/positivo, azul/neutro), quote panel com typewriter, step dots (7 navegáveis), skip button, dot legend
- **Background:** `#e8e6dc` (cream claro)
- **Animação GSAP:** Auto-rotating globe visita 10 países cyclically (7s dwell), typewriter effect (15ms/char), dots fade in/out por foco geográfico, quote crossfade entre steps, scroll-triggered fade-in no título
- **Padrão replicável:** Hero interativo com visualização de dados + narração step-by-step

### SEÇÃO 3 — LATEST RELEASES (News Grid)
- **Tipo:** Blog feed, 3-column responsive grid
- **Layout:** Grid 3 colunas (1 col mobile), espaçamento `--site--margin` clamp(2rem, 5rem)
- **Conteúdo:** 3 cards de notícias com headline bold, data + categoria badge, "Read the post" CTA
- **Componentes:** Card com headline (display weight), date badge, category label, CTA link
- **Background:** White/theme default
- **Animação:** Fade-in on scroll (opacity 0→1, translateY 10%→0%)
- **Hover:** Scale imagem 1→1.05
- **Padrão replicável:** Grid de conteúdo 3-col com cards de metadata

### SEÇÃO 4 — MISSION STATEMENT
- **Tipo:** Value proposition, texto centralizado
- **Layout:** Single column, centrado, max-width restrito
- **Conteúdo:** "At Anthropic, we build AI to serve humanity's long-term well-being." + link
- **Background:** White
- **Padrão replicável:** Bloco de provocação/missão com texto grande centralizado

### SEÇÃO 5 — CORE VALUES GRID
- **Tipo:** Feature cards, 4 colunas
- **Layout:** Flex grid responsivo (1-2-3-4 cols)
- **Conteúdo:** 4 cards — Core views on AI safety · RSP · Academy · Economic Index
- **Componentes:** Icon + título + category label + arrow link
- **Padrão replicável:** Grid de princípios/valores com ícone + label + CTA

### SEÇÃO 6 — FOOTER
- **Tipo:** Multi-column navigation footer
- **Layout:** 6 colunas flex (1-2 cols mobile)
- **Background:** Dark (#141413)
- **Conteúdo:** Products (11 links) · Models (3) · Solutions (11) · Claude Platform (8) · Resources (12) · Company (8)
- **Componentes:** Cookie Settings modal com toggles, Privacy/Terms links, social icons (LinkedIn, X, YouTube), copyright dinâmico
- **Padrão replicável:** Footer 6-col com categorias temáticas, cookie banner com opt-in granular

---

## Takeaway para ORBTI
- Design tokens com 60+ clamp variables e ZERO breakpoints tradicionais e o padrao ouro
- Lottie com color-swapping dinamico permite temas sem re-exportar assets
- Word-by-word text animation com delay randomizado cria sensacao organica
- Paleta slate + orange = identidade instantanea com apenas 2 cores
- Custom web components para video = controle total
