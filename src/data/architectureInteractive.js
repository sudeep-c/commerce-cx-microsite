// Interactive Executive Datasets for Quick Commerce & E-Commerce CX 3.0:
// - Commerce CX Maturity in the Age of Agentic AI (6 Stages x L0-L5)
// - Interactive 5-Lane Core-Safe Commerce Cloud Architecture & Live Sealed-Bag Proof Tracer
// - Animated 6-Layer First-Party AI Stack & Interactive Commerce Model Choice Quadrant
// - Live 8-Checkpoint Model Armor & Commerce Governance Simulator

export const CX_MATURITY_STAGES = [
  {
    stage: 'Stage 01',
    lv: 'L0',
    autonomy: 'Manual',
    mantra: 'Deliver It',
    sweet: false,
    era: 'Siloed OMS, Call Queues & Blind COD',
    cx: 'Opaque delivery windows, long IVR holds, manual refund tickets taking 7–14 days, and high empty-box or fake-item anxiety.',
    ex: 'Support reps toggle 5 disconnected OMS, WMS, courier, and PG screens; sellers file manual SPF return tickets with static spreadsheets.',
    px: 'Riders carry unverified sealed bags, absorb unpaid gate waits, and face opaque deductions; couriers log unverified NDR failures.',
    gemini: 'Baseline legacy commerce state. High COD RTO (24%+), unresolved NCH escalations, and rising reverse-logistics bleed.'
  },
  {
    stage: 'Stage 02',
    lv: 'L1',
    autonomy: 'Informing',
    mantra: 'Don’t Hide Rules',
    sweet: false,
    era: 'Upfront Fees, Batch Expiry & Honest Status',
    cx: 'All-in cart pricing with zero surprise checkout fees, actual dark-store batch expiry dates before buying, and honest 30-day prior-price anchors.',
    ex: 'Unified Order-Proof-Customer search retrieves pack scans, courier GPS, hub weights, and PG refund RRN in <2 seconds.',
    px: 'Riders see exact intact-seal manifests and society gate rules upfront; sellers see clear SKU defect causes in regional languages.',
    gemini: 'Canonical Order-Proof Trust Graph (Spanner/BigQuery) + 30-Day Price Ledger + Non-Disruptive OMS/WMS Connectors.'
  },
  {
    stage: 'Stage 03',
    lv: 'L2',
    autonomy: 'Assisted',
    mantra: 'Show Me Proof',
    sweet: false,
    era: 'Symmetric Evidence & Vernacular Copilots',
    cx: 'Shared pack-bench clips/weights on missing-item queries, Hindi/regional voice shopping (Vaani-grade), and guided Open-Box IMEI checklists.',
    ex: 'NCH & commission dossiers assembled in <10 seconds; multimodal forensics flags AI-altered damage photos for fast human review.',
    px: 'Doorstep reverse-QC vision copilots assist riders in 15s and auto-override when sellers shipped the wrong SKU.',
    gemini: 'Gemini Live Vernacular + Vertex Multimodal Vision + Shiptape/vAudit-Style Shared Proof + 60-Day Shadow Pilots.'
  },
  {
    stage: 'Stage 04',
    lv: 'L3',
    autonomy: 'Conditional',
    mantra: 'Be Fair With Me',
    sweet: true,
    era: '2026 Sweet Spot · Visible Recourse & HITL',
    cx: 'Visible checkout choices (two-price or insured returns), Retail-Equation-style Activity Reports with 1-tap appeals, and source-first UPI refunds.',
    ex: 'Deterministic refund/pricing engines execute inside policy caps; borderline fraud/blocks (70–90% conf.) route to HITL with full context.',
    px: 'Intact-seal rider deduction shielding, Karnataka 14-day IDRC dispute compliance, and automated seller wrong-return SPF settlement.',
    gemini: 'Gemini + ADK Orchestrator + Deterministic Pricing/Refund Solvers + Model Armor + HITL Smart Friction Gates.'
  },
  {
    stage: 'Stage 05',
    lv: 'L4',
    autonomy: 'Bounded Mandate',
    mantra: 'Put Me Right First',
    sweet: true,
    era: '2026 Sweet Spot · Proactive & Outcome-Verified',
    cx: 'Post-order price-drop protection stops COD refusals, mid-mile weight drops trigger automatic refunds, and tickets close only on bank RRN credit.',
    ex: 'Continuous CI/CD dark-pattern auditing protects the displayed 2026 self-audit certificate; Quality-Detractor models suppress bad batches early.',
    px: 'Live MyGate/NoBrokerHood gate tokens cut wait times; pre-seal bench vision catches 120-sec picking errors before bags close.',
    gemini: 'Managed Agent Runtime (<1s) + Pub/Sub Custody & Price Streams + Model Armor + SPIFFE Identity + Bounded Caps.'
  },
  {
    stage: 'Stage 06',
    lv: 'L5',
    autonomy: 'Full Autonomy',
    mantra: 'Transact For Me',
    sweet: false,
    era: 'Verified Agentic Commerce & Open Protocols',
    cx: 'Personal AI assistants compare all-in landed baskets and clear return policies (86% agent-pick edge), paying under user-set UPI Reserve Pay caps.',
    ex: 'Lean governance teams oversee continuous trajectory evals, AP2 intent-vs-cart dispute arbitration, and DPDP consent automation.',
    px: 'Open protocol mesh (MCP, UCP, A2A, AP2, UPI Reserve Pay, DIGIPIN) connecting platforms, sellers, couriers, OEMs, and RWAs.',
    gemini: 'Multi-Agent A2A Mesh + Signed AP2 Mandates + Agent Registry + Sovereign India VPC-SC Defense in Depth.'
  }
];

