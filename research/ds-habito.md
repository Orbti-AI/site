# Design System Analysis: Habito Studio
**URL:** https://habito.studio
**Tendencia representada:** Motion em texto
**Data:** 16 de marco de 2026

---

## 1. Paleta de Cores

**Cores Primarias:**
- Lime Green: #CBEB3A (accent principal)
- Teal: #01565B (estados ativos)
- Dark Overlay: #181818
- Dark Text: #111 (texto, footer links)
- Branco: #fff (texto, nav links)

**Abordagem:** Surfaces claras com accent lime green vibrante. Contraste alto entre teal e lime.

---

## 2. Tipografia

**Hierarquia:** Escala de headings com animacoes de line-wrapping
**Sizing:** Max 21.3px em breakpoint 1920px+
**Estilo:** Sans-serif limpo e moderno
**Caracteristica:** Suporta split-text animations (line-by-line reveals)

---

## 3. Layout / Grid

**Base:** Webflow responsive design
**Breakpoint:** 1920px max-font-size trigger
**Estrutura por secoes:** Hero, About, Works, Services, Pricing, Testimonials, Footer
**Tabs:** Subscription/Project toggles para pricing
**Cards:** Portfolio items, pricing tiers, testimonial cards

---

## 4. Animacoes

**Text Effects (Destaque principal):**
- **Split-type animations** — line-by-line reveals
- GSAP ScrollTrigger para animacoes vinculadas ao scroll
- ScrambTextPlugin para efeitos de texto scrambled

**Hover:**
- Nav links: **linha horizontal reveal** (0.6s transform origin animation)
- Partner items: **180° rotacao** no estado ativo
- FAQ items: rotacao de icone no ativo

**Transicoes:**
- Plan-switch slider: 0.3s movimento
- Link underlines: 0.6s
- GSAP-controlled visibility states

**Smooth Scroll:** Lenis implementation

**Video:** Hero video player com poster image fallback

---

## 5. Componentes UI

**Navegacao:**
- Horizontal com hover underline animations
- Mobile menu overlay (z-index: 0)
- Toggle responsivo

**Botoes:**
- `.btn-link` com underline animado via CSS variables
- **Dual pseudo-element animation** (before/after scaleX)
- Icones de seta acompanham CTAs

**Formularios:**
- Radio buttons com label styling
- Plan selection checkboxes com icones customizados
- Dropdowns de budget/scope
- Text inputs

**Cards:**
- Portfolio com image overlays
- Pricing tiers (3 tipos de subscription)
- Testimonials com fotos de clientes e logos de empresas
- Grid de logos de parceiros/clientes

**Tab System:**
- Toggle Subscription vs. Project
- Plan switch com **slider pill animado**

---

## 6. Estilo Grafico

