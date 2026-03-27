# Design System Analysis: Rootly
**URL:** https://rootly.com
**Tendencia representada:** UI contra backdrop impressionista
**Data:** 16 de marco de 2026

---

## 1. Paleta de Cores

**Cores Primarias:**
- Deep Purple: `#7748F6` (accent principal, CTAs, hover)
- Dark Navy: `#1E1A33` (texto principal, backgrounds)
- Branco: `#ffffff` (texto sobre dark, backgrounds limpos)

**Cores de Acento:**
- Light Purple: `#E9E2FF` (highlights, selection, scrollbar)
- Error Red: `#FF4B4B` (alertas, acoes destrutivas)
- Success Green: `#2ABC51` (estados positivos)
- Light Green: `#58A82D` (sucesso secundario)
- Muted Gray: `#a5a5a5` (comentarios, texto terciario)

**Backgrounds:**
- Dark: `#1E1A33`
- Semi-transparente: `#1E1A33B2` (cookie banner, overlays)
- Light purple: `#F5F3FC` (code blocks, containers sutis)

---

## 2. Tipografia

**Sistema responsivo:**
- Desktop (1920px+): `1rem`
- Tablet (1028-1600px): `0.5rem + 0.25vw`
- Mobile (479px): `0.875rem + 0.2vw`

**Line Height Trimming:**
- `::before`: `-0.5lh + 0.45em`
- `::after`: `-0.5lh + 0.35em`

---

## 3. Layout / Grid

**Containers Responsivos:**
- Large desktop (2560px+): `1440px` max
- Desktop (1601-2559px): `1660px` max
- Tablet (1600px): `1600px` max

**Estrutura:**
- Flexbox para navegacao
- `.nav-container` centralizado com max-width
- `.section` com padding dinamico

---

## 4. Animacoes

**Marquee (Logo Carousel):**
- `animation: marquee-horizontal 35s linear infinite`
- Variante reversa: `marquee-horizontal-back 35s linear infinite`
- Hover pausa a animacao no desktop

**Hero:**
- Fade-in: `opacity: 0; transform: translateY(10px)`
- Stagger: 0.05s entre elementos
- Duracao: 0.3-0.5s com `power1.out`/`power2.in`

**Botoes:**
- Seta com slide animation no hover (0.85s):
  - 0-60%: Move forward
  - 61%: Reset instantaneo
  - 61-100%: Retorna ao centro

**Tabs:**
- Auto-rotate a cada 5 segundos
- Fade de 0.3s entre tabs
- Barra de progresso preenche 100% ao longo da duracao
- Pausa no hover

**Texto (SplitText):**
- Cada linha revela sequencialmente
- Transform: `y: 30px` → `y: 0px`
- Opacity: `0` → `1`
- 0.6s duracao com 0.1s stagger
- ScrollTrigger a 80% do viewport

**Scroll:**
- Nav background: fade in apos 200px scroll
- Duracao: 1s (customizavel via data attribute)

---

## 5. Componentes UI

**Botoes:**
- CTAs roxos: background `#7748F6`, texto branco
- Seta animada com slide-and-reset no hover

**Navegacao:**
- Header sticky com burger menu mobile
- Dropdowns com customer stories, resources, solutions
- Logo com download de assets via context menu

**Cards:**
- `.stack-item` com z-index layering
- Inicial: `opacity: 0; y: -15%; scale: 1`
- Ativo: `opacity: 1; y: 5%; scale: 1.2; z-index: 1`
- Carousel rotativo com 3 cards visiveis

**Tabs de Features:**
- Botoes triggering swaps de conteudo
- Barra de progresso indicadora
- Crossfade suave (0.5s)
- Auto-avanco apos 5s inativos

**Formularios:**
- Autofill: background transparente, texto branco
- Remove flash amarelo com `transition: background-color 5000s`

---

## 6. Estilo Grafico

**Imagens:**
- Screenshots de produto em formato `.avif`
- Logos de clientes em monocromatico cinza
- Fotos de retrato para testimonials (circular, mascarado com SVG Union)

**Icones:**
- Burger menu SVG
- Setas em CTAs
- Logo com variantes gradiente light/dark

---

## 7. Identidade Visual

**Tom:** Profissional e acessivel
**Mensagem:** "Detect, manage, learn from, and resolve incidents faster"
**Personalidade:** Moderno, tech-forward ("AI-native", "agentic"), confiavel ("99.99% uptime")
**Mood:** Dark theme limpo com acentos roxos, dinamico, profissional sem ser esteril
**Valores:** Prevencao sobre firefighting, saude do oncall, seguranca psicologica

