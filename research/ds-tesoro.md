# Design System Analysis: Tesoro XP
**URL:** https://tesoroxp.com
**Tendencia representada:** Sistema de cores completo
**Data:** 16 de marco de 2026

---

## 1. Paleta de Cores

**Cores Primarias (CSS Variables):**
- Green: `var(--swatch--green)`
- Gold: `var(--swatch--gold)`
- Coral: `var(--swatch--coral)`
- Dark: `var(--swatch--dark)`
- Light Base: `var(--swatch--light-base)`

**Gradiente Animado:**
- Linear 45° blend de green, gold, coral
- Loop animado de 5s

**Cores Semanticas:**
- Background: `var(--_theme---background)`
- Text: `var(--_theme---text)`
- Heading Accent: `var(--_theme---heading-accent)`
- Selection: variaveis customizadas
- Shadow: sistema dinamico baseado em RGB

---

## 2. Tipografia

**Sistema:**
- Familia herdada em todos os elementos (h1-h6, p, blockquote, label)
- Text transform via CSS variables
- Line height trimming com `::before`/`::after`
- Heading accent usa **gradient text animado**
- Split text por caractere para stagger animations
- Antialiasing: `-webkit-font-smoothing`

---

## 3. Layout / Grid

**Grid System:**
```
--grid-breakout: [full-start] minmax(0, 1fr) [content-start]
repeat(var(--site--column-count), minmax(0, var(--site--column-width)))
[content-end] minmax(0, 1fr) [full-end]
```

**Breakpoints:**
- Small: 30em (480px)
- Medium: 48em (768px)
- Large: 62em (992px)

**Container Queries:** `threshold-small`, `threshold-medium`, `threshold-large` para componentes responsivos

---

## 4. Animacoes

**Scroll-Triggered:**
- Hero com timeline pinned + **clip-path polygon morphing**
- Sistema de parallax com direcao configuravel (vertical/horizontal), scrub, start/end percentuais
- Gradiente animado: `0% → 50% → 100%` position shifts

**Stagger por Caractere:**
- Delay: 0.02s entre caracteres
- Direcao `from` configuravel (start/end)
- Usado em CTAs, hover states, reveals

**Hover:**
- Botao scale: 1 → 1.05 (0.6s expo.out)
- Icone: 100% translation + 180° rotacao (1s)
- Texto: transicao de cor com split character animation
- **Rotacao baseada em momentum** — calcula velocidade do mouse

**Transicao de Pagina:**
- 0.6s clip-path polygon reveal (expo.out)
- Logo fade: 0.2s opacity
- Modal: 0.3s fade + 0.75s slide (expo.out)

**Reduced Motion:** Todas as animacoes desativam com `prefers-reduced-motion: reduce`

---

## 5. Componentes UI

**Botoes:**
- `.button_main_wrap`: stagger text animation no hover
- `.button_arrow_wrap`: translacao de icone no hover
- Scale com toggle de visibilidade de icone
- Data attributes para interacao com cursor customizado

**Navegacao:**
- Desktop: submenu com hover animation (yPercent: 100 → 0)
- Mobile: nav com clip-path reveal
- **Text cursor dinamico** com posicionamento edge-aware
- Menu items fade in com timing staggerado

**Cards/Secoes:**
- Product cards com **clip-paths hexagono/quadrado** (variacoes merchant/studio/gamer)
- Imagens lifestyle: `inset: auto -14% 20% auto`

**Elementos Interativos:**
- Sistema de tooltip com cursor tracking
- Click handlers para modais com escape via teclado
- Canvas drag-enabled para interacoes de fisica

---

## 6. Estilo Grafico

**SVG Gems:** 5 icones de gemas coloridas (coral, green, teal, fuchsia, gold) usadas em canvas Matter.js

**Canvas de Fisica:**
- **Matter.js** — Simulacao de gravidade 2D com gemas interativas caindo
- Arrastaveis com colisao fisica real

**Imagens:**
- Lifestyle com clipping masks customizados
- Formato AVIF otimizado
- Composicoes em camadas com posicionamento absoluto

---

## 7. Identidade Visual

**Mensagem:** "Your brand. Their game. Everyone wins."
**Tom:** Forward-thinking, inclusivo, focado em gaming
**Personalidade:** Moderno, energetico, tech-savvy
**Proposta:** "Zero integration required" — simplicidade

**Linguagem Visual:**
- Gradientes animados = inovacao
- Clip-paths geometricos = formas distintivas
- Easing expo.out = sensacao premium
- Fisica interativa = playfulness