**Formato:** Imagens AVIF (performance-optimized)
**Icones:** SVG checkmarks (#CBEB3A stroke), setas, play button
**Fotografia:** Mockups de trabalho de clientes, portfolio pieces
**Tratamento:** `img-wrap` com overflow hidden (zoom/fade provavel)
**Poster:** Fallback de video para reduced-motion

---

## 7. Identidade Visual

**Tom:** Profissional e acessivel, startup-focused
**Personalidade:** Energetico (#CBEB3A accent), confiavel (case studies), inovador
**Posicionamento:** "Creative partners" para MVPs e scale-ups
**Valores:** "Great design is not just about how it looks—it's about how it works"
**Mood:** Moderno, minimalista com pops de accent bold

---

## 8. Elementos Proprietarios

**JavaScript:**
- `habito.min.js` — modulo proprietario de orquestracao de animacoes
- GSAP plugins: Flip, ScrollTrigger, **ScrambTextPlugin**, CustomEase
- Tab switching customizado com jQuery

**Interacoes Unicas:**
1. **Split-text line animations** com overflow masking
2. **Dual-direction underline** — animacao bidirecional em links
3. **ScrambTextPlugin** — texto que "embaralha" antes de revelar (efeito matrix/hacker)
4. **Partner carousel** com scroll behavior especifico
5. **Pricing calculator dinamico** com plan switching

**Estrutura de Classes:**
- `g_section-overlay` para visibilidade controlada
- `line-wrap`, `load-split` para targeting de animacao
- Data attributes: `[data-gsap-visible]`, `[data-popup-wrap]`

---

## 9. Blueprint de Seções (Topo → Rodapé)

### S1 — Navigation
- **Tipo:** Header fixo, z-index 99
- **Layout:** Flex — logo "Habito Studio" (esquerda) · links (centro) · toggle mobile (direita)
- **Links:** About · Works · Services · Careers · Pricing
- **Hover:** Underline scale animation (transform-origin shift, 0.6s)
- **Background:** Dark (#181818)

### S2 — Hero (Video Background)
- **Tipo:** Full-screen com vídeo
- **Layout:** Centrado, single column
- **Headline:** "WE Build seamless identity"
- **Subtitle:** "Choose a plan, send in your request, and your design journey starts tomorrow"
- **CTAs:** "About us" + "Explore Plans" (dual)
- **Componentes:** Video player (1920×1080 poster fallback) + play button overlay + close button
- **Background:** Vídeo com poster fallback
- **Padrão ORBTI:** Hero com vídeo background + poster fallback + play overlay

### S3 — Divider (Branding)
- **Tipo:** Elemento decorativo horizontal
- **Conteúdo:** "HABITOSTUDIO" repetido
- **Background:** Dark
- **Uso:** Separador visual de marca

### S4 — About Us
- **Tipo:** Bloco textual informativo
- **Layout:** Single column centrado
- **Headline:** "About Us"
- **Copy:** "At Habito Studio, we're not just a design team — we're your creative partners..."
- **Subsection:** "Our idealist" com mission statement

### S5 — Portfolio (Works)
- **Tipo:** Grid de portfolio
- **Layout:** Grid 6 colunas (colapsável), scroll horizontal
- **Header:** "SELECTED WORKS (2023-2025)"
- **Items (6):** Tumik Suitcase · Aro Construction · Indonesia Fashion Week · Caleste Royale · Charme · Celero
- **Card structure:** Imagem AVIF (~300×300) + título overlay + badge ano + link externo (Behance)
- **Hover:** Scale/opacity nos cards
- **Padrão ORBTI:** Grid de portfolio com overlay de metadados

### S6 — Value Statement
- **Tipo:** Declaração tipográfica grande
- **Layout:** Full-width centrado
- **Headline:** "WE BUILD BRANDING FOR YOUR MVP"
- **Animação:** Scroll-triggered SplitText
- **Padrão ORBTI:** Provocação — tipografia display máxima, sem distrações

### S7 — MVP Benefits
- **Tipo:** Grid de 4 benefícios
- **Layout:** 4 colunas (responsive 1-2)
- **Cards numerados:**
  1. "Fast-Track Your MVP with Seamless Branding"
  2. "Designed for Startups, Built to Scale"
  3. "All-in-One Creative Partner for Your MVP"
  4. "Fast Turnaround, On Your Timeline"
- **Structure:** Número (01-04) + título + parágrafo
- **Padrão ORBTI:** Cards numerados com título + descrição

### S8 — Services
- **Tipo:** Lista multi-categoria
- **Layout:** Grid 3 colunas
- **Categorias:**
  1. Graphic & Branding Design (9 itens)
  2. Illustration & Motion Graphic (8 itens)
  3. UI/UX Design (9 itens)
- **Structure:** Título categoria + list items com checkmark SVG (#CBEB3A stroke)
- **Padrão ORBTI:** Lista de serviços com ícone check + categorização

### S9 — Process (Tabs)
- **Tipo:** Overview com tab toggle
- **Layout:** Duas abas (Project / Subscription)
- **Componentes:** Toggle switch animado (pill slider, cor #CBEB3A) + tab buttons + content panels
- **Copy:** "Think of it as your on-demand design team — without the overhead..."
- **Padrão ORBTI:** Tab toggle com slider pill animado

### S10 — Pricing (Project Plans)
- **Tipo:** Cards de pricing 3 tiers
- **Layout:** Grid 3 colunas
- **Plans:**
  1. Starter — $1,599/brand
  2. Business — $3,899/package (badge "Most Popular 🔥")
  3. Custom — Contact
- **Card structure:** Nome + badge + preço + feature list com checks + CTA "Choose Plan"
- **Highlight:** Business Plan com background diferenciado

### S11 — Pricing (Subscription Plans)
- **Tipo:** Cards de pricing 4 tiers
- **Layout:** Grid 4 colunas flex
- **Plans:** Monthly ($2,899) · Quarter ($2,699) · Custom + features extras
- **Detalhes:** Unlimited requests/revisions, turnaround specs, team size

### S12 — Consultation CTA
- **Tipo:** Inline CTA block
- **Layout:** Centrado com botão
- **Headline:** "Still have any questions? Get a free consultation..."
- **CTA:** "Book a Call"

### S13 — Process Steps
- **Tipo:** 4 steps sequenciais
- **Layout:** Horizontal flow (4 colunas)
- **Steps:** Subscribe Plan → Submit Requests → We Craft, You Review → Approve & Receive
- **Structure:** Número (01-04) + título + descrição

### S14 — Testimonials
- **Tipo:** Carousel de reviews
- **Layout:** Scroll horizontal (6+ cards)
- **Card structure:** Foto circular (~80px) + nome + empresa + ano + quote + tags de serviço
- **Exemplo:** Hugo Cortez (Blomer): "Working with Habito Studio has elevated our projects..."

### S15 — Client Logos
- **Tipo:** Logo band infinito (2 rows)
- **Layout:** Scroll horizontal contínuo
- **Logos:** Bridge, Sahlah, Blomer, Hamlet, Hyllo, Uneek, Solvent Life, OMOC...

### S16 — CTA Final
- **Tipo:** Bloco de conversão
- **Layout:** Centrado full-width
- **Headline:** "Choose a plan, send in your request..."
- **CTA:** "Explore Plans"
- **Spacing:** 60-80px vertical padding

### S17 — Footer
- **Tipo:** Multi-coluna (5-6 cols)
- **Layout:** Flex grid
- **Colunas:** Logo · Nav (Home, About, Works, Services) · Secondary (How it works, Pricing, Privacy, Terms) · Social (Dribbble, Behance, Instagram) · Company Deck CTA
- **Bottom:** Copyright + "Powered by Hatypo Studio" + Back to Top arrow
- **Link Hover:** Scale underline (mesmo da nav)

---

## 9. Mapa de Seções (Section Blueprint)

### SEÇÃO 1 — NAVIGATION
- **Tipo:** Fixed nav bar, z-index:99
- **Layout:** Flex horizontal — logo left, nav links center, menu toggle right (mobile)
- **Conteúdo:** "Habito Studio" · About | Works | Services | Careers | Pricing
- **Hover:** Scale underline animation (transform-origin shift, 0.6s)
- **Mobile:** Menu overlay z-index:0 com toggle responsivo
- **Padrão replicável:** Nav com animated underline no hover (transform-origin animation)

### SEÇÃO 2 — HERO (Video Background)
- **Tipo:** Full-screen com video
- **Layout:** Centrado single column
- **Conteúdo:** "WE Build seamless identity" · "Choose a plan, send in your request..." · "About us" + "Explore Plans"
- **Componentes:** Video player com poster image (1920x1080px), play button overlay, close button
- **Padrão replicável:** Video hero com poster fallback + dual CTA

### SEÇÃO 3 — SECTION DIVIDER (Branding Marquee)
- **Tipo:** Decorative branding element
- **Layout:** Horizontal accent
- **Conteúdo:** "HABITOSTUDIO" texto repetido
- **Padrão replicável:** Marquee brand name como divider entre seções

### SEÇÃO 4 — ABOUT US
- **Tipo:** Text block informacional
- **Layout:** Single column centrado
- **Conteúdo:** "About Us" title · "At Habito Studio, we're not just a design team..." · "Our idealist" + mission statement
- **Padrão replicável:** About section text-heavy com statement de missão

### SEÇÃO 5 — PORTFOLIO (Works Grid)
- **Tipo:** Portfolio showcase grid
- **Layout:** Grid 6 colunas (responsivo), horizontal scroll
- **Conteúdo:** "SELECTED WORKS (2023-2025)" · 6 projetos com metadata
- **Componentes por card:** Image (AVIF ~300x300px) + project title overlay + year badge + Behance link
- **Hover:** Scale/opacity em cards
- **Padrão replicável:** Portfolio grid com year badge + external link

### SEÇÃO 6 — VALUE PROPOSITION (Typography Statement)
- **Tipo:** Large typographic statement
- **Layout:** Full-width centrado
- **Conteúdo:** "WE BUILD BRANDING FOR YOUR MVP" (split multiple lines)
- **Animação:** SplitText plugin scroll-triggered
- **Padrão replicável:** Statement de impacto em type display gigante

### SEÇÃO 7 — MVP BENEFITS (4-Column Grid)
- **Tipo:** Feature grid numerado
- **Layout:** 4 colunas (1-2 cols mobile)
- **Conteúdo:** 4 benefícios numerados (01-04): Fast-Track · Designed for Startups · All-in-One · Fast Turnaround
- **Componentes:** Number badge + title + paragraph
- **Padrão replicável:** Benefits grid 4-col com numeração — excelente para "por que nós"

### SEÇÃO 8 — SERVICES (3-Category List)
- **Tipo:** Service list multi-categoria
- **Layout:** 3 colunas
- **Conteúdo:** Graphic & Branding (9) · Illustration & Motion (8) · UI/UX Design (9)
- **Componentes:** Checkmark SVG (#CBEB3A stroke) antes de cada item
- **Padrão replicável:** Service list 3-col com checkmarks coloridos

### SEÇÃO 9 — PRICING (Tab Toggle)
- **Tipo:** Pricing cards com tab toggle
- **Layout:** Toggle Subscription/Project + 3-4 cards grid
- **Componentes:** Toggle switch pill animado, plan cards com name + badge + price + feature list + CTA
- **Project:** Starter $1,599 · Business $3,899 (🔥 Most Popular) · Custom
- **Subscription:** Monthly $2,899 · Quarter $2,699 · Custom
- **Toggle animation:** Slider pill 0.3s
- **Padrão replicável:** Pricing com toggle subscription/project + highlighted plan

### SEÇÃO 10 — PROCESS STEPS (4-Step Sequential)
- **Tipo:** Process flow
- **Layout:** 4 colunas horizontal (responsive)
- **Conteúdo:** 01 Subscribe → 02 Submit Requests → 03 We Craft, You Review → 04 Approve & Receive
- **Padrão replicável:** Process 4-step linear com numeração

### SEÇÃO 11 — TESTIMONIALS (Carousel)
- **Tipo:** Client reviews carousel
- **Layout:** Horizontal scrolling (6+ cards)
- **Componentes por card:** Profile image circular (~80px) + name + company logo + year + review quote + service tags
- **Animação:** Auto-rotate + manual scroll
- **Padrão replicável:** Testimonial carousel com profile + company logo + tags

### SEÇÃO 12 — CLIENT LOGOS (Infinite Loop)
- **Tipo:** Logo band
- **Layout:** 2 rows horizontal scrolling
- **Conteúdo:** ~11 logos (Bridge, Blomer, Hamlet, etc)
- **Animação:** Loop horizontal contínuo
- **Padrão replicável:** Logo marquee dual-row

### SEÇÃO 13 — FINAL CTA
- **Tipo:** Conversion block
- **Layout:** Centrado full-width
- **Conteúdo:** "Choose a plan, send in your request..." · "Explore Plans"
- **Padding:** 60-80px vertical
- **Padrão replicável:** CTA repetindo headline do hero — bookend strategy

### SEÇÃO 14 — FOOTER
- **Tipo:** Multi-column com credits
- **Layout:** 5-6 colunas desktop
- **Conteúdo:** Logo · Nav links · Secondary links · Social (Dribbble, Behance, Instagram) · Company Deck CTA · Copyright · "Powered by Hatypo Studio"
- **Componentes:** "Back to Top" button com arrow, download icon SVG
- **Hover:** Same scale underline as nav
- **Padrão replicável:** Footer com "Back to Top" + download deck CTA

---

## Takeaway para ORBTI
- **ScrambTextPlugin** (texto scrambled antes de revelar) e um efeito unico e memoravel
- Dual-direction underline em links mostra craft nos micro-detalhes
- Lime green (#CBEB3A) como accent e vibrante e tech-forward
- Split-text line-by-line com overflow masking cria ritmo de leitura cinematografico
- Modelo de pricing com toggle subscription/project e um pattern UX excelente
