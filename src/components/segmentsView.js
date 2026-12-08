import { COMMERCE_SEGMENTS } from '../data/segments.js';
import { PERSONA_JOURNEYS } from '../data/personaJourneys.js';
import { geminiSparkleSvg } from './googleIcons.js';

const escTip = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

function pickStageIcon(stop) {
  const txt = `${stop.stage} ${stop.shortLabel} ${stop.agentLabel}`.toLowerCase();
  if (txt.includes('expiry') || txt.includes('cold') || txt.includes('fresh') || txt.includes('hygiene')) return 'schedule';
  if (txt.includes('fee') || txt.includes('price') || txt.includes('cart') || txt.includes('checkout') || txt.includes('drip')) return 'receipt_long';
  if (txt.includes('eta') || txt.includes('gate') || txt.includes('address') || txt.includes('route') || txt.includes('drop') || txt.includes('courier')) return 'location_on';
  if (txt.includes('pack') || txt.includes('seal') || txt.includes('box') || txt.includes('imei') || txt.includes('qc') || txt.includes('photo') || txt.includes('vision')) return 'center_focus_strong';
  if (txt.includes('refund') || txt.includes('upi') || txt.includes('wallet') || txt.includes('rrn') || txt.includes('payout') || txt.includes('claim')) return 'account_balance_wallet';
  if (txt.includes('cod') || txt.includes('return') || txt.includes('exchange') || txt.includes('size') || txt.includes('fit')) return 'autorenew';
  if (txt.includes('voice') || txt.includes('hindi') || txt.includes('support') || txt.includes('bot') || txt.includes('human')) return 'support_agent';
  if (txt.includes('mcp') || txt.includes('ap2') || txt.includes('agent') || txt.includes('audit') || txt.includes('cert')) return 'verified_user';
  return 'auto_awesome';
}

