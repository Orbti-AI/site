# Design System Analysis: Sandbar (Stream)
**URL:** https://sandbar.com
**Tendencia representada:** Videos curtos + copy snappy
**Data:** 16 de marco de 2026

---

## 1. Paleta de Cores

**Cores Primarias:**
- Off-White/Cream: `#FAF8F0` (background principal)
- Preto: texto, markers, contraste forte
- Branco: `#FFFFFF` overlays e superficies

**Cores de Acento:**
- Cashew/Tan: `var(--cashew)` (estados ativos, highlights)
- Linen: `var(--linen)` (bordas de elementos ativos)

**Funcionais:**
- Overlays brancos transparentes: `rgba(255,255,255,0.4)` a `rgba(255,255,255,0.6)`
- Overlay escuro em video: `rgba(0,0,0,0.3)` quando pausado

**Abordagem:** Minimalismo com tons quentes e neutros. Estetica premium e acessivel.

---

## 2. Tipografia

**Sistema:**
- Base font-size: `62.5%` no HTML (1rem = 10px)
- Tablet: reduz para `50%`
- Font smoothing: `-webkit-font-smoothing: antialiased`

**Recursos:**
- Truncacao com `-webkit-line-clamp` (2 ou 3 linhas)
- Markers de lista: preto para enfase
- Sem font-family declarada — system fonts ou defaults Webflow

---

## 3. Layout / Grid

**Containers:** `.container-medium`, `.container-small`, `.container-large` centralizados
**Breakpoints:** 1200px (desktop), 992px (tablet), 767px (mobile-landscape), 479px (mobile)
**Carousel gap:** 64px default, computado dinamicamente
**Scroll:** `overscroll-behavior: none` (sem rubber-band)

---

## 4. Animacoes

**GSAP:**
- Carousel horizontal com `gsap.timeline()` multi-elemento
- Easing: `power2.inOut` (principal), `power2.out` (scale)
- Duracao: 0.6s para slides, 0.3-0.4s para opacidade

**Video Player:**
- Play/pause: opacidade 0.3s linear
- Interface: fade + translateY 0.6s no hover
- Timeline handle: scale no drag 0.15s ease-in-out

**Scroll Triggers:**
- Z-index layering: centro (z:5), next (z:4), prev (z:3)
- Paragrafos fade com posicao do carousel
- Non-center items: scale(0.8), blur(22px)

**Hover:**
- Setas: `translateX(0.25rem)` 350ms
- Underlines: `scaleX(1)` no hover

---

## 5. Componentes UI

**Video Players (Bunny CDN Custom):**
- **Standard:** Play/pause overlay circular com blur-backdrop (8.5rem diametro), timeline draggable, mute, fullscreen
- **Lightbox:** Mesmo esquema, escala para modal com aspect ratio
- **Background:** Autoplay muted com Intersection Observer para pause/resume
- Estados: idle, ready, loading, playing, paused (via data attributes)

**Navegacao:**
- Header sticky com `.nav.is-scrolled` (trigger a 40%)
- Logo, about/careers, preorder CTA
- Colapsa em mobile

**Carousel:**
- Swiper-based com `.swiper-dot` e `.swiper-arrow`
- Disabled: `opacity: 0.5; pointer-events: none`
- Active: `aria-current="true"`

**Modais:**
- `[data-modal-status="active"]` via `display: flex`
- Dark overlay controlado por atributos

---

## 6. Estilo Grafico

**Video:**
- HLS/MP4 com fallback logic
- 16:9 e 9:16 aspect ratios (responsivo)
- Product renders com texturas de vidro e aluminio

**Icones:**
- SVGs inline com `mask-image`
- Check icon como background-image em estados ativos

**Fotografia:**
- Iluminacao limpa, alto contraste
- Gestures, phone mockups, interface artifacts
- Estilo flat e minimalista

---

## 7. Identidade Visual

