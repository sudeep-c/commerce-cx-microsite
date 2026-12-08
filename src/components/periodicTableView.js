import { PERIODIC_AGENTS, ORCHESTRATION_CHOREOGRAPHIES } from '../data/agents.js';
import { geminiSparkleSvg } from './googleIcons.js';

const escTip = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const LEGEND_ITEMS = [
  { id: 'qcom', label: 'Quick Commerce (QC01–08)', swatch: 'var(--seg-health-fg)' },
  { id: 'marketplace', label: 'Value E-Com & COD (MK01–08)', swatch: 'var(--seg-auto-fg)' },
  { id: 'fashion', label: 'Fashion & Returns (FA01–08)', swatch: 'var(--seg-property-fg)' },
  { id: 'highvalue', label: 'High-Value & Open-Box (HV01–08)', swatch: 'var(--seg-life-fg)' },
  { id: 'agentic', label: 'Compliance & Agentic (AG01–08)', swatch: 'var(--seg-embedded-fg)' },
  { id: 'enabler', label: 'Core-Safe Enablers (E1–E5)', swatch: 'var(--seg-enabler-fg)' }
];

export function renderPeriodicTableSection(container, { onOpenAgent, onOpenStartupIntel }) {
  let filterSegment = 'all';
  let filterHorizon = 'all';
  let filterPersona = 'all';
  let searchQuery = '';

  const segmentAgents = PERIODIC_AGENTS.filter((a) => a.segment !== 'enabler');
  const enablerAgents = PERIODIC_AGENTS.filter((a) => a.segment === 'enabler');

  function matches(agent) {
    if (filterSegment !== 'all' && agent.segment !== filterSegment) return false;
    if (filterHorizon !== 'all' && !agent.horizon.includes(filterHorizon)) return false;
    if (filterPersona !== 'all' && !agent.personas.includes(filterPersona)) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hay = `${agent.id} ${agent.canonicalId || ''} ${agent.symbol} ${agent.name} ${agent.fullName} ${agent.segmentLabel} ${agent.lever} ${(agent.startupPrecedents || []).join(' ')} ${(agent.systemsRead || []).join(' ')} ${(agent.systemsWrite || []).join(' ')} ${agent.bom.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function renderTile(agent) {
    const isMatch = matches(agent);
    return `
      <button
        type="button"
        class="element-tile ${agent.colorClass} ${isMatch ? '' : 'dimmed'}"
        data-agent-id="${agent.id}"
        data-tip-title="${escTip(agent.id + ' · ' + agent.fullName)}"
        data-tip="${escTip(agent.problem)}"
        data-tip-foot="Click for loop, READ/WRITE systems & 60d pilot →"
      >
        <div class="element-tile-top">
          <span class="element-num">${agent.id}</span>
          <span class="element-autonomy" style="display:inline-flex;align-items:center;gap:3px;">
            ${agent.autonomy.includes('L4') || agent.autonomy.includes('L5') ? geminiSparkleSvg(11) : ''}
            <span>${agent.autonomy}</span>
          </span>
        </div>
        <div>
          <div class="element-symbol">${agent.symbol}</div>
          <div class="element-name">${agent.name}</div>
        </div>
        <div class="element-bottom">
          <span>${agent.personas.join('·')}</span>
          <span>${agent.horizon}</span>
        </div>
      </button>
    `;
  }

  function updateGridOnly() {
    const matchCount = PERIODIC_AGENTS.filter(matches).length;
    const countEl = container.querySelector('#periodic-match-count');
    if (countEl) countEl.textContent = `${matchCount} / ${PERIODIC_AGENTS.length} Agents Highlighted`;

    container.querySelectorAll('.element-tile').forEach((tile) => {
      const ag = PERIODIC_AGENTS.find((a) => a.id === tile.dataset.agentId);
      if (!ag) return;
      tile.classList.toggle('dimmed', !matches(ag));
    });
  }

  function render() {
    const matchCount = PERIODIC_AGENTS.filter(matches).length;

    container.innerHTML = `
      <div class="m3-container">
        <div class="section-header" style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;">
          <div style="max-width:780px;">
            <h2 class="section-title" id="periodic-heading">Periodic Table of 40 Niche Commerce Agents</h2>
            <p class="section-lead">
              Every canonical <strong>Quick Commerce &amp; E-Commerce CX 3.0 operational agent</strong> in one 8&times;5 canvas—<strong>40 exception-driven specialists</strong> across Quick Commerce, Value E-Com &amp; COD, Fashion, High-Value Electronics &amp; Compliance/Agentic plus <strong>5 Core-Safe Platform Enablers (<code>E1–E5</code>)</strong>. Click any tile to inspect READ/WRITE systems, verified startup precedents, 60-day wedge pilot &amp; Google Cloud BoM.
            </p>
          </div>
          <button type="button" class="m3-btn m3-btn-filled" id="open-startup-intel-btn" style="padding:11px 18px;font-size:13.5px;white-space:nowrap;">
            <span class="material-symbols-rounded" style="font-size:18px;">rocket_launch</span>
            <span>220+ Startup &amp; 6,413 YC Market Map</span>
          </button>
        </div>

        <!-- Controls Bar -->
        <div class="periodic-controls">
          <div class="chip-row" aria-label="Filter by commerce segment">
            <button type="button" class="m3-chip ${filterSegment === 'all' ? 'active' : ''}" data-pseg="all">All Segments</button>
            ${LEGEND_ITEMS.map(
              (l) => `
              <button type="button" class="m3-chip ${filterSegment === l.id ? 'active' : ''}" data-pseg="${l.id}">
                <span class="legend-swatch" style="background:${l.swatch};width:9px;height:9px;border-radius:99px;"></span>
                <span>${l.label.split(' (')[0]}</span>
              </button>
            `
            ).join('')}
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
            <div class="chip-row" aria-label="Filter by horizon">
              ${['all', 'H1', 'H2', 'H3']
                .map(
                  (h) => `
                <button type="button" class="m3-chip ${filterHorizon === h ? 'active' : ''}" data-phor="${h}">
                  ${h === 'all' ? 'All Horizons' : h}
                </button>
              `
                )
                .join('')}
            </div>

            <div class="chip-row" aria-label="Filter by persona">
              ${['all', 'CX', 'EX', 'PX']
                .map(
                  (p) => `
                <button type="button" class="m3-chip ${filterPersona === p ? 'active' : ''}" data-pper="${p}">
                  ${p === 'all' ? 'CX+EX+PX' : p}
                </button>
              `
                )
                .join('')}
            </div>

            <div class="periodic-search">
              <span class="material-symbols-rounded" style="font-size:18px;color:var(--md-sys-color-on-surface-variant);">search</span>
              <input type="text" id="periodic-search-input" value="${searchQuery}" placeholder="Search agent, startup (Shiptape, GoKwik, Seel...), COD, AP2..." aria-label="Search Commerce Agents" />
            </div>
          </div>
        </div>

        <!-- Periodic Table Board -->
        <div class="periodic-board">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px;">
            <div class="periodic-legend" style="margin-bottom:0;">
              ${LEGEND_ITEMS.map(
                (l) => `
                <span class="legend-item">
                  <span class="legend-swatch" style="background:${l.swatch};"></span>
                  <span>${l.label}</span>
                </span>
              `
              ).join('')}
            </div>
            <span class="m3-chip-static" id="periodic-match-count">${matchCount} / ${PERIODIC_AGENTS.length} Agents Highlighted</span>
          </div>

          <!-- 40 Niche Operational Agents Grid (8 x 5 — one row per segment) -->
          <div class="periodic-main-grid auto-periodic-grid">
            ${segmentAgents.map(renderTile).join('')}
          </div>

          <!-- Horizontal Platform Enablers (Lanthanide Row) -->
          <div class="periodic-divider">
            <span>Core-Safe Horizontal Enterprise Enablers (Build Once &middot; Plug Into All 5 Commerce Sub-Segments)</span>
          </div>
          <div class="periodic-enabler-grid">
            ${enablerAgents.map(renderTile).join('')}
          </div>

          <!-- 4 Cross-Silo Multi-Agent Choreographies Strip -->
          <div class="periodic-divider" style="margin-top:26px;">
            <span>Four Cross-Agent Multi-Silo Orchestration Choreographies (Click Any Agent Chip to Inspect)</span>
          </div>
          <div class="choreo-grid">
            ${ORCHESTRATION_CHOREOGRAPHIES.map(
              (ch) => `
              <div class="choreo-card"
                data-tip-title="${escTip(ch.id + ' · ' + ch.title)}"
                data-tip="${escTip(ch.trigger)}">
                <div class="choreo-head">
                  <span class="m3-chip-static gm3e-chip-cobalt" style="font-size:10.5px;">${ch.id}</span>
                  <h4>${ch.title}</h4>
                </div>
                <p class="choreo-trigger">${ch.trigger}</p>
                <div class="choreo-chain">
                  ${ch.agent_sequence
                    .map((rawId, idx) => {
                      const sid = rawId.replace('AG-', '').replace('-', '');
                      return `${idx > 0 ? '<span class="choreo-arrow">→</span>' : ''}<button type="button" class="choreo-pill" data-agent-id="${sid}">${sid}</button>`;
                    })
                    .join('')}
                </div>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </div>
    `;

    container.querySelector('#open-startup-intel-btn')?.addEventListener('click', () => {
      if (onOpenStartupIntel) onOpenStartupIntel();
    });

    container.querySelectorAll('[data-pseg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterSegment = btn.dataset.pseg;
        render();
      });
    });

    container.querySelectorAll('[data-phor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterHorizon = btn.dataset.phor;
        render();
      });
    });

    container.querySelectorAll('[data-pper]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterPersona = btn.dataset.pper;
        render();
      });
    });

    const searchInput = container.querySelector('#periodic-search-input');
    searchInput?.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      updateGridOnly();
    });

    container.querySelectorAll('[data-agent-id]').forEach((tile) => {
      tile.addEventListener('click', () => {
        const agent = PERIODIC_AGENTS.find((a) => a.id === tile.dataset.agentId);
        if (agent) onOpenAgent(agent);
      });
    });
  }

  window.addEventListener('cx:focus-periodic-agent', (e) => {
    const targetId = e.detail?.agentId;
    if (!targetId) return;
    filterSegment = 'all';
    filterHorizon = 'all';
    filterPersona = 'all';
    searchQuery = '';
    render();

    const sectionEl = document.getElementById('periodic-table');
    sectionEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });

    setTimeout(() => {
      const tile = container.querySelector(`.element-tile[data-agent-id="${targetId}"]`);
      if (!tile) return;
      tile.scrollIntoView({ behavior: 'smooth', block: 'center' });
      tile.classList.remove('tile-highlight-pulse');
      void tile.offsetWidth;
      tile.classList.add('tile-highlight-pulse');
      setTimeout(() => tile.classList.remove('tile-highlight-pulse'), 3600);
    }, 420);
  });

  render();
}