---

## 8. Elementos Proprietarios

1. **Auto-rotating tabs** com barra de progresso visual e pausa inteligente no hover
2. **Stack cards** com z-index layering e scale animation (carousel 3D-like)
3. **SplitText reveals** line-by-line com ScrollTrigger
4. **Slide-and-reset arrow** — animacao unica de seta em 3 fases (avanca, reseta, retorna)
5. **AI SRE Architecture** — Root cause analysis com scoring de confianca, fixes sugeridos com explicabilidade

---

## 9. Blueprint de Seções (Topo → Rodapé)

### S1 — Banner de Notificação
- **Tipo:** Alert bar fixa acima do header
- **Layout:** Full-width horizontal, texto centrado + link
- **Conteúdo:** "Catch exhaustion before it burns out your engineers. Check out: On-Call Health"
- **Background:** Dark com texto branco
- **Comportamento:** Dismissible, repetida entre rotas

### S2 — Navigation
- **Tipo:** Header sticky com blur
- **Layout:** Flex horizontal — logo (esquerda) · menu (centro) · CTAs (direita)
- **Menu:** Product (5 sub) · Platform (3 sub) · Solutions (5 sub) · Resources (5 sub) · Pricing
- **CTAs:** "Log in" (texto) + "Book a demo" (primary)
- **Animação:** nav-bg fade-in após 200px scroll (1s duração via data attribute)
- **Mobile:** Hamburger animado

### S3 — Hero
- **Tipo:** Full-screen com vídeo/imagem de fundo
- **Layout:** Centrado com screenshots à direita
- **Headline:** "AI SRE agents that resolve your hardest incidents."
- **Subtitle:** "On-call and incident response—crafted to bring AI and modern teams together..."
- **CTAs:** "Get started for free" (primary) + "Book a demo" (secondary)
- **Background:** Vídeo (hero-bg-vid, aspect 0.3) + fallback cor + hero image overlay
- **Animação Timeline GSAP:**
  - Body opacity: 0→1 (0.1s)
  - Nav: 0→1 (0.2s, power1.in)
  - Title: opacity + translateY(-10px) (0.3s, power2.in)
  - Paragraph: 0→1 (0.2s)
  - Buttons: stagger 0.2s (power2.inOut)
  - Screenshots: y: 5rem→0, stagger 0.3s (power2.out)
- **Padrão ORBTI:** Hero com animação sequencial GSAP + screenshots de produto à direita

### S4 — Logo Carousel (Social Proof)
- **Tipo:** Marquee infinito
- **Layout:** Horizontal contínuo
- **Logos (24):** Trivago, Nvidia, Figma, Dropbox, LinkedIn, Canva, Grammarly, Okta, Cisco, MIT...
- **Animação:** translateX(0%)→(-50%) em 35s linear infinite, pausa no hover
- **Dual track:** Forward + backward para loop seamless
- **Padrão ORBTI:** Marquee de logos de clientes

### S5/S6/S7/S8 — Feature Sections com Tabs Auto-Rotate (×4)
- **Tipo:** Showcase de feature com 4 tabs interativas
- **Layout:** Headline/descrição (esquerda) + tab switcher com conteúdos (direita)
- **Padrão repetido 4 vezes:**
  1. **AI SRE** — "Automated root cause analysis, complete with suggested fixes"
     - Tabs: Investigate · Find root cause · Suggestions · Rootly MCP server
  2. **On-Call** — "On-call that puts you first—designed for everyday life"
     - Tabs: Schedules · Alerting · Mobile · 99.99%
  3. **Incident Response** — "Fix issues faster, consistently"
     - Tabs: Slack & Teams · Natively AI · Workflows · Communications
  4. **Retrospectives** — "Automate your post-incident process"
     - Tabs: Collaboration · Smart context · Track action items · Consistent process
- **Mecânica de Tabs:**
  - Barra de progresso anima width: 0→100% (tabDuration: 5s, linear)
  - Conteúdo crossfade: autoAlpha 0→1 (0.5s, power2.out)
  - Auto-rotação ao completar + pausa no hover
  - IntersectionObserver trigger quando visível
- **Quote embutido:** Depoimento com foto circular mascarada + logo empresa
- **Padrão ORBTI:** Tab auto-rotate com progress bar — melhor pattern de feature showcase

