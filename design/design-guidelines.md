# ORBTI — Diretrizes de Design do Site
**v1.0 — Março 2026**

---

## 1. Princípios Visuais

### 1.1 Dark-First, Warm Always
O site da ORBTI é escuro por padrão — near-black com toques quentes. Usamos pretos profundos (`#0A0808` bg principal, `#0E0909` surface/cards, `#120B0B` surface-deep) com um sutil undertone warm. **Regra de fundo:** o máximo de tom avermelhado chapado em fundos de seção é `#120B0B` — mais que isso fica enjoativo e satura o visual. Cards podem usar `#0E0909`. O coral e o terracotta aparecem apenas como acentos vibrantes (textos, bordas, CTAs), nunca em backgrounds chapados. A sensação deve ser de **observatório noturno**: escuro, profundo, com energia concentrada nos pontos que importam. Um grid quadriculado sutil (`rgba(253, 245, 241, 0.04)`) cobre todo o fundo do site, reforçando o DNA tech.

### 1.2 Sofisticação sem Decoração
Cada elemento visual deve ter propósito. Preferimos espaço negativo generoso a encher telas de conteúdo. A hierarquia é criada pela tipografia e cor, não por borders pesados ou boxes excessivos. Menos é mais — mas menos com intenção.

### 1.3 Tech com Alma
A ORBTI é tecnologia, mas com personalidade humana. Usamos JetBrains Mono para marcar o DNA tech (labels, dados, código), mas Inter traz acessibilidade e calor. O equilíbrio entre mono e sans é o que define o visual da marca.

### 1.4 Movimento com Intenção
Animações existem para guiar o olho e reforçar a narrativa, nunca para decorar. Cada transição conta uma história: texto que se revela como uma ideia se formando, cards que emergem como agentes entrando em ação.

### 1.5 Provocação Visual
O site deve provocar — como o tom de voz da marca. Headlines grandes, afirmações ousadas, perguntas que desafiam. O layout deve dar espaço para essas frases respirarem.

---

## 2. Estrutura de Páginas

### 2.1 Anatomia de uma Página

```
┌─────────────────────────────────────┐
│  NAV BAR (sticky, blur backdrop)    │  var(--nav-height)
├─────────────────────────────────────┤
│  HERO SECTION (compact, centered)   │  Auto height, grid bg
│  (pill + headline + sub + CTAs)     │
│  + sparkles horizon                 │
│  + serviços cards (merged)          │
├─────────────────────────────────────┤
│  SECTION 1                          │  var(--section-padding-y)
│  (label mono + headline + content)  │
├─────────────────────────────────────┤
│  SECTION 2                          │
│  (pode alternar bg claro/escuro)    │
├─────────────────────────────────────┤
│  ...                                │
├─────────────────────────────────────┤
│  CTA FINAL                          │  Seção de conversão
├─────────────────────────────────────┤
│  FOOTER                             │  Links + legal
└─────────────────────────────────────┘
```

### 2.2 Padrão de Seção

Cada seção segue esta estrutura:

1. **Section label** — JetBrains Mono, 9-10px, uppercase, letter-spacing 0.35em, cor muted. Ex: `O QUE FAZEMOS`
2. **Headline** — Inter 700, display-l ou display-m, tracking -0.02em
3. **Subtexto** — Inter 300-400, body-l, cor muted, max-width 720px
4. **Conteúdo** — Grid de cards, features, comparativos etc
5. **Separador** — 1px solid sutil entre seções (ou mudança de background)

### 2.3 Mapa de Páginas

| Página | Propósito | Hero Style |
|--------|-----------|------------|
| **Landing Page** | Conversão — apresentar ORBTI e gerar interesse | Compact hero com grid bg, sparkles horizon, serviços integrados |
| **Orbti Core** | Detalhar produto de operações | Hero com ícone concêntrico + tagline |
| **Orbti Pulse** | Detalhar produto de CX | Hero com ícone pulse + tagline |
| **Orbti Horizon** | Detalhar produto de inteligência | Hero com ícone horizonte + tagline |

