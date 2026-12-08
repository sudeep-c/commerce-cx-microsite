import { STORY_DATA } from './data/story.js';
import { PERIODIC_AGENTS } from './data/agents.js';
import { STARTUP_INTELLIGENCE } from './data/startupIntelligence.js';
import { renderStorySection } from './components/storyView.js';
import { renderCapabilitiesSection } from './components/capabilitiesView.js';
import { renderSegmentsSection } from './components/segmentsView.js';
import { renderPeriodicTableSection } from './components/periodicTableView.js';
import { renderDemosSection, renderWhyGoogleAndL300Section } from './components/demosAndL300View.js';
import {
  renderTruthInfographic,
  renderShiftInfographic,
  renderCapabilityShowcase,
  renderAgentBlueprintInfographic
} from './components/infographics.js';
import { geminiSparkleSvg, googleChipHtml, googleCloudLogoSvg } from './components/googleIcons.js';

const drawer = document.getElementById('detail-drawer');
const scrim = document.getElementById('drawer-scrim');
const drawerMeta = document.getElementById('drawer-header-meta');
const drawerBody = document.getElementById('drawer-body');
const drawerCloseBtn = document.getElementById('drawer-close-btn');
const tooltipEl = document.getElementById('cursor-tooltip');

const escHtml = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

function getSceneImageForAgent(agent, segment = null) {
  const seg = segment?.id || agent.segment;
  if (seg === 'qcom') {
    if (agent.id === 'QC04' || agent.id === 'QC03') return './images/scene-rider-gate.jpg';
    if (agent.id === 'QC01') return './images/hero-sealed-bag.jpg';
    return './images/scene-darkstore.jpg';
  }
  if (seg === 'marketplace') {
    if (agent.id === 'MK01' || agent.id === 'MK02') return './images/hero-cod-doorstep.jpg';
    return './images/scene-marketplace.jpg';
  }
  if (seg === 'fashion') return './images/scene-fashion-returns.jpg';
  if (seg === 'highvalue') return './images/scene-highvalue-openbox.jpg';
  if (seg === 'agentic') {
    if (agent.id === 'AG01' || agent.id === 'AG02') return './images/truth-compliance.jpg';
    if (agent.id === 'AG04') return './images/hero-support-resolution.jpg';
    return './images/hero-agentic-commerce.jpg';
  }
  if (agent.id === 'E3' || agent.id === 'E2') return './images/truth-compliance.jpg';
  if (agent.id === 'E5') return './images/hero-agentic-commerce.jpg';
  return './images/hero-sealed-bag.jpg';
}

// ---- CURSOR-FOLLOWING HOVER TOOLTIP ----
let activeTipNode = null;

function hideTooltip() {
  activeTipNode = null;
  if (tooltipEl) tooltipEl.hidden = true;
}

function positionTooltip(clientX, clientY) {
  if (!tooltipEl || tooltipEl.hidden) return;
  const pad = 16;
  const rect = tooltipEl.getBoundingClientRect();
  let x = clientX + pad;
  let y = clientY + pad;
  if (x + rect.width > window.innerWidth - 12) x = Math.max(12, clientX - rect.width - pad);
  if (y + rect.height > window.innerHeight - 12) y = Math.max(12, clientY - rect.height - pad);
  tooltipEl.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
}

document.addEventListener('pointerover', (e) => {
  if (e.pointerType === 'touch') return;
  if (drawer?.classList.contains('open')) return;
  const target = e.target.closest?.('[data-tip]');
  if (!target) {
    if (activeTipNode) hideTooltip();
    return;
  }
  if (target === activeTipNode) return;
  activeTipNode = target;
  const title = target.dataset.tipTitle || '';
  const body = target.dataset.tip || '';
  const foot = target.dataset.tipFoot || '';
  if (!title && !body) {
    hideTooltip();
    return;
  }
  tooltipEl.innerHTML = `
    ${title ? `<div class="m3-ct-title">${escHtml(title)}</div>` : ''}
    ${body ? `<div class="m3-ct-body">${escHtml(body)}</div>` : ''}
    ${foot ? `<div class="m3-ct-foot">${escHtml(foot)}</div>` : ''}
  `;
  tooltipEl.hidden = false;
  positionTooltip(e.clientX, e.clientY);
});