### S9 — Status Page Feature
- **Tipo:** Feature single-focus (sem tabs)
- **Layout:** Headline/descrição (esquerda) + mockup Macbook (direita)
- **Headline:** "Keep your customers informed"

### S10 — Rootly Philosophy
- **Tipo:** Pilares de valores em grid
- **Layout:** Grid de 5 cards iguais centrados
- **Headline:** "The Rootly Philosophy"
- **Cards:** Opinionated defaults · Purpose-built · Rooted in reliability · Scales as you do · Extensible by design
- **CTA:** "Explore all integrations" + grid de logos de integrações

### S11 — G2 Badges Carousel
- **Tipo:** Marquee de badges de premiação
- **Layout:** Scroll horizontal infinito (20s, mais lento que logos)
- **Conteúdo:** 9 badges G2 (Momentum Leader, High Performer, Users Love Us)
- **Mask:** Linear-gradient fade nas bordas (20% a 80%)

### S12 — Case Studies Carousel
- **Tipo:** Stack cards rotativo com z-index layering
- **Layout:** 3 cards visíveis em stack
- **Clientes (7):** Upstart, Achievers, ROLLER, Momentum, Motive, Clay, Webflow
- **Card structure:** Logo empresa + nome/título + testimonial excerpt + foto circular
- **Animação GSAP:**
  - Inicial: scale 1, yPercent -15, opacity 0.2, blur
  - Meio: scale 1.1, yPercent -5 (clicável)
  - Final: scale 1.2, yPercent 5 (visível)
  - Saída: scale 1.3, yPercent 10, opacity 0, blur 0.2rem
  - Ciclo: 0.5s animação + 1.5s delay = 2s total, repeat -1
- **Padrão ORBTI:** Carousel com depth cues (scale + blur)

### S13 — CTA Final
- **Tipo:** Bloco de conversão centrado
- **Layout:** Single column, headline + dual CTAs
- **Headline:** "You and your teams deserve modern incident management."
- **CTAs:** "Get started for free" + "Get a demo"

### S14 — Footer
- **Tipo:** Multi-coluna (5 cols desktop)
- **Background:** Dark
- **Colunas:** Product (6) · Company (2) · Resources (5) · Community (5)
- **Bottom:** Copyright + Privacy/Terms + sociais (X, LinkedIn)

---

## 9. Mapa de Seções (Section Blueprint)

### SEÇÃO 1 — BANNER (Top Notification)
- **Tipo:** Fixed alert bar, full-width
- **Layout:** Horizontal centrado com texto + link
- **Conteúdo:** "Catch exhaustion before it burns out your engineers. Check out: On-Call Health"
- **Background:** Dark com texto branco
- **Comportamento:** Dismissible, persiste entre rotas
- **Padrão replicável:** Banner de anúncio/feature launch no topo

### SEÇÃO 2 — NAVIGATION
- **Tipo:** Sticky header com scroll-triggered background
- **Layout:** Flex horizontal — logo left, menu center, CTAs right
- **Conteúdo:** Product submenu (On-Call, Incident Response, AI SRE, Retrospectives, Status Page) · Platform · Solutions · Resources · Pricing · "Log in" + "Book a demo"
- **Animação:** nav-bg fade-in após 200px scroll (1s duration), font-size scale 0.875→1.1rem
- **Padrão replicável:** Nav com mega-menu por categoria de produto

### SEÇÃO 3 — HERO
- **Tipo:** Full-screen com video/image background
- **Layout:** Centrado com imagery assimétrica à direita
- **Conteúdo:** "AI SRE agents that resolve your hardest incidents." · Subtitle · "Get started for free" + "Book a demo"
- **Componentes:** Video hero-bg (0.3 aspect ratio), screenshot carousel animado à direita
- **Animação GSAP timeline:** Body→0.1s, BG→0.1s, Nav→0.2s power1.in, Title→0.3s translateY(-10px) power2.in, Paragraph→0.2s, Buttons→0.3s stagger 0.2s power2.inOut, Screens→0.5s stagger 0.3s from 5rem power2.out
- **Padrão replicável:** Hero com headline + subtitle + dual CTA + screenshot carousel lateral

### SEÇÃO 4 — SOCIAL PROOF (Logo Marquee)
- **Tipo:** Infinite scrolling marquee
- **Layout:** Loop horizontal contínuo
- **Conteúdo:** 24 logos — Trivago, Nvidia, Figma, Mistral AI, Replit, Elastic, Dropbox, LinkedIn, Canva, Grammarly, Okta, Cisco, MIT...
- **Background:** Light gray
- **Animação:** `marquee-horizontal` 35s linear infinite, pausa no hover desktop, dual track (forward + backward)
- **Padrão replicável:** Marquee de logos dupla-track com pausa no hover

