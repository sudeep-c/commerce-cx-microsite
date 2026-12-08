import {
  LIVE_DEMOS,
  WHY_GOOGLE_DATA,
  COMPLIANCE_ITEMS
} from '../data/demosAndL300.js';
import {
  ARCH_RUNTIMES,
  ARCH_DETAIL,
  ARCH_TRACE_STEPS,
  STACK_LAYERS_6,
  MODEL_CHOICE_ZONES,
  MODEL_CHOICE_TASKS,
  GOV_CHECKS,
  GOV_SCENARIOS
} from '../data/architectureInteractive.js';
import { geminiSparkleSvg } from './googleIcons.js';
import { renderAnimated6LayerStackSvg } from './infographics.js';

export function renderDemosSection(container) {
  let activeDemoId = LIVE_DEMOS[0].id;
  let activeScenarioIdx = 0;
  let showGlassBox = true;

  function render() {
    const demo = LIVE_DEMOS.find((d) => d.id === activeDemoId) || LIVE_DEMOS[0];
    const scenario = demo.scenarios[activeScenarioIdx] || demo.scenarios[0];
    const meterColor =
      scenario.confidence >= 90
        ? 'var(--md-sys-color-tertiary)'
        : scenario.confidence >= 80
        ? 'var(--md-sys-color-warning)'
        : 'var(--md-sys-color-error)';

    container.innerHTML = `
      <div class="m3-container">
        <div class="section-header">
          <h2 class="section-title" id="demos-heading">Commerce Agent Studio (Glass-Box)</h2>
          <p class="section-lead">
            Inspect real-world exception execution across Quick Commerce Sealed Bags, Value E-Commerce COD &amp; Fashion Returns, High-Value Open-Box Disputes, and MCP Agentic Checkouts alongside live reasoning traces, MCP tool calls, confidence thresholds and HITL Smart Friction gates in the <strong>Glass-Box Control Plane</strong>.
          </p>
        </div>

        <div class="demo-workspace">
          <div class="demo-topbar">
            <div class="chip-row" role="tablist">
              ${LIVE_DEMOS.map(
                (d) => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${d.id === activeDemoId}"
                  class="m3-chip ${d.id === activeDemoId ? 'active' : ''}"
                  data-demo-id="${d.id}"
                >
                  <span class="material-symbols-rounded" style="font-size:17px;">${d.icon}</span>
                  <span>${d.tabLabel}</span>
                </button>
              `
              ).join('')}
            </div>

            <div style="display:flex;gap:8px;align-items:center;">
              <button type="button" class="m3-chip active" id="replay-demo-btn" title="Animate live agent execution steps">
                ${geminiSparkleSvg(15)}
                <span>Replay Live Run</span>
              </button>
              <button type="button" class="m3-chip ${showGlassBox ? 'active' : ''}" id="toggle-glassbox-btn">
                <span class="material-symbols-rounded" style="font-size:17px;">visibility</span>
                <span>${showGlassBox ? 'Glass-Box: ON' : 'Glass-Box: OFF'}</span>
              </button>
            </div>
          </div>

          <div class="demo-split" style="${showGlassBox ? '' : 'grid-template-columns:1fr;'}">
            <div class="demo-stage" style="${showGlassBox ? '' : 'border-right:none;'}">
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                <div>
                  <div style="font-weight:800;font-size:16px;">${demo.subtitle}</div>
                  <div style="font-family:var(--font-mono);font-size:12px;color:var(--md-sys-color-primary);margin-top:2px;">Active Agents: ${demo.agentIds}</div>
                </div>
              </div>

              <div class="demo-scenario-bar">
                ${demo.scenarios
                  .map(
                    (sc, idx) => `
                    <button type="button" class="m3-chip ${idx === activeScenarioIdx ? 'active' : ''}" data-sc-idx="${idx}">
                      <span class="material-symbols-rounded" style="font-size:16px;">${idx === 0 ? 'check_circle' : 'gpp_maybe'}</span>
                      <span>${sc.label}</span>
                    </button>
                  `
                  )
                  .join('')}
              </div>

              <div class="demo-chat-feed" aria-live="polite">
                ${scenario.messages
                  .map(
                    (m) => `
                    <div class="demo-msg ${m.role}">
                      <div class="demo-msg-role">${m.sender}</div>
                      <div>${m.text}</div>
                      ${
                        m.genui
                          ? `
                        <div class="demo-genui-card">
                          <div style="font-family:var(--font-mono);font-size:10.5px;font-weight:800;color:var(--md-sys-color-primary);margin-bottom:6px;text-transform:uppercase;">
                            GenUI Structured Action Card
                          </div>
                          ${m.genui
                            .map(
                              ([k, v]) => `
                              <div class="demo-genui-row">
                                <span>${k}</span>
                                <span>${v}</span>
                              </div>
                            `
                            )
                            .join('')}
                        </div>
                      `
                          : ''
                      }
                    </div>
                  `
                  )
                  .join('')}
              </div>
            </div>

            ${
              showGlassBox
                ? `
              <div class="glassbox-pane">
                <div class="glassbox-header">
                  <div class="glassbox-title">
                    <span class="material-symbols-rounded filled-icon" style="color:var(--md-sys-color-primary);">developer_board</span>
                    <span>Glass-Box Control Plane</span>
                  </div>
                  <span class="m3-chip-static">${scenario.latency}</span>
                </div>

                <div class="confidence-meter">
                  <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px;font-weight:700;">
                    <span>Confidence &amp; HITL Routing</span>
                    <span style="font-family:var(--font-mono);">${scenario.confidence}%</span>
                  </div>
                  <div class="meter-bar-track">
                    <div class="meter-bar-fill" style="width:${scenario.confidence}%;background:${meterColor};"></div>
                  </div>
                  <div class="branch-row ${scenario.branchTone}" style="margin-top:8px;font-weight:700;">
                    ${scenario.branch}
                  </div>
                </div>

                <div>
                  <div style="font-family:var(--font-mono);font-size:11px;font-weight:700;text-transform:uppercase;color:var(--md-sys-color-on-surface-variant);margin-bottom:8px;">
                    4-Step Cognitive Action Loop Trace
                  </div>
                  <div class="trace-list">
                    ${scenario.traces
                      .map(
                        (tr) => `
                        <div class="trace-step">
                          <div class="trace-step-head">
                            <span>${tr.step}</span>
                            <span>${tr.ms}</span>
                          </div>
                          <div style="color:var(--md-sys-color-on-surface-variant);">${tr.detail}</div>
                        </div>
                      `
                      )
                      .join('')}
                  </div>
                </div>

                <div style="margin-top:auto;padding:12px 14px;border-radius:var(--md-sys-shape-corner-small);background:var(--md-sys-color-surface-container-lowest);border:1px solid var(--md-sys-color-outline-variant);font-size:12px;">
                  <strong style="color:var(--md-sys-color-primary);font-family:var(--font-mono);">GRC &amp; Guardrail Status:</strong>
                  <div style="margin-top:4px;color:var(--md-sys-color-on-surface-variant);">${scenario.compliance}</div>
                </div>
              </div>
            `
                : ''
            }
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-demo-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDemoId = btn.dataset.demoId;
        activeScenarioIdx = 0;
        render();
      });
    });

    container.querySelectorAll('[data-sc-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeScenarioIdx = Number(btn.dataset.scIdx);
        render();
      });
    });

    container.querySelector('#toggle-glassbox-btn')?.addEventListener('click', () => {
      showGlassBox = !showGlassBox;
      render();
    });

    container.querySelector('#replay-demo-btn')?.addEventListener('click', () => {
      const steps = container.querySelectorAll('.trace-step');
      const msgs = container.querySelectorAll('.demo-msg');
      const fill = container.querySelector('.meter-bar-fill');
      if (fill) {
        fill.style.width = '0%';
        setTimeout(() => {
          fill.style.width = `${scenario.confidence}%`;
        }, 420);
      }
      steps.forEach((el, i) => {
        el.style.opacity = '0.18';
        el.style.transform = 'translateX(-8px)';
        setTimeout(() => {
          el.style.transition = 'all 320ms cubic-bezier(0.2, 0, 0, 1)';
          el.style.opacity = '1';
          el.style.transform = 'translateX(0)';
        }, 220 * (i + 1));
      });
      msgs.forEach((el, i) => {
        el.style.opacity = '0.2';
        setTimeout(() => {
          el.style.transition = 'opacity 320ms ease';
          el.style.opacity = '1';
        }, i === 0 ? 100 : 880);
      });
    });
  }

  render();
}

