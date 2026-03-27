# Design System Analysis: Pencil.dev
**URL:** https://pencil.dev
**Tendencia representada:** ASCII art + figuras classicas
**Data:** 16 de marco de 2026

---

## Nota sobre Extracao

O site usa Next.js com React Server Components (RSC) — o conteudo retornado e serializado em formato runtime, limitando a extracao de valores visuais via HTML estatico.

---

## O que foi possivel determinar:

### Identidade da Marca
- **Tagline:** "Design on canvas. Land in code."
- **Posicionamento:** Bridge entre design e desenvolvimento
- **Target:** Desenvolvedores/engenheiros (nao designers puros)
- **Proposta:** "Fundamentally increases your engineering speed by bringing designing directly into your preferred IDE"

### Stack Tecnico
- Next.js (React-based)
- CSS customizado via arquivos compilados
- Fontes carregadas via woff2

### Tendencia Representada
Segundo o artigo da Webflow, Pencil.dev usa ASCII art representando figuras classicas — um tratamento visual unico que mistura estetica vintage de arte tradicional com UI moderna de IDE. Essa convergencia arte + tecnologia e uma das tendencias centrais de 2026.

---

## Recomendacao

Para analise visual completa, seria necessario:
- Screenshots renderizados via browser (Puppeteer/Playwright)
- Inspecao via DevTools do CSS compilado
- Acesso direto aos stylesheets

---

## Takeaway para ORBTI
- ASCII art como tratamento visual e interessante para um site tech
- "Design on canvas, land in code" e copy minimalista perfeito
- Next.js RSC dificulta scraping — considerar isso para SEO e acessibilidade
- A ideia de arte classica em contexto tech (ASCII art de figuras classicas) e um diferenciador forte