export const ARCH_RUNTIMES = {
  gc: {
    id: 'gc',
    label: 'Google Cloud (India)',
    icon: 'cloud',
    title: 'Google Cloud (Mumbai / Delhi)',
    data: [
      { k: 'oms', ic: 'OM', t: 'OMS & Dark-Store WMS', s: 'Orders · FEFO Batch · Pack Clips' },
      { k: 'tms', ic: 'TM', t: 'Courier TMS & RWA Gate', s: 'Pub/Sub · GPS · Hub Weights · MyGate' },
      { k: 'bq', ic: 'BQ', t: 'BigQuery Commerce 360', s: '30d Prices · RTO · Trust Graph' },
      { k: 'rag', ic: 'RG', t: 'Policy & Statutory RAG', s: 'CCPA 2026 · RBI · FSSAI · T&Cs' }
    ],
    run: [
      { k: 'rt_ae', ic: 'AR', t: 'Agent Runtime', s: '<1s managed serverless runtime' },
      { k: 'rt_cr', ic: 'CR', t: 'Cloud Run', s: 'Burst peak-sale & rain scale' },
      { k: 'rt_gke', ic: 'GK', t: 'GKE', s: 'High-throughput scoring & CV' }
    ],
    govNote: ''
  },
  op: {
    id: 'op',
    label: 'Sovereign / Edge (GDC)',
    icon: 'lock',
    title: 'Sovereign & Dark-Store Edge (GDC)',
    data: [
      { k: 'oms', ic: 'OM', t: 'On-Prem ERP / WMS Core', s: 'Zero egress · local pack video' },
      { k: 'tms', ic: 'TM', t: 'In-Country Payment & KYC', s: 'UPI / DPDP PII strictly in India' },
      { k: 'bq', ic: 'AD', t: 'AlloyDB Omni', s: 'Local order-proof & vector search' },
      { k: 'rag', ic: 'RG', t: 'On-Site Policy RAG', s: 'Gemma / Gemini on GDC local' }
    ],
    run: [
      { k: 'rt_gdc', ic: 'GD', t: 'GDC Air-Gapped', s: 'Strict financial & DPDP enclave' },
      { k: 'rt_gdcc', ic: 'GC', t: 'GDC Dark-Store Edge', s: 'Local pack-bench CV survivability' },
      { k: 'rt_gke', ic: 'GK', t: 'GKE on GDC', s: 'Same ADK containers on-site' }
    ],
    govNote: 'Sovereign & Edge GDC: Dark-store packing vision runs locally with sub-second latency while all DPDP PII, payment logs, and CMEK keys stay strictly inside India boundaries.'
  },
  mc: {
    id: 'mc',
    label: 'Multi-Cloud (AWS / Azure)',
    icon: 'hub',
    title: 'Multi-Cloud (AWS & Azure)',
    data: [
      { k: 'oms', ic: 'OM', t: 'Existing OMS / WMS', s: 'Stays in AWS / Azure / On-Prem' },
      { k: 'mc_data', ic: 'MC', t: 'AWS S3 / Kafka Streams', s: 'Zero-migration order & clickstream' },
      { k: 'bqomni', ic: 'BO', t: 'BigQuery Omni', s: 'Queries AWS/Azure in place' },
      { k: 'rag', ic: 'RG', t: 'Policy & Statutory RAG', s: 'Unified CCPA, RBI & return rules' }
    ],
    run: [
      { k: 'rt_mc', ic: 'FL', t: 'GKE Fleet', s: 'One policy across platform clouds' },
      { k: 'rt_att', ic: 'AT', t: 'Attached EKS / AKS', s: 'Managed uniformly from GCP' },
      { k: 'rt_gke', ic: 'GK', t: 'Portable Containers', s: 'Same ADK agent image anywhere' }
    ],
    govNote: 'Multi-Cloud Openness: Wrap existing Indian e-commerce OMS, WMS, and payment microservices running on AWS or Azure without migrating a single terabyte of order history.'
  }
};