function renderStageMiniMockup(stop) {
  const txt = `${stop.stage} ${stop.shortLabel} ${stop.agentLabel}`.toLowerCase();
  const badgeVal = stop.valueHighlight.length > 26 ? stop.valueHighlight.slice(0, 25) + '…' : stop.valueHighlight;

  // 1. Refund / UPI / RRN / Settlement UI card
  if (txt.includes('refund') || txt.includes('upi') || txt.includes('rrn') || txt.includes('wallet') || txt.includes('payout') || txt.includes('settle') || txt.includes('spf')) {
    return `
      <svg viewBox="0 0 220 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="mRefBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ECFDF5"/><stop offset="100%" stop-color="#E0F2FE"/>
          </linearGradient>
        </defs>
        <rect width="220" height="112" fill="url(#mRefBg)"/>
        <rect x="24" y="13" width="172" height="86" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
        <circle cx="110" cy="36" r="14" fill="#10B981"/>
        <path d="M 103 36 L 108 41 L 117 31" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="110" y="65" text-anchor="middle" fill="#0F172A" font-family="sans-serif" font-size="11.5" font-weight="800">Source Settlement OK</text>
        <rect x="44" y="73" width="132" height="18" rx="6" fill="#DCFCE7"/>
        <text x="110" y="85" text-anchor="middle" fill="#047857" font-family="monospace" font-size="8.5" font-weight="700">${escTip(badgeVal)}</text>
      </svg>
    `;
  }

  // 2. Pack-Proof / Vision / Open-Box / IMEI / Forensics UI card
  if (txt.includes('pack') || txt.includes('seal') || txt.includes('box') || txt.includes('imei') || txt.includes('photo') || txt.includes('forensic') || txt.includes('qc') || txt.includes('pick') || txt.includes('weight')) {
    return `
      <svg viewBox="0 0 220 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="mCamBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0F172A"/><stop offset="100%" stop-color="#1E3A5F"/>
          </linearGradient>
        </defs>
        <rect width="220" height="112" fill="url(#mCamBg)"/>
        <!-- Parcel box inside vision bounding frame -->
        <rect x="64" y="24" width="92" height="62" rx="10" fill="#1E293B" stroke="#38BDF8" stroke-width="1.6"/>
        <rect x="74" y="34" width="72" height="14" rx="4" fill="#0D9488"/>
        <text x="110" y="44" text-anchor="middle" fill="#FFFFFF" font-family="monospace" font-size="7.5" font-weight="800">SEAL VERIFIED</text>
        <rect x="80" y="56" width="60" height="6" rx="3" fill="#475569"/>
        <rect x="88" y="68" width="44" height="6" rx="3" fill="#64748B"/>
        <!-- Corner scan brackets -->
        <g stroke="#38BDF8" stroke-width="2.2" fill="none">
          <path d="M 48 28 L 48 16 L 60 16"/><path d="M 172 28 L 172 16 L 160 16"/>
          <path d="M 48 82 L 48 94 L 60 94"/><path d="M 172 82 L 172 94 L 160 94"/>
        </g>
        <line x1="48" y1="53" x2="172" y2="53" stroke="#38BDF8" stroke-width="1.4" stroke-dasharray="4 3"/>
        <rect x="50" y="92" width="120" height="15" rx="7" fill="#064E3B"/>
        <text x="110" y="102" text-anchor="middle" fill="#6EE7B7" font-family="monospace" font-size="8" font-weight="700">CV PROOF · ${stop.agentId}</text>
      </svg>
    `;
  }

  // 3. Map / ETA / Gate / Address / Courier / Rider UI card
  if (txt.includes('eta') || txt.includes('gate') || txt.includes('address') || txt.includes('drop') || txt.includes('courier') || txt.includes('rider') || txt.includes('ndr') || txt.includes('attempt')) {
    return `
      <svg viewBox="0 0 220 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="220" height="112" fill="#EFF6FF"/>
        <!-- Clean stylized street map lines -->
        <path d="M 0 36 L 220 20 M 0 74 L 220 92 M 58 0 L 42 112 M 160 0 L 176 112" stroke="#DBEAFE" stroke-width="7"/>
        <path d="M 38 78 C 80 78, 96 34, 152 34" fill="none" stroke="#1473F2" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="5 3"/>
        <circle cx="38" cy="78" r="6" fill="#0D9488" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="152" cy="34" r="9" fill="#EA580C" stroke="#FFFFFF" stroke-width="2.5"/>
        <circle cx="152" cy="34" r="3" fill="#FFFFFF"/>
        <!-- Status overlay pill -->
        <rect x="26" y="64" width="168" height="38" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
        <text x="110" y="80" text-anchor="middle" fill="#0F172A" font-family="sans-serif" font-size="10.5" font-weight="800">Calibrated Route &amp; Gate</text>
        <text x="110" y="94" text-anchor="middle" fill="#0D9488" font-family="monospace" font-size="8.5" font-weight="700">${escTip(badgeVal)}</text>
      </svg>
    `;
  }

  // 4. Fee / Cart / Price / Checkout / Compliance UI card
  if (txt.includes('fee') || txt.includes('price') || txt.includes('cart') || txt.includes('checkout') || txt.includes('dark') || txt.includes('cert') || txt.includes('cod') || txt.includes('recourse')) {
    return `
      <svg viewBox="0 0 220 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="220" height="112" fill="#EEF2FF"/>
        <rect x="24" y="12" width="172" height="88" rx="14" fill="#FFFFFF" stroke="#C7D2FE" stroke-width="1.4"/>
        <rect x="38" y="23" width="84" height="14" rx="7" fill="#E0E7FF"/>
        <text x="80" y="33" text-anchor="middle" fill="#4338CA" font-family="monospace" font-size="8" font-weight="800">ALL-IN BILL</text>
        <circle cx="174" cy="30" r="9" fill="#10B981"/>
        <path d="M 170 30 L 173 33 L 178 27" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
        <line x1="38" y1="48" x2="182" y2="48" stroke="#E2E8F0" stroke-width="1"/>
        <text x="38" y="64" fill="#475569" font-family="sans-serif" font-size="9.5" font-weight="600">Hidden / Drip Fees</text>
        <text x="182" y="64" text-anchor="end" fill="#059669" font-family="monospace" font-size="10" font-weight="800">₹0.00</text>
        <rect x="38" y="73" width="144" height="19" rx="7" fill="#1473F2"/>
        <text x="110" y="86" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="9" font-weight="700">Transparent Checkout ✓</text>
      </svg>
    `;
  }

  // 5. Expiry / Fresh / Cold-Chain / Product UI card
  if (txt.includes('expiry') || txt.includes('fresh') || txt.includes('cold') || txt.includes('batch') || txt.includes('inventory')) {
    return `
      <svg viewBox="0 0 220 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="220" height="112" fill="#F0FDFA"/>
        <rect x="26" y="13" width="168" height="86" rx="14" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.4"/>
        <rect x="40" y="24" width="54" height="64" rx="10" fill="#CCFBF1"/>
        <circle cx="67" cy="52" r="15" fill="#0D9488"/>
        <text x="67" y="56" text-anchor="middle" fill="#FFFFFF" font-family="monospace" font-size="10" font-weight="800">FEFO</text>
        <text x="104" y="39" fill="#0F172A" font-family="sans-serif" font-size="10.5" font-weight="800">Batch Verified</text>
        <text x="104" y="54" fill="#0D9488" font-family="monospace" font-size="9" font-weight="700">Best Before +9d</text>
        <rect x="104" y="64" width="78" height="20" rx="6" fill="#064E3B"/>
        <text x="143" y="77" text-anchor="middle" fill="#6EE7B7" font-family="monospace" font-size="8" font-weight="700">FSSAI 30%+ OK</text>
      </svg>
    `;
  }

  // 6. Default: Smart Return / Exchange / Support / Agentic Mandate Card
  return `
    <svg viewBox="0 0 220 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="220" height="112" fill="#F5F3FF"/>
      <rect x="24" y="13" width="172" height="86" rx="14" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1.4"/>
      <rect x="38" y="24" width="96" height="16" rx="8" fill="#EDE9FE"/>
      <text x="86" y="35" text-anchor="middle" fill="#5B21B6" font-family="monospace" font-size="8" font-weight="800">${stop.agentId} · ${stop.autonomy}</text>
      <text x="38" y="58" fill="#0F172A" font-family="sans-serif" font-size="10.5" font-weight="800">${escTip(stop.stage)}</text>
      <rect x="38" y="68" width="144" height="21" rx="7" fill="#5B4CC4"/>
      <text x="110" y="82" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="8.5" font-weight="700">${escTip(badgeVal)}</text>
    </svg>
  `;
}

