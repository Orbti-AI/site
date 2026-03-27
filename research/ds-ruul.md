# Design System Analysis: Ruul.io
**URL:** https://ruul.io
**Tendencia representada:** Copy minimalista e direto
**Data:** 16 de marco de 2026

---

## 1. Paleta de Cores

**Sistema via CSS Variables:**
- `--text--text-brand` (azul/accent)
- `--background--background-primary` (fundo principal)
- `--background--background-light` (fundo claro)
- `--border--border-secondary` (bordas)
- `--text--text-tertiary` (texto secundario)

**Sombras:** RGBA(26, 25, 37) em opacidades 0.04-0.06 para profundidade sutil
**Tom geral:** Claro, minimalista com neutros escuros e accent de marca

---

## 2. Tipografia

**Fonte:** Inter (Google Fonts)
**Pesos:** 300, 400, 500, 600, 700
**Hierarquia:** Headlines grandes ("INDEPENDENT'S PAY BUTTON") + copy de suporte
**Estilo:** Sans-serif limpo e moderno priorizando legibilidade e acessibilidade

---

## 3. Layout / Grid

**Estrutura:**
- Navegacao horizontal com dropdowns e auth links a direita
- Hero full-width centralizado com copy + CTA proeminente
- Features: colunas alternadas texto-imagem
- Carousel/Marquee: galeria horizontal (44s CSS animation loop)
- Cards de perfil: cover images, usernames, hover
- Footer multi-coluna (produto, recursos, ferramentas)

---

## 4. Animacoes

**Marquee:** Scroll horizontal continuo (44s linear infinite)
**Hover:** Background shifts, icon color changes, box-shadow transitions
**Keyframe:** `work-example` com translateX transforms
**Touch:** JavaScript detecta touch capability para interacoes responsivas

---

## 5. Componentes UI

**Navegacao:**
- Dropdowns com icones de feature
- Hover: background + texto + sombra mudam

**Botoes:**
- CTAs "Get started" com seta
- Accent de marca consistente

**Cards:**
- Perfis com cover images e @handles
- Links para perfis Ruul.Space
- Overlay de texto minimalista

**Formularios:**
- Email input com submission
- Username com redirect dinamico
- Estados de erro tratados

**Checkout Cards:**
- Mockups com pricing
- Licenca e breakdowns itemizados

---

## 6. Estilo Grafico

**Ilustracoes:**
- Personagens vibrantes e coloridos (tematica tropical)
- Alta saturacao com backgrounds abstratos
- Representacao inclusiva de profissionais diversos

**Icones:** Setas SVG monocromaticas, consistentes
**Imagens:** Mockups de produto (Avif/WebP), perfis reais, logos (Toyota, KPMG, Klarna)
**Fotografia:** Screenshots de interface limpos e contemporaneos

---

## 7. Identidade Visual

**Tom:** Suportivo e empoderador — "You chose independence. We make sure you keep it"
**Copy:** Conversacional — "Sell services like ordering food"
**Mood:** Profissional porem acessivel, otimismo empreendedor
**Valores:** Independencia, simplicidade, alcance global

---

## 8. Elementos Proprietarios

1. **Ruul.Space** — Storefronts pessoais de marca como diferenciador
2. **"One link for everything"** — Portfolio + vendas integrados
3. **Merchant of Record** — Posicionamento MoR (billing, tax, compliance)
4. **Stablecoin payout** — Crypto como opcao de pagamento
5. **Social proof ativo** — Trustpilot + perfis reais + "$200M+ transactions"
6. **Localizacao dinamica** — Deteccao de idioma + parametros em links

---

## 9. Blueprint de Seções (Topo → Rodapé)