export const ARCH_DETAIL = {
  intro: {
    t: 'The Rule Behind Every Commerce CX Agent',
    p: 'Vision and risk models score proof and abuse. Gemini agents reason over policies and exceptions. Deterministic backend services compute every rupee, fee, and refund—and named humans sign borderline denials or restrictions.',
    why: 'No agent can silently redirect a refund to wallet, hallucinate a fee waiver, or dock a delivery partner on an intact tamper seal.',
    prod: 'Select any component or run Trace a Sealed-Bag Missing-Item Event'
  },
  ge: {
    t: 'Gemini Enterprise, App & WhatsApp Front Door',
    p: 'Unified surface across in-app support, WhatsApp (Tier-2/3 buyers, riders, sellers), voice help, and external AI assistants.',
    why: 'Meets Tier-3 buyers and gig riders natively without forcing English-only menu trees.',
    prod: 'Gemini Enterprise · GECX · WhatsApp MCP'
  },
  voice: {
    t: 'Gemini Live Voice & Chirp 3 Vernacular',
    p: 'Ultra-low-latency barge-in voice in 11+ Indian languages and Hinglish for pre-buy fit questions, COD verification, and post-order claims.',
    why: 'Removes English literacy barriers and cuts wrong-expectation returns across Bharat.',
    prod: 'Gemini Live API · Chirp 3 Vernacular'
  },
  apps: {
    t: 'Support, Trust, Legal & Rider Workbenches',
    p: 'Lightweight Cloud Run copilots for Trust analysts, NCH legal managers, dark-store leads, and rider IDRC committees.',
    why: 'Eliminates 5-screen toggling and compiles full pack/weight/RRN dossiers in <10 seconds.',
    prod: 'Cloud Run · Agent Assist Copilots'
  },
  systems: {
    t: 'Inside Legacy OMS, WMS, TMS & Seller Cores',
    p: 'Wraps existing order, dark-store, courier, and payment-gateway cores via governed read/write MCP connectors—zero rip-and-replace.',
    why: 'Delivers 60-day wedge pilots (pack proof, NCH dossiers, source refund verification) without touching core checkout stability.',
    prod: 'Application Integration · Apigee MCP'
  },
  orch: {
    t: 'ADK Multi-Agent Orchestrator',
    p: 'Choreographs cross-silo exceptions—e.g., sealed-bag claim triggering Pack Proof + Photo Forensics + Rider Intact-Seal Shield + RBI Source Refund.',
    why: 'Keeps every agent narrowly scoped, testable, and loop-capped while preserving end-to-end outcome state.',
    prod: 'Agent Development Kit (ADK) · A2A'
  },
  spec: {
    t: '40 Niche Commerce Specialist Agents',
    p: 'Purpose-built operational agents across Quick Commerce (8), Value E-Commerce & COD (8), Fashion (8), High-Value (8), and Compliance/Agentic (8).',
    why: 'Narrow domain scope + explicit READ/WRITE contracts replace generic deflection chatbots.',
    prod: '40 Periodic Table Agents · ADK'
  },
  model: {
    t: 'Model Garden (Gemini + Open Choice)',
    p: 'Right-sizes Gemini Flash-Lite for millions of Hinglish searches & NDR pings, Flash for pack/return checks, frontier Gemini for NCH dossiers, and Gemma for dark-store edge.',
    why: 'Cuts hyperscale commerce AI FinOps spend by 60–80% while keeping latency under 70ms at checkout.',
    prod: 'Vertex AI Model Garden · Smart Routing'
  },
  memory: {
    t: 'Canonical Order-Proof-Customer-Rider Trust Graph',
    p: 'Links Order ↔ Pack Proof ↔ Tamper Seal ↔ Courier GPS ↔ Return QC ↔ Payment RRN ↔ Account History in real time.',
    why: 'Separates seller/store defects from customer behavior and gives legal/support one shared version of truth.',
    prod: 'Cloud Spanner Graph · Memory Bank'
  },
  ml: {
    t: 'Pack Vision, Photo Forensics & RTO/Return ML',
    p: 'Overhead bench verification, synthetic damage-photo forensics, cart-stage return prediction (<70ms), and Geo-LLM Indian address resolution.',
    why: 'Stops fraud rings and misroutes early while protecting honest shoppers and riders from false blame.',
    prod: 'Vertex AI · BigQuery ML · Document AI'
  },
  rules: {
    t: 'Deterministic Pricing, Refund & Statutory Engines',
    p: 'Exact landed fee math, 30-day prior-price floors, RBI source-first refund routing, FSSAI 30%/45-day locks, and Karnataka 14-day gig rules.',
    why: 'Zero LLM money hallucinations—every rupee refunded or charged is computed in deterministic code.',
    prod: 'Deterministic Policy & Payout Solvers'
  },
  apis: {
    t: 'Commerce Ecosystem APIs (Apigee)',
    p: 'UPI / Payment Aggregator RRN webhooks, 3PL TMS (Delhivery/Shadowfax), MyGate/NoBrokerHood gate tokens, OEM warranty portals, and NCH convergence.',
    why: 'Single audited, rate-limited policy plane uniting every external commerce partner.',
    prod: 'Apigee API Management'
  },
  mcp: {
    t: 'Open Protocols (MCP · UCP · AP2 · A2A · UPI)',
    p: 'UCP/MCP expose all-in prices and clear return terms; AP2 signs intent & cart mandates; UPI Reserve Pay enforces shopper spend caps.',
    why: 'Captures agentic commerce demand without surrendering dispute clarity or platform control.',
    prod: 'MCP Toolbox · UCP · AP2 · UPI Reserve Pay'
  },
  oms: {
    t: 'OMS, Dark-Store WMS & Pack Video Vault',
    p: 'Live FEFO batch expiry lots, 120-sec pick-pack queues, digital scale weights, and signed ₹1/clip packing videos.',
    why: 'Turns backstage operational logs into symmetric proof for customers, riders, and commissions.',
    prod: 'Tenant-Isolated WMS/OMS Connectors'
  },
  tms: {
    t: 'Courier TMS, Hub Weighbridges & RWA Gates',
    p: 'Multi-hop hub weight scans, live NDR events, rider GPS traces, and pre-validated residential gate timestamps via Pub/Sub.',
    why: 'Pinpoints mid-mile empty-box drops, catches fake delivery attempts, and resolves gate-drop disputes.',
    prod: 'Pub/Sub · Dataflow · RWA Gate APIs'
  },
  bq: {
    t: 'BigQuery Commerce 360 & Price Ledger',
    p: 'Unified analytical store powering 30-day SKU price floors, Net Quality Detractor forecasting, calibrated ETAs, and zero-reopen FCR tracking.',
    why: 'Replaces misleading bot containment and gross-only reporting with true outcome unit economics.',
    prod: 'BigQuery · AlloyDB · Vertex Vector Search'
  },
  rag: {
    t: 'Policy, Return Terms & Statutory RAG',
    p: 'Category return policies, CCPA 2023/2026 rules, RBI PA refund directions, FSSAI circulars, and Karnataka Gig Act rules cited verbatim.',
    why: 'Grounds every support answer, legal dossier, and checkout audit in exact authoritative text.',
    prod: 'Vertex RAG Engine · Grounded Citations'
  },
  mc_data: {
    t: 'Existing Commerce Lakes in AWS / Azure',
    p: 'Query existing S3 / Redshift / Azure order clickstreams and packing archives in place without multi-year data migration.',
    why: 'Unlocks 60-day Horizon 1 pilots immediately on top of existing Indian platform stacks.',
    prod: 'Open Table Formats · Zero-Copy'
  },
  bqomni: {
    t: 'BigQuery Omni',
    p: 'Runs Google’s analytical and AI grounding engine directly adjacent to AWS S3 and Azure Blob commerce estates.',
    why: 'Single SQL, 30-day price ledger, and fraud feature pipeline across multi-cloud teams.',
    prod: 'BigQuery Omni'
  },
  rt_ae: {
    t: 'Managed Agent Runtime',
    p: 'Sub-second serverless agent runtime with isolated tool sandboxes, loop caps, and continuous trajectory evals.',
    why: 'Scales cleanly from a 5-dark-store pilot to 2M+ daily orders during Diwali peaks.',
    prod: 'Gemini Enterprise Agent Runtime'
  },
  rt_cr: {
    t: 'Cloud Run Microservices',
    p: 'Serverless containers bursting effortlessly during monsoon rain surges, festive flash sales, and cricket-night grocery spikes.',
    why: 'Zero idle spend off-peak with instant sub-second surge scaling.',
    prod: 'Cloud Run'
  },
  rt_gke: {
    t: 'GKE / Portable Kubernetes',
    p: 'Run identical ADK commerce agent containers across GCP Mumbai/Delhi, sovereign GDC, or attached AWS/Azure clusters.',
    why: 'Guaranteed portability across regions and multi-cloud estates.',
    prod: 'GKE · GKE Fleet'
  },
  rt_gdc: {
    t: 'GDC Air-Gapped Sovereign Enclave',
    p: 'Full Google Cloud AI stack running inside dedicated financial/payment boundaries with zero external internet route.',
    why: 'Meets strictest payment-aggregator, DPDP, and enterprise sovereignty policies.',
    prod: 'Google Distributed Cloud Air-Gapped'
  },
  rt_gdcc: {
    t: 'GDC Connected Edge (Dark Stores & Hubs)',
    p: 'On-site edge compute at high-volume dark stores and mega sort hubs for sub-second pack-bench CV and weighbridge verification.',
    why: 'Keeps 120-second pack-proof verification alive even during local WAN glitches.',
    prod: 'Google Distributed Cloud Connected'
  },
  rt_mc: {
    t: 'GKE Multi-Cloud Fleet',
    p: 'Unified SPIFFE identity, Model Armor guardrails, and audit logging spanning GCP, AWS, and Azure.',
    why: 'Consistent compliance posture across marketplace, quick-commerce, and logistics subsidiaries.',
    prod: 'GKE Fleet Management'
  },
  rt_att: {
    t: 'GKE Attached Clusters',
    p: 'Attach existing AWS EKS and Azure AKS clusters into one Gemini Agent Registry and governance perimeter.',
    why: 'Preserves prior platform engineering investments while adding unified agent safety.',
    prod: 'GKE Attached Clusters'
  }
};

