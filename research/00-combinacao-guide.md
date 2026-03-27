# Guia de Combinacao — Design System ORBTI
**Objetivo:** Mapear qual site de referencia usar para cada decisao de design

---

## Por Categoria de Decisao

### CORES
| Referencia | O que pegar | Arquivo |
|------------|-------------|---------|
| **Tesoro** | Sistema de 5 cores completo (green, gold, coral) + gradiente animado 45° com loop 5s | `ds-tesoro.md` |
| **Anthropic** | Paleta restrita (slate #131314 + orange #d97757) = identidade com 2 cores | `ds-anthropic.md` |
| **Sandbar** | Cream (#FAF8F0) como alternativa ao branco puro | `ds-sandbar.md` |
| **Hurry Up** | #FFCC3F como text selection = craft nos detalhes | `ds-hurryup.md` |
| **Rootly** | Deep purple (#7748F6) + navy (#1E1A33) = dark theme premium | `ds-rootly.md` |

### TIPOGRAFIA
| Referencia | O que pegar | Arquivo |
|------------|-------------|---------|
| **Anthropic** | Sistema clamp() com 60+ tokens, zero breakpoints | `ds-anthropic.md` |
| **Habito** | ScrambTextPlugin — texto scrambled antes de revelar | `ds-habito.md` |
| **Purpose Talent** | Raleway 100-900 = hierarquia rica com 1 familia | `ds-purposetalent.md` |
| **Hurry Up** | Serif display (MVB Fantabular) = personalidade forte | `ds-hurryup.md` |
| **Ruul** | Inter em 5 pesos = versatilidade clean | `ds-ruul.md` |

### ANIMACOES
| Referencia | O que pegar | Arquivo |
|------------|-------------|---------|
| **Springboards** | Dot grid hero interativo (mouse tracking em canvas) | `ds-springboards.md` |
| **Tesoro** | Clip-path polygon morphing no hero + Matter.js physics | `ds-tesoro.md` |
| **Anthropic** | Word-by-word text reveal com delay randomizado 100-500ms | `ds-anthropic.md` |
| **Habito** | Split-text line-by-line + dual-direction underline | `ds-habito.md` |
| **Rootly** | Auto-rotating tabs com progress bar visual | `ds-rootly.md` |
| **Purpose Talent** | Transforms 3D (rotateX/Y/Z) nos reveals | `ds-purposetalent.md` |
| **Sandbar** | Blur(22px) + scale(0.8) em items nao-focados do carousel | `ds-sandbar.md` |

### LAYOUT / ESTRUTURA
| Referencia | O que pegar | Arquivo |
|------------|-------------|---------|
| **Flabbergast** | Navegacao TL;DR / pitch deck navegavel | `ds-flabbergast.md` |
| **Anthropic** | Grid 12 colunas com container queries | `ds-anthropic.md` |
| **Tesoro** | Grid breakout com container queries (threshold-small/medium/large) | `ds-tesoro.md` |
| **Ruul** | Hero full-width + features em colunas alternadas | `ds-ruul.md` |

### COPY / MENSAGEM
| Referencia | O que pegar | Arquivo |
|------------|-------------|---------|
| **Ruul** | Copy conversacional ("Sell services like ordering food") | `ds-ruul.md` |
| **Pencil** | "Design on canvas. Land in code." = minimalismo perfeito | `ds-pencil.md` |
| **Sandbar** | "Think fast" = tagline de 2 palavras | `ds-sandbar.md` |
| **Flabbergast** | "Good is not where we stop" = posicionamento ambicioso | `ds-flabbergast.md` |

### COMPONENTES UI
| Referencia | O que pegar | Arquivo |
|------------|-------------|---------|
| **Rootly** | Tabs com auto-rotate + progress bar + pausa no hover | `ds-rootly.md` |
| **Sandbar** | Video player customizado com state machine via data attributes | `ds-sandbar.md` |
| **Habito** | Toggle subscription/project com slider pill animado | `ds-habito.md` |
| **Springboards** | Cursor customizado (ponto preto com borda branca) | `ds-springboards.md` |
| **Tesoro** | Text cursor edge-aware + tooltip com tracking | `ds-tesoro.md` |

### ESTILO GRAFICO
| Referencia | O que pegar | Arquivo |
|------------|-------------|---------|
| **Anthropic** | Lottie com color-swapping dinamico (temas sem re-export) | `ds-anthropic.md` |
| **Tesoro** | SVG gems + Matter.js physics canvas interativo | `ds-tesoro.md` |
| **Ruul** | Ilustracoes vibrantes com alta saturacao + diversidade | `ds-ruul.md` |
| **Purpose Talent** | GIFs animados como assets primarios + color-burn noise overlay | `ds-purposetalent.md` |
| **Hurry Up** | SVG geometricos (checkerboard) como backgrounds | `ds-hurryup.md` |
| **Pencil** | ASCII art como tratamento visual tech | `ds-pencil.md` |

### IDENTIDADE / DIFERENCIADOR
| Referencia | O que pegar | Arquivo |
|------------|-------------|---------|
| **Springboards** | 1 hero interativo proprietario que define a marca | `ds-springboards.md` |
| **Anthropic** | Custom web components (<custom-video-player>) | `ds-anthropic.md` |
| **Tesoro** | Sistema de temas dinamicos via eventos JS | `ds-tesoro.md` |
| **Purpose Talent** | Display de horario real-time no header = "liveness" | `ds-purposetalent.md` |
| **Hurry Up** | Session storage para loader = respeito ao usuario | `ds-hurryup.md` |

---

## Stack Tecnica Dominante (8/11 sites)
- **GSAP** (ScrollTrigger, SplitText, Flip, Draggable)
- **Lenis** (smooth scroll)
- **CSS Custom Properties** com clamp() (tipografia e espacamento responsivos)
- **Lottie** (animacoes SVG)
- **Intersection Observer** (lazy loading, scroll triggers)
- **Matter.js** (fisica interativa — diferenciador)

---

## Proximos Passos
1. Definir quais combinacoes usar para o ORBTI
2. Criar o design system proprio baseado nas escolhas
3. Implementar com a stack GSAP + Lenis + CSS custom properties