function renderEmotionFaceSvg(x, y, mood, color) {
  // mood: 'tense' | 'neutral' | 'calm' | 'happy'
  let mouth = `<path d="M ${x - 5} ${y + 4.5} Q ${x} ${y + 1.5} ${x + 5} ${y + 4.5}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`;
  if (mood === 'neutral') {
    mouth = `<line x1="${x - 4.5}" y1="${y + 4}" x2="${x + 4.5}" y2="${y + 4}" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`;
  } else if (mood === 'calm') {
    mouth = `<path d="M ${x - 4.5} ${y + 2.5} Q ${x} ${y + 6.5} ${x + 4.5} ${y + 2.5}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`;
  } else if (mood === 'happy') {
    mouth = `<path d="M ${x - 5.5} ${y + 2} Q ${x} ${y + 8} ${x + 5.5} ${y + 2}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/>`;
  }
  return `
    <g>
      <circle cx="${x}" cy="${y}" r="11.5" fill="var(--md-sys-color-surface-container-lowest)" stroke="${color}" stroke-width="2"/>
      <circle cx="${x - 3.8}" cy="${y - 2.6}" r="1.4" fill="${color}"/>
      <circle cx="${x + 3.8}" cy="${y - 2.6}" r="1.4" fill="${color}"/>
      ${mouth}
    </g>
  `;
}