---

## 3. Grid e Layout

### 3.1 Grid Principal — 12 Colunas

```css
.grid-main {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: var(--grid-gap);
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--site-margin);
}
```

### 3.2 Padrões de Grid

| Padrão | Colunas | Uso |
|--------|---------|-----|
| Full-width | `span 12` | Heroes, CTAs, separadores |
| Content | `span 8` (centrado) | Texto longo, artigos |
| Narrow | `span 6` (centrado) | Formulários, citações |
| Cards × 3 | `span 4` cada | Pilares, features |
| Cards × 2 | `span 6` cada | Comparativos, visual identity |
| Cards × 4 | `span 3` cada | Tom de voz, stats |
| Asymmetric | `span 5 + span 7` | Text + image combos |

### 3.3 Container Queries (Preferencial)

Usar container queries em vez de media queries sempre que possível:

```css
.section-content { container-type: inline-size; }

@container (min-width: 56em) {
  .pillars-grid { grid-template-columns: repeat(3, 1fr); }
}

@container (max-width: 56em) {
  .pillars-grid { grid-template-columns: 1fr; }
}
```

---

## 4. Componentes UI

### 4.1 Navegação

- **Posição:** Sticky no topo com `backdrop-filter: blur(16px)`
- **Background:** Transparente no hero, `rgba(10, 8, 8, 0.85)` com blur ao scrollar
- **Logo:** Wordmark ORBTI inline SVG à esquerda (Inter 900, #FDF5F1, ponto coral)
- **Links:** Inter 500, 14px, cor text-secondary, hover → coral
- **CTA Nav:** Botão primário pequeno "Falar com a ORBTI"
- **Mobile:** Hambúrguer com menu fullscreen, animação clip-path

### 4.2 Botões

**Primário (CTA)**
- Background: `var(--color-coral-sunset)`
- Texto: `var(--color-bg-light)` (#FDF5F1)
- Border-radius: `var(--radius-s)` (6px)
- Hover: `var(--color-terracotta-light)` + `var(--shadow-glow)`
- Active: `var(--color-terracotta)`
- Font: Inter 600, 14-16px, tracking 0.02em

**Secundário (Outline)**
- Background: transparent
- Border: 1px solid `var(--color-text-secondary-dark)`
- Texto: `var(--color-text-secondary-dark)`
- Hover: border-color → coral, text-color → coral
- Font: Inter 500, 14px

**Ghost**
- Background: transparent
- Texto: `var(--color-coral-sunset)`
- Hover: background `var(--color-coral-bg)`
- Font: Inter 500, 14px
- Uso: links inline, ações terciárias

### 4.3 Cards

**Card Padrão**
```
┌──────────────────────────┐
│  [label mono uppercase]  │  JetBrains Mono 9px, var(--tracking-wide)
│                          │
│  Título do Card          │  Inter 700, display-s
│  Texto descritivo que    │  Inter 400, body-s, cor muted
│  explica o conteúdo.     │
│                          │
│  Footer ou tags          │  JetBrains Mono 10px
└──────────────────────────┘
```

- Border: `1px solid var(--color-ink-soft-dark)`
- Border-radius: `var(--radius-xl)` (14px)
- Padding: 24-28px
- Background: transparent (bordas definem os cards)
- Hover: border-color → coral sutil, background → `var(--color-coral-bg)`

**Card com Accent Bar**
- `::before` com height 3px, background coral no topo do card
- Usado nos pilares de produto

### 4.4 Section Labels

```css
.section-label {
  font-family: var(--font-mono);
  font-size: var(--text-label-s);    /* ~10px */
  font-weight: 700;
  letter-spacing: var(--tracking-wide);  /* 0.3em */
  text-transform: uppercase;
  color: var(--color-ink-muted-dark);
  border-bottom: 1px solid var(--color-ink-soft-dark);
  padding-bottom: var(--space-2xs);
  margin-bottom: var(--space-m);
}
```

### 4.5 Pills / Keywords

```css
.pill {
  padding: 6px 14px;
  border-radius: var(--radius-pill);
  font-size: var(--text-label-m);
  font-weight: 500;
  font-family: var(--font-mono);
  border: 1px solid var(--color-ink-soft-dark);
  background: transparent;
  color: var(--color-ink-muted-dark);
}
```

### 4.6 Framework Bar

O bloco ORBTI (O-R-B-I-T) é um componente proprietário que aparece na landing page e nas páginas de produto:

- Background: `var(--color-ink-dark)` (#2A2222)
- 5 letras em blocos quadrados (46×46px, border-radius 10px)
- Background dos blocos: `var(--color-ink-soft-dark)` (#332828)
- Texto à direita explicando o framework
- Badge NPM com `npx orbti-framework`
- Border-radius geral: `var(--radius-xl)`

### 4.7 Formulários

- **Inputs:** Background transparent, border 1px solid ink-soft, border-radius 6px
- **Focus:** Border-color → coral, outline → coral com offset
- **Labels:** JetBrains Mono, 10px, uppercase, tracking 0.15em
- **Placeholder:** cor ink-light-dark

### 4.8 Tabs com Auto-Rotate

Inspirado em Rootly — tabs que rotacionam automaticamente com progress bar:
- Progress bar visual em coral que preenche durante o intervalo (5s)
- Pausa no hover para leitura
- Transição suave de conteúdo com fade + slide

---

## 5. Imagens e Assets Visuais

### 5.1 Estilo Fotográfico

A ORBTI usa imagens geradas que evocam exploração marciana, tecnologia e futuro. As imagens seguem a paleta quente da marca (tons de terracotta, coral, âmbar).

**Categorias de imagens:**
- **Hero/Épicas:** Paisagens marcianas expansivas, astronautas explorando (ex: `01-hero-epic-mars-landscape.png`)
- **Operacionais:** Rovers, equipamentos, precisão tecnológica (ex: `02-features-rover-precision.png`)
- **Humanas:** Astronautas, reflexos em capacetes, humanidade na tecnologia (ex: `03-about-team-astronauts.png`)
- **Abstratas:** Texturas escuras, glows orbtiais, dunas (ex: dark-ui assets)

### 5.2 Tratamento de Imagens

- Imagens sempre com `object-fit: cover`
- Overlay escuro com gradiente para legibilidade de texto sobre imagem
- Lazy loading nativo
- Formatos: WebP com fallback PNG
- Máximo: 1920px de largura, otimizadas para web

### 5.3 Ícones dos Produtos

Cada produto tem um ícone SVG proprietário em duas versões (dark/light):

| Produto | Ícone | Descrição |
|---------|-------|-----------|
| Core | Círculos concêntricos | Núcleo orbital — anéis que representam processos ao redor de um centro |
| Pulse | Linha de pulso cardíaco | Pulso — batimento que representa interações vivas |
| Horizon | Arco com ponto focal | Horizonte — visão além da linha com ponto de observação |

---

## 6. Identidade dos Produtos no Site

Cada produto compartilha a mesma paleta (coral/terracotta), mas se diferencia por:

| Elemento | Core | Pulse | Horizon |
|----------|------|-------|---------|
| Tagline | "O núcleo que mantém tudo girando" | "O pulso de cada interação" | "Enxergue além do óbvio" |
| Ícone | Concêntrico | Cardiograma | Arco horizonte |
| Metáfora visual | Engrenagens orbtiais | Ondas, ritmo, fluxo | Paisagem vasta, telescópio |
| Audiência | Ops, Financeiro, RH | CX, Suporte, CS | C-level, BI, Growth |
| Cor accent no hero | Coral puro | Coral + glow suave | Coral + gradiente profundo |

---

## 7. Responsividade

### 7.1 Filosofia: Fluid, não Breakpoint-Based

Usamos `clamp()` para tipografia, espaçamento e containers. Breakpoints são usados apenas para mudanças estruturais de layout (grid columns, reordenação de elementos).

### 7.2 Breakpoints Estruturais

| Nome | Valor | Uso |
|------|-------|-----|
| Mobile | `< 480px` | Stack single-column, nav hamburger |
| Tablet | `480px – 768px` | Grid 2 colunas, hero ajustado |
| Desktop | `768px – 1024px` | Grid 3 colunas, layout completo |
| Wide | `> 1024px` | Container max-width, espaçamento generoso |

### 7.3 Mobile-First Patterns

- Hero: headline e CTA empilhados, imagem abaixo ou como background
- Cards: stack vertical com gap reduzido
- Nav: hambúrguer com menu fullscreen
- Section labels: mantêm tamanho (são pequenos já)
- Pilares: cards empilhados (1 coluna) em mobile

---

## 8. Acessibilidade

### 8.1 Requisitos

- Contraste mínimo: WCAG AA (4.5:1 para texto, 3:1 para elementos grandes)
- `prefers-reduced-motion: reduce` — desabilitar todas as animações
- `prefers-color-scheme: light` — oferecer versão light se implementada
- Focus visible com outline customizado (coral com offset)
- Screen-reader-only text para ícones e elementos visuais
- ARIA labels em navegação, modais e interações complexas
- Semantic HTML (header, main, nav, section, article, footer)
- Skip-to-content link no topo

### 8.2 Contraste Validado

| Par | Ratio | Status |
|-----|-------|--------|
| #FDF5F1 sobre #0A0808 | 19.4:1 | ✅ AAA |
| #FDF5F1 sobre #0E0909 | 18.8:1 | ✅ AAA |
| #FDF5F1 sobre #120B0B | 17.9:1 | ✅ AAA |
| #E8704B sobre #0A0808 | 5.6:1 | ✅ AA |
| #9E5A5A sobre #0A0808 | 3.8:1 | ✅ AA (large) — texto faint |
| #DDD4CE sobre #0A0808 | 15.8:1 | ✅ AAA — texto muted |

---

## 9. Regras da Marca no Site

### ✅ Fazer

- Usar tons quentes e vibrantes — somos energia, não estático
- Falar de resultados concretos, não de tecnologia abstrata
- Provocar com perguntas que desafiam o status quo
- Referenciar o framework ORBTI como diferencial real
- Manter sofisticação e calma visual — menos é mais
- Dark mode como padrão (default)
- Espaço negativo generoso — deixar o conteúdo respirar
- Headlines em Inter Black/Bold com tracking negativo
- Labels técnicos em JetBrains Mono

### ❌ Não Fazer

- Usar cores frias ou paletas pastéis
- Prometer mágica — somos rigorosos, não milagreiros
- Usar ilustrações genéricas de IA (cérebros, robôs, chips)
- Ser arrogante — ousado ≠ prepotente
- Parecer "startup de garagem" — a marca é madura
- Poluir com cores extras ou elementos desnecessários
- Usar gradientes rainbow ou neon
- Colocar texto sobre imagem sem overlay adequado
- Usar ícones genéricos de bibliotecas sem customização

---

## 10. Stack Técnica Recomendada

| Camada | Tecnologia | Motivo |
|--------|-----------|--------|
| Animações scroll | GSAP + ScrollTrigger | Padrão da indústria, performance |
| Smooth scroll | Lenis | Scroll suave e controlável |
| Tipografia responsiva | CSS clamp() | Zero breakpoints |
| Layout | CSS Grid + Container Queries | Moderno, semântico |
| Animação SVG | Lottie | Ícones animados dos produtos |
| Physics (hero) | Matter.js | Elemento interativo proprietário |
| Reveal de texto | GSAP SplitText | Word-by-word/line-by-line |

---

*Diretrizes de design da ORBTI. Documento vivo.*
*Baseado em: Onepage da Marca, Guia de Marca, Research de 11 Design Systems.*
