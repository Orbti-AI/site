# Design System Analysis: Springboards.ai
**URL:** https://springboards.ai
**Tendencia representada:** Efeitos e estilos proprietarios - animacoes hero customizadas
**Data:** 16 de marco de 2026

---

## 1. Paleta de Cores

**Cores Primarias:**
- Preto: #000000 (texto principal, backgrounds)
- Branco: #FFFFFF (backgrounds, contraste)
- Amarelo: Cor de destaque principal (hover states)

**Cores Secundarias:**
- Cinza-1: #DFDFDF (bordas, divisores)
- Cinza escuro: #353538 (interacoes hover)

**Neutros:**
- Cinza claro: #f8f8f8 (linhas alternadas em tabelas)
- Off-white: #EEEEEE (bordas)

**Abordagem:** Alto contraste e minimalismo. Paleta restrita que prioriza acessibilidade e limpeza visual.

---

## 2. Tipografia

**Hierarquia:**
- H1: Headlines hero/primarias
- H2-H6: Niveis decrescentes de enfase
- Body: 1rem base
- Listas: 1.6rem (primario), 1rem (aninhado)

**Estilos:**
- Font smoothing: `-webkit-font-smoothing: antialiased`
- Links com efeito underline animado via gradient background
- Inputs com aparencia customizada (`-webkit-appearance: none`)

---

## 3. Layout / Grid

**Sistema de Espacamento:**
- CSS variables: `--spacing--spacing-3` ate `--spacing--spacing-11`
- Secoes: Padding com `--spacing--spacing-11`
- Mobile: Reduzido para `--spacing--spacing-8`
- Breakpoints: 767px (mobile), 991px (tablet)

**Estrutura:**
- CSS Grid para acordeoes
- Flexbox para navegacao
- Espacamento responsivo via variáveis CSS

---

## 4. Animacoes

**Scroll:**
- GSAP ScrollTrigger para efeitos fade-up
- Duracao: 0.5s-1s (reduzida em mobile)
- Easing: `power2.out`
- Scrub: `scrub: true` para animacoes vinculadas ao scroll

**Hover:**
- Nav links: translate vertical (-100% para 0%)
- Feature blocks: scale de icone (1 → 0.85), overlay de opacidade
- Footer links: underline animado (0% → 100% largura)
- Botoes: transicao de background (300ms cubic-bezier)

**Transicoes:**
- Default: `cubic-bezier(.215, .61, .355, 1)` (0.4s-0.7s)
- Smooth scroll: Lenis library (duracao: 1.2s)
- Carousel: 400ms ease

**Efeitos Especiais:**
- **Dot grid hero** — interacao com mouse que ativa pontos individuais no canvas hero. Cada ponto responde com transicao de borda (1.5s delay), criando ilusao de profundidade
- Marquee: 30s loop linear (35s mobile)
- Testimonial autoplay com toggle pause/play

---

## 5. Componentes UI

**Botoes:**
- Dark mode: fundo branco, texto cinza
- Hover: fundo amarelo
- Alinhamento: flexbox center

**Navegacao:**
- Mobile: hamburger com linhas animadas (scaleX, rotate)
- Estados open/closed com clip-path transitions
- Logo muda de cor em estados escuros

**Acordeoes:**
- Header + body com animacao grid-template-rows
- Fechado: `grid-template-rows: 0fr`
- Aberto: height auto, opacity 1
- Suporta aninhamento

**Cards:**
- Blog tiles: scale de imagem no hover (1.05 → 1)
- Testimonials: carousel Swiper com bullets
- Logo carousel: loop seamless com prev/next