document.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch' || !activeTipNode || tooltipEl.hidden) return;
  positionTooltip(e.clientX, e.clientY);
});

document.addEventListener('pointerout', (e) => {
  if (!activeTipNode) return;
  const toEl = e.relatedTarget;
  if (!toEl || !activeTipNode.contains(toEl)) hideTooltip();
});

window.addEventListener('scroll', hideTooltip, { passive: true });

// ---- CENTERED VISUAL MODAL ----
function openModal(headerHtml, bodyHtml) {
  hideTooltip();
  drawerMeta.innerHTML = headerHtml;
  drawerBody.innerHTML = bodyHtml;
  drawerBody.scrollTop = 0;
  drawer.classList.add('open');
  scrim.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  drawerBody.querySelectorAll('[data-drawer-agent]').forEach((btn) => {
    btn.addEventListener('click', () => openAgentById(btn.dataset.drawerAgent));
  });

  drawerBody.querySelectorAll('[data-jump-periodic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.jumpPeriodic;
      closeModal();
      window.dispatchEvent(new CustomEvent('cx:focus-periodic-agent', { detail: { agentId: targetId } }));
    });
  });
}

function closeModal() {
  drawer.classList.remove('open');
  scrim.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function renderMappedAgentPills(agentIds) {
  if (!agentIds || !agentIds.length) return '';
  return `
    <div class="drawer-block">
      <h4>Mapped Periodic Table Agents</h4>
      <div class="chip-row" style="margin-top:8px;">
        ${agentIds
          .map((aid) => {
            const ag = PERIODIC_AGENTS.find((a) => a.id === aid);
            return `<button type="button" class="m3-chip active" data-drawer-agent="${aid}">${geminiSparkleSvg(13)} <span>${aid} · ${ag ? ag.name : aid}</span></button>`;
          })
          .join('')}
      </div>
    </div>
  `;
}

// 1. TRUTH MODAL
function openTruthModal(truth) {
  const headerHtml = `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
      ${googleCloudLogoSvg(20)}
      <span class="m3-chip-static">Commerce CX 3.0</span>
    </div>
    <h3 id="drawer-title" style="font-size:23px;font-weight:800;line-height:1.2;">${truth.title}</h3>
  `;

  const bodyHtml = `
    <div class="iconic-visual-hero compact">
      <img src="${truth.modalImage || truth.image}" alt="${truth.title}" class="iconic-hero-photo" />
      <div class="iconic-hero-scrim"></div>
      <div class="iconic-hero-overlay">
        <div class="iconic-punchline">${truth.punchline || truth.body}</div>
        ${
          truth.heroStats
            ? `
          <div class="iconic-stat-row">
            ${truth.heroStats
              .map(
                (st) => `
              <div class="iconic-stat-pill">
                <strong>${st.val}</strong>
                <span>${st.lbl}</span>
              </div>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }
      </div>
    </div>

    <div class="infographic-frame">
      <div class="infographic-caption-row">
        <span class="infographic-label">LIVE ARCHITECTURAL MODEL</span>
        <span class="m3-chip-static">Proof, Recourse &amp; Resolution View</span>
      </div>
      ${renderTruthInfographic(truth.id)}
    </div>

    ${
      truth.takeaways
        ? `
      <div class="drawer-block gm3e-drawer-block">
        <h4>Key Executive Takeaways</h4>
        <p style="font-size:13.5px;color:var(--md-sys-color-on-surface-variant);margin:6px 0 10px 0;line-height:1.55;">${truth.modalLead || ''}</p>
        <ul style="margin:0;padding-left:18px;font-size:13.5px;line-height:1.58;color:var(--md-sys-color-on-surface);">
          ${truth.takeaways.map((item) => `<li style="margin-bottom:5px;">${item}</li>`).join('')}
        </ul>
      </div>
    `
        : ''
    }

    ${renderMappedAgentPills(truth.mappedAgents)}
  `;

  openModal(headerHtml, bodyHtml);
}

// 2. SHIFT MODAL
function openShiftModal(shift, idx) {
  const headerHtml = `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
      ${geminiSparkleSvg(17)}
      <span class="m3-chip-static">${shift.num}</span>
      <span class="m3-chip-static">India &amp; Global Primary Evidence</span>
    </div>
    <h3 id="drawer-title" style="font-size:22px;font-weight:800;line-height:1.25;">${shift.storyTitle || shift.title}</h3>
  `;

  const bodyHtml = `
    <div class="iconic-visual-hero compact">
      <img src="${shift.image}" alt="${shift.title}" class="iconic-hero-photo" />
      <div class="iconic-hero-scrim"></div>
      <div class="iconic-hero-overlay">
        <span class="shift-myth-badge">${shift.myth}</span>
        <div class="iconic-punchline" style="font-size:18px;">${shift.proof}</div>
      </div>
    </div>

    <div class="infographic-frame">
      ${renderShiftInfographic(idx)}
    </div>

    <div class="drawer-block">
      <h4>Verified Reality</h4>
      <p style="font-size:13.5px;line-height:1.6;color:var(--md-sys-color-on-surface);margin-top:6px;">${shift.reality}</p>
      <p style="font-size:13px;line-height:1.6;color:var(--md-sys-color-on-surface-variant);margin-top:8px;">${shift.storyBody}</p>
    </div>

    <div class="shift-qa-stack">
      <div class="boardroom-q-card">
        <div class="qa-eyebrow">
          <span class="material-symbols-rounded filled-icon" style="font-size:17px;">forum</span>
          <span>Boardroom Question</span>
        </div>
        <div class="qa-question-text">${shift.boardroomQuestion}</div>
      </div>

      ${
        shift.pointOfView
          ? `
        <div class="pov-answer-card">
          <div class="qa-eyebrow pov">
            ${geminiSparkleSvg(16)}
            <span>Google Cloud Commerce CX 3.0 Point of View</span>
          </div>
          <div class="qa-answer-text">${shift.pointOfView}</div>
        </div>
      `
          : ''
      }
    </div>

    ${renderMappedAgentPills(shift.mappedAgents)}
  `;

  openModal(headerHtml, bodyHtml);
}

// 3. JOURNEY MILESTONE & AGENT MODAL
function openAgentBlueprint(agent, context = null) {
  const stop = context?.stop || null;
  const persona = context?.persona || null;
  const segment = context?.segment || null;
  const sceneImg = getSceneImageForAgent(agent, segment);

  const headerHtml = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
      <span class="m3-chip-static ${agent.colorClass}" style="font-size:12px;">${agent.id} · ${agent.symbol}</span>
      <span class="m3-chip-static gm3e-chip-cobalt">${segment ? segment.name : agent.segmentLabel}</span>
      <span class="m3-chip-static gm3e-chip-iris">${agent.autonomy} · ${agent.horizon}</span>
      ${persona ? `<span class="tri-badge tri-${persona.tag.toLowerCase()}">${persona.tag} · ${persona.name}</span>` : ''}
    </div>
    <h3 id="drawer-title" style="font-size:22px;font-weight:800;line-height:1.25;">${agent.fullName}</h3>
  `;

  const bodyHtml = `
    <div class="infographic-frame">
      <div class="infographic-caption-row">
        <span class="infographic-label">${stop ? `JOURNEY MILESTONE 0${stop.step} · VISUAL BLUEPRINT` : 'AGENTIC BLUEPRINT VISUAL'}</span>
        <span class="m3-chip-static gm3e-chip-cobalt">${agent.lever}</span>
      </div>
      ${renderAgentBlueprintInfographic(agent, stop, sceneImg, persona)}
    </div>

    <div class="drawer-block gm3e-drawer-block">
      <h4>Google Cloud &amp; Gemini Bill of Materials (BoM)</h4>
      <div class="chip-row" style="margin-top:8px;">
        ${agent.bom.map((item) => googleChipHtml(item)).join('')}
      </div>
    </div>

    ${
      stop
        ? `
      <div class="periodic-jump-bar">
        <div>
          <div style="font-family:var(--font-mono);font-size:10.5px;font-weight:800;color:var(--md-sys-color-primary);letter-spacing:0.05em;">CANONICAL PORTFOLIO MAPPING</div>
          <div style="font-size:13.5px;font-weight:600;color:var(--md-sys-color-on-surface);margin-top:2px;">Inspect <strong>${agent.id} (${agent.symbol}) · ${agent.name}</strong> inside the 40-Agent Periodic Table</div>
        </div>
        <button type="button" class="m3-btn m3-btn-filled" data-jump-periodic="${agent.id}" style="padding:10px 18px;font-size:13px;white-space:nowrap;">
          <span class="material-symbols-rounded" style="font-size:17px;">grid_view</span>
          <span>Locate ${agent.id} in Periodic Table</span>
        </button>
      </div>
    `
        : ''
    }
  `;

  openModal(headerHtml, bodyHtml);
}

function openAgentById(id, context = null) {
  const cleanId = String(id || '').replace('AG-', '').replace('-', '');
  const agent = PERIODIC_AGENTS.find((a) => a.id === id || a.id === cleanId || a.canonicalId === id);
  if (agent) openAgentBlueprint(agent, context);
}

// 4. 18 CAPABILITIES MODAL
function openCapabilityDetail(cap) {
  const headerHtml = `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
      ${googleCloudLogoSvg(20)}
      <span class="m3-chip-static gm3e-chip-cobalt">${cap.id}</span>
      <span class="m3-chip-static gm3e-chip-iris">${cap.domainLabel}</span>
    </div>
    <h3 id="drawer-title" style="font-size:22px;font-weight:800;line-height:1.25;">${cap.name}</h3>
  `;

  const bodyHtml = `
    ${renderCapabilityShowcase(cap)}

    <div class="cap-solve-grid">
      <div class="cap-solve-card solve-what">
        <div class="cap-solve-head">
          <span class="material-symbols-rounded" style="font-size:17px;" aria-hidden="true">bolt</span>
          <span>What It Solves</span>
        </div>
        <p>${cap.whatItSolves || cap.summary}</p>
      </div>
      <div class="cap-solve-card solve-how">
        <div class="cap-solve-head">
          ${geminiSparkleSvg(16)}
          <span>How It Solves It</span>
        </div>
        <p>${cap.howItSolves || cap.commerceImpact}</p>
      </div>
    </div>

    <div class="drawer-block gm3e-drawer-block">
      <h4>Google Cloud &amp; Gemini Stack</h4>
      <div class="chip-row" style="margin-top:8px;">
        ${cap.stack.map((s) => googleChipHtml(s)).join('')}
      </div>
    </div>

    ${renderMappedAgentPills(cap.agents)}
  `;

  openModal(headerHtml, bodyHtml);
}

// 5. 220+ STARTUP & 6,413 YC MARKET INTELLIGENCE MODAL
function openStartupIntelModal() {
  const { summaryStats, verticals, redVsBlue, shakeouts } = STARTUP_INTELLIGENCE;
  const headerHtml = `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
      ${googleCloudLogoSvg(20)}
      <span class="m3-chip-static gm3e-chip-cobalt">220+ Startups Mapped</span>
      <span class="m3-chip-static gm3e-chip-iris">6,413 YC Directory Scan</span>
    </div>
    <h3 id="drawer-title" style="font-size:22px;font-weight:800;line-height:1.25;">Commerce CX Startup Landscape, Red vs. Blue Oceans &amp; Shakeout Lessons</h3>
  `;

  const bodyHtml = `
    <div class="si-kpi-row">
      ${summaryStats
        .map(
          (st) => `
        <div class="si-kpi-card">
          <strong>${st.val}</strong>
          <span>${st.lbl}</span>
        </div>
      `
        )
        .join('')}
    </div>

    <div class="si-ocean-grid">
      <div class="si-ocean-card red">
        <h4>
          <span class="material-symbols-rounded" style="font-size:18px;color:var(--md-sys-color-error);">warning</span>
          <span>Red Oceans (Saturated / Asymmetric)</span>
        </h4>
        <ul>
          ${redVsBlue.redOceans.map((r) => `<li>${r}</li>`).join('')}
        </ul>
      </div>
      <div class="si-ocean-card blue">
        <h4>
          <span class="material-symbols-rounded" style="font-size:18px;color:var(--md-sys-color-tertiary);">explore</span>
          <span>Blue Oceans (2026–28 Whitespaces)</span>
        </h4>
        <ul>
          ${redVsBlue.blueOceans.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="drawer-block" style="margin-top:16px;">
      <h4>8 Startup Verticals Benchmarked (India &amp; Global)</h4>
      <div class="si-vert-grid">
        ${verticals
          .map(
            (v) => `
          <div class="si-vert-card" style="border-top:3px solid ${v.accent};">
            <div class="si-vert-top">
              <strong>${v.name}</strong>
              <span class="m3-chip-static" style="font-size:10.5px;">${v.count} startups</span>
            </div>
            <p class="si-vert-signal">${v.signal}</p>
            <div class="si-vert-examples">${v.examples}</div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>

    <div class="drawer-block" style="margin-top:16px;">
      <h4>Shakeout &amp; Regulatory Reality Checks</h4>
      <div class="si-shake-grid">
        ${shakeouts
          .map(
            (sh) => `
          <div class="si-shake-card">
            <strong>${sh.name}</strong>
            <p>${sh.lesson}</p>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  openModal(headerHtml, bodyHtml);
}

// 6. PRESENTATION PLAYBOOK MODAL
function openFullPlaybook() {
  const { audience, paragraphs } = STORY_DATA.openerScript;
  const headerHtml = `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
      ${googleCloudLogoSvg(20)}
      <span class="m3-chip-static">Master Playbook</span>
      <span class="m3-chip-static">20-Min Executive Flow</span>
    </div>
    <h3 id="drawer-title" style="font-size:22px;font-weight:800;">How to Present This Quick Commerce &amp; E-Commerce CX 3.0 Canvas</h3>
  `;

  const bodyHtml = `
    <div class="drawer-block">
      <h4>Recommended 20-Minute Run-of-Show (${audience})</h4>
      <ul style="margin-top:6px;">
        <li style="margin-bottom:6px;"><strong>Min 0–3 · CX Story Carousel:</strong> Open with “Whose Word, Whose Cost” (Punjab Nov 2026 OTP ≠ Proof ruling, Meesho 72% COD / 187M undelivered parcels, ₹74 Cr NCH refunds, 2026 E-Commerce Amendment Rules). Click 1 Truth tile + 1 Shift tile most relevant to the buyer.</li>
        <li style="margin-bottom:6px;"><strong>Min 3–9 · 5 Sub-Segments &amp; 35 Persona Journeys:</strong> Pick their business (Quick Commerce, Value E-Com &amp; COD, Fashion, High-Value Electronics, or Compliance &amp; Agentic), click CXO → CX → EX → PX in the left rail to morph the 5-step sinusoidal journey, and open 1 agent blueprint.</li>
        <li style="margin-bottom:6px;"><strong>Min 9–13 · 18 Capabilities &amp; 40-Agent Periodic Table:</strong> Show the full-stack capabilities beyond support bots, filter the 8×5 Periodic Table to Horizon 1 60-day wedge pilots, and pop open the 220+ Startup &amp; 6,413 YC Market Map.</li>
        <li style="margin-bottom:6px;"><strong>Min 13–17 · Live Glass-Box Demo Studio:</strong> Click <em>Replay Live Run</em> on Sealed-Bag Missing-Item Proof or COD Price-Drop Refusal with Glass-Box ON to demonstrate Branch A vs. Branch B HITL gating.</li>
        <li><strong>Min 17–20 · Why Google &amp; L300 Core-Safe Architecture:</strong> Close by running the Sealed-Bag architecture tracer and triggering the <em>Unauthorized Wallet-Only Refund</em> or <em>Late Drip Fee</em> test in the 8-checkpoint Model Armor governance simulator.</li>
      </ul>
    </div>
    <div class="drawer-block">
      <h4>Verbatim 3-Minute Boardroom Opener</h4>
      ${paragraphs
        .map((p) => `<p style="color:var(--md-sys-color-on-surface);font-size:14px;line-height:1.68;margin-bottom:10px;">${p}</p>`)
        .join('')}
    </div>
  `;

  openModal(headerHtml, bodyHtml);
}

// Theme Toggle
const themeBtn = document.getElementById('theme-toggle-btn');
const themeIcon = document.getElementById('theme-icon');

function applyTheme(mode) {
  const html = document.documentElement;
  html.setAttribute('data-theme', mode);
  html.style.colorScheme = mode;
  try {
    localStorage.setItem('commerce-cx-theme', mode);
  } catch (e) {}
  if (themeIcon) {
    themeIcon.textContent = mode === 'light' ? 'dark_mode' : 'light_mode';
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(current === 'light' ? 'dark' : 'light');
}

(function initTheme() {
  let saved = 'light';
  try {
    const p = new URLSearchParams(window.location.search).get('theme');
    const ls = localStorage.getItem('commerce-cx-theme');
    if (p === 'dark' || p === 'light') saved = p;
    else if (ls === 'dark' || ls === 'light') saved = ls;
  } catch (e) {}
  applyTheme(saved);
})();

themeBtn?.addEventListener('click', toggleTheme);
document.getElementById('opener-script-btn')?.addEventListener('click', openFullPlaybook);
document.getElementById('startup-intel-top-btn')?.addEventListener('click', openStartupIntelModal);
drawerCloseBtn?.addEventListener('click', closeModal);
scrim?.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
  if (
    (e.key === 't' || e.key === 'T') &&
    document.activeElement?.tagName !== 'INPUT' &&
    document.activeElement?.tagName !== 'TEXTAREA'
  ) {
    toggleTheme();
  }
});

// Scroll Progress & Active Section Nav Highlight
const progressBar = document.getElementById('scroll-progress-bar');
window.addEventListener(
  'scroll',
  () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
  },
  { passive: true }
);

const sections = document.querySelectorAll('main > section[id]');
const navPills = document.querySelectorAll('.nav-pill');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navPills.forEach((pill) => {
          pill.classList.toggle('active', pill.dataset.section === id);
        });
      }
    });
  },
  { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
);
sections.forEach((s) => observer.observe(s));

// Hydrate All 6 Acts
renderStorySection(document.getElementById('story'), {
  onOpenOpenerScript: openFullPlaybook,
  onOpenTruth: openTruthModal,
  onOpenShift: openShiftModal
});
renderSegmentsSection(document.getElementById('personas'), { onOpenAgentById: openAgentById });
renderCapabilitiesSection(document.getElementById('capabilities'), {
  onOpenCapability: openCapabilityDetail
});
renderPeriodicTableSection(document.getElementById('periodic-table'), {
  onOpenAgent: (agent) => openAgentBlueprint(agent, null),
  onOpenStartupIntel: openStartupIntelModal
});
renderDemosSection(document.getElementById('demos'));
renderWhyGoogleAndL300Section(document.getElementById('why-google'));

// Smooth Scroll-Reveal Motion
document.documentElement.classList.add('js-ready');
const revealEls = document.querySelectorAll('.reveal-on-scroll');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);
revealEls.forEach((el) => revealObserver.observe(el));