### S1 — Navigation
- **Tipo:** Header sticky
- **Layout:** Flex — logo (esquerda) · menu (centro) · CTAs (direita)
- **Menu:** Platform · For Contractors · For Businesses · Pricing · Resources
- **Dropdown:** Ícones + labels (Send Invoices, Get Paid, Manage Work)
- **Business submenu:** Onboard, Pay, Manage, Bulk Payouts, Compliance
- **CTAs:** "Get Started" + "Sign in"
- **Font:** Inter, hover accent verde (#389154)

### S2 — Hero
- **Tipo:** Value proposition centralizada
- **Layout:** Single column centrado, max-width container
- **Headline:** "We help contractors and businesses work together, handling invoicing, payments, and compliance."
- **Subheading:** "Start in minutes. Get paid tomorrow."
- **CTAs:** "Get Started" (primary) + "Sign in with Google" (secondary)
- **Componentes:** 2 mockups de dashboard empilhados + badge milestone "$1 billion 🎉"
- **Background:** Branco com grid pattern sutil

### S3 — Logo Bar (Social Proof)
- **Tipo:** Carousel com gradient mask
- **Layout:** Scroll horizontal com fade nas bordas
- **Header:** "Trusted by thousands of teams & organisations"
- **Logos:** UN, McKinsey, Toyota, Sotheby's, Klarna, KPMG, MIT
- **Visual:** Logos grayscale, fundo branco

### S4 — How It Works
- **Tipo:** Processo em 3 steps
- **Layout:** Grid 3 colunas numeradas
- **Header:** "[01] HOW IT WORKS" + "Invoice, get paid, and stay tax ready..."
- **Steps:**
  1. **Invoice** — ícone file-text · "Send globally accepted invoices" · "Invoice issued by Ruul Inc."
  2. **Get Paid** — ícone money · "Get paid in 140 currencies, including crypto" · "Payout within 1 business day"
  3. **Stay Organized** — ícone folder · "Keep invoices, receipts tied to each payment"
- **CTA por step:** "Learn more"
- **Padrão ORBTI:** Steps numerados com ícone + título + detalhes + CTA

### S5 — Country Support
- **Tipo:** Badge de cobertura global
- **Layout:** Texto centrado + grid de flags
- **Headline:** "Supported in 190 countries"
- **Sub:** "with globally accepted VAT invoices"
- **Visual:** ~14 ícones de bandeiras SVG

### S6 — Platform Features
- **Tipo:** Showcase alternado texto-imagem
- **Layout:** 2 colunas alternando (imagem esquerda/direita)
- **Header:** "[02] PLATFORM" + "A platform built to make contract work easy"
- **Features (5):**
  1. Global Support — globe icon · "190 countries, 140 currencies"
  2. Customer Support — chat icon · "Talk to a real person"
  3. No Company Required — shield icon · "Invoice without a registered company"
  4. Fast Payouts — clock icon · "Payout in one business day"
  5. Payment Methods — bank icons grid · Citi, Santander, HSBC, Wise, Payoneer, Revolut, BBVA, Barclays, PayPal
- **Padrão ORBTI:** Features alternadas com ícone + texto + imagem de suporte

### S7 — Exclusive Features
- **Tipo:** Diferenciação premium
- **Layout:** Grid 3 colunas
- **Header:** "[03] EXCLUSIVE TO RUUL"
- **Cards:**
  1. Subscriptions — "Charge clients automatically" · mockup billing
  2. Early Pay — "Access earnings before client pays" · mockup early-pay
  3. Crypto Payout — "Get paid in crypto" · mockup crypto
- **CTA por card:** "Learn more"

### S8 — Testimonials
- **Tipo:** Cards de depoimento
- **Layout:** 3 colunas com avatar + quote + nome/título
- **Depoimentos (3):** Luciano (Architect) · Anestis (UX Designer) · Adrian (QA Engineer)
- **Visual:** Avatar, texto de quote, nome + profissão

### S9 — Statistics
- **Tipo:** KPIs em números grandes
- **Layout:** 3 colunas métricas
- **Métricas:** $1.18bn transactions · 240k contractors · 96.4% satisfaction
- **Padrão ORBTI:** Stat cards com counter animation

### S10 — FAQ
- **Tipo:** Accordion de perguntas frequentes
- **Layout:** 2 colunas (FAQ esquerda + CTAs direita)
- **CTAs:** "Visit knowledge base" + "Talk to support"
- **Perguntas (3):** How does Ruul work · Who can use · Restricted countries

### S11 — CTA Final
- **Tipo:** Bloco de conversão
- **Layout:** Single column centrado
- **Headline:** "Start in minutes. Get paid tomorrow. No setup cost. No monthly fees."
- **CTAs:** "Get Started" + "Sign in with Google"

### S12 — Footer
- **Tipo:** Multi-coluna
- **Colunas:** For Contractors (7 links) · For Businesses (7) · Resources (8)
- **Bottom:** Copyright 2018-2026 · Terms/Privacy · Social (Instagram, X, Facebook, LinkedIn)

---

## 9. Mapa de Seções (Section Blueprint)

### SEÇÃO 1 — NAVIGATION
- **Tipo:** Fixed/Sticky header
- **Layout:** Flex horizontal — logo left, menu center, CTAs right
- **Conteúdo:** Logo Ruul · Platform | For Contractors | For Businesses | Pricing | Resources · "Get Started" + "Sign in"
- **Componentes:** Dropdowns com ícones + text labels (Send Invoices, Get Paid, Manage Work), sub-menus por persona (Contractor vs Business)
- **Hover:** Green accent #389154
- **Padrão replicável:** Nav com toggle persona (Contractor/Business) — pattern dual-audience

### SEÇÃO 2 — HERO
- **Tipo:** Main value proposition centrado
- **Layout:** Single column centrado, max-width container
- **Conteúdo:** "We help contractors and businesses work together, handling invoicing, payments, and compliance." · "Start in minutes. Get paid tomorrow." · "Get Started" + "Sign in with Google"
- **Componentes:** 2 dashboard screenshot mockups empilhados, milestone badge "$1 billion 🎉"
- **Background:** White com grid pattern overlay sutil
- **Padrão replicável:** Hero com headline funcional + screenshots empilhados + celebration badge

### SEÇÃO 3 — SOCIAL PROOF (Logo Carousel)
- **Tipo:** Trust/credibility marquee
- **Layout:** Horizontal scrolling com fade gradient mask
- **Conteúdo:** "Trusted by thousands" · Logos: United Nations, McKinsey, Toyota, Sotheby's, Klarna, KPMG, MIT
- **Animação:** CSS mask gradient (fade left/right edges), auto-scroll
- **Padrão replicável:** Logo marquee com gradient mask nas bordas

### SEÇÃO 4 — HOW IT WORKS (3-Step Process)
- **Tipo:** Three-step process flow
- **Layout:** 3 colunas iguais com numbered steps
- **Label:** "[01] HOW IT WORKS"
- **Conteúdo:** Step 01 Invoice (icon file-text) · Step 02 Get Paid (icon money) · Step 03 Stay Organized (icon folder)
- **Componentes por step:** Icon SVG + título + descrição + 2 bullet points + "Learn more" CTA
- **Padrão replicável:** Process steps numerados com ícone + bullets — excelente para "como funciona"

### SEÇÃO 5 — COUNTRY SUPPORT
- **Tipo:** Global coverage indicator
- **Layout:** Texto centrado + grid de flag icons
- **Conteúdo:** "Supported in 190 countries" + "globally accepted VAT invoices"
- **Componentes:** ~14 flag SVGs em grid responsivo
- **Padrão replicável:** Global reach com flags + número de países

### SEÇÃO 6 — PLATFORM (Feature Showcase Alternado)
- **Tipo:** Feature showcase com imagem/texto alternado
- **Layout:** Two-column alternating (image left/right)
- **Label:** "[02] PLATFORM"
- **Conteúdo:** 5 features — Global Support (globe) · Real Human Support (chat) · No Company Required (shield) · Fast Payouts (24h clock) · Payment Methods (bank icons grid)
- **Componentes por feature:** Icon + título + descrição + imagem associada, payment logos grid (Citi, Wise, PayPal, Revolut, Barclays)
- **CTAs:** "Sign in with Google" + "Create your first invoice"
- **Padrão replicável:** Feature alternating layout com ícone + imagem — pattern zigzag

### SEÇÃO 7 — EXCLUSIVE FEATURES (3-Card Grid)
- **Tipo:** Feature differentiation / premium
- **Layout:** 3 colunas iguais
- **Label:** "[03] EXCLUSIVE TO RUUL"
- **Conteúdo:** Subscriptions · Early Pay · Crypto Payout
- **Componentes por card:** Título + descrição + "Learn more" CTA + mockup image (AVIF)
- **Padrão replicável:** Premium features em cards 3-col com mockup por card

### SEÇÃO 8 — TESTIMONIALS
- **Tipo:** Social proof carousel
- **Layout:** 3 colunas de testimonial cards
- **Conteúdo:** 3 quotes — Luciano Landaeta (Architect) · Anestis Goudas (UX Designer) · Adrian Lazea (QA Engineer)
- **Componentes por card:** Avatar (webp) + quote + name + title
- **Padrão replicável:** Testimonial cards 3-col com avatar + quote

### SEÇÃO 9 — STATISTICS/METRICS
- **Tipo:** KPI display
- **Layout:** 3 colunas com números grandes
- **Conteúdo:** $1.18bn (transactions) · 240k (contractors) · 96.4% (satisfaction)
- **Componentes:** Large number + supporting label text
- **Padrão replicável:** Stats grid com counter animation + label — alta conversão

### SEÇÃO 10 — FAQ
- **Tipo:** FAQ accordion
- **Layout:** 2 colunas — FAQ list left, CTA buttons right
- **Conteúdo:** 3 perguntas expandíveis + "Visit knowledge base" + "Talk to support"
- **Padrão replicável:** FAQ split-layout com CTAs laterais

### SEÇÃO 11 — FINAL CTA
- **Tipo:** Bottom conversion
- **Layout:** Single column centrado
- **Conteúdo:** "Start in minutes. Get paid tomorrow. No setup cost. No monthly fees." · "Get Started" + "Sign in with Google"
- **Background:** White com pattern overlay
- **Padrão replicável:** CTA final com value prop + zero friction messaging

### SEÇÃO 12 — FOOTER
- **Tipo:** Multi-column footer
- **Layout:** 4 colunas — For Contractors (7 links) · For Businesses (7) · Resources (8) · Logo + copyright + legal + social (Instagram, X, Facebook, LinkedIn)
- **Background:** Dark
- **Padrão replicável:** Footer 4-col com agrupamento por persona

---

## Takeaway para ORBTI
- Copy conversacional e direto ("Sell services like ordering food") = referencia de minimalismo
- Inter em 5 pesos = hierarquia rica com uma unica familia
- Ilustracoes com alta saturacao criam energia visual
- Marquee de 44s com perfis reais = social proof em movimento
- CSS variables para todo o sistema de cores = facil theming