**Tagline:** "Think fast"
**Linguagem:** "Private voice ring", "extended self", "hold what you share"
**Tom:** Conversacional e introspectivo ("Thoughts rarely wait")
**Privacidade:** "whisper in a crowd", "silent haptics"
**Mood:** Minimalismo quente (cream + black), product-forward, premium sem ostentacao
**Credibilidade:** Featured in WSJ, TechCrunch, Wired, FastCompany, Bloomberg

---

## 8. Elementos Proprietarios

1. **Custom Video Player (Bunny CDN)** — HLS/MP4 fallback, controles customizados, metadata extraction de M3U8 manifests, timeline dragging com Intersection Observer
2. **Carousel com Greensock Draggable** (nao Swiper) — Real-index tracking, transforms multi-eixo, momentum-based swiping (1.5x touch, 1x desktop)
3. **Blur/scale depth cues** em slides nao-centrais — scale(0.8) + blur(22px) cria profundidade
4. **Data Attribute State Machine** — `[data-player-status]`: idle/ready/loading/playing/paused, habilita updates CSS-only
5. **Analytics granular** — GA4 events customizados: video_event_interaction, image_gallery_swiped, email_submitted

---

## 9. Blueprint de Seções (Topo → Rodapé)

### S1 — Navigation
- **Tipo:** Header fixo
- **Layout:** Flex — logo (esquerda) · links (centro) · CTA (direita)
- **Links:** About · Careers
- **CTA:** "Preorder" → /stream
- **Scroll:** Adiciona `.is-scrolled` via ScrollTrigger ("top top")
- **Visual:** Transparente → solid on scroll

### S2 — Hero (Video Carousel)
- **Tipo:** Full-screen com video background
- **Layout:** Centrado flex vertical
- **Headline:** "Think fast"
- **Subtitle:** "Introducing Stream, the private voice ring that keeps your thinking moving"
- **CTA:** "Learn More" → scroll to #start
- **Componentes:**
  - Video responsivo (16:9 e 9:16 AVIF)
  - Custom play button: circular 8.5rem, blur-backdrop
  - Produto: STREAMRING_99.webp
  - Plyr player: --plyr-color-main: #FAF8F0
- **Animação:** Overlay dark states (0 playing, 0.3 paused), play/pause fade, interface auto-hide during playback
- **Padrão ORBTI:** Hero com video player customizado + controles premium

### S3 — Featured In (Social Proof)
- **Tipo:** Logo bar de publicações
- **Layout:** Flex horizontal centrado, wrapping
- **Logos (5):** WSJ · TechCrunch · Wired · Fast Company · Bloomberg
- **Visual:** SVG, grayscale, espaçamento uniforme

### S4 — Introductory Text
- **Tipo:** Bloco tipográfico
- **Layout:** Single column centrado
- **Headline:** "The mind moves fast. Thoughts rarely wait."
- **Visual:** Branco/light, hierarquia tipográfica pura

### S5 — Video Feature: "A Day With Stream"
- **Tipo:** Video showcase com CTA
- **Layout:** Centrado single column
- **Headline:** "Introducing: A Day With Stream"
- **CTA:** "Watch the Film"
- **Componentes:** Video player (Plyr) com frame poster (main-video-frame.avif)

### S6 — Product Description (3 Features)
- **Tipo:** Grid de 3 features com ícones
- **Layout:** 3 colunas centradas
- **Features:**
  1. **Go** — "Resume & control music & podcasts with phone in pocket"
  2. **Speak** — "Hold to speak & release to send, confirmed with in-ring haptics"
  3. **Think** — "Organize notes, talk through ideas, search web with Inner Voice"
- **Componentes:** Ícone + headline + descrição + imagem gestual (gesture_frame.avif)

### S7 — Product Specs Carousel
- **Tipo:** Carousel horizontal interativo com depth cues
- **Layout:** Centro ativo + prev/next com blur
- **Features (5):**
  1. "Private Mic" — "Whisper in a crowd"
  2. "Glass Touch Surface" — "Hold, tap, swipe"
  3. "Silent Haptics" — "Feel every capture"
  4. "Aluminum-Resin Body" — "Unbelievably light"
  5. "Custom Curved Battery" — "All day use, obsessively tested"
