import { STORY_DATA } from '../data/story.js';
import { CX_MATURITY_STAGES } from '../data/architectureInteractive.js';
import { geminiSparkleSvg, googleCloudLogoSvg } from './googleIcons.js';
import { renderParadigmInfographicSvg, renderAgenticMaturitySvg } from './infographics.js';

const escTip = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

export function renderStorySection(
  container,
  { onOpenOpenerScript, onOpenTruth, onOpenShift }
) {
  const { carouselSlides, threeTruths, eras, sixShifts } = STORY_DATA;
  let activeIdx = 0;
  let activeMaturityIdx = 3; // L3 Conditional (2026 Enterprise Sweet Spot)
  let isPaused = false;
  let timer = null;
  const SLIDE_MS = 7000;

  function renderMaturityInteractive() {
    const slot = container.querySelector('#agentic-maturity-slot');
    if (!slot) return;
    const cur = CX_MATURITY_STAGES[activeMaturityIdx] || CX_MATURITY_STAGES[3];

    slot.innerHTML = `
      <div class="maturity-studio-head">
        <div>
          <h3 class="maturity-studio-title">Commerce CX Maturity in the Age of Agentic AI</h3>
          <p class="maturity-studio-sub">Map the six commerce trust stages (<em>“Deliver It” → “Transact For Me”</em>) onto L0–L5 agentic autonomy. Select any stage or curve node to inspect Shopper (CX), Platform &amp; Ops (EX), Rider/Seller/Courier (PX) and the Google Cloud stack.</p>
        </div>
        <span class="m3-chip-static maturity-sweet-chip">2026 Sweet Spot: L3–L4</span>
      </div>

      <div class="maturity-rail interactive" role="tablist" aria-label="Agentic Commerce CX Maturity Stages L0 to L5">
        ${CX_MATURITY_STAGES.map(
          (st, idx) => `
          <button
            type="button"
            role="tab"
            aria-selected="${idx === activeMaturityIdx}"
            class="maturity-pill step-${idx + 1} ${st.sweet ? 'sweet' : ''} ${idx === activeMaturityIdx ? 'selected-stage' : ''}"
            data-mat-idx="${idx}"
          >
            <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
              <span class="maturity-num">${st.lv} · ${st.stage.toUpperCase()}</span>
              ${st.sweet ? '<span class="material-symbols-rounded filled-icon" style="font-size:14px;" aria-label="2026 Sweet Spot">star</span>' : ''}
            </div>
            <div class="maturity-q">“${st.mantra}”</div>
            <div class="maturity-sub">${st.autonomy}</div>
          </button>
        `
        ).join('')}
      </div>

      <div class="maturity-svg-wrap">
        ${renderAgenticMaturitySvg(activeMaturityIdx, CX_MATURITY_STAGES)}
      </div>

      <div class="maturity-detail-grid">
        <div class="maturity-detail-card mat-cx">
          <div class="mat-card-kicker">External Shopper / Household (CX) · ${cur.lv}</div>
          <p>${cur.cx}</p>
        </div>
        <div class="maturity-detail-card mat-ex">
          <div class="mat-card-kicker">Platform Support, Trust &amp; Legal (EX) · ${cur.lv}</div>
          <p>${cur.ex}</p>
        </div>
        <div class="maturity-detail-card mat-px">
          <div class="mat-card-kicker">Riders · Sellers · Couriers · RWAs (PX) · ${cur.lv}</div>
          <p>${cur.px}</p>
        </div>
        <div class="maturity-detail-card mat-stack">
          <div class="mat-card-kicker">${geminiSparkleSvg(13)} <span>Gemini Stack · ${cur.era}</span></div>
          <p>${cur.gemini}</p>
        </div>
      </div>
    `;

    slot.querySelectorAll('[data-mat-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        activeMaturityIdx = Number(el.dataset.matIdx);
        renderMaturityInteractive();
      });
    });
  }

  function renderCarouselContent() {
    const slide = carouselSlides[activeIdx];
    const stageEl = container.querySelector('#netflix-stage');
    if (!stageEl) return;

    stageEl.querySelectorAll('.nf-bg-slide').forEach((el, idx) => {
      el.classList.toggle('active', idx === activeIdx);
    });

    const copySlot = stageEl.querySelector('#nf-copy-slot');
    if (copySlot) {
      copySlot.classList.remove('nf-animate-in');
      void copySlot.offsetWidth;
      copySlot.innerHTML = `
        <div class="nf-brand-row">
          ${googleCloudLogoSvg(22)}
          <span class="nf-brand-text">Google Cloud &middot; Gemini Enterprise</span>
          <span class="nf-sep">&bull;</span>
          <span class="nf-chapter">${slide.chapter}</span>
        </div>
        <h1 class="nf-headline" id="hero-heading">${slide.headline}</h1>
        <p class="nf-subcopy">${slide.subcopy}</p>
        <div class="nf-stat-strip">
          ${slide.stats
            .map(
              (s) => `
              <div class="nf-stat-pill">
                <span class="nf-stat-val">${s.val}</span>
                <span class="nf-stat-lbl">${s.lbl}</span>
              </div>
            `
            )
            .join('')}
        </div>
        <div class="nf-actions">
          <a href="${slide.ctaHref}" class="m3-btn m3-btn-filled nf-primary-cta">
            ${geminiSparkleSvg(18)}
            <span>${slide.ctaText}</span>
          </a>
          <a href="#demos" class="m3-btn nf-glass-btn">
            <span class="material-symbols-rounded">play_circle</span>
            <span>Watch Live Glass-Box Demos</span>
          </a>
        </div>
      `;
      copySlot.classList.add('nf-animate-in');
      copySlot.querySelector('#hero-opener-btn')?.addEventListener('click', onOpenOpenerScript);
    }

    container.querySelectorAll('.nf-thumb-card').forEach((card, idx) => {
      const isAct = idx === activeIdx;
      card.classList.toggle('active', isAct);
      card.setAttribute('aria-selected', String(isAct));
      const bar = card.querySelector('.nf-thumb-progress-fill');
      if (bar) {
        bar.style.animation = 'none';
        if (isAct && !isPaused) {
          void bar.offsetWidth;
          bar.style.animation = `nfProgress ${SLIDE_MS}ms linear forwards`;
        } else if (isAct && isPaused) {
          bar.style.width = '100%';
        } else {
          bar.style.width = '0%';
        }
      }
    });
  }

  function startAutoplay() {
    clearInterval(timer);
    if (isPaused) return;
    timer = setInterval(() => {
      activeIdx = (activeIdx + 1) % carouselSlides.length;
      renderCarouselContent();
    }, SLIDE_MS);
  }

  function goToSlide(idx) {
    activeIdx = (idx + carouselSlides.length) % carouselSlides.length;
    renderCarouselContent();
    startAutoplay();
  }

  container.innerHTML = `
    <div class="m3-container">
      <!-- CINEMATIC HERO CAROUSEL -->
      <div class="nf-carousel-shell" id="netflix-stage">
        <div class="nf-bg-stack" aria-hidden="true">
          ${carouselSlides
            .map(
              (s, idx) => `
              <div class="nf-bg-slide ${idx === 0 ? 'active' : ''}">
                <img src="${s.image}" alt="" loading="${idx === 0 ? 'eager' : 'lazy'}" />
              </div>
            `
            )
            .join('')}
          <div class="nf-scrim"></div>
        </div>

        <div class="nf-foreground">
          <div class="nf-copy" id="nf-copy-slot"></div>

          <div class="nf-controls">
            <button type="button" class="nf-ctrl-btn" id="nf-prev-btn" aria-label="Previous story slide">
              <span class="material-symbols-rounded">chevron_left</span>
            </button>
            <button type="button" class="nf-ctrl-btn" id="nf-pause-btn" aria-label="Pause or resume carousel" title="Pause / Resume autoplay">
              <span class="material-symbols-rounded" id="nf-pause-icon">pause</span>
            </button>
            <button type="button" class="nf-ctrl-btn" id="nf-next-btn" aria-label="Next story slide">
              <span class="material-symbols-rounded">chevron_right</span>
            </button>
          </div>
        </div>

        <div class="nf-thumb-rail" role="tablist" aria-label="Commerce CX Story chapters">
          ${carouselSlides
            .map(
              (s, idx) => `
              <button type="button" role="tab" class="nf-thumb-card ${idx === 0 ? 'active' : ''}" data-slide-idx="${idx}">
                <img src="${s.image}" alt="${s.thumbTitle}" class="nf-thumb-img" />
                <div class="nf-thumb-meta">
                  <span class="nf-thumb-num">0${idx + 1}</span>
                  <div class="nf-thumb-title">${s.thumbTitle}</div>
                  <div class="nf-thumb-sub">${s.thumbSub}</div>
                </div>
                <div class="nf-thumb-progress"><div class="nf-thumb-progress-fill"></div></div>
              </button>
            `
            )
            .join('')}
        </div>
      </div>

      <!-- THREE COMMERCE-NATIVE CX TRUTHS -->
      <div class="section-header reveal-on-scroll" style="margin-top:56px;margin-bottom:24px;">
        <h2 class="section-title">Three Commerce-Native CX Truths: Whose Word, Whose Cost</h2>
        <p class="section-lead">Distilled from primary research across Indian &amp; global filings, consumer commission orders, regulator notifications, and 220+ startups across Quick Commerce &amp; E-Commerce. Select any truth to inspect its visual model.</p>
      </div>
      <div class="truths-grid">
        ${threeTruths
          .map(
            (t) => `
            <button type="button" class="truth-card truth-card-clickable reveal-on-scroll" data-truth-id="${t.id}"
              data-tip-title="${escTip(t.title)}"
              data-tip="${escTip(t.body)}"
              data-tip-foot="Click to open visual infographic →">
              <div class="truth-thumb-wrap">
                <img src="${t.image}" alt="${t.title}" class="truth-thumb-img" loading="lazy" />
                <span class="truth-thumb-badge">
                  <span class="material-symbols-rounded filled-icon" style="font-size:16px;">${t.icon}</span>
                </span>
              </div>
              <div class="truth-card-body">
                <h3>${t.title}</h3>
                <div class="card-cta-link">
                  <span>Open Visual Infographic</span>
                  <span class="material-symbols-rounded" style="font-size:17px;">open_in_full</span>
                </div>
              </div>
            </button>
          `
          )
          .join('')}
      </div>

      <!-- COMMERCE CX 1.0 -> 2.0 -> 3.0 PROGRESSION + INLINE VISUAL INFOGRAPHIC -->
      <div class="era-panel reveal-on-scroll">
        <div class="era-header">
          <div>
            <h2 class="era-section-heading">From 10-Min Slogans &amp; Bot Loops (CX 2.0) to Verifiable Proof &amp; Outcome Resolution (CX 3.0)</h2>
          </div>
          <span class="m3-chip-static">Shared Proof · Visible Recourse · Zero-Reopen FCR · RRN</span>
        </div>

        ${renderParadigmInfographicSvg()}

        <div class="era-grid" style="margin-top:20px;">
          ${eras
            .map((era, idx) => {
              const eraVisuals = [
                `<svg viewBox="0 0 260 64" class="era-mini-svg" aria-hidden="true">
                  <path d="M 14 48 L 70 48 L 70 36 L 130 36 L 130 46 L 190 46 L 190 34 L 246 34" fill="none" stroke="var(--md-sys-color-outline)" stroke-width="2.5" stroke-dasharray="4 4"/>
                  <circle cx="14" cy="48" r="4.5" fill="var(--md-sys-color-outline)"/>
                  <circle cx="130" cy="46" r="4.5" fill="var(--md-sys-color-outline)"/>
                  <circle cx="246" cy="34" r="4.5" fill="var(--md-sys-color-outline)"/>
                  <text x="14" y="20" fill="var(--md-sys-color-on-surface-variant)" font-size="9.5" font-family="var(--font-mono)" font-weight="700">BLIND COD → IVR QUEUE → HIGH RTO</text>
                </svg>`,
                `<svg viewBox="0 0 260 64" class="era-mini-svg" aria-hidden="true">
                  <path d="M 14 44 C 58 44, 72 24, 114 28 C 142 30, 148 52, 126 52 C 108 52, 114 34, 152 34 L 204 34" fill="none" stroke="var(--gm3e-coral-accent)" stroke-width="2.8" stroke-linecap="round"/>
                  <line x1="214" y1="18" x2="214" y2="52" stroke="var(--gm3e-coral-fg)" stroke-width="3" stroke-linecap="round"/>
                  <circle cx="14" cy="44" r="4.5" fill="var(--gm3e-coral-accent)"/>
                  <circle cx="204" cy="34" r="4.5" fill="var(--gm3e-coral-fg)"/>
                  <text x="14" y="16" fill="var(--gm3e-coral-fg)" font-size="9.5" font-family="var(--font-mono)" font-weight="700">BOT LOOP → SILENT BLOCK → NCH</text>
                </svg>`,
                `<svg viewBox="0 0 260 64" class="era-mini-svg" aria-hidden="true">
                  <defs>
                    <linearGradient id="era3Grad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stop-color="#1473F2"/>
                      <stop offset="52%" stop-color="#5B4CC4"/>
                      <stop offset="100%" stop-color="#0D9488"/>
                    </linearGradient>
                  </defs>
                  <path d="M 14 50 C 66 48, 108 38, 156 26 C 194 16, 218 14, 244 12" fill="none" stroke="url(#era3Grad)" stroke-width="3.5" stroke-linecap="round"/>
                  <path d="M 14 50 C 66 48, 108 38, 156 26 C 194 16, 218 14, 244 12" fill="none" stroke="#FFFFFF" stroke-width="1.6" class="sine-flow-dash" opacity="0.85"/>
                  <circle cx="14" cy="50" r="4.5" fill="#1473F2"/>
                  <circle cx="156" cy="26" r="4.5" fill="#5B4CC4"/>
                  <circle cx="244" cy="12" r="9" fill="#0D9488" class="sine-node-pulse"/>
                  <circle cx="244" cy="12" r="5" fill="#0D9488" stroke="#FFFFFF" stroke-width="2"/>
                  <text x="14" y="18" fill="var(--md-sys-color-on-primary-container)" font-size="9.5" font-family="var(--font-mono)" font-weight="800">PROOF → FAIR RECOURSE → RRN ✓</text>
                </svg>`
              ];
              return `
              <div class="era-card era-step-${idx + 1} ${era.featured ? 'featured' : ''}"
                data-tip-title="${escTip(era.tag + ' · ' + era.title)}"
                data-tip="${escTip(era.desc)}">
                <div class="era-top-row">
                  <div class="era-tag">${era.tag}</div>
                  <span class="era-step-badge">0${idx + 1}</span>
                </div>
                <div class="era-mini-canvas">${eraVisuals[idx] || ''}</div>
                <h4>${era.title}</h4>
                <div class="era-metrics">${era.metrics}</div>
              </div>
            `;
            })
            .join('')}
        </div>

        <!-- INTERACTIVE COMMERCE CX MATURITY STUDIO -->
        <div class="maturity-studio-block" id="agentic-maturity-slot"></div>
      </div>

      <!-- SIX CONTRARIAN SHIFTS REDEFINING COMMERCE CX -->
      <div class="section-header reveal-on-scroll" style="margin-bottom:24px;">
        <h2 class="section-title">Six Contrarian Shifts Redefining Quick Commerce &amp; E-Commerce CX</h2>
        <p class="section-lead">Grounded in verified primary evidence (Meesho RHP, Punjab &amp; Kalahandi commissions, PIB NCH, CCPA 2026 Rules, RBI PA Directions, LocalCircles, Bandi et al., Myntra engineering) and 220+ startups across 6,413 YC companies. Select any shift for evidence, Q&amp;A, and mapped agents.</p>
      </div>
      <div class="shifts-grid">
        ${sixShifts
          .map(
            (sh, idx) => `
            <button type="button" class="shift-card shift-card-clickable reveal-on-scroll" data-shift-idx="${idx}" style="padding:0;overflow:hidden;"
              data-tip-title="${escTip(sh.num + ' · ' + sh.title)}"
              data-tip="${escTip(sh.proof || sh.reality || sh.myth)}"
              data-tip-foot="Click for boardroom Q&A & mapped agents →">
              <div class="shift-thumb-wrap">
                <img src="${sh.image}" alt="${sh.title}" class="shift-thumb-img" loading="lazy" />
                <span class="shift-num-overlay">${sh.num}</span>
              </div>
              <div class="shift-card-content">
                <h3 style="font-size:16.5px;">${sh.title}</h3>
              </div>
            </button>
          `
          )
          .join('')}
      </div>
    </div>
  `;

  container.querySelector('#nf-prev-btn')?.addEventListener('click', () => goToSlide(activeIdx - 1));
  container.querySelector('#nf-next-btn')?.addEventListener('click', () => goToSlide(activeIdx + 1));
  container.querySelector('#nf-pause-btn')?.addEventListener('click', () => {
    isPaused = !isPaused;
    const icon = container.querySelector('#nf-pause-icon');
    if (icon) icon.textContent = isPaused ? 'play_arrow' : 'pause';
    renderCarouselContent();
    startAutoplay();
  });

  container.querySelectorAll('.nf-thumb-card').forEach((card) => {
    card.addEventListener('click', () => goToSlide(Number(card.dataset.slideIdx)));
  });

  container.querySelectorAll('[data-truth-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const truth = threeTruths.find((t) => t.id === btn.dataset.truthId);
      if (truth && onOpenTruth) onOpenTruth(truth);
    });
  });

  container.querySelectorAll('[data-shift-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.shiftIdx);
      const shift = sixShifts[idx];
      if (shift && onOpenShift) onOpenShift(shift, idx);
    });
  });

  renderCarouselContent();
  renderMaturityInteractive();
  startAutoplay();
}