export function renderSegmentsSection(container, { onOpenAgentById }) {
  let activeSegId = COMMERCE_SEGMENTS[0].id;
  let selectedPersona = null;
  let viewMode = 'blueprint'; // 'blueprint' (slide-style) | 'wave' (sinusoidal)

  function getDefaultPersona(seg) {
    return seg.deptPersonas.find((p) => p.tag === 'CX') || seg.deptPersonas[0];
  }

  function getActiveJourney(seg, persona) {
    if (persona && persona.id && PERSONA_JOURNEYS[persona.id]) {
      return PERSONA_JOURNEYS[persona.id];
    }
    const firstId = seg.deptPersonas[0]?.id || seg.cxoPersonas[0]?.id;
    return (firstId && PERSONA_JOURNEYS[firstId]) || seg.journey || [];
  }

  function buildExecutiveBlueprintHtml(seg, persona, stops) {
    // Derive crisp Goals & Frustrations directly from the persona's 5 stops
    const goals = stops.slice(0, 3).map((s) => s.valueHighlight);
    if (stops[4] && !goals.includes(stops[4].valueHighlight)) {
      goals[2] = stops[4].valueHighlight;
    }
    const frustrations = [stops[0], stops[2] || stops[1], stops[3] || stops[4]]
      .filter(Boolean)
      .map((s) => s.shortLabel);

    const roleHeading = persona.tag === 'CX' ? 'Profile' : 'Role';
    const painHeading = persona.tag === 'CX' ? 'Frustrations' : 'Challenges';
    const roleIcon = persona.tag === 'CX' ? 'shopping_cart' : 'work';

    // Emotion curve geometry across 5 aligned columns (x = 90, 270, 450, 630, 810 in 900x74)
    const pts = [
      { x: 90, y: 58, mood: 'tense', col: '#7C3AED' },
      { x: 270, y: 54, mood: 'neutral', col: '#4F46E5' },
      { x: 450, y: 46, mood: 'calm', col: '#2563EB' },
      { x: 630, y: 39, mood: 'happy', col: '#0D9488' },
      { x: 810, y: 35, mood: 'happy', col: '#059669' }
    ];
    const curveD = `M ${pts[0].x} ${pts[0].y} C 150 ${pts[0].y}, 210 ${pts[1].y}, ${pts[1].x} ${pts[1].y} C 330 ${pts[1].y}, 390 ${pts[2].y}, ${pts[2].x} ${pts[2].y} C 510 ${pts[2].y}, 570 ${pts[3].y}, ${pts[3].x} ${pts[3].y} C 690 ${pts[3].y}, 750 ${pts[4].y}, ${pts[4].x} ${pts[4].y}`;

    return `
      <div class="cockpit-journey-stage" id="blueprint-journey-box">
        <div class="jb-slide-shell sine-morph-in">
          <div class="jb-slide-head">
            <div>
              <h4 class="jb-slide-title">${seg.name.split(' & ')[0]} &mdash; ${persona.role} Journey</h4>
              <p class="jb-slide-sub">${persona.focus}</p>
            </div>
            <div class="journey-mode-toggle" role="group" aria-label="Journey layout mode">
              <button type="button" class="journey-mode-btn active" data-jmode="blueprint">
                <span class="material-symbols-rounded" style="font-size:15px;">view_column</span>
                <span>Slide Blueprint</span>
              </button>
              <button type="button" class="journey-mode-btn" data-jmode="wave">
                <span class="material-symbols-rounded" style="font-size:15px;">timeline</span>
                <span>Wave View</span>
              </button>
            </div>
          </div>

          <div class="jb-body-grid">
            <!-- Left Persona Card (Profile / Role, Goals, Frustrations / Challenges) -->
            <aside class="jb-persona-card" aria-label="Persona Profile">
              <div class="jb-persona-hero">
                <img src="${persona.avatar}" alt="${persona.name}" class="jb-persona-photo" />
                <div style="min-width:0;">
                  <div class="jb-persona-kicker">
                    <span>Persona</span>
                    <span class="tri-badge tri-${persona.tag.toLowerCase()}" style="font-size:9.5px;padding:1px 6px;">${persona.tag}</span>
                  </div>
                  <div class="jb-persona-name">${persona.name}</div>
                </div>
              </div>

              <div class="jb-persona-sections">
                <div class="jb-psec">
                  <div class="jb-psec-head">
                    <span class="jb-psec-ic role"><span class="material-symbols-rounded" style="font-size:14px;">${roleIcon}</span></span>
                    <span>${roleHeading}</span>
                  </div>
                  <p class="jb-psec-text">${persona.role}</p>
                </div>

                <div class="jb-psec">
                  <div class="jb-psec-head">
                    <span class="jb-psec-ic goals"><span class="material-symbols-rounded" style="font-size:14px;">track_changes</span></span>
                    <span>Goals</span>
                  </div>
                  <ul class="jb-psec-list">
                    ${goals.map((g) => `<li>${g}</li>`).join('')}
                  </ul>
                </div>

                <div class="jb-psec">
                  <div class="jb-psec-head">
                    <span class="jb-psec-ic pain"><span class="material-symbols-rounded" style="font-size:14px;">warning</span></span>
                    <span>${painHeading}</span>
                  </div>
                  <ul class="jb-psec-list">
                    ${frustrations.map((f) => `<li>${f}</li>`).join('')}
                  </ul>
                </div>
              </div>
            </aside>

            <!-- Right 4-Band Journey Canvas -->
            <div class="jb-main-col">
              <!-- Band 1: Interlocking Gradient Chevrons -->
              <div class="jb-chevrons" role="list" aria-label="Journey stages">
                ${stops
                  .map(
                    (stop, idx) => `
                  <button type="button" class="jb-chev c${idx + 1}" data-stop-idx="${idx}"
                    data-tip-title="${escTip('0' + stop.step + ' · ' + stop.stage)}"
                    data-tip="${escTip(stop.shortLabel)}"
                    data-tip-foot="Click to open ${stop.agentId} blueprint →">
                    <span class="material-symbols-rounded" style="font-size:16px;" aria-hidden="true">${pickStageIcon(stop)}</span>
                    <span>${stop.stage}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>

              <!-- Band 2: 5 Visual Stage Preview Cards -->
              <div class="jb-cards-grid">
                ${stops
                  .map(
                    (stop, idx) => `
                  <button type="button" class="jb-stage-card" data-stop-idx="${idx}"
                    data-tip-title="${escTip('0' + stop.step + ' · ' + stop.shortLabel)}"
                    data-tip="${escTip(stop.friction)}"
                    data-tip-foot="Click for ${stop.agentId} loop, READ/WRITE & 60d pilot →">
                    <div class="jb-card-visual">
                      ${renderStageMiniMockup(stop)}
                    </div>
                    <div class="jb-card-copy">
                      <div class="jb-card-headline">${stop.shortLabel}</div>
                      <div class="jb-card-desc">${stop.howSolved}</div>
                      <div class="jb-card-foot">
                        <span>${stop.agentId} · ${stop.autonomy}</span>
                        <span class="material-symbols-rounded" style="font-size:14px;">open_in_full</span>
                      </div>
                    </div>
                  </button>
                `
                  )
                  .join('')}
              </div>

              <!-- Band 3: Experience (Emotion) Curve -->
              <div class="jb-emotion-band">
                <div class="jb-emotion-label">Experience<br/><span style="font-weight:600;color:var(--md-sys-color-on-surface-variant);">(Emotion)</span></div>
                <svg viewBox="0 0 900 74" class="jb-emotion-svg" role="img" aria-label="Experience emotion curve from friction to resolution">
                  <defs>
                    <linearGradient id="jbEmoGrad-${persona.id}" x1="90" y1="0" x2="810" y2="0" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stop-color="#9333EA"/>
                      <stop offset="45%" stop-color="#2563EB"/>
                      <stop offset="100%" stop-color="#10B981"/>
                    </linearGradient>
                  </defs>
                  <path d="${curveD}" fill="none" stroke="url(#jbEmoGrad-${persona.id})" stroke-width="3.2" stroke-linecap="round"/>
                  ${pts
                    .map(
                      (pt) => `
                      <circle cx="${pt.x}" cy="${pt.y}" r="5" fill="${pt.col}" stroke="var(--md-sys-color-surface-container-lowest)" stroke-width="2"/>
                      ${renderEmotionFaceSvg(pt.x, pt.y - 20, pt.mood, pt.col)}
                    `
                    )
                    .join('')}
                </svg>
              </div>

              <!-- Band 4: AI / Digital Enablers Ribbon -->
              <div class="jb-enablers-bar" aria-label="AI and Digital Enablers">
                <div class="jb-enablers-lead">
                  ${geminiSparkleSvg(18)}
                  <span>AI / Digital<br/>Enablers</span>
                </div>
                ${stops
                  .map(
                    (stop, idx) => `
                  <button type="button" class="jb-enabler-item" data-stop-idx="${idx}"
                    data-tip-title="${escTip(stop.agentId + ' · ' + stop.agentLabel)}"
                    data-tip="${escTip(stop.valueHighlight)}"
                    data-tip-foot="Click to inspect agent blueprint →">
                    <span class="material-symbols-rounded jb-enabler-ic" style="font-size:18px;" aria-hidden="true">${pickStageIcon(stop)}</span>
                    <span class="jb-enabler-txt">
                      <span class="jb-enabler-id">${stop.agentId}</span>
                      <span class="jb-enabler-name">${stop.agentLabel}</span>
                    </span>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function buildSinusoidalJourneyHtml(seg, persona, stops) {
    const coords = [
      { x: 112, y: 92, cardPos: 'bottom' },
      { x: 336, y: 208, cardPos: 'top' },
      { x: 560, y: 92, cardPos: 'bottom' },
      { x: 784, y: 208, cardPos: 'top' },
      { x: 1008, y: 92, cardPos: 'bottom' }
    ];

    const sinePath =
      'M 32 150 ' +
      'C 62 112, 84 92, 112 92 ' +
      'C 196 92, 252 208, 336 208 ' +
      'C 420 208, 476 92, 560 92 ' +
      'C 644 92, 700 208, 784 208 ' +
      'C 868 208, 924 92, 1008 92 ' +
      'C 1044 92, 1068 118, 1094 150';

    const svgNodes = stops
      .map((stop, idx) => {
        const pt = coords[idx];
        const stemY2 = pt.cardPos === 'bottom' ? pt.y + 44 : pt.y - 44;
        return `
          <g class="sine-svg-node" data-stop-idx="${idx}" style="cursor:pointer;">
            <line x1="${pt.x}" y1="${pt.y}" x2="${pt.x}" y2="${stemY2}" stroke="${seg.accent}" stroke-width="1.8" stroke-dasharray="3 3" opacity="0.65" />
            <circle cx="${pt.x}" cy="${pt.y}" r="22" fill="${seg.accent}" class="sine-node-pulse" />
            <circle cx="${pt.x}" cy="${pt.y}" r="14" fill="var(--md-sys-color-surface-container-lowest)" stroke="${seg.accent}" stroke-width="3.2" />
            <circle cx="${pt.x}" cy="${pt.y}" r="6.5" fill="${seg.accent}" />
            <text x="${pt.x}" y="${pt.cardPos === 'bottom' ? pt.y - 23 : pt.y + 30}" text-anchor="middle" fill="var(--md-sys-color-on-surface-variant)" font-size="11" font-weight="800" font-family="var(--font-mono)">0${stop.step} · ${stop.stage.toUpperCase()}</text>
          </g>
        `;
      })
      .join('');

    const htmlCards = stops
      .map((stop, idx) => {
        const pt = coords[idx];
        const leftPct = (pt.x / 1120) * 100;
        const topStyle = pt.cardPos === 'bottom' ? 'top: 52%;' : 'top: 3%;';
        return `
          <button type="button" class="sine-stop-card" data-stop-idx="${idx}" style="left:${leftPct.toFixed(2)}%; ${topStyle}"
            data-tip-title="${escTip('0' + stop.step + ' · ' + stop.shortLabel)}"
            data-tip="${escTip(stop.friction)}"
            data-tip-foot="Click to inspect ${stop.agentId} blueprint →">
            <div class="sine-card-top">
              <span style="color:${seg.accent};">0${stop.step} · ${stop.stage.toUpperCase()}</span>
              <span class="sine-autonomy-tag">${stop.autonomy}</span>
            </div>
            <div class="sine-friction-pill">
              <span class="material-symbols-rounded" style="font-size:13px;" aria-hidden="true">bolt</span>
              <span>${stop.shortLabel}</span>
            </div>
            <div class="sine-agent-chip">
              ${geminiSparkleSvg(13)}
              <span>${stop.agentId} · ${stop.agentLabel}</span>
            </div>
            <div class="sine-value-row">
              <span>${stop.valueHighlight}</span>
              <span class="material-symbols-rounded" style="font-size:14px;" aria-hidden="true">open_in_full</span>
            </div>
          </button>
        `;
      })
      .join('');

    const gradId = `sineGrad-${persona.id}`;

    return `
      <div class="cockpit-journey-stage" id="sinusoid-journey-box">
        <div class="active-persona-banner">
          <img src="${persona.avatar}" alt="${persona.name}" class="sinusoid-persona-mini" />
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              ${geminiSparkleSvg(16)}
              <h4 style="font-size:16.5px;font-weight:800;">${persona.name} &mdash; ${persona.role}</h4>
              <span class="tri-badge tri-${persona.tag.toLowerCase()}">${persona.tag}</span>
            </div>
            <p style="font-size:13px;color:var(--md-sys-color-on-surface-variant);margin-top:3px;">${persona.focus}</p>
          </div>
          <div class="journey-mode-toggle" role="group" aria-label="Journey layout mode">
            <button type="button" class="journey-mode-btn" data-jmode="blueprint">
              <span class="material-symbols-rounded" style="font-size:15px;">view_column</span>
              <span>Slide Blueprint</span>
            </button>
            <button type="button" class="journey-mode-btn active" data-jmode="wave">
              <span class="material-symbols-rounded" style="font-size:15px;">timeline</span>
              <span>Wave View</span>
            </button>
          </div>
        </div>

        <div class="sinusoid-svg-stage sine-morph-in">
          <svg viewBox="0 0 1120 300" preserveAspectRatio="none" class="sinusoid-svg">
            <defs>
              <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#1473F2"/>
                <stop offset="35%" stop-color="#5B4CC4"/>
                <stop offset="70%" stop-color="#0D9488"/>
                <stop offset="100%" stop-color="${seg.accent}"/>
              </linearGradient>
            </defs>
            <path d="${sinePath}" fill="none" stroke="url(#${gradId})" stroke-width="11" opacity="0.14" stroke-linecap="round" />
            <path d="${sinePath}" fill="none" stroke="url(#${gradId})" stroke-width="3.5" stroke-linecap="round" />
            <path d="${sinePath}" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity="0.82" class="sine-flow-dash" stroke-linecap="round" />
            ${svgNodes}
          </svg>
          ${htmlCards}
        </div>

        <div class="sinusoid-mobile-fallback">
          ${stops
            .map(
              (stop, idx) => `
              <button type="button" class="agent-fix-btn" data-stop-idx="${idx}">
                <div class="agent-fix-head">
                  <span>0${stop.step} · ${stop.stage.toUpperCase()} · ${stop.agentId}</span>
                  <span>${stop.autonomy}</span>
                </div>
                <div style="font-weight:700;">${stop.shortLabel}</div>
                <div style="font-size:11.5px;opacity:0.82;">${stop.valueHighlight}</div>
              </button>
            `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderCompactRailItem(p, activePersona) {
    const isSelected = activePersona && activePersona.id === p.id;
    return `
      <button type="button" class="rail-persona-item ${isSelected ? 'active' : ''}" data-persona-id="${p.id}"
        data-tip-title="${escTip(p.name + ' · ' + p.role)}"
        data-tip="${escTip(p.focus)}">
        <img src="${p.avatar}" alt="${p.name}" class="rail-avatar" loading="lazy" />
        <div class="rail-persona-meta">
          <div class="rail-persona-name">${p.name}</div>
          <div class="rail-persona-role">${p.role}</div>
        </div>
        <span class="tri-badge tri-${p.tag.toLowerCase()}" style="font-size:10px;padding:2px 7px;">${p.tag}</span>
      </button>
    `;
  }

  function render() {
    const seg = COMMERCE_SEGMENTS.find((s) => s.id === activeSegId) || COMMERCE_SEGMENTS[0];
    const allPersonas = [...seg.cxoPersonas, ...seg.deptPersonas];
    if (!selectedPersona || !allPersonas.some((p) => p.id === selectedPersona.id)) {
      selectedPersona = getDefaultPersona(seg);
    }
    const activeStops = getActiveJourney(seg, selectedPersona);
    const externalCx = seg.deptPersonas.filter((p) => p.tag === 'CX');
    const internalExPx = seg.deptPersonas.filter((p) => p.tag === 'EX' || p.tag === 'PX');

    container.innerHTML = `
      <div class="m3-container">
        <div class="section-header reveal-on-scroll" style="margin-bottom:24px;">
          <h2 class="section-title" id="personas-heading">Five Commerce Sub-Segments &amp; 35 Live Persona Journeys</h2>
          <p class="section-lead">
            Select a Quick Commerce or E-Commerce sub-segment, then choose any of the <strong>7 distinct personas</strong> across <strong>Executive (CXO)</strong>, <strong>External Shopper (CX)</strong>, and <strong>Platform Ops / Rider / Seller (EX · PX)</strong> to inspect their slide-ready journey blueprint, emotion curve, and AI enablers. Click any stage to open the underlying agent blueprint.
          </p>
        </div>

        <!-- 5 Sub-Segment Switcher Tabs -->
        <div class="segment-tabs" role="tablist" aria-label="Select Commerce Sub-Segment">
          ${COMMERCE_SEGMENTS.map(
            (s) => `
            <button
              type="button"
              role="tab"
              aria-selected="${s.id === activeSegId}"
              class="segment-tab ${s.id === activeSegId ? 'active' : ''}"
              data-seg-id="${s.id}"
            >
              <span class="material-symbols-rounded ${s.id === activeSegId ? 'filled-icon' : ''}" aria-hidden="true">${s.icon}</span>
              <span>${s.name}</span>
            </button>
          `
          ).join('')}
        </div>

        <!-- Zero-Scroll Master-Detail Cockpit -->
        <div class="segment-cockpit">
          <div class="cockpit-top-strip" style="flex-direction:column;align-items:flex-start;gap:12px;">
            <div style="min-width:0;width:100%;">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                <span class="m3-chip-static ${seg.colorClass}">${seg.name}</span>
                <h3 style="font-size:18px;font-weight:800;letter-spacing:-0.015em;">${seg.tagline}</h3>
              </div>
            </div>
            <div class="cockpit-kpi-pills" style="justify-content:flex-start;">
              ${seg.kpis
                .map(
                  (k) => `
                  <div class="cockpit-kpi-chip">
                    <strong>${k.value}</strong>
                    <span>${k.label}</span>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="cockpit-body">
            <aside class="persona-left-rail" aria-label="Select persona">
              <div class="rail-group-label">
                <span class="material-symbols-rounded" style="font-size:15px;" aria-hidden="true">workspace_premium</span>
                <span>Executive (CXO)</span>
                <span class="rail-count-pill">${seg.cxoPersonas.length}</span>
              </div>
              <div class="rail-list">
                ${seg.cxoPersonas.map((p) => renderCompactRailItem(p, selectedPersona)).join('')}
              </div>

              <div class="rail-group-label" style="margin-top:12px;">
                <span class="material-symbols-rounded" style="font-size:15px;" aria-hidden="true">person</span>
                <span>External Shopper (CX)</span>
                <span class="rail-count-pill">${externalCx.length}</span>
              </div>
              <div class="rail-list">
                ${externalCx.map((p) => renderCompactRailItem(p, selectedPersona)).join('')}
              </div>

              <div class="rail-group-label" style="margin-top:12px;">
                <span class="material-symbols-rounded" style="font-size:15px;" aria-hidden="true">diversity_3</span>
                <span>Ops / Rider / Seller (EX · PX)</span>
                <span class="rail-count-pill">${internalExPx.length}</span>
              </div>
              <div class="rail-list">
                ${internalExPx.map((p) => renderCompactRailItem(p, selectedPersona)).join('')}
              </div>
            </aside>

            ${
              viewMode === 'blueprint'
                ? buildExecutiveBlueprintHtml(seg, selectedPersona, activeStops)
                : buildSinusoidalJourneyHtml(seg, selectedPersona, activeStops)
            }
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-seg-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSegId = btn.dataset.segId;
        selectedPersona = null;
        render();
      });
    });

    container.querySelectorAll('[data-persona-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = allPersonas.find((p) => p.id === btn.dataset.personaId);
        if (found) {
          selectedPersona = found;
          render();
        }
      });
    });

    container.querySelectorAll('[data-jmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        viewMode = btn.dataset.jmode;
        render();
      });
    });

    container.querySelectorAll('[data-stop-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.stopIdx);
        const stop = activeStops[idx];
        if (stop) {
          onOpenAgentById(stop.agentId, {
            stop,
            persona: selectedPersona,
            segment: seg
          });
        }
      });
    });
  }

  render();
}