- **Animação:**
  - Centro: scale 1.0, blur 0px, z-index 20
  - Prev/Next: scale 0.8, blur 22px, z-index 10/30
  - Slide transition: 0.6s power2.inOut
  - Draggable com momentum (1.5x touch, 1x desktop)
  - Threshold: 7px desktop / 10px touch
- **Navegação:** Keyboard (arrows), click prev/next, swiper dots
- **Padrão ORBTI:** Carousel com blur/scale depth cues — hierarquia visual 3D

### S8 — App Features Grid
- **Tipo:** Multi-feature alternado
- **Layout:** 5 blocos imagem+descrição
- **Features:** Timeline · Artifacts · Notes · Memory · Export
- **Imagens:** Screenshots AVIF responsivos (Home-1, Home-2, etc.)

### S9 — CTA Card
- **Tipo:** Card com produto + CTA
- **Layout:** Centrado single column
- **Componentes:** Imagem produto (Frame 70.avif) + "Learn More" → /stream

### S10 — Newsletter "Stay Close"
- **Tipo:** Email capture
- **Layout:** Centrado single column
- **Headline:** "Stay Close"
- **Sub:** "Be the first to hear about releases, news..."
- **Form:** Mailchimp integration + success/error states
- **Tracking:** GTM event "email_submitted" com form_name + placement labels

### S11 — Footer
- **Tipo:** Multi-coluna + social
- **Layout:** 4 colunas grid
- **Colunas:** Logo · Company (About, Stream, Contact, Careers) · Social (X, IG, YT) · Legal (Cookies, Privacy, TOS)
- **Bottom:** "© 2026 Sandbar"
- **Background:** Dark

### S12 — Newsletter Bottom (Duplicate)
- **Tipo:** Secondary email capture
- **Headline:** "Stay Updated"
- **Tracking:** Separate GTM com form_label "bottom_form" para distinção no funil

---

## 9. Mapa de Seções (Section Blueprint)

### SEÇÃO 1 — NAVIGATION
- **Tipo:** Fixed sticky header
- **Layout:** Flex horizontal — logo left, menu center, CTA right
- **Conteúdo:** Logo · About | Careers · "Preorder" CTA
- **Scroll:** Adds class `is-scrolled` via ScrollTrigger at "top top"
- **Padrão replicável:** Nav minimal 3-item com CTA de conversão

