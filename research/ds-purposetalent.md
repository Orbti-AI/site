# Design System Analysis: Purpose Talent
**URL:** https://purposetalent.xyz
**Tendencia representada:** Tipografia como identidade
**Data:** 16 de marco de 2026

---

## 1. Paleta de Cores

**Cores Primarias:**
- Preto: #1E1E1E (texto principal, acentos)
- Yellow/Gold: usado extensivamente para highlights e animacoes
- Purple: accent secundario
- Red: accent terciario

**Neutros:**
- Light Brown-Gray: #A79785 (hover states, elementos inativos)
- Branco: background principal

**Abordagem:** Alto contraste, fundo claro com cores vibrantes para elementos interativos e animacoes.

---

## 2. Tipografia

**Fonte Principal:** Raleway (com extensoes cyrillic e latin)
**Pesos disponiveis:** 100-900

**Hierarquia:**
- Display: "Work that matters", "People make businesses" (hero sections)
- Body: peso padrao para legibilidade
- Feature: Bold (600-700) para headers de secao
- Numeros: `.num-anim` para estatisticas animadas

**Caracteristica:** Sans-serif clean e moderno com enfase em legibilidade e estetica contemporanea.

---

## 3. Layout / Grid

**Breakpoints:**
- Desktop: min-width 992px
- Tablet: 768px-991px
- Mobile: 480px-767px
- Small Mobile: max-width 479px

**Organizacao:**
- Hero com GIFs animados
- Service cards numerados (01-04) em grid
- Carousel sliders para stories e logos de parceiros
- Footer full-width com informacoes de contato

**Grid:** Flexbox com contagens de coluna variadas por breakpoint; Slick slider para carousels

---

## 4. Animacoes

**Entrada Inicial:**
- Elementos traduzidos 105% para baixo (translate3d) com opacity:0
- Reveal staggerado via scroll triggers

**Transforms 3D:**
- rotateZ: -27deg, 160deg, -20deg
- rotateX: 180deg (efeitos de profundidade)
- rotateY: 180deg (flips 3D)
- Scale: 0.9 para animacoes de entrada
- `preserve-3d` transform-style

**Scroll:**
- `inView()` function trigga animacoes quando elementos entram no viewport
- `animateValue()` conta numeros com 1500ms duracao
- **Color-burn blend mode** em overlays de noise

**Hover:**
- Transicoes de background (.ftr-btn:hover → light-brown-gray)
- Mudancas de cor em elementos aninhados

**Adaptacao Responsiva:**
- Sets de animacao diferentes para mobile (<479px) vs desktop
- Angulos de rotacao mudam por breakpoint (ex: rotateZ -27deg → 60deg)

---

## 5. Componentes UI

**Navegacao:**
- Header sticky com **display de horario** (timezone NY, moment.js)
- Hamburger mobile com close state
- CTAs: "Complete your team" / "Find your rhythm"

**Botoes:**
- Primario: fundo amarelo com shift de cor no hover
- Secundario: text-based com indicadores de seta
- Elemento quadrado de accent dentro do container do botao

**Cards:**
- Servicos: badge numerado (01-04), icone, titulo, descricao
- Stories: thumbnail, data, tempo de leitura, link "Read"
- Logos de parceiros: carousel com dot indicators

**Sliders:** Slick carousel com dot indicators customizados

---

## 6. Estilo Grafico

**Ilustracoes:**
- **GIFs animados** como assets visuais primarios
- Formas geometricas abstratas coloridas
- Series numeradas (Static-1 a Static-6) em cores variadas
- Vetores SVG tracados para layering de logo

**Icones:**
- Service: binoculars, croissant, mail (64px webp)
- Emoji-style: flag, lightning, heart, coffee, flower, star (120px webp)
- SVG customizados para secoes company/candidate

**Fotografia:**
- Headshot do fundador (Andrew Blancato) em webp
- Thumbnails de stories (jpg)
- Design-led, nao photography-led

**Estilo:** Bold, moderno, playful — enfase em elementos ilustrados sobre fotorealismo.

---

## 7. Identidade Visual

**Tom:** Acessivel e profissional ("We've been there, we know what it takes")
**Personalidade:** Energetico, humanistico, transparente e intencional
**Valores:** Impact-driven, inovacao, empatia, etica, pensamento de longo prazo
**Mood:** Vibrante, moderno, startup-oriented com undertones sofisticados

---

## 8. Elementos Proprietarios

1. **Contadores de estatistica animados** — Sistema customizado que ativa no scroll com 1500ms duracao
2. **Biblioteca de Transform 3D** — Combinacoes extensivas de rotateX/Y/Z raramente vistas em sites de talent
3. **Sistema de Carousel em camadas** — Multiplas instancias Slick independentes com comportamentos responsivos por breakpoint
4. **Header com horario dinamico** — NYC timezone via moment.js, criando "liveness" e profissionalismo global
5. **Color-burn noise overlay** — `mix-blend-mode` adicionando textura tatil rara no segmento
6. **Animacoes responsivas adaptativas** — Sets de animacao completamente diferentes por breakpoint

---

## 9. Mapa de Seções (Section Blueprint)