---

## 8. Elementos Proprietarios

1. **Sistema de cores completo com gradiente animado** — Green, gold, coral em blend de 45° com loop de 5s
2. **Clip-path polygon morphing** no hero — pinned scroll com transformacao de forma
3. **Matter.js physics canvas** — Gemas 2D interativas com gravidade e colisao real
4. **Momentum-based hover** com `InertiaPlugin` e calculos de velocidade
5. **Character-level stagger animations** — 0.02s por caractere, responsivo
6. **Temas de cor dinamicos** via `colorThemesReady` event
7. **3 clip-path shapes distintos** por segmento de stakeholder (merchant/studio/gamer)
8. **Text cursor edge-aware** que reposiciona relativo as bordas do viewport

---

## 9. Blueprint de Seções (Topo → Rodapé)

### S1 — Navigation
- **Tipo:** Header fixo/sticky
- **Layout:** Flex horizontal — logo (esquerda) · links (centro) · CTA (direita)
- **Links:** Merchants · Game Studios · Gamers
- **CTA:** "Join the Waitlist"
- **Mobile:** Hamburger com clip-path slide-in da direita, stagger 0.08s, yPercent: 100→0 expo.out
- **Hover:** Character stagger nos links (0.02s intervals) + color transitions

### S2 — Hero (Pinned Scroll)
- **Tipo:** Full-viewport com scroll animation pinned
- **Layout:** Grid centrado, 100vh, pinned durante scroll
- **Headline:** "The rewards platform built for the $125+ Billion gaming economy."
- **Subheadline:** "Your brand. Their game. Everyone wins." (com accent)
- **Supporting:** "Our patented system connects brands to gamers like never before."
- **Flow Cards (4 steps centrados):**
  1. Connect — "Gamers connect their Visa/Mastercard cards"
  2. Activate — "Gamers activate offers"
  3. Spend — "Gamers pay using connected cards"
  4. Reward — "Tesoro rewards gamers with in-game currency"
- **Animação:** Clip-path polygon morphing durante scroll (scrub: true), octagon transforms, stagger fade-out dos blocos (opacity:0, y:50px)
- **Logo:** opacity: 0→1, y: -20→0, 0.6s expo.out
- **Reduced motion:** Desabilita pinning
- **Padrão ORBTI:** Hero com scroll-triggered morphing — nível proprietário

### S3 — Product Cards (Triple Row)
- **Tipo:** Showcase de 3 produtos
- **Layout:** CSS Grid 3 colunas iguais, gap 6rem desktop, stacked mobile
- **Cards:**
  1. **Merchants** — headline + subheading + descrição + CTA "Learn more" + imagem AVIF + clip-path hexágono
  2. **Game Studio** — mesmo padrão + clip-path quadrado arredondado
  3. **Gamers** — mesmo padrão + border-radius sutil
- **Hover animation (todos):**
  - Scale 1→1.05 (0.6s expo.out)
  - Texto: cycle de cor (original → accent → dark)
  - Character stagger: 0.02s forward/backward
  - Ícone: xPercent 0→100% + rotate 0→180° (1s)
  - Reduced motion: cor simples sem scale
- **Padrão ORBTI:** Cards com clip-paths distintos por segmento

### S4 — Canvas de Física (Matter.js)
- **Tipo:** Simulação 2D interativa
- **Layout:** Canvas full-width overlay
- **Conteúdo:** 15 gemas caindo ciclando 5 texturas (coral, green, teal, fuchsia, gold)
- **Física:** Gravity: 2, restitution: 0.75, chamfer 50%, mouse constraint (draggable)
- **Spawn:** A cada 100ms (staggered)
- **Performance:** 2x pixel ratio, transparent bg
- **Padrão ORBTI:** Elemento interativo de physics — diferenciador máximo

### S5 — Contact Form Modal
- **Tipo:** Modal slide-in
- **Layout:** Desliza da direita (xPercent: 110→0)
- **Fields:** Full Name + Email + Message (textarea) — todos required
- **Animação:** Backdrop fade 0.3s + content slide 0.75s + field stagger 0.08s
- **Dismiss:** Click backdrop + Escape key + focus management