### SEÇÃO 2 — HERO (Video Carousel)
- **Tipo:** Full-screen com video background
- **Layout:** Centrado flex column
- **Conteúdo:** "Think fast" · "Introducing Stream, the private voice ring..." · "Learn More" (scroll to #start)
- **Componentes:** Video carousel responsivo (16x9 + 9x16 AVIF), product ring image (STREAMRING_99.webp), custom play button (8.5rem diâmetro, circular, blur-backdrop)
- **Player:** Custom Plyr com --plyr-color-main: #FAF8F0
- **Hover:** Custom play button scale(1.1)
- **States:** Video overlay opacity transitions, interface auto-hide durante playback (0.6s cubic-bezier), reappear on hover
- **Padrão replicável:** Hero com video player custom + product shot overlay

### SEÇÃO 3 — FEATURED IN (Publication Logos)
- **Tipo:** Social proof bar
- **Layout:** Flex horizontal centrado
- **Conteúdo:** 5 publication SVGs — WSJ, TechCrunch, Wired, Fast Company, Bloomberg
- **Background:** Light, minimal
- **Padrão replicável:** Press logos bar — credibilidade imediata

### SEÇÃO 4 — INTRO TEXT
- **Tipo:** Text block statement
- **Layout:** Single column centrado
- **Conteúdo:** "The mind moves fast. Thoughts rarely wait."
- **Padrão replicável:** Statement filosófico de transição entre hero e features

### SEÇÃO 5 — VIDEO FEATURE ("A Day With Stream")
- **Tipo:** Video showcase com CTA
- **Layout:** Centrado single column
- **Conteúdo:** "Introducing: A Day With Stream" · "Watch the Film"
- **Componentes:** Video player (same Plyr styling), featured frame image (main-video-frame.avif)
- **Padrão replicável:** Video feature section com CTA "Watch"

### SEÇÃO 6 — PRODUCT DESCRIPTION (3-Column)
- **Tipo:** Feature description grid
- **Layout:** 3 colunas centradas
- **Conteúdo:** Go (music control) · Speak (hold to speak, haptics) · Think (notes, ideas, web search)
- **Componentes:** Icon + título curto + 1-sentence description + image frame
- **Padrão replicável:** Feature triplet com icon + micro-copy — pattern "3 verbos"

### SEÇÃO 7 — PRODUCT SPECS CAROUSEL (Blur/Scale Depth)
- **Tipo:** Interactive horizontal carousel com depth cues
- **Layout:** Carousel grid com active center + prev/next
- **Conteúdo:** 5 specs — Private Mic ("Whisper in a crowd") · Glass Touch · Silent Haptics · Aluminum Body · Curved Battery
- **Componentes:** Draggable slide trigger, keyboard nav (arrow keys), click nav on prev/next, swiper arrows + dot pagination
- **Visual depth:** Center scale:1 blur:0 z:20 · Prev/Next scale:0.8 blur:22px z:10/30 · Gap 64px
- **Animação GSAP:** 0.6s power2.inOut, draggable com momentum, touch 1.5x drag multiplier, 7px desktop / 10px touch drag threshold
- **Padrão replicável:** Carousel com blur+scale depth — hierarquia visual 3D

### SEÇÃO 8 — APP FEATURES (Multi-Feature Grid)
- **Tipo:** Feature showcase multi-block
- **Layout:** 5 blocks flex com image+description pairs alternados
- **Conteúdo:** Timeline · Artifacts · Notes ("Instant capture & organize") · Memory ("Remember everything") · Export ("Share to other apps")
- **Componentes:** Screenshots AVIF responsivos + icon/label + descriptive text
- **Padrão replicável:** Feature showcase alternado com screenshots de app

### SEÇÃO 9 — CTA CARD
- **Tipo:** Content card com CTA
- **Layout:** Centrado single column
- **Conteúdo:** Product image (Frame 70.avif) · "Learn More" → /stream
- **Padrão replicável:** CTA visual com product shot

### SEÇÃO 10 — NEWSLETTER "STAY CLOSE"
- **Tipo:** Email capture
- **Layout:** Centrado single column
- **Conteúdo:** "Stay Close" · "Be the first to hear about releases..." · Email input + Submit
- **Componentes:** Mailchimp form, success/error messages, GTM event tracking (email_submitted, form_name, form_label)
- **Padrão replicável:** Newsletter com tracking granular (top vs bottom form)

### SEÇÃO 11 — FOOTER
- **Tipo:** Multi-column footer
- **Layout:** 4 colunas + social
- **Conteúdo:** Logo · Company (About, Stream, Contact, Careers) · Social (X, IG, YT) · Legal (Cookies, Privacy, TOS) · "© 2026 Sandbar"
- **Background:** Dark
- **Padrão replicável:** Footer 4-col compact

### SEÇÃO 12 — BOTTOM NEWSLETTER (Duplicate)
- **Tipo:** Email capture secondary
- **Conteúdo:** "Stay Updated" · "Get early updates, exclusive drops..." · Separate GTM tracking (form_label: "bottom_form")
- **Padrão replicável:** Dual newsletter placement (top + bottom) com tracking separado para funnel analysis

---

## Takeaway para ORBTI
- Paleta cream (#FAF8F0) + preto e uma alternativa elegante ao branco puro
- Video player customizado com state machine via data attributes e um padrao avancado
- Blur + scale em itens nao-focados do carousel cria hierarquia visual forte
- "Think fast" — copy de 2 palavras como tagline e o maximo do minimalismo