### SEÇÃO 1 — NAVIGATION
- **Tipo:** Fixed header com horário dinâmico
- **Layout:** Flex horizontal — logo left, persona links center (Companies/Candidates com ícones binoculars/croissant), location+time right, hamburger mobile
- **Conteúdo:** Purpose Talent (yellow) · Companies | Candidates · "New York | 9:41am" · Contact
- **Componentes:** moment.js timezone display (NYC), ícones por persona
- **Padrão replicável:** Nav com live timezone — transmite "global presence"

### SEÇÃO 2 — HERO (Animated GIF Background)
- **Tipo:** Full-screen com animated elements
- **Layout:** Centrado vertical stack
- **Conteúdo:** "Work that matters" · "Search + Talent Consultancy" · "Connecting groundbreaking companies with extraordinary talent" · "Learn more" + "Get in touch"
- **Componentes:** Animated GIF background (Static-6-yellow.gif), hero person image (animated GIF 1600px transparent)
- **Background:** Yellow animated gradient
- **Animação:** Text translate up 105% on load, opacity fade-ins staggered
- **Padrão replicável:** Hero com GIF animado como background — energético e memorável

### SEÇÃO 3 — VALUE PROPOSITION
- **Tipo:** Feature/benefit block
- **Layout:** Vertical stack centrado
- **Conteúdo:** "People make businesses" · "We've been there. We know what it takes." · Paragraph (Kickstarter, Casper, Etsy background)
- **Background:** 3 animated GIFs decorativos
- **Padrão replicável:** Value prop com credenciais de fundador inline

### SEÇÃO 4 — DUAL CTA (2-Column Persona)
- **Tipo:** Dual CTA cards com testimonials
- **Layout:** 2 colunas grid (1col mobile)
- **Left:** Illustration "for-companies" + quote (Sarah, HR Google) + "Complete your team" CTA
- **Right:** Illustration "for-candidates" + quote (Ruby Hoose) + "Find your rhythm" CTA
- **Padrão replicável:** Split persona CTA com testimonial embutido — converte duas audiências simultâneas

### SEÇÃO 5 — SERVICES (4-Column Numbered)
- **Tipo:** Feature grid numerado
- **Layout:** 4 colunas flex (2→1 mobile)
- **Conteúdo:** "Flexible, integrated talent partners" · 01 Executive Search (lightbulb 64px) · 02 Next-Gen Search (flower) · 03 Coaching (book) · 04 Talent Strategy Consulting (lamp)
- **Componentes por card:** Number badge + icon 64px + title + description
- **Background:** Animated GIFs decorativos
- **Padrão replicável:** Services 4-col com ícone + numeração — informativo e clean

### SEÇÃO 6 — PARTNERSHIP VALUES (6-Value Grid)
- **Tipo:** Values proposition grid
- **Layout:** 3×2 flex grid
- **Conteúdo:** "We love partnering with businesses who are..." · 6 values com ícones 120px
- **Cards:** Driven by impact (flag) · Breaking new ground (lightning) · Putting people first (heart) · Building great teams (coffee) · Growing ethically (flower) · Intentional & transparent (star)
- **Animação:** Opacity transitions on scroll
- **Padrão replicável:** Values grid 3×2 com emoji-style icons — humaniza a marca

### SEÇÃO 7 — STORIES CAROUSEL
- **Tipo:** Slick carousel slider
- **Layout:** 2 colunas desktop, 1col mobile
- **Conteúdo:** "Stories - Updates, insights and stories" · 3 story cards com thumbnail + date + read time + link
- **Componentes:** Prev/next arrows, "All Stories" CTA
- **Mobile:** Dots indicator, single column
- **Padrão replicável:** Blog/stories carousel com read time metadata

### SEÇÃO 8 — FOUNDER (About Bio)
- **Tipo:** Bio section com portrait
- **Layout:** Flex horizontal (image left, text right)
- **Conteúdo:** "Working with Purpose" · "Purpose Talent. since 2020" · "founded by Andrew Blancato" · LinkedIn link
- **Componentes:** Founder portrait (webp), decorative SVG traces, LinkedIn CTA "Connect with Andrew"
- **Padrão replicável:** Founder bio com portrait + social CTA — personal branding

### SEÇÃO 9 — PARTNER LOGOS (Auto-Carousel)
- **Tipo:** Logo carousel infinito
- **Layout:** Horizontal repeating rows
- **Conteúdo:** "Companies WE'RE TRUSTED BY" · 10 logos (Turquoise Health, Kickstarter, Etsy, Casper, Outschool, etc)
- **Animação:** Continuous horizontal scroll infinite
- **Padrão replicável:** Logo carousel infinito com label de contexto

### SEÇÃO 10 — FOOTER/CONTACT
- **Tipo:** Contact section + footer grid
- **Layout:** Centrado + 2 colunas bottom
- **Conteúdo:** "Contact - ready to connect?" · andrew@purposetalent.xyz · GIFs decorativos
- **Footer:** Logo + copyright "New York © 2020-2024" · "For companies" + "For candidates" + "Back to top" com arrows
- **Padrão replicável:** Footer com email direto + persona links + back-to-top

---

## Takeaway para ORBTI
- **Raleway** em peso 100-900 cria hierarquia rica com uma unica familia
- Transforms 3D (rotateX/Y/Z) nos reveals criam profundidade e sofisticacao
- Color-burn noise overlay adiciona textura organica sutil — anti-flat-design
- Display de horario real-time no header e um toque de "liveness" interessante
- GIFs animados como assets primarios e uma escolha ousada e memoravel
- Contadores de estatistica com scroll trigger e um pattern de engajamento comprovado