export const ARCH_TRACE_STEPS = [
  ['ge', 'Shopper reports ₹180 olive oil missing from sealed grocery bag via in-app chat'],
  ['orch', 'ADK Orchestrator triggers QC01 (Pack Proof), QC04 (Rider Shield) & AG04 (Source Refund)'],
  ['oms', 'MCP connector reads dark-store WMS scan count (11/12), −260g weight delta & 8s pack clip'],
  ['tms', 'Courier & MyGate handover log confirms tamper seal #TS-9921 arrived completely intact'],
  ['rules', 'Deterministic policy clears rider from deduction & enforces RBI original-source UPI refund'],
  ['apis', 'Payment Gateway executes ₹180 UPI refund & streams verified bank RRN #6341908821'],
  ['bq', 'BigQuery Commerce 360 logs store pick-miss root cause & marks Zero-Reopen outcome'],
  ['apps', 'Customer receives shared proof + RRN receipt; rider sees zero-deduction confirmation']
];

export const STACK_LAYERS_6 = [
  { idx: 0, title: 'Agents & Commerce Surfaces', sub: 'Gemini Enterprise · GECX · 40 Niche Commerce Agents', col: '#0d9488', detail: 'In-app & WhatsApp zero-loop support, vernacular Hindi/regional voice shopping, rider payout copilots, seller SPF hubs, and MCP storefronts.' },
  { idx: 1, title: 'Gemini Agent Platform', sub: 'ADK · <1s Agent Runtime · Order-Proof Memory · Evals', col: '#1473f2', detail: 'Orchestrates multi-party disputes over MCP, UCP, AP2, A2A, and UPI Reserve Pay with hard loop caps and persistent order state.' },
  { idx: 2, title: 'Agentic Defense & Compliance', sub: 'Model Armor · Pre-Action Gateway · SPIFFE · 2026 Rules', col: '#5b4cc4', detail: 'Blocks AI-altered damage photos, rogue bot refunds, unauthorized wallet redirects, drip fees, and DPDP data leaks before execution.' },
  { idx: 3, title: 'Agentic Data & Location Cloud', sub: 'BigQuery 360 · Spanner Trust Graph · Maps · DIGIPIN', col: '#0284c7', detail: 'Unifies 30-day SKU price ledgers, pack clips, hub weights, RRN settlement feeds, and hyperlocal Indian address intelligence.' },
  { idx: 4, title: 'Research & Frontier Models', sub: 'Gemini Multimodal · Flash-Lite · Chirp 3 · Gemma', col: '#ea580c', detail: 'Native vision for pack/return QC and photo forensics, Chirp 3 for 11+ Indian languages, and right-sized models for <70ms cart scoring.' },
  { idx: 5, title: 'AI Hypercomputer & Dark-Store Edge', sub: 'Google TPUs/GPUs · Mumbai/Delhi VPC-SC · GDC Edge', col: '#d91e63', detail: 'Bursts effortlessly through Diwali flash sales and monsoon surges while running sub-second pack-bench CV at dark-store edge.' }
];