export function renderWhyGoogleAndL300Section(container) {
  let stackLayerIdx = 0;
  let mcTaskKey = 'claims';
  let archRuntime = 'gc';
  let archDetailKey = 'intro';
  let archTimers = [];
  let gvScenarioKey = 'ok';
  let gvTimers = [];

  function clearTimers(list) {
    list.forEach(clearTimeout);
    list.length = 0;
  }

  function renderArchDetailHtml(key) {
    const info = ARCH_DETAIL[key] || ARCH_DETAIL.intro;
    return `
      <div class="arch-detail-kicker">Architecture Inspector</div>
      <h4 class="arch-detail-title">${info.t}</h4>
      <p class="arch-detail-copy">${info.p}</p>
      <div class="arch-detail-why">${info.why}</div>
      <div class="arch-detail-prod">
        ${geminiSparkleSvg(14)}
        <span>${info.prod}</span>
      </div>
    `;
  }

  function runArchProofTrace() {
    clearTimers(archTimers);
    const traceBtn = container.querySelector('#ar-trace-btn');
    const detailEl = container.querySelector('#ar-detail-card');
    if (!detailEl) return;
    traceBtn?.classList.add('running');

    detailEl.innerHTML = `
      <div class="arch-detail-kicker">Live Commerce Proof Trace · End-to-End</div>
      <h4 class="arch-detail-title">One Sealed-Bag Missing-Item Claim, Top to Bottom</h4>
      <ol class="arch-trace-steps">
        ${ARCH_TRACE_STEPS.map((st) => `<li>${st[1]}</li>`).join('')}
      </ol>
    `;

    const lis = detailEl.querySelectorAll('li');
    ARCH_TRACE_STEPS.forEach((st, i) => {
      archTimers.push(
        setTimeout(() => {
          container.querySelectorAll('.arch-node.hot').forEach((n) => n.classList.remove('hot'));
          const target = container.querySelector(`.arch-node[data-arch-k="${st[0]}"]`);
          target?.classList.add('hot');
          lis.forEach((li, j) => li.classList.toggle('on', j <= i));
          if (i === ARCH_TRACE_STEPS.length - 1) {
            archTimers.push(
              setTimeout(() => {
                container.querySelectorAll('.arch-node.hot').forEach((n) => n.classList.remove('hot'));
                traceBtn?.classList.remove('running');
              }, 1600)
            );
          }
        }, 160 + i * 720)
      );
    });
  }

  function runGovernanceSim(scenarioKey) {
    clearTimers(gvTimers);
    gvScenarioKey = scenarioKey;
    const sc = GOV_SCENARIOS[scenarioKey] || GOV_SCENARIOS.ok;

    const reqEl = container.querySelector('#gv-req-box');
    const runEl = container.querySelector('#gv-run-bar');
    const verdictEl = container.querySelector('#gv-verdict-box');
    const logEl = container.querySelector('#gv-log-body');
    if (!reqEl || !runEl || !verdictEl || !logEl) return;

    container.querySelectorAll('[data-gv-sc]').forEach((b) => {
      const isAct = b.dataset.gvSc === scenarioKey;
      b.setAttribute('aria-pressed', String(isAct));
      b.classList.toggle('active', isAct);
    });

    reqEl.innerHTML = `
      <span class="gv-req-avatar ${sc.kind}">${sc.stop === -1 || sc.stop === 5 ? 'CX' : 'GA'}</span>
      <div style="min-width:0;flex:1;">
        <div class="gv-req-who">${sc.who}</div>
        <div class="gv-req-what">${sc.what}</div>
      </div>
    `;

    GOV_CHECKS.forEach((_, i) => {
      const cp = container.querySelector(`#gv-cp-${i}`);
      if (cp) {
        cp.className = 'gv-cp';
        const mk = cp.querySelector('.gv-mark');
        if (mk) mk.textContent = '';
      }
    });
    runEl.className = 'gv-run';
    runEl.style.width = '0%';
    verdictEl.className = 'gv-verdict';
    verdictEl.innerHTML = `
      <span class="gv-verdict-tag">Evaluating 8 Commerce Governance Checkpoints</span>
      Checking SPIFFE identity, Model Armor forensics, RBI/CCPA deterministic tool policy and India DPDP residency...
    `;
    logEl.innerHTML = '';

    function appendLog(cls, msg) {
      const ts = new Date().toISOString().slice(11, 19);
      const row = document.createElement('div');
      row.innerHTML = `<span class="ts">${ts}</span>  <span class="${cls}">${msg}</span>`;
      logEl.appendChild(row);
      logEl.scrollTop = logEl.scrollHeight;
    }

    appendLog('ts', `event received · commerce-control-plane · scenario=${scenarioKey}`);
    const lastIdx = sc.stop < 0 ? GOV_CHECKS.length - 1 : sc.stop;
    const stepMs = 390;

    function showVerdict() {
      verdictEl.className = `gv-verdict ${sc.kind}`;
      verdictEl.innerHTML = `<span class="gv-verdict-tag">${sc.tag}</span>${sc.verdict}`;
    }

    for (let i = 0; i <= lastIdx; i++) {
      gvTimers.push(
        setTimeout(() => {
          const cpEl = container.querySelector(`#gv-cp-${i}`);
          if (!cpEl) return;
          container.querySelectorAll('.gv-cp.now').forEach((n) => n.classList.remove('now'));
          runEl.style.width = `${((87.5 * i) / (GOV_CHECKS.length - 1)).toFixed(1)}%`;

          if (i === sc.stop) {
            const isHold = sc.kind === 'hold';
            cpEl.classList.add(isHold ? 'held' : 'fail');
            const mark = cpEl.querySelector('.gv-mark');
            if (mark) mark.textContent = isHold ? '‖' : '×';
            runEl.classList.add(isHold ? 'hold' : 'bad');
            appendLog(
              isHold ? 'hd' : 'no',
              `${isHold ? 'WITHHELD' : 'DENIED  '} ${GOV_CHECKS[i].n.toLowerCase()} · ${GOV_CHECKS[i].p}`
            );
            gvTimers.push(
              setTimeout(() => {
                for (let j = i + 1; j < GOV_CHECKS.length - 1; j++) {
                  container.querySelector(`#gv-cp-${j}`)?.classList.add('skip');
                }
                const au = container.querySelector(`#gv-cp-${GOV_CHECKS.length - 1}`);
                if (au) {
                  au.classList.add('pass');
                  const am = au.querySelector('.gv-mark');
                  if (am) am.textContent = '✓';
                }
                appendLog('ok', 'RECORDED immutable audit log · zero unauthorized wallet redirect, drip fee, or silent block');
                showVerdict();
              }, stepMs)
            );
          } else {
            cpEl.classList.add('now', 'pass');
            const mark = cpEl.querySelector('.gv-mark');
            if (mark) mark.textContent = '✓';
            const extra = sc.note && sc.note[i] ? ` · ${sc.note[i]}` : '';
            appendLog('ok', `PASS     ${GOV_CHECKS[i].n.toLowerCase()} · ${GOV_CHECKS[i].p}${extra}`);
            if (i === lastIdx) {
              gvTimers.push(
                setTimeout(() => {
                  cpEl.classList.remove('now');
                  showVerdict();
                }, stepMs)
              );
            }
          }
        }, 200 + i * stepMs)
      );
    }
  }

  function renderStackAndModelBlock() {
    const slot = container.querySelector('#stack-and-model-slot');
    if (!slot) return;
    const activeStack = STACK_LAYERS_6[stackLayerIdx] || STACK_LAYERS_6[0];
    const curTask = MODEL_CHOICE_TASKS.find((t) => t.k === mcTaskKey) || MODEL_CHOICE_TASKS[1];
    const recZone = MODEL_CHOICE_ZONES[curTask.pick];
    const recModel = recZone.models[curTask.modelIdx] || recZone.models[0];

    slot.innerHTML = `
      <div class="stack6-grid">
        <div class="stack6-visual-card">
          <div class="stack6-card-head">
            <span class="arch-detail-kicker">Six Co-Designed First-Party Layers · Select Any Slab</span>
            <span class="m3-chip-static">Zero OMS/WMS Rip-and-Replace</span>
          </div>
          ${renderAnimated6LayerStackSvg(stackLayerIdx, STACK_LAYERS_6)}
          <div class="stack6-spotlight" style="border-left-color:${activeStack.col};">
            <div style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:${activeStack.col};">
              LAYER 0${6 - activeStack.idx} · ${activeStack.title.toUpperCase()}
            </div>
            <p>${activeStack.detail}</p>
          </div>
        </div>

        <div class="stack6-pillars-col">
          <article class="why-card why-accent-blue">
            <div class="why-card-num">01 · Multimodal Vision + Vernacular Voice + Maps</div>
            <h3>One Platform From Dark-Store Bench to Doorstep</h3>
            <p><strong>Gemini Multimodal</strong> for pack-clip &amp; photo forensics, <strong>Gemini Live &amp; Chirp 3</strong> for 11+ Indian languages, and native <strong>Google Maps + DIGIPIN</strong> hyperlocal address intelligence.</p>
          </article>
          <article class="why-card why-accent-green">
            <div class="why-card-num">02 · Core-Safe Above Fragmented OMS &amp; 3PLs</div>
            <h3>Wrap 1,000+ Dark Stores &amp; Multi-Carrier Estates</h3>
            <p>Connect existing OMS, WMS, Unicommerce/EasyEcom, Delhivery/Shadowfax TMS, UPI Payment Aggregators, and MyGate via governed MCP tools with 60-day wedge pilots.</p>
          </article>
          <article class="why-card why-accent-indigo">
            <div class="why-card-num">03 · Open Protocols &amp; Multi-Cloud Portability</div>
            <h3>Meet Order &amp; Clickstream Lakes Where They Live</h3>
            <p>Query existing AWS S3/Redshift or Azure commerce lakes in place via <strong>BigQuery Omni</strong>, run dark-store edge CV on <strong>GDC</strong>, and ship native <strong>UCP, AP2 &amp; MCP</strong> readiness.</p>
          </article>
        </div>
      </div>

      <div class="mc-studio-card">
        <div class="mc-studio-head">
          <div>
            <div class="arch-detail-kicker">Vertex AI Model Garden · Multi-Model FinOps Routing</div>
            <h3 class="mc-studio-title">Set the Quality Bar for Each Commerce Task, Then Use the Smallest Model That Clears It</h3>
          </div>
          <span class="m3-chip-static">Select a commerce workload</span>
        </div>

        <div class="chip-row" style="margin-bottom:20px;" role="tablist" aria-label="Select commerce AI task">
          ${MODEL_CHOICE_TASKS.map(
            (t) => `
            <button type="button" role="tab" aria-selected="${t.k === mcTaskKey}" class="m3-chip ${t.k === mcTaskKey ? 'active' : ''}" data-mc-task="${t.k}">
              ${t.l}
            </button>
          `
          ).join('')}
        </div>

        <div class="mc-grid">
          <div class="mc-plot">
            <div class="mc-axis mc-ax-y"><span>Reasoning depth needed →</span></div>
            <div class="mc-axis mc-ax-x"><span>Lower cost per task</span><span>Higher cost per task →</span></div>
            <div class="mc-area">
              ${Object.keys(MODEL_CHOICE_ZONES)
                .map((zk) => {
                  const z = MODEL_CHOICE_ZONES[zk];
                  const clears = z.lv >= curTask.need && (!curTask.onsite || zk === 'open');
                  const cls = zk === curTask.pick ? 'pick' : clears ? 'pass' : 'dim';
                  return `
                    <div class="mc-zone ${cls}" style="left:${z.pos[0]}%;top:${z.pos[1]}%;width:${z.pos[2]}%;--zc:${z.c};">
                      <h4>${z.n} <small>${z.s}</small></h4>
                      ${z.models
                        .map(
                          (m) => `
                        <div class="mc-m ${m[2] ? 'star' : ''}">
                          ${m[2] ? geminiSparkleSvg(12) : '<span class="mc-dot"></span>'}
                          <span>${m[0]} <small>${m[1]}</small></span>
                        </div>
                      `
                        )
                        .join('')}
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="mc-rec-col">
            <div class="mc-rec-card" style="border-top:4px solid ${recZone.c};">
              <div class="arch-detail-kicker">Recommended Model for This Workload</div>
              <div class="mc-rec-name">
                ${geminiSparkleSvg(20)}
                <span>${recModel[0]}</span>
              </div>
              <div class="mc-rec-tier" style="color:${recZone.c};">${recZone.n} Tier · ${recZone.s}</div>
              <p class="mc-rec-why">${curTask.why}</p>
              <div class="mc-meter">
                <div class="mc-meter-row">
                  <span>Reasoning depth</span>
                  <span class="mc-bar-track"><i class="mc-bar-fill" style="width:${recZone.depth}%;background:${recZone.c};"></i></span>
                  <strong>${recZone.depth > 80 ? 'HIGH' : recZone.depth > 50 ? 'MEDIUM' : 'LIGHT'}</strong>
                </div>
                <div class="mc-meter-row">
                  <span>Cost per task</span>
                  <span class="mc-bar-track"><i class="mc-bar-fill" style="width:${recZone.cost}%;background:${recZone.c};"></i></span>
                  <strong>${recZone.cost > 75 ? 'HIGH' : recZone.cost > 35 ? 'MEDIUM' : 'LOW'}</strong>
                </div>
              </div>
            </div>
            <div class="mc-finops-note">
              <div class="arch-detail-kicker">Why Right-Sizing Wins at Hyperscale Order Volumes</div>
              <p>Routing 10M daily Hinglish searches &amp; NDR checks to <strong>Flash-Lite</strong>, return QC &amp; checkout audits to <strong>Gemini Flash</strong>, and reserving <strong>Gemini Frontier</strong> for NCH dossiers and AP2 disputes cuts FinOps spend <strong>60–80%</strong>.</p>
            </div>
          </div>
        </div>
      </div>
    `;

    slot.querySelectorAll('[data-glayer]').forEach((g) => {
      g.addEventListener('click', () => {
        stackLayerIdx = Number(g.dataset.glayer);
        renderStackAndModelBlock();
      });
    });

    slot.querySelectorAll('[data-mc-task]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mcTaskKey = btn.dataset.mcTask;
        renderStackAndModelBlock();
      });
    });
  }

  function renderArchBlock() {
    clearTimers(archTimers);
    const slot = container.querySelector('#governed-arch-slot');
    if (!slot) return;
    const rt = ARCH_RUNTIMES[archRuntime] || ARCH_RUNTIMES.gc;

    const nodeBtn = (k, ic, t, s) => `
      <button type="button" class="arch-node ${archDetailKey === k ? 'sel' : ''}" data-arch-k="${k}">
        <span class="arch-node-ic">${ic}</span>
        <span><b>${t}</b><small>${s}</small></span>
      </button>
    `;

    slot.innerHTML = `
      <div class="arch-controls-bar">
        <div class="arch-runtime-group" role="group" aria-label="Select deployment runtime">
          ${Object.values(ARCH_RUNTIMES)
            .map(
              (r) => `
            <button type="button" class="arch-rt-btn ${archRuntime === r.id ? 'active' : ''}" data-arch-rt="${r.id}" aria-pressed="${archRuntime === r.id}">
              <span class="material-symbols-rounded" style="font-size:18px;" aria-hidden="true">${r.icon}</span>
              <span>${r.label}</span>
            </button>
          `
            )
            .join('')}
        </div>
        <button type="button" id="ar-trace-btn" class="m3-btn m3-btn-filled arch-trace-btn">
          <span class="material-symbols-rounded" style="font-size:19px;" aria-hidden="true">play_arrow</span>
          <span>Trace a Sealed-Bag Missing-Item Event</span>
        </button>
      </div>

      <div class="arch-grid">
        <div class="arch-envelope">
          <span class="arch-env-badge">Core-Safe &amp; Governed End to End</span>
          <div class="arch-env-inner">
            <div class="arch-lane" style="--lc:var(--md-sys-color-primary);">
              <div class="arch-lane-meta">
                <div class="arch-ln">01 · EXPERIENCE</div>
                <div class="arch-lt">Where shoppers, riders &amp; ops act</div>
                <div class="arch-ls">App · WhatsApp · Voice · MCP</div>
              </div>
              <div class="arch-nodes">
                ${nodeBtn('ge', 'GE', 'App, WhatsApp & MCP', 'Shoppers · Riders · Sellers')}
                ${nodeBtn('voice', 'LV', 'Gemini Live Voice', '11+ Indian Languages')}
                ${nodeBtn('apps', 'CR', 'Trust, Legal & Rider Consoles', 'Cloud Run Copilots')}
                ${nodeBtn('systems', 'OM', 'Inside OMS, WMS & TMS', 'Zero Rip-and-Replace')}
              </div>
            </div>

            <div class="arch-lane" style="--lc:var(--seg-embedded-fg);">
              <div class="arch-lane-meta">
                <div class="arch-ln">02 · AGENTS</div>
                <div class="arch-lt">Orchestrator &amp; specialists</div>
                <div class="arch-ls">40 niche agents, scoped</div>
              </div>
              <div class="arch-nodes">
                ${nodeBtn('orch', 'OR', 'ADK Orchestrator', 'Plans multi-party loops')}
                ${nodeBtn('spec', '40', '40 Commerce CX Agents', 'QC · MK · FA · HV · AG')}
                ${nodeBtn('model', 'GM', 'Model Garden', 'Gemini · Chirp · Gemma')}
                ${nodeBtn('memory', 'TG', 'Order-Proof Trust Graph', 'Order · Seal · RRN · Appeal')}
              </div>
            </div>

            <div class="arch-lane" style="--lc:var(--md-sys-color-tertiary);">
              <div class="arch-lane-meta">
                <div class="arch-ln">03 · TOOLS &amp; ENGINES</div>
                <div class="arch-lt">Deterministic engines compute</div>
                <div class="arch-ls">Zero rupee or policy drift</div>
              </div>
              <div class="arch-nodes">
                ${nodeBtn('ml', 'ML', 'Pack CV, Forensics & RTO ML', 'Vision · Geo-LLM · Risk')}
                ${nodeBtn('rules', 'RL', 'RBI, CCPA & Pricing Rules', 'Source Refunds · 30d Floor')}
                ${nodeBtn('apis', 'AG', 'Commerce Ecosystem APIs', 'UPI · 3PL · MyGate · NCH')}
                ${nodeBtn('mcp', 'MC', 'MCP · UCP · AP2 · A2A', 'Signed Agentic Protocols')}
              </div>
            </div>

            <div class="arch-lane" style="--lc:var(--seg-commercial-fg);">
              <div class="arch-lane-meta">
                <div class="arch-ln">04 · DATA, WHERE IT LIVES</div>
                <div class="arch-lt">Connected &amp; cited</div>
                <div class="arch-ls">Pack clips, weights &amp; rules</div>
              </div>
              <div class="arch-nodes">
                ${rt.data.map((d) => nodeBtn(d.k, d.ic, d.t, d.s)).join('')}
              </div>
            </div>

            <div class="arch-lane" style="--lc:var(--md-sys-color-primary);">
              <div class="arch-lane-meta">
                <div class="arch-ln">05 · RUNTIME</div>
                <div class="arch-lt">${rt.title}</div>
                <div class="arch-ls">Same agent, same governance</div>
              </div>
              <div class="arch-nodes">
                ${rt.run.map((r) => nodeBtn(r.k, r.ic, r.t, r.s)).join('')}
              </div>
            </div>
          </div>
        </div>

        <aside class="arch-side">
          <div class="arch-inspector-card" id="ar-detail-card">
            ${renderArchDetailHtml(archDetailKey)}
          </div>
          <div class="arch-gov-card">
            <div class="arch-detail-kicker">Governance on Every Layer</div>
            <ul class="arch-gov-list">
              <li><span class="arch-gov-dot">✓</span><span><strong>SPIFFE Agent Identity</strong> — tenant &amp; dark-store scoped least privilege</span></li>
              <li><span class="arch-gov-dot">✓</span><span><strong>Agent Registry</strong> — all 40 agents &amp; MCP payout tools cataloged with kill-switch</span></li>
              <li><span class="arch-gov-dot">✓</span><span><strong>Agent Gateway + Model Armor</strong> — blocks fake damage photos &amp; rogue payouts</span></li>
              <li><span class="arch-gov-dot">✓</span><span><strong>Deterministic RBI &amp; CCPA Policy</strong> — stops silent wallet redirects &amp; drip fees</span></li>
              <li><span class="arch-gov-dot">✓</span><span><strong>Mandatory HITL + Activity Report</strong> — human review before account blocks or rider deductions</span></li>
              <li><span class="arch-gov-dot">✓</span><span><strong>Immutable Audit &amp; DPDP Vault</strong> — bank RRN receipts &amp; 2026 certificate logs</span></li>
              ${rt.govNote ? `<li class="arch-gov-note"><span class="arch-gov-dot accent">i</span><span>${rt.govNote}</span></li>` : ''}
            </ul>
          </div>
        </aside>
      </div>
    `;

    slot.querySelectorAll('[data-arch-rt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        archRuntime = btn.dataset.archRt;
        renderArchBlock();
      });
    });

    slot.querySelectorAll('[data-arch-k]').forEach((btn) => {
      btn.addEventListener('click', () => {
        clearTimers(archTimers);
        container.querySelectorAll('.arch-node.hot').forEach((n) => n.classList.remove('hot'));
        archDetailKey = btn.dataset.archK;
        slot.querySelectorAll('.arch-node').forEach((n) => {
          n.classList.toggle('sel', n.dataset.archK === archDetailKey);
        });
        const detailEl = slot.querySelector('#ar-detail-card');
        if (detailEl) detailEl.innerHTML = renderArchDetailHtml(archDetailKey);
      });
    });

    slot.querySelector('#ar-trace-btn')?.addEventListener('click', runArchProofTrace);
  }

  container.innerHTML = `
    <div class="m3-container">
      <div class="section-header reveal-on-scroll">
        <h2 class="section-title" id="why-google-heading">Why Google Cloud &amp; Gemini Enterprise for Commerce CX 3.0</h2>
        <p class="section-lead">
          The only hyperscaler combining all six first-party AI layers, native Google Maps &amp; DIGIPIN hyperlocal intelligence, open agentic protocols (UCP/AP2/MCP), and multi-model FinOps so platforms wrap existing OMS/WMS/3PL cores safely in 60 days.
        </p>
      </div>

      <div id="stack-and-model-slot"></div>

      <div class="proof-strip" style="margin-top:28px;">
        ${WHY_GOOGLE_DATA.proofPoints
          .map(
            (pf) => `
            <div class="proof-card">
              <div style="font-family:var(--font-mono);font-size:11.5px;font-weight:700;opacity:0.85;margin-bottom:4px;">${pf.metric}</div>
              <h4>${pf.brand}</h4>
              <p>${pf.detail}</p>
            </div>
          `
          )
          .join('')}
      </div>

      <div class="section-header" style="margin-top:56px;margin-bottom:24px;">
        <h2 class="section-title">Core-Safe Commerce Reference Architecture — End to End</h2>
        <p class="section-lead">
          Connect all 40 agents to OMS, dark-store WMS, courier TMS, payment-gateway RRNs, and policy RAG where data already lives—in <strong>Google Cloud India, Dark-Store Edge GDC, or AWS/Azure</strong>—without ripping out legacy cores. Select any component or trace a sealed-bag claim.
        </p>
      </div>

      <div id="governed-arch-slot"></div>

      <div class="section-header" style="margin-top:56px;margin-bottom:20px;">
        <h2 class="section-title">Every Commerce Agent Known, Bounded &amp; Accountable</h2>
        <p class="section-lead">
          Test a real quick-commerce or e-commerce failure below—including an <strong>AI-generated fake damage photo</strong>, an <strong>unauthorized wallet-only refund</strong>, or a <strong>late checkout drip fee</strong>—and watch all <strong>eight Google Cloud Governance &amp; Model Armor checkpoints</strong> execute live.
        </p>
      </div>

      <div class="gv-studio-shell">
        <div class="chip-row" style="margin-bottom:16px;" role="group" aria-label="Simulate commerce governance scenario">
          ${Object.keys(GOV_SCENARIOS)
            .map((k) => {
              const s = GOV_SCENARIOS[k];
              return `
                <button type="button" class="m3-chip ${k === gvScenarioKey ? 'active' : ''}" data-gv-sc="${k}" aria-pressed="${k === gvScenarioKey}">
                  <span class="gv-tone-dot ${s.tone}"></span>
                  <span>${s.btn}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        <div id="gv-req-box" class="gv-req"></div>

        <div class="gv-pipeline-card">
          <div class="gv-lane">
            <div class="gv-rail"></div>
            <div id="gv-run-bar" class="gv-run"></div>
            ${GOV_CHECKS.map(
              (c, i) => `
              <div class="gv-cp" id="gv-cp-${i}">
                <div class="gv-ic">${c.ic}</div>
                <span class="gv-mark"></span>
                <b>${c.n}</b>
                <small>${c.s}</small>
                <span class="gv-prod">${c.p}</span>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <div id="gv-verdict-box" class="gv-verdict"></div>

        <div class="gv-low">
          <div class="gv-reg-card">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="m3-chip-static">AGENT QC01</span>
              <span class="arch-detail-kicker" style="margin:0;">Agent Registry Entry</span>
            </div>
            <h4 style="font-size:17px;font-weight:800;margin-top:8px;">Pack-Proof &amp; Seal Verifier</h4>
            <dl class="gv-reg-dl">
              <dt>Serves</dt><dd><strong>Shopper, Delivery Partner &amp; Dark-Store Ops</strong></dd>
              <dt>Owner</dt><dd>VP CX &amp; Fulfilment Operations</dd>
              <dt>Eval Score</dt><dd>v2.0 · 98.4% pack-weight + clip grounding</dd>
              <dt>May Read</dt><dd>WMS pick scans · digital scale · pack clip · seal ID</dd>
              <dt>May Write</dt><dd>Shared proof link · UPI source refund (&lt;₹500 cap)</dd>
              <dt>Runtime</dt><dd>Agent Runtime · SPIFFE · Model Armor inline</dd>
            </dl>
          </div>
          <div class="gv-log">
            <div class="gv-log-head"><i></i><span>Cloud Audit Log · Live Stream</span></div>
            <div id="gv-log-body" class="gv-log-body"></div>
          </div>
        </div>
      </div>

      <div class="l300-bottom-grid" style="margin-top:28px;">
        <div class="l300-card">
          <h4>
            <span class="material-symbols-rounded filled-icon" style="color:var(--md-sys-color-primary);">alt_route</span>
            <span>HITL Smart Friction Engine</span>
          </h4>
          <div class="branch-row branch-a">
            <strong>Branch A · &gt;95% Conf. / Bounded Cap:</strong> Zero-latency autonomous actions (pack-weight-verified UPI refunds, price-drop credits, pre-approved MyGate passes, intact-seal rider clearances).
          </div>
          <div class="branch-row branch-b">
            <strong>Branch B · 70–95% Conf. (1-Click Gate):</strong> Named human approval with full context (suspect AI damage photos, Shopper Activity Report reviews, seller SPF clawbacks, OEM DOA escalations).
          </div>
          <div class="branch-row branch-c">
            <strong>Branch C · Statutory / High-Value Risk:</strong> Mandatory legal or senior lead sign-off (empty-box commissions, NCH dossiers, Karnataka 14-day rider deduction appeals, account restrictions).
          </div>
        </div>

        <div class="l300-card">
          <h4>
            <span class="material-symbols-rounded filled-icon" style="color:var(--md-sys-color-primary);">hub</span>
            <span>Open Commerce &amp; Agentic Protocols</span>
          </h4>
          <div style="font-size:13px;color:var(--md-sys-color-on-surface-variant);display:flex;flex-direction:column;gap:8px;">
            <div><strong>1. MCP + UCP (Universal Commerce Protocol):</strong> Machine-legible all-in landed pricing, real batch expiry, and signed return terms for external AI shopping assistants.</div>
            <div><strong>2. AP2 (Agent Payments Protocol) &amp; UPI Reserve Pay:</strong> Cryptographically signed intent + cart mandates with shopper-set spend caps and clear mistake liability.</div>
            <div><strong>3. DIGIPIN + RWA Gate APIs (MyGate / NoBrokerHood):</strong> Standardized entrance-level geolocation and pre-cleared digital gate tokens cutting doorstep delays.</div>
            <div><strong>4. RBI PA Webhooks &amp; NCH Convergence:</strong> Real-time bank RRN settlement tracking and structured consumer-helpline evidence bundles.</div>
          </div>
        </div>

        <div class="l300-card">
          <h4>
            <span class="material-symbols-rounded filled-icon" style="color:var(--md-sys-color-primary);">gavel</span>
            <span>Commerce Regulatory Trust Matrix</span>
          </h4>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${COMPLIANCE_ITEMS.map(
              (c) => `
              <div style="font-size:12.5px;padding-bottom:8px;border-bottom:1px solid var(--md-sys-color-outline-variant);">
                <div style="display:flex;justify-content:space-between;gap:8px;font-weight:700;color:var(--md-sys-color-on-surface);">
                  <span>${c.law}</span>
                  <span style="font-family:var(--font-mono);color:var(--md-sys-color-error);font-size:11px;">${c.penalty}</span>
                </div>
                <div style="color:var(--md-sys-color-on-surface-variant);margin-top:2px;">${c.control}</div>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-gv-sc]').forEach((btn) => {
    btn.addEventListener('click', () => runGovernanceSim(btn.dataset.gvSc));
  });

  renderStackAndModelBlock();
  renderArchBlock();
  runGovernanceSim(gvScenarioKey);
}
