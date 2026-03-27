/* ═══════════════════════════════════════════════════════════════
   Orbital Agents — Radial timeline visualization
   Vanilla JS port of RadialOrbitalTimeline (React)
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const agentsData = [
    {
      id: 1,
      title: 'Conciliação Financeira',
      service: 'Core',
      serviceColor: '#E8704B',
      status: 'production',
      energy: 95,
      content: 'Reconcilia pagamentos, notas fiscais e extratos bancários em tempo real. Identifica divergências, classifica lançamentos e fecha o mês em horas — não em semanas.',
      tags: ['Financeiro', 'Backoffice', 'Compliance'],
      relatedIds: [2],
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 17l10-5 10 5M2 12l10-5 10 5"/><path d="M2 7l10-5 10 5"/></svg>`
    },
    {
      id: 2,
      title: 'Onboarding de Colaboradores',
      service: 'Core',
      serviceColor: '#E8704B',
      status: 'production',
      energy: 88,
      content: 'Conduz todo o fluxo de entrada: documentos, acessos, treinamentos, checklists. O novo colaborador recebe um parceiro dedicado desde o dia zero.',
      tags: ['RH', 'Operações', 'People'],
      relatedIds: [1],
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
    },
    {
      id: 3,
      title: 'Atendimento Contextual',
      service: 'Pulse',
      serviceColor: '#D47A56',
      status: 'production',
      energy: 92,
      content: 'Atende com o contexto completo: histórico de compras, tickets anteriores, sentimento. Não pede o que já sabe. Escala sem perder a humanidade.',
      tags: ['CX', 'Suporte', 'Customer Success'],
      relatedIds: [4],
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
    },
    {
      id: 4,
      title: 'Retenção Preditiva',
      service: 'Pulse',
      serviceColor: '#D47A56',
      status: 'in-progress',
      energy: 74,
      content: 'Detecta sinais de churn antes que o cliente vá embora. Analisa padrões de uso, engajamento e sentimento para acionar ações proativas — não reativas.',
      tags: ['Produto', 'Growth', 'Revenue'],
      relatedIds: [3],
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`
    },
    {
      id: 5,
      title: 'Inteligência Competitiva',
      service: 'Horizon',
      serviceColor: '#B85C3A',
      status: 'production',
      energy: 85,
      content: 'Monitora concorrentes, mercado e tendências 24/7. Entrega alertas acionáveis e relatórios de impacto — não dashboards para decorar parede.',
      tags: ['Estratégia', 'BI', 'Growth'],
      relatedIds: [6],
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>`
    },
    {
      id: 6,
      title: 'Forecast Estratégico',
      service: 'Horizon',
      serviceColor: '#B85C3A',
      status: 'in-progress',
      energy: 68,
      content: 'Constrói e atualiza projeções de receita e demanda com dados reais. Cruza variáveis que humanos não cruzam. O C-level ganha um conselheiro incansável.',
      tags: ['C-level', 'RevOps', 'Finance'],
      relatedIds: [5],
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`
    }
  ];

  /* ─── State ─── */
  let rotationAngle = 0;
  let autoRotate = true;
  let activeNodeId = null;
  let expandedId = null;
  let animFrame = null;
  let lastTime = 0;

  /* ─── DOM refs ─── */
  let container, orbitArea, nodesContainer, cardPopup;

  /* ─── Init ─── */
  function init() {
    container = document.getElementById('orbital-agents');
    if (!container) return;

    orbitArea = container.querySelector('.orbital-area');
    nodesContainer = container.querySelector('.orbital-nodes');
    cardPopup = container.querySelector('.orbital-card-popup');

    // Build nodes
    agentsData.forEach((agent, i) => {
      const node = createNode(agent, i);
      nodesContainer.appendChild(node);
    });

    // Click on background to deselect
    orbitArea.addEventListener('click', (e) => {
      if (e.target === orbitArea || e.target.closest('.orbital-ring')) {
        closeExpanded();
      }
    });

    // Start animation
    lastTime = performance.now();
    tick(lastTime);
  }

  /* ─── Create Node ─── */
  function createNode(agent, index) {
    const el = document.createElement('div');
    el.className = 'orbital-node';
    el.dataset.id = agent.id;
    el.dataset.index = index;
    el.innerHTML = `
      <div class="orbital-node-glow"></div>
      <div class="orbital-node-circle">
        ${agent.icon}
      </div>
      <div class="orbital-node-label">${agent.title}</div>
    `;

    el.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleNode(agent.id);
    });

    return el;
  }

  /* ─── Toggle Node ─── */
  function toggleNode(id) {
    if (expandedId === id) {
      closeExpanded();
      return;
    }

    expandedId = id;
    activeNodeId = id;
    autoRotate = false;

    // Center on node
    const agent = agentsData.find(a => a.id === id);
    const index = agentsData.findIndex(a => a.id === id);
    const targetAngle = (index / agentsData.length) * 360;
    rotationAngle = 270 - targetAngle;

    // Pulse related
    updateNodeStates();
    showCard(agent);
  }

  function closeExpanded() {
    expandedId = null;
    activeNodeId = null;
    autoRotate = true;
    cardPopup.classList.remove('is-visible');
    updateNodeStates();
  }

  /* ─── Show Card ─── */
  function showCard(agent) {
    const statusLabel = agent.status === 'production' ? 'EM PRODUÇÃO' : 'EM CONSTRUÇÃO';
    const statusClass = agent.status === 'production' ? 'status-production' : 'status-progress';

    cardPopup.innerHTML = `
      <div class="orbital-card">
        <div class="orbital-card-line"></div>
        <div class="orbital-card-header">
          <span class="orbital-card-status ${statusClass}">${statusLabel}</span>
          <span class="orbital-card-service" style="color: ${agent.serviceColor}">${agent.service}</span>
        </div>
        <h4 class="orbital-card-title">${agent.title}</h4>
        <p class="orbital-card-body">${agent.content}</p>
        <div class="orbital-card-energy">
          <div class="orbital-card-energy-header">
            <span>Nível de Autonomia</span>
            <span class="orbital-card-energy-value">${agent.energy}%</span>
          </div>
          <div class="orbital-card-energy-track">
            <div class="orbital-card-energy-fill" style="width: ${agent.energy}%; background: ${agent.serviceColor}"></div>
          </div>
        </div>
        <div class="orbital-card-tags">
          ${agent.tags.map(t => `<span class="pill pill-s">${t}</span>`).join('')}
        </div>
        ${agent.relatedIds.length > 0 ? `
        <div class="orbital-card-related">
          <span class="orbital-card-related-label">Nós conectados</span>
          <div class="orbital-card-related-links">
            ${agent.relatedIds.map(rid => {
              const r = agentsData.find(a => a.id === rid);
              return `<button class="orbital-card-related-btn" data-goto="${rid}">${r.title} →</button>`;
            }).join('')}
          </div>
        </div>
        ` : ''}
      </div>
    `;

    // Wire related buttons
    cardPopup.querySelectorAll('[data-goto]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleNode(parseInt(btn.dataset.goto));
      });
    });

    cardPopup.classList.add('is-visible');
  }

  /* ─── Update visual states ─── */
  function updateNodeStates() {
    const nodes = nodesContainer.querySelectorAll('.orbital-node');
    const relatedIds = activeNodeId
      ? (agentsData.find(a => a.id === activeNodeId)?.relatedIds || [])
      : [];

    nodes.forEach(node => {
      const id = parseInt(node.dataset.id);
      const isActive = id === expandedId;
      const isRelated = relatedIds.includes(id);

      node.classList.toggle('is-active', isActive);
      node.classList.toggle('is-related', isRelated);
      node.classList.toggle('is-dimmed', expandedId !== null && !isActive && !isRelated);
    });
  }

  /* ─── Animation Loop ─── */
  function tick(now) {
    const delta = now - lastTime;
    lastTime = now;

    if (autoRotate) {
      rotationAngle = (rotationAngle + delta * 0.015) % 360;
    }

    positionNodes();
    animFrame = requestAnimationFrame(tick);
  }

  function positionNodes() {
    const nodes = nodesContainer.querySelectorAll('.orbital-node');
    const total = agentsData.length;
    const rect = orbitArea.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    // Responsive radius
    const radius = Math.min(cx, cy) * 0.6;

    nodes.forEach((node, i) => {
      const angle = ((i / total) * 360 + rotationAngle) % 360;
      const radian = (angle * Math.PI) / 180;
      const x = cx + radius * Math.cos(radian);
      const y = cy + radius * Math.sin(radian);
      const zIndex = Math.round(100 + 50 * Math.cos(radian));
      const opacity = Math.max(0.4, 0.4 + 0.6 * ((1 + Math.sin(radian)) / 2));

      node.style.left = x + 'px';
      node.style.top = y + 'px';
      node.style.zIndex = node.classList.contains('is-active') ? 200 : zIndex;
      node.style.opacity = node.classList.contains('is-active') ? 1 : opacity;
    });

    // Position card popup near active node
    if (expandedId !== null) {
      const activeIndex = agentsData.findIndex(a => a.id === expandedId);
      const angle = ((activeIndex / total) * 360 + rotationAngle) % 360;
      const radian = (angle * Math.PI) / 180;
      const x = cx + radius * Math.cos(radian);
      const y = cy + radius * Math.sin(radian);

      cardPopup.style.left = x + 'px';
      cardPopup.style.top = (y + 32) + 'px';
    }
  }

  /* ─── Boot ─── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