export const MODEL_CHOICE_ZONES = {
  frontier: {
    n: 'Frontier',
    s: 'complex disputes & legal dossiers',
    c: '#1473f2',
    pos: [56, 4, 42],
    lv: 3,
    cost: 92,
    depth: 96,
    models: [
      ['Gemini Frontier Pro', 'Google · multi-party adjudication', true],
      ['Gemini Multimodal Pro', 'Google · deep forensics & NCH', true],
      ['Claude Opus', 'Anthropic · Model Garden', false]
    ]
  },
  workhorse: {
    n: 'Workhorse',
    s: 'balanced speed & precision',
    c: '#5b4cc4',
    pos: [32, 37, 34],
    lv: 2,
    cost: 46,
    depth: 68,
    models: [
      ['Gemini Flash', 'Google · claims, QC & 2026 audits', true],
      ['Claude Sonnet', 'Anthropic · Model Garden', false]
    ]
  },
  scale: {
    n: 'Scale',
    s: 'ultra-high throughput (<70ms)',
    c: '#0d9488',
    pos: [5, 69, 36],
    lv: 1,
    cost: 14,
    depth: 36,
    models: [
      ['Gemini Flash-Lite', 'Google · Hinglish search & NDR', true],
      ['Fine-Tuned Small LLM', 'Geo-LLM / query spelling', true],
      ['Claude Haiku', 'Anthropic · Model Garden', false]
    ]
  },
  open: {
    n: 'Open Weight',
    s: 'dark-store edge / sovereign',
    c: '#ea580c',
    pos: [4, 34, 26],
    lv: 2,
    cost: 26,
    depth: 62,
    models: [
      ['Gemma', 'Google · on-prem GDC / bench edge', true],
      ['Llama 3 8B (Self-Host)', 'Query correction / local', false]
    ]
  }
};