### SEÇÃO 5-8 — FEATURE SECTIONS (4x Tab Switcher)
- **Tipo:** Feature showcase com 4-tab content switcher (REPETIDO 4 VEZES)
- **Layout:** Headline/description left + tab switcher right (espelhado em algumas)
- **Seções:** AI SRE · On-Call · Incident Response · Retrospectives
- **Componentes por seção:**
  - Section title (label mono uppercase)
  - Headline (display weight)
  - Description paragraph
  - CTA link com animated arrow hover
  - 4 tabs com títulos e descrições
  - Screenshot panel por tab
  - Quote testimonial com foto circular mascarada + logo empresa
- **Tab Mechanics:** Active tab-bar anima width 0→100% (tabDuration: 5s linear), content panels fade autoAlpha 0→1 (0.5s power2.out), auto-rotation ao completar, pausa no hover, IntersectionObserver triggera quando visível
- **Padrão replicável:** Tab auto-rotate com progress bar + screenshot + testimonial — O PADRÃO MAIS REUTILIZÁVEL do Rootly

### SEÇÃO 9 — STATUS PAGE (Single Feature)
- **Tipo:** Feature showcase sem tabs
- **Layout:** Headline left, Macbook mockup right full-width
- **Conteúdo:** "Keep your customers informed" · CTA "Explore Status Page"
- **Padrão replicável:** Feature single com device mockup

### SEÇÃO 10 — PHILOSOPHY (Values Grid)
- **Tipo:** Core values/principles
- **Layout:** Grid centrado com 5 cards iguais
- **Conteúdo:** "The Rootly Philosophy" · 5 pilares (Opinionated defaults, Purpose-built, Rooted in reliability, Scales as you do, Extensible by design)
- **Componentes:** Card com título + descrição, grid de logos de integrações abaixo
- **Padrão replicável:** Grid de princípios com título + parágrafo + integration logos

### SEÇÃO 11 — G2 BADGES CAROUSEL
- **Tipo:** Scrolling badges (award proof)
- **Layout:** Marquee horizontal infinita
- **Conteúdo:** 9 badges G2 (Momentum Leader, High Performer Mid-market, Enterprise, Users Love Us)
- **Animação:** marquee-horizontal 20s (mais lento que logos), mask gradient fade edges 20%-80%, pausa hover
- **Padrão replicável:** Marquee de badges/awards com gradient mask

### SEÇÃO 12 — CASE STUDIES CAROUSEL (Stack Cards)
- **Tipo:** Looping testimonial cards com z-index layering
- **Layout:** Stack horizontal com 3 cards visíveis
- **Conteúdo:** 7 customers — Upstart, Achievers, ROLLER, Momentum, Motive, Clay, Webflow
- **Componentes por card:** Company logo, customer name + title, testimonial excerpt, circular masked photo
- **Animação GSAP:** Initial scale:1 yPercent:-15 opacity:0.2 blur → Middle scale:1.1 yPercent:-5 (clickable) → Final scale:1.2 yPercent:5 (visible) → Exit scale:1.3 yPercent:10 opacity:0 blur:0.2rem. Duration: 0.5s anim + 1.5s delay = 2s cycle, repeat:-1
- **Padrão replicável:** Stack cards carousel com depth scaling — efeito 3D-like

### SEÇÃO 13 — FINAL CTA
- **Tipo:** Call-to-action closure
- **Layout:** Single column centrado
- **Conteúdo:** "You and your teams deserve modern incident management." · "Get started for free" + "Get a demo"
- **Background:** Clean white/light
- **Padrão replicável:** CTA final com headline + dual buttons

### SEÇÃO 14 — FOOTER
- **Tipo:** Multi-column footer
- **Layout:** 5 colunas (stacked mobile)
- **Background:** Dark
- **Conteúdo:** Product (6 links) · Company (2) · Resources (5) · Community (5) · Copyright + Privacy/Terms + Social (X, LinkedIn)
- **Padrão replicável:** Footer 5-col com agrupamento temático

---

## Takeaway para ORBTI
- Auto-rotating tabs com progress bar e um padrao excelente para features
- Deep purple (#7748F6) como accent e uma escolha forte e memoravel
- SplitText line-by-line com ScrollTrigger cria ritmo de leitura controlado
- Dark navy + purple e uma combinacao premium que diferencia de dark themes genericos