### S6 — Footer
- **Tipo:** Multi-coluna com theme transition
- **Layout:** Grid dark (u-theme-dark ativado a 4% do topo)
- **Conteúdo:** Nav links + newsletter signup + social (Instagram, LinkedIn, YouTube) + legal + copyright
- **Newsletter:** Email input + submit arrow hover animation
- **Credits Modal:** Scale 0.8→1 (0.5s) — "A Lodge Inc. Production" · "Site by Jordan"

---

## 9. Mapa de Seções (Section Blueprint)

### SEÇÃO 1 — NAVIGATION
- **Tipo:** Fixed/Sticky, transparente
- **Layout:** Flex space-between — logo left, nav links center, CTA right
- **Conteúdo:** Logo · Merchants | Game Studios | Gamers · "Join the Waitlist"
- **Mobile:** Slide-in from right com clip-path, stagger 0.08s, yPercent:100→0 expo.out
- **Hover:** Character stagger 0.02s intervals, nav link color transitions
- **Padrão replicável:** Nav com character stagger no hover — micro-interação premium

### SEÇÃO 2 — HERO (Pinned Scroll + Clip-Path)
- **Tipo:** Full-viewport, pinned durante scroll
- **Layout:** Grid centrado, split desktop/mobile
- **Conteúdo:** "The rewards platform built for the $125+ Billion gaming economy." · "Your brand. Their game. Everyone wins." · "Our patented system connects brands to gamers"
- **Componentes:** 4 flow cards sequenciais (Connect → Activate → Spend → Reward), hero visual com polygon clip-path
- **Animação GSAP:** ScrollTrigger pinned com scrub:true, clip-path polygon morphing (octagon transforms), stagger fade-out (opacity:0, y:50px), logo animation 0.6s expo.out
- **Reduced motion:** Desabilita pinning
- **Padrão replicável:** Hero pinned com clip-path morphing no scroll — o mais avançado do grupo

### SEÇÃO 3 — PRODUCT CARDS (Triple)
- **Tipo:** 3-column product showcase com clip-paths distintos
- **Layout:** CSS Grid 3 colunas, gap 6rem desktop, stacked mobile
- **Cards:** Merchants (hexagon clip-path) · Game Studio (rounded square polygon) · Gamers (subtle border-radius)
- **Componentes por card:** Headline "for the X" + subheading + description + CTA "Learn more" com arrow + lifestyle image (AVIF)
- **Hover GSAP:** Scale 1→1.05 (0.6s expo.out), text color cycle (original→accent→dark), character stagger 0.02s, icon xPercent:0→100% rotate 0→180° (1s)
- **Reduced motion:** Simple color change, no scaling
- **Padrão replicável:** Product cards com clip-path shapes distintas por segmento — forte diferenciação visual

### SEÇÃO 4 — CONTACT FORM MODAL
- **Tipo:** Modal slide-in
- **Layout:** Slide from right (xPercent:110→0)
- **Conteúdo:** "Get in touch." · Full Name + Email + Message (textarea) + Submit
- **Animação:** Backdrop fade autoAlpha 0→1 (0.3s), content slide+fade 0.75s, field stagger 0.08s
- **Keyboard:** Escape to close, focus management
- **Padrão replicável:** Contact modal com slide-in lateral + field stagger

### SEÇÃO 5 — CANVAS (Matter.js Physics)
- **Tipo:** Full-width interactive physics simulation
- **Layout:** Canvas overlay
- **Conteúdo:** 15 gem sprites (5 texturas: coral, green, teal, fuchsia, gold)
- **Physics:** Gravity 2 units, restitution 0.75 (bounce), mouse constraint draggable, spawn every 100ms stagger
- **Padrão replicável:** Canvas interativo com física — diferenciador único de engagement

### SEÇÃO 6 — FOOTER
- **Tipo:** Multi-column com theme transition
- **Layout:** Grid dark background (theme-dark triggered at 4% from top)
- **Conteúdo:** Nav links + newsletter signup + social icons + legal + credits modal
- **Newsletter:** Email input + submit arrow com hover animation
- **Credits Modal:** Scale 0.8→1 (0.5s) — "A Lodge Inc. Production"
- **Padrão replicável:** Footer com scroll-triggered dark theme transition

---

## Takeaway para ORBTI
- MELHOR EXEMPLO de sistema de cores completo — 5 cores primarias que permeiam TUDO
- Gradiente animado como heading accent e um tratamento tipografico forte
- Matter.js para elementos interativos de fisica e um diferenciador unico
- Clip-path morphing no hero com scroll e o tipo de animacao proprietaria que define identidade
- Character-level stagger (0.02s) cria efeito typewriter organico