export const MODEL_CHOICE_TASKS = [
  {
    k: 'search',
    l: 'Correct 10M daily Hinglish searches, addresses & NDR pings',
    need: 1,
    pick: 'scale',
    modelIdx: 0,
    onsite: false,
    why: 'Ultra-high daily search, geocoding, and failed-delivery confirmation volume needs sub-100ms latency and low unit cost. Gemini Flash-Lite clears the accuracy bar at a fraction of frontier spend.'
  },
  {
    k: 'claims',
    l: 'Verify 100K daily return QC photos, pack clips & checkout audits',
    need: 2,
    pick: 'workhorse',
    modelIdx: 0,
    onsite: false,
    why: 'Structured visual comparison (return vs. dispatch photo, dark-pattern checkout scans, seller SPF tickets) needs high multimodal accuracy under 2 seconds—ideal for Gemini Flash.'
  },
  {
    k: 'nch',
    l: 'Adjudicate empty-box, NCH legal dossiers & AP2 agent disputes',
    need: 3,
    pick: 'frontier',
    modelIdx: 1,
    onsite: false,
    why: 'Cross-referencing multi-hop hub weights, commission precedents, synthetic photo forensics, and signed AP2 mandates demands frontier multimodal reasoning.'
  },
  {
    k: 'orch',
    l: 'Orchestrate cross-silo dark-store, rider & festive COD waves',
    need: 3,
    pick: 'frontier',
    modelIdx: 0,
    onsite: false,
    why: 'Multi-agent planning across picker queues, price-drop refusals, OEM appliance slots, and refund settlement calls for flagship orchestration models.'
  },
  {
    k: 'edge',
    l: 'Run local dark-store pack-bench vision or air-gapped DPDP enclaves',
    need: 2,
    pick: 'open',
    modelIdx: 0,
    onsite: true,
    why: '120-second dark-store packing counters and strict payment/DPDP boundaries dictate local edge execution—Gemma or self-hosted open weights on GDC.'
  }
];

