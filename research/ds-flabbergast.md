# Design System Analysis: Flabbergast Agency
**URL:** https://flabbergast.agency
**Tendencia representada:** Navegacao TL;DR / pitch deck
**Data:** 16 de marco de 2026

---

## 1. Paleta de Cores

**Cores Primarias:**
- Preto: #000000
- Branco: #FFFFFF
- Cyan-Bluish Gray: #abb8c3

**Cores de Acento:**
- Pale Pink: #f78da7
- Vivid Red: #cf2e2e
- Luminous Vivid Orange: #ff6900
- Vivid Green Cyan: #00d084
- Vivid Cyan Blue: #0693e3
- Vivid Purple: #9b51e0

**Gradientes:** Multiplos presets incluindo cyan-to-purple, cool-to-warm spectrum, luminous dusk

---

## 2. Tipografia

**Tamanhos:**
- Small: 13px
- Medium: 20px
- Large: 36px
- X-Large: 42px

**Hierarquia:** Display grande para headlines (42px+), medium para body, variacao minima de peso

---

## 3. Layout / Grid

**Sistema:**
- Flexbox com 0.5em gaps
- Layouts de coluna com 2em gaps para templates de post
- 1.25em spacing para itens relacionados
- Containment responsivo para imagens (3000px x 1500px aspect ratios)

---

## 4. Animacoes

**Documentadas:**
- Link prefetching com configuracoes conservadoras
- Hover tracking habilitado
- Analytics beacon-based para tracking de interacoes
- Minimas animacoes explicitas no markup (site focado em conteudo)

---

## 5. Componentes UI

**Navegacao:**
- Menu primario com dropdown Projects (6 case studies)
- Links secundarios: Culture, Careers, Services, Contact
- Header inclui acesso a pitch deck

**Botoes:**
- "Learn More", "Let's Talk", "Contact" CTAs
- Estilizacao consistente

**Cards:**
- Carousel de portfolio com 5 itens + metadata (datas, tipo de servico, status)

---

## 6. Estilo Grafico

- Favicon 512x512px
- Abordagem baseada em fotografia para case studies
- Estetica minimalista focada em portfolio

---

## 7. Identidade Visual

**Tom:** "Building astonishing digital solutions" — confianca e sofisticacao
**Personalidade:** Direto, ambicioso, focado em qualidade
**Mensagem-chave:** "Good is not where we stop" — padrao alto e melhoria continua
**Diferencial:** "Disdain for mediocrity", linguagem "uncomplicated" e "common sense"
**Politica:** Sem project managers — modelo de ownership individual

---

## 8. Elementos Proprietarios

1. **Navegacao TL;DR** — Menu com opcao pitch deck para visao geral rapida da agencia
2. **No project managers policy** — Modelo de ownership individual diferenciado
3. **Portfolio-centric design** — Homepage dominada por case studies rotativas
4. **Estetica minimal** — Whitespace-heavy, navegacao limpa
5. **Apollo.io + Matomo** — Integracao de analytics customizada

---

## 9. Mapa de Seções (Section Blueprint)

### SEÇÃO 1 — NAVIGATION
- **Tipo:** Fixed nav bar
- **Layout:** Flex horizontal — logo left, menu center, CTA right
- **Conteúdo:** "FLABBERGAST" · PROJECTS (dropdown) | Culture | Careers | Services · "Contact" + Pitch deck link
- **Componentes:** Dropdown com 6 case studies
- **Padrão replicável:** Nav com pitch deck link — pattern B2B direto

### SEÇÃO 2 — HERO (Animated Carousel)
- **Tipo:** Large hero com background carousel
- **Layout:** Centrado vertical stack, full-width
- **Conteúdo:** "Building astonishing digital solutions." · "We help businesses design, develop, and position their products..."
- **Componentes:** Placeholder boxes rotativo (5 items), project imagery cycling
- **Padrão replicável:** Hero com carousel de projetos em background

### SEÇÃO 3 — SERVICES/PROCESS (4-Column Numbered)
- **Tipo:** Numbered process grid
- **Layout:** 4 colunas iguais flex
- **Conteúdo:** 01 User Research · 02 Product Design · 03 Branding · 04 Mobile & Web Development · "Learn more" CTA
- **Padrão replicável:** Process grid 4-col numerado — clean e direto

### SEÇÃO 4 — PROJECTS CAROUSEL
- **Tipo:** Interactive project carousel
- **Layout:** Horizontal scrolling com navegação
- **Conteúdo:** 5 projects — World · Jellybean · World app · Nolla · Final Offer
- **Componentes por card:** Project image + service type badge (Design, Development, Design|Development) + timeline (ongoing, 2021-2022, etc)
- **Navegação:** Numbered pagination (10/5), dots 1-5, arrow buttons
- **Padrão replicável:** Project carousel com service badge + timeline metadata

### SEÇÃO 5 — VALUE PROPOSITION
- **Tipo:** Text statement centrado
- **Layout:** Single column
- **Conteúdo:** "Stunningly simple – our approach is focused on uncomplicated and common sense solutions."
- **Padrão replicável:** One-liner value prop com whitespace generoso

### SEÇÃO 6 — COMPANY PHILOSOPHY
- **Tipo:** Descriptive content block
- **Layout:** Centrado com texto left-aligned
- **Conteúdo:** "It takes more than just an agency..." · No project managers policy · Ownership culture
- **CTA:** "LET'S TALK" button proeminente
- **Padrão replicável:** Philosophy block com CTA bold

### SEÇÃO 7 — TEAM/CULTURE
- **Tipo:** Mission-driven content
- **Layout:** Centrado full-width
- **Conteúdo:** "A handpicked team of experts, driven by problem-solving and a deeply rooted disdain for mediocrity."
- **Componentes:** Stats display (products delivered + team size)
- **Padrão replicável:** Team statement com metrics inline

### SEÇÃO 8 — BLOG (Single Article)
- **Tipo:** Latest content feature
- **Layout:** Single featured article
- **Conteúdo:** "Sending and receiving messages with XMTP: Beyond the Docs" · 19.03.2026
- **Padrão replicável:** Single featured blog post — minimal

### SEÇÃO 9 — LARGE CTA (Staggered Text)
- **Tipo:** CTA com artistic text arrangement
- **Layout:** Centrado com text staggerado/artistic
- **Conteúdo:** "Your Vision, Our Expertise. Let's connect." · Staggered lines: "Designers and DEVELOPERS who BUILD products that your users LOVE!"
- **Sub-tagline:** "Good is not where we stop. It's where we begin."
- **CTA:** "Let's talk"
- **Padrão replicável:** CTA com tipografia artística staggered — pattern agency-style

### SEÇÃO 10 — FOOTER
- **Tipo:** Multi-column footer
- **Layout:** Grid 3-4 colunas
- **Conteúdo:** Projects (6 links) · About Us (5 links) · Legal (2 links) · "FLABBERGAST agency" + © flb 2026
- **Padrão replicável:** Footer 3-col agency com project list

---

## Takeaway para ORBTI
- Conceito de pitch deck navegavel e poderoso para B2B
- "No project managers" como diferencial de mensagem — cada marca precisa de um posicionamento forte
- Whitespace-heavy com portfolio central e o pattern ideal para agencias/servicos
- Paleta com multiplos accents vibrantes mostra a tendencia de "explosao de cor"