**Tabelas:**
- Header: fundo preto, texto branco
- Linhas: bordas 1px solid, alternando cinza (#f8f8f8)

---

## 6. Estilo Grafico

**Icones:**
- SVG (stroke weight: 1.5px)
- Cursor customizado: ponto preto com borda branca
- Setas com estetica pixelada

**Ilustracoes:**
- Graficos comparativos (Nike, Apple, Gatorade)
- Padrao de pontos como background (23.5 x 33.5px SVG repeat)
- Carousel de logos de marcas

---

## 7. Identidade Visual

**Tom:** "Creative variation" e IA centrada no humano
**Mensagem-chave:** "Designed to involve + accelerate human creativity not over-ride"
**Mood:** Moderno, acessivel, tech-forward mas human-first, playful (elementos pixelados, cursor interativo)
**Personalidade visual:** Grid minimalista, monocromatico alto contraste com acentos amarelos, micro-interacoes suaves

---

## 8. Elementos Proprietarios

1. **Dot Grid Hero** — Sistema de tracking de mouse que ativa pontos individuais no canvas. Cada ponto responde com expansao/colapso de borda (1.5s animacao) criando profundidade e interatividade
2. **Variation Visualization Carousel** — Graficos comparativos mostrando "10-30x more creative territory" entre modelos de IA
3. **Lenis Smooth Scroll** — Implementacao customizada com CSS custom properties por secao
4. **Acessibilidade** — ARIA roles, navegacao por teclado, live regions, otimizacao para screen readers

---

## 9. Blueprint de Seções (Topo → Rodapé)

### S1 — Navigation
- **Tipo:** Header fixo
- **Layout:** Flex — logo (esquerda) · links (centro) · CTAs (direita)
- **Links:** Features · About · Book demo · Contact
- **CTAs:** "Join waitlist" (button) + "Sign in" (link)
- **Mobile:** Hamburger com rotate/scale animation
- **Hover:** Nav links translate vertical (-100% → 0%)

### S2 — Hero (Dot Grid Canvas)
- **Tipo:** Full-height com canvas interativo
- **Layout:** Centrado single column com grid overlay
- **Headline:** "A creative tool to inspire, not give you the answers."
- **Subtitle:** Descrição de AI tool para advertisers/marketers
- **CTAs:** "Join waitlist" + "Book a demo" + link experiments
- **Componentes:** Canvas interativo (38px gap), gradient overlay (90% on scroll)
- **Animação:**
  - Dots: fade branco→preto (stagger, 0.75s)
  - Grid border: shrink on hover, reset 1.5s
  - Texto: fade-in com translateY
  - Overlay: opacity 0→25% no scroll (0-25% depth)
- **Padrão ORBTI:** Hero com canvas interativo mouse-tracking — diferenciador proprietário

### S3 — New Product (Carousel)
- **Tipo:** Feature highlight com carousel de gráficos
- **Layout:** Single column + carousel abaixo
- **Badge:** "New product. Same obsession: creative variation."
- **Copy:** "Most AI models narrow toward the most likely answer..." (10-30x coverage data)
- **CTA:** "Learn more" → YouTube
- **Componentes:** Logo carousel (Nike, Apple, Gatorade) + 3 gráficos de variação interativos + prev/next
- **Animação:** Auto-loop com clones para seamless, gráficos fade (0.4s), pausa no hover
- **Acessibilidade:** Live region announcement, aria-labels

### S4 — Creative AI in Advertising
- **Tipo:** Brand story / value prop
- **Layout:** 2 colunas (texto esquerda, decorativo direita)
- **Headline:** "CREATIVE AI IN ADVERTISING"
- **Copy:** "We're creatives who learnt to code..." posicionamento
- **CTA:** "Our story"
- **Background:** Dotted SVG pattern (#DFDFDF, repeat)
- **Animação:** Fade-up scroll trigger (85% viewport)

### S5 — Testimonials
- **Tipo:** Carousel de depoimentos
- **Layout:** Single column carousel centrado
- **Depoimentos (4):** James Hurman · Chuck McBridge · Tom Roach · Zoe Scaman
- **Componentes:** Swiper.js (loop, autoplay 4s), pagination bullets clicáveis, play/pause button
- **Card structure:** Headshot + nome + título/empresa + quote
- **Animação:** Fade transition 500ms, auto-rotate (4s delay, disables on interaction)
- **Acessibilidade:** aria-roledescription="carousel", slide labels "X of Y"

### S6 — Logos Marquee
- **Tipo:** Marquee infinito
- **Layout:** Dual track horizontal
- **Headline:** "Used by marketers and AGENCIES everywhere"
- **Logos (8):** Marks, TRG, BMF, Cummins & Partners, Jellyfish, Omelet, M&C Saatchi, Wieden+Kennedy
- **Animação:** CSS 30s linear infinite (35s mobile), pausa hover, respeita reduced-motion
- **Padrão ORBTI:** Marquee com dual track

### S7 — Features Grid
- **Tipo:** Grid de 4 features
- **Layout:** 4 colunas (responsive)
- **Headline:** "UNLOCK STRONGER CREATIVE THINKING. Built for:"
- **Cards (4):** Customisation · Variation · Collaboration · Ideation
- **Card structure:** Ícone + heading + 2-3 frases + "Learn more"
- **Hover:** Icon scale 0.85, text overlay fade-in (opacity 0→1, 0.2s delay)

### S8 — CTA: Spark Your First Idea
- **Tipo:** CTA com process steps
- **Layout:** Single column centrado
- **Headline:** "Spark your first idea in minutes"
- **Steps (3):**
  1. Sign up solo or bring your crew
  2. Create a profile or spin up project
  3. Drop in challenge and start making sparks
- **CTA:** "JOIN WAITLIST"
- **Animação:** Fade-up scroll (85%)

### S9 — Blog Grid
- **Tipo:** Grid de posts
- **Layout:** 3 colunas (auto→1 col mobile)
- **Headline:** "SPARKS FROM OUR AI EXPERTS"
- **Posts (3):** Artigos sobre AI e criatividade
- **Card structure:** Thumbnail + headline + link
- **Hover:** Image scale 1.05→1 (600ms)

### S10 — Newsletter Marquee CTA
- **Tipo:** Dual CTA em marquee
- **Layout:** Scroll horizontal repetido
- **CTAs alternados:**
  1. "Start faster. Join the waitlist today." (arrow icon)
  2. "Curious? We'll give you the tour" (eye icon)
- **Animação:** CSS 20s linear infinite, pausa hover, reduced-motion

### S11 — Newsletter Subscription
- **Tipo:** Email capture
- **Layout:** Centrado single column
- **Headline:** "Subscribe to our newsletter"
- **Form:** Email input + submit button + privacy disclaimer
- **States:** Success "You're in. Stay tuned." / Error message

### S12 — Footer
- **Tipo:** Multi-coluna (4 cols)
- **Background:** Dark (is-dark class)
- **Colunas:** Nav (Features, About, Blog, FAQs, Support) · Actions (Join waitlist, Book demo, Contact) · Social (LinkedIn) · Legal (Terms, Privacy)
- **Bottom:** "Based on GADIGAL country, SYDNEY" · Copyright 2026
- **Link Hover:** Underline anima left→right (::before full + ::after animated, 0.5s)

---

## 9. Mapa de Seções (Section Blueprint)

### SEÇÃO 1 — NAVIGATION
- **Tipo:** Fixed nav bar
- **Layout:** Flex horizontal — logo left, nav center, CTAs right
- **Conteúdo:** Springboards wordmark · Features | About | Book demo | Contact · "Join waitlist" + "Sign in"
- **Mobile:** Hamburger com rotate/scale animation on open
- **Hover:** Nav links translate vertical (-100%→0%)
- **Padrão replicável:** Nav com hover translate-Y — efeito "slide-up" nos links

### SEÇÃO 2 — HERO (Dot Grid Interativo)
- **Tipo:** Full-height com interactive canvas
- **Layout:** Centrado single column com dot grid overlay
- **Conteúdo:** "A creative tool to inspire, not give you the answers." · Subtitle · "Join waitlist" + "Book a demo" + experiments link
- **Componentes:** Canvas dot grid (38px gap, mouse-responsive), gradient overlay (90% on scroll)
- **Animação:** Dots fade white→black on load (stagger 0.75s), text fade-in com Y translation, grid border shrinks on hover + reset 1.5s, overlay opacity 0→25% scroll depth
- **Padrão replicável:** Hero com dot grid interativo — O DIFERENCIADOR MAIS FORTE do Springboards

### SEÇÃO 3 — NEW PRODUCT (Feature + Carousel)
- **Tipo:** Feature highlight com data visualization
- **Layout:** Single column centrado + carousel abaixo
- **Conteúdo:** Badge "New product. Same obsession: creative variation." · "10-30x more creative territory" · "Learn more" → YouTube
- **Componentes:** Logo carousel 3 brands (Nike, Apple, Gatorade), graph visualization carousel (3 gráficos comparativos), prev/next buttons
- **Animação:** Carousel auto-loop com cloned items, graphs fade 0.4s sync com logo selection, pause on hover desktop
- **Acessibilidade:** Live region announcement, aria-labels per position
- **Padrão replicável:** Data visualization carousel com antes/depois — compelling para ROI demos

### SEÇÃO 4 — BRAND STORY
- **Tipo:** Value prop com background pattern
- **Layout:** 2 colunas (texto left, decorative right)
- **Conteúdo:** "CREATIVE AI IN ADVERTISING" · "We're creatives who learnt to code..." · "Our story" CTA
- **Background:** Dotted SVG pattern (#DFDFDF dots)
- **Animação:** Fade-up on scroll (85% viewport entry)
- **Padrão replicável:** About section com SVG pattern background

### SEÇÃO 5 — TESTIMONIALS (Swiper Carousel)
- **Tipo:** Testimonial carousel
- **Layout:** Single column centrado com Swiper.js
- **Conteúdo:** 4 quotes — James Hurman, Chuck McBridge, Tom Roach, Zoe Scaman
- **Componentes:** Headshot + name + title/company, pagination bullets (numbered, clickable), play/pause button (bottom-right)
- **Animação:** Auto-rotate 4s delay, disable on interaction, slide fade 500ms
- **Acessibilidade:** aria-roledescription="carousel", slide labels "X of Y", play/pause aria-label updates
- **Padrão replicável:** Testimonial carousel com play/pause + numbered bullets

### SEÇÃO 6 — AGENCY LOGOS (Marquee)
- **Tipo:** Infinite scroll marquee
- **Layout:** Horizontal dual-track
- **Conteúdo:** "Used by marketers and AGENCIES everywhere" · 8 logos (Wieden+Kennedy, M&C Saatchi, Jellyfish, etc)
- **Animação:** CSS 30s linear infinite (35s mobile), reversed second track, pause on hover, respects prefers-reduced-motion
- **Padrão replicável:** Marquee dual-track com speeds diferentes

### SEÇÃO 7 — FEATURES (4-Column Grid)
- **Tipo:** Feature grid
- **Layout:** 4 colunas (responsive)
- **Conteúdo:** "UNLOCK STRONGER CREATIVE THINKING" · 4 cards: Customisation · Variation · Collaboration · Ideation
- **Componentes por card:** Icon + heading + 2-3 sentence description + "Learn more" CTA
- **Hover:** Icon scale(0.85), text overlay fade-in 0.2s delay, desktop only
- **Padrão replicável:** Feature cards 4-col com icon animation no hover

### SEÇÃO 8 — CTA PROCESS ("Spark Your First Idea")
- **Tipo:** CTA com process steps
- **Layout:** Single column centrado
- **Conteúdo:** "Spark your first idea in minutes" · 3 steps numbered (Sign up → Create profile → Drop challenge) · "JOIN WAITLIST"
- **Componentes:** CSS counter numbered list + large button
- **Animação:** Fade-up on scroll (85% trigger)
- **Padrão replicável:** CTA com mini-process (3 steps) inline — reduz friction

### SEÇÃO 9 — BLOG (3-Column Grid)
- **Tipo:** Blog post preview
- **Layout:** 3 colunas (auto→1col mobile)
- **Conteúdo:** 3 posts com thumbnail + headline + link
- **Hover:** Image scale 1.05→1 (600ms)
- **Animação:** Fade-up on scroll entry
- **Padrão replicável:** Blog grid 3-col com image zoom reverso (shrink on hover)

### SEÇÃO 10 — NEWSLETTER CTA (Marquee Dual)
- **Tipo:** Marquee-style dual CTA
- **Layout:** Horizontal scroll track repeating
- **Conteúdo:** Alternating: "Start faster. Join the waitlist today." (arrow) · "Curious? We'll give you the tour" (eye)
- **Animação:** CSS scroll 20s linear infinite, pause hover, reduced-motion aware
- **Padrão replicável:** CTA como marquee — pattern incomum e memorável

### SEÇÃO 11 — NEWSLETTER FORM
- **Tipo:** Email capture
- **Layout:** Centrado single column
- **Conteúdo:** "Subscribe to our newsletter" · Privacy disclaimer · Email input + submit
- **Componentes:** Custom input (no webkit appearance), success/error messages
- **Padrão replicável:** Newsletter form com privacy disclaimer inline

### SEÇÃO 12 — FOOTER
- **Tipo:** Multi-column dark footer
- **Layout:** 4 colunas (stacked mobile)
- **Conteúdo:** Navigation (5 links) · Actions (4 links) · Social (LinkedIn) · Legal (2 links) · Location "GADIGAL country, SYDNEY" · Copyright
- **Hover:** Underline animates left-to-right (0.5s via ::before full-width + ::after animated width)
- **Padrão replicável:** Footer com animated underline links + location cultural acknowledgment

---

## Takeaway para ORBTI
- Dot grid interativo como hero e uma abordagem proprietaria forte
- Paleta restrita (preto + 1 accent) cria identidade memoravel
- Smooth scroll via Lenis + GSAP e combinacao poderosa
- Cursor customizado adiciona personalidade sem ser invasivo