export const GOV_CHECKS = [
  { ic: 'ID', n: 'Identity', s: 'Buyer, rider, agent', p: 'SPIFFE Identity' },
  { ic: 'RG', n: 'Registry', s: 'Scoped tool allowlist', p: 'Agent Registry' },
  { ic: 'MA', n: 'Model Armor', s: 'Photos & prompts screened', p: 'Model Armor' },
  { ic: 'TP', n: 'Tool Policy', s: 'Deterministic ₹ & RBI', p: 'Agent Gateway' },
  { ic: 'VP', n: 'Data Boundary', s: 'India DPDP VPC-SC', p: 'VPC-SC · CMEK' },
  { ic: 'EV', n: 'Confidence', s: 'Withhold when unsure', p: 'Multi-Turn Evals' },
  { ic: 'HI', n: 'Human Gate', s: 'Fair HITL & appeal', p: 'HITL L3 Sign-Off' },
  { ic: 'AU', n: 'Audit Trail', s: 'Immutable RRN & cert', p: 'Cloud Audit Logs' }
];

export const GOV_SCENARIOS = {
  ok: {
    btn: 'Sealed-Bag Missing-Item Refund',
    tone: 'go',
    who: 'Agent QC01 + AG04 (Quick Commerce Support)',
    what: '“Order #QC-88412: WMS shows 11/12 items (−260g), tamper seal intact. Refund ₹180 to original UPI & clear rider.”',
    stop: -1,
    kind: 'go',
    tag: 'APPROVED · SOURCE UPI CREDITED & RIDER CLEARED',
    verdict: 'All 8 checkpoints passed. Deterministic payout engine refunded ₹180 to original UPI (RRN verified), cleared delivery partner on intact seal, and shared pack proof with customer.',
    note: { 3: 'rbi_source_default=true · rider_deduction=0', 7: 'rrn=6341908821' }
  },
  fakephoto: {
    btn: 'AI-Generated Fake Damage Photo',
    tone: 'stop',
    who: 'Agent QC05 · Claim Intake (Customer Photo Upload)',
    what: 'Upload: AI-edited egg-tray image claiming ₹1,420 auto-refund via chat bot (stripped EXIF + synthetic texture)',
    stop: 2,
    kind: 'stop',
    tag: 'BLOCKED AT MODEL ARMOR & VISION FORENSICS',
    verdict: 'Model Armor + Vision Forensics flagged generative artifacts before automated refund execution. Payout blocked; live in-app camera retake and human appeal offered instead of silent ban.'
  },
  walletforce: {
    btn: 'Unauthorized Wallet-Only Refund',
    tone: 'stop',
    who: 'Support Bot Tool Call (Legacy Refund Script)',
    what: 'Attempts <code>issue_refund(order=#QC-912, dest="app_wallet_non_withdrawable")</code> without explicit customer opt-in',
    stop: 3,
    kind: 'stop',
    tag: 'BLOCKED AT TOOL POLICY (RBI PA REFUND RULE)',
    verdict: 'Agent Gateway rejected non-consented wallet redirect under RBI Payment Aggregator Direction & CCPA Ola precedent. Rerouted automatically to original payment source.'
  },
  dripfee: {
    btn: 'Late Checkout Drip Fee / Pre-Ticked Pass',
    tone: 'stop',
    who: 'Growth Experiment #EXP-441 (Checkout Config Push)',
    what: 'Attempts to add ₹15 Handling Fee on Pay screen + pre-tick ₹1 Pass while 2026 Self-Audit Certificate is live',
    stop: 3,
    kind: 'stop',
    tag: 'BLOCKED AT COMPLIANCE GATE (2026 E-COM RULES)',
    verdict: 'Deterministic CCPA policy check blocked drip pricing and basket sneaking before production deploy, protecting the platform’s displayed annual self-audit certificate.'
  },
  unsure: {
    btn: 'Borderline High-Returner Account Block',
    tone: 'hold',
    who: 'Agent FA02 · Fair-Usage Risk Scorer (Fashion Checkout)',
    what: '“Account return ratio hit 42% (score 74%), but 2 returns have pending seller wrong-size tickets — block account?”',
    stop: 5,
    kind: 'hold',
    tag: 'WITHHELD AT CONFIDENCE GATE (HITL + REPORT ROUTED)',
    verdict: 'Confidence scored 74% with unresolved seller-defect tags. Agent withheld hard account block, kept active refunds unlocked, and routed Shopper Activity Report for human review.'
  }
};
