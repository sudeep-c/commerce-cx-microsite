import { CAPABILITY_DOMAINS, CAPABILITIES_DATA } from '../data/capabilities.js';
import { googleProductIconSvg } from './googleIcons.js';

const escTip = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

export function renderCapabilitiesSection(container, { onOpenCapability }) {
  let activeDomain = 'all';

  function render() {
    const filtered =
      activeDomain === 'all'
        ? CAPABILITIES_DATA
        : CAPABILITIES_DATA.filter((c) => c.domain === activeDomain);

    container.innerHTML = `
      <div class="m3-container">
        <div class="section-header reveal-on-scroll">
          <h2 class="section-title" id="capabilities-heading">18 Full-Stack Commerce CX Capabilities</h2>
          <p class="section-lead">
            Cross-stack Google Cloud and Gemini capabilities powering every Quick Commerce and E-Commerce journey above—far beyond generic deflection chatbots. Select any capability to inspect what it solves, how it integrates, and its mapped agents.
          </p>
        </div>

        <div class="chip-row" role="tablist" aria-label="Filter commerce capabilities by domain">
          ${CAPABILITY_DOMAINS.map(
            (d) => `
            <button
              type="button"
              role="tab"
              aria-selected="${d.id === activeDomain}"
              class="m3-chip ${d.id === activeDomain ? 'active' : ''}"
              data-domain="${d.id}"
            >
              <span class="material-symbols-rounded" style="font-size:17px;">${d.icon}</span>
              <span>${d.label}</span>
            </button>
          `
          ).join('')}
        </div>

        <div class="cap-grid">
          ${filtered
            .map(
              (cap) => `
              <button type="button" class="cap-card" data-cap-id="${cap.id}"
                data-tip-title="${escTip(cap.id + ' · ' + cap.name)}"
                data-tip="${escTip(cap.summary)}"
                data-tip-foot="Click to open visual model & stack →">
                <div class="cap-top">
                  <div class="cap-icon-box">
                    <span class="material-symbols-rounded filled-icon">${cap.icon}</span>
                  </div>
                  <span class="cap-domain-badge">${cap.id} · ${cap.domainLabel}</span>
                </div>
                <h3>${cap.name}</h3>
                <div class="cap-google-strip">
                  ${cap.stack
                    .slice(0, 2)
                    .map(
                      (s) => `
                      <span class="cap-mini-sku">
                        ${googleProductIconSvg(s, 13)}
                        <span>${s}</span>
                      </span>
                    `
                    )
                    .join('')}
                </div>
                <div class="cap-footer">
                  <span>Agents: ${cap.agents.join(', ')}</span>
                  <span style="display:inline-flex;align-items:center;gap:4px;">
                    <span>Visual Model</span>
                    <span class="material-symbols-rounded" style="font-size:17px;">open_in_full</span>
                  </span>
                </div>
              </button>
            `
            )
            .join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-domain]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDomain = btn.dataset.domain;
        render();
      });
    });

    container.querySelectorAll('[data-cap-id]').forEach((card) => {
      card.addEventListener('click', () => {
        const cap = CAPABILITIES_DATA.find((c) => c.id === card.dataset.capId);
        if (cap) onOpenCapability(cap);
      });
    });
  }

  render();
}
