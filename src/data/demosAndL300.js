export const LIVE_DEMOS = [
  {
    id: 'qcom_sealed_bag',
    tabLabel: 'Quick Com: Sealed-Bag Proof & Rider Shield (QC01 + QC04)',
    icon: 'inventory_2',
    agentIds: 'QC01 + QC04 + QC05 + AG04',
    subtitle: 'Missing Grocery Item in Sealed Bag · Shared Pack-Station Proof + Intact-Seal Rider Protection + Source UPI Refund',
    scenarios: [
      {
        id: 'missing_item_shared_proof',
        label: 'Scenario A: Missing ₹180 Item (Symmetric Pack Proof)',
        confidence: 97,
        branch: 'Branch A · L4 Shared Proof + Instant Source UPI Refund',
        branchTone: 'branch-a',
        latency: '1.6s end-to-end',
        compliance: 'Shared Pack Clip & Weight Logged · Rider Intact-Seal Cleared · RBI Original-Source UPI Default',
        messages: [
          {
            role: 'user',
            sender: 'Urban Shopper (Priya Subramanian · In-App Order #QC-88412)',
            text: '“My sealed grocery bag just arrived—the ₹180 cold-pressed olive oil bottle is missing. Please don’t deduct money from the delivery partner, the tamper seal was completely intact!”'
          },
          {
            role: 'agent',
            sender: 'Pack-Proof & Rider Shield Orchestrator (QC01 + QC04 + AG04)',
            text: '“Priya, we verified the dark-store packing record for Order #QC-88412 in 1.6 seconds: 11 of 12 items scanned and bag weight was 260g below manifest before sealing—confirming a store picking miss. Your tamper seal stayed intact, so delivery partner Mahesh has been automatically cleared with zero deduction. ₹180 has been refunded straight to your original UPI account (RRN #6341908821) rather than app wallet.”',
            genui: [
              ['Shared Pack-Bench Proof', '11/12 Items Scanned · Weight −260g vs. Manifest · 8s Clip Linked'],
              ['Rider Liability Status', 'Tamper Seal #TS-9921 Intact → Zero Pay Deduction on Delivery Partner'],
              ['Refund Mode (RBI Default)', '₹180 Credited to Original UPI Source (RRN #6341908821)'],
              ['Root-Cause Store Loop', 'Dark Store #BLR-019 Bench Alert Logged (Zero Rider Blame)']
            ]
          }
        ],
        traces: [
          { step: '1. Pack-Bench & Weight Check', ms: '310ms', detail: 'Queried WMS scan count (11/12), expected vs. actual bag weight (−260g), and 8s pack-bench clip.' },
          { step: '2. Rider Intact-Seal Shield', ms: '240ms', detail: 'Confirmed handover seal integrity → blocked automated rider MRP recovery & logged Karnataka-compliant pay note.' },
          { step: '3. Deterministic Source Refund', ms: '480ms', detail: 'Executed ₹180 refund to original UPI handle per RBI PA rule (no forced wallet redirect).' },
          { step: '4. Symmetric Proof & RRN Receipt', ms: '570ms', detail: 'Shared proof summary with customer & rider; closed ticket only after PG RRN confirmation.' }
        ]
      },
      {
        id: 'ai_fake_photo',
        label: 'Scenario B: AI-Altered Egg-Tray Damage Photo (Forensics Gate)',
        confidence: 76,
        branch: 'Branch B · Forensics Hold + HITL Review (No Silent Auto-Ban)',
        branchTone: 'branch-b',
        latency: '2.1s forensics check',
        compliance: 'Synthetic-Artifact Flag Logged · Existing Wallet Preserved · Transparent Appeal Route Open',
        messages: [
          {
            role: 'user',
            sender: 'In-App Claim Submission (Order #QC-88509 · ₹1,420 Dairy & Bakery Basket)',
            text: '[Uploaded Photo: Egg tray & cake box showing heavy cracks/smears] “Everything arrived completely smashed, refund the full ₹1,420 immediately.”'
          },
          {
            role: 'agent',
            sender: 'Photo Forensics & Fair Adjudicator (QC05 + FA02)',
            text: 'Vision forensics detected high-probability generative-edit artifacts around the egg shells (76% confidence) plus intact upright cushioning in the dark-store seal clip. Automated ₹1,420 payout was paused—without silently banning the account or locking wallet balance—and routed to a Human Trust Specialist with a 1-tap request for a live in-app camera photo.',
            genui: [
              ['Forensics Signal', 'Generative Edit Artifacts on Egg Shell Texture · Missing Camera EXIF'],
              ['Pack-Station Comparison', 'Intact Upright Cushioning Verified in Pack Clip #PK-88509'],
              ['Governance Action', 'Auto-Refund Held (76% Conf.) → Routed to HITL Trust Specialist'],
              ['Fair Customer Path', 'Zero Silent Ban · Live Camera Retake or Human Appeal Open']
            ]
          }
        ],
        traces: [
          { step: '1. Image Forensics & Hash Check', ms: '620ms', detail: 'Detected generative noise patch + stripped capture EXIF; checked cross-order hash table.' },
          { step: '2. Pack-Clip & History Check', ms: '490ms', detail: 'Compared upload against pack-bench clip and flagged 4th high-value damage claim in 14 days.' },
          { step: '3. Confidence Gate (76%)', ms: '290ms', detail: 'Score below 90% auto-reject threshold → withheld payout and avoided silent account lock.' },
          { step: '4. HITL + Live-Capture Prompt', ms: '700ms', detail: 'Pushed full comparison dossier to Trust Analyst; offered shopper live in-app camera verification.' }
        ]
      }
    ]
  },
  {
    id: 'marketplace_cod_recourse',
    tabLabel: 'Marketplace & Fashion: Visible Recourse & COD Guard (MK01 + FA02)',
    icon: 'price_check',
    agentIds: 'MK01 + MK02 + FA01 + FA02',
    subtitle: 'Pre-Dispatch COD Refusal Interception + Visible Two-Price Choice + Retail-Equation-Style Activity Report',
    scenarios: [
      {
        id: 'cod_price_drop_guard',
        label: 'Scenario A: Price-Drop COD Refusal Rescue (MK01 + MK02)',
        confidence: 95,
        branch: 'Branch A · L4 Proactive Price-Drop Credit + Vernacular Confirm',
        branchTone: 'branch-a',
        latency: '1.4s orchestration',
        compliance: 'Bandi et al. Price-Drop Mechanism · 30-Day Price Ledger Grounded · Zero Silent COD Block',
        messages: [
          {
            role: 'user',
            sender: 'In-Transit COD Order #MK-339104 (₹649 Festive Kurta · Tier-2 Town · Price Dropped to ₹549)',
            text: '[Event: Festive flash promo lowered SKU price by ₹100 while COD parcel is out for delivery; RTO Predictor flags 0.82 refusal probability]'
          },
          {
            role: 'agent',
            sender: 'COD Price-Drop & Recourse Orchestrator (MK01 + MK02 + FA01)',
            text: 'Detected a ₹100 post-order price drop on an in-transit COD order (the exact trigger linked to strategic COD doorstep refusals). Sent Rohan a proactive Hindi/English WhatsApp card automatically adjusting his payable COD amount to ₹549—or offering an extra ₹30 prepaid UPI discount with Wrong/Defective-only return terms clearly stated—saving two-way seller freight.',
            genui: [
              ['RTO Trigger Detected', 'SKU Price Dropped ₹649 → ₹549 While In Transit (0.82 Refusal Risk)'],
              ['Proactive Customer Offer', 'Payable Adjusted to ₹549 Automatically (No Need to Refuse & Re-Order)'],
              ['Optional Visible Choice', 'Pay ₹519 Now via UPI (Wrong/Defective Returns Only) — Buyer Chooses'],
              ['Logistics Freight Saved', 'Avoids ~₹75–₹90 Two-Way Seller RTO Freight Burn']
            ]
          }
        ],
        traces: [
          { step: '1. Live Price-Drop & RTO Join', ms: '280ms', detail: 'Matched flash promo price cut (−₹100) against active high-risk COD shipments.' },
          { step: '2. Deterministic Margin Math', ms: '340ms', detail: 'Confirmed ₹100 price adjustment is cheaper than expected two-way RTO freight + lost sale.' },
          { step: '3. Visible Recourse Card', ms: '390ms', detail: 'Generated transparent A2UI WhatsApp card showing adjusted COD vs. voluntary discounted prepaid.' },
          { step: '4. Courier COD Update', ms: '390ms', detail: 'Synced updated ₹549 collectible amount to courier handheld app upon buyer 1-tap confirmation.' }
        ]
      },
      {
        id: 'shopper_activity_report',
        label: 'Scenario B: Flagged Fashion Account → Activity Report & Appeal (FA02)',
        confidence: 88,
        branch: 'Branch B · Pre-Pay Disclosure + Retail-Equation Report + 1-Tap Appeal',
        branchTone: 'branch-b',
        latency: '1.8s fairness audit',
        compliance: 'Seller-Defect Returns Excluded · Active Refunds Unblocked · Model Weights Protected',
        messages: [
          {
            role: 'user',
            sender: 'Fashion Shopper (Rhea Sengupta · Cart Checkout Trigger)',
            text: '“Why is checkout suddenly asking for a ₹149 convenience fee on my cart? Two of my last five returns were because the seller sent the wrong size!”'
          },
          {
            role: 'agent',
            sender: 'Shopper Activity Report & Appeal Agent (FA02)',
            text: 'Audited Rhea’s 12-month order graph before checkout completed: confirmed 2 of 5 returns carried verified "Wrong Size Shipped by Seller" QC tags that had been mistakenly counted in her return ratio. Automatically excluded seller-fault returns, waived the ₹149 fee, displayed her clean Shopper Activity Summary, and offered a voluntary ₹120 coupon if she wants to make today’s familiar-brand staple non-returnable.',
            genui: [
              ['Activity Summary (12 Mo)', '14 Orders · 5 Returns (2 Verified Seller Faults Auto-Excluded)'],
              ['Adjusted Account Status', 'Standard Free Returns Restored · ₹149 Fee Waived Pre-Payment'],
              ['Visible Recourse Option', 'Optional ₹120 Discount on Familiar Brand if Marked Final Sale'],
              ['Audit & Trust Metric', 'Logged as False-Restriction Reversal → Fed Back to Risk Model']
            ]
          }
        ],
        traces: [
          { step: '1. Trust Graph History Pull', ms: '420ms', detail: 'Retrieved 12-month orders, return QC tags, and net kept LTV from Spanner Trust Graph.' },
          { step: '2. Fault Attribution Filter', ms: '480ms', detail: 'Identified 2 verified seller-mispick QC records; recalculated adjusted customer-initiated ratio.' },
          { step: '3. Fair-Usage Rule Eval', ms: '390ms', detail: 'Adjusted ratio fell safely inside normal band → reversed automated convenience fee pre-pay.' },
          { step: '4. Safe Report & Reversal Log', ms: '510ms', detail: 'Rendered transparent Activity Report without exposing thresholds; logged reversal for model retraining.' }
        ]
      }
    ]
  },
  {
    id: 'highvalue_openbox',
    tabLabel: 'High-Value: Empty-Box & Open-Box Proof (HV01 + HV02)',
    icon: 'devices',
    agentIds: 'HV01 + HV02 + HV04 + HV05',
    subtitle: '₹45,000 Smartphone Handover · Hub Weight Chain-of-Custody + Guided Open-Box IMEI Check + Instant Rejection Reversal',
    scenarios: [
      {
        id: 'guided_openbox_imei',
        label: 'Scenario A: Guided Open-Box & Hub Weight Proof (HV01 + HV02)',
        confidence: 98,
        branch: 'Branch A · L4 Dual-Party Open-Box Certificate (No OTP-Only Risk)',
        branchTone: 'branch-a',
        latency: '1.7s verification',
        compliance: 'Punjab Commission Evidence Standard Met · Serialized IMEI Matched · Zero ₹149 Surprise Fee',
        messages: [
          {
            role: 'user',
            sender: 'Doorstep Open-Box Handover (Courier Imran + Buyer Karan · ₹45,000 Smartphone)',
            text: '[Courier initiates Open-Box delivery at apartment door; hub chain-of-custody shows 412g at seller pack → 412g at destination hub]'
          },
          {
            role: 'agent',
            sender: 'Guided Open-Box & Chain-of-Custody Agent (HV01 + HV02)',
            text: 'Shared pre-dispatch pack weight (412g) and intact tamper-seal hash on both phones. Guided Imran and Karan through the 4-step unboxing check (outer seal → box IMEI barcode match → physical screen/accessory check → power-on) in 75 seconds, issuing a dual-party signed Handover Certificate before OTP closure—with 7-day digital OEM DOA cover preserved.',
            genui: [
              ['Unbroken Custody Weight', 'Seller Pack 412g → Sort Hub 412g → Last-Mile Hub 412g (Δ 0g)'],
              ['Live Doorstep IMEI Match', 'Scanned Box & Device IMEI Matches Invoice #INV-77412 (100%)'],
              ['Dual-Party Proof Issued', 'Signed Unbox Photos & Certificate Saved to Both Accounts'],
              ['Post-Handover Rights', '7-Day Digital OEM DOA Replacement Preserved (No Store Trip)']
            ]
          }
        ],
        traces: [
          { step: '1. Multi-Hop Weight Audit', ms: '340ms', detail: 'Verified 0g weight deviation across seller pack, mother hub, and delivery station.' },
          { step: '2. Live Vision + IMEI Match', ms: '510ms', detail: 'Matched scanned device IMEI & intact brand seal against serialized seller manifest.' },
          { step: '3. Dual-Party Certificate', ms: '440ms', detail: 'Generated timestamped handover proof visible to buyer, courier, and NCH evidence vault.' },
          { step: '4. Warranty Vault Registration', ms: '410ms', detail: 'Linked digital seller tax invoice (equal font size) and 7-day digital DOA bridge.' }
        ]
      },
      {
        id: 'hub_weight_drop_nch',
        label: 'Scenario B: Mid-Mile Weight Drop Caught → Proactive Refund (HV02 + HV05)',
        confidence: 94,
        branch: 'Branch A · Auto-Approve Buyer Refund + Internal Hub Recovery',
        branchTone: 'branch-a',
        latency: '1.9s custody audit',
        compliance: 'Avoids Consumer Commission Award · Instant Source UPI Reversal · Courier Protected',
        messages: [
          {
            role: 'user',
            sender: 'Buyer Claim / NCH Pre-Escalation (Order #HV-90182 · ₹22,440 Graphics Card)',
            text: '“I opened the sealed parcel and found cardboard filler instead of the ₹22,440 graphics card! Support told me the OTP was verified so they can’t help.”'
          },
          {
            role: 'agent',
            sender: 'Chain-of-Custody & NCH Settlement Agent (HV02 + HV04 + HV05)',
            text: 'Audited the serialized custody chain and caught a −680g weight drop between Mother Hub #DEL-04 (1,140g) and Destination Hub #PB-02 (460g)—proving mid-mile tampering before the last-mile courier ever received the box. Overrode the OTP-only denial immediately, initiated ₹22,440 instant source reversal (RRN #6341990142), cleared the delivery partner, and opened an internal hub recovery ticket.',
            genui: [
              ['Custody Anomaly Caught', 'Seller 1,140g → Hub #DEL-04 1,140g → Hub #PB-02 460g (−680g Drop)'],
              ['OTP-Only Denial Overridden', 'Avoided Punjab-Style Commission Award (₹15K+ Comp + Costs)'],
              ['Instant Source Settlement', '₹22,440 Credited to Original Bank/UPI · RRN Verified'],
              ['Backstage Accountability', 'Last-Mile Rider Cleared · Mid-Mile Lane #DEL-04 Flagged']
            ]
          }
        ],
        traces: [
          { step: '1. Custody Weight Diff', ms: '480ms', detail: 'Detected −680g discrepancy between mother hub outbound scan and destination inbound scan.' },
          { step: '2. Policy & Legal Risk Check', ms: '360ms', detail: 'Flagged OTP-only defence as legally invalid under consumer commission empty-box rulings.' },
          { step: '3. Instant Source Refund', ms: '520ms', detail: 'Executed ₹22,440 reversal to original payment source and attached RRN to NCH dossier.' },
          { step: '4. Hub Security Escalation', ms: '540ms', detail: 'Opened mid-mile security investigation on lane #DEL-04 and cleared delivery agent.' }
        ]
      }
    ]
  },
  {
    id: 'compliance_agentic_mcp',
    tabLabel: '2026 Rules & Agentic MCP: Cert Audit & AP2 Dispute (AG01 + AG06)',
    icon: 'smart_toy',
    agentIds: 'AG01 + AG02 + AG06 + AG07',
    subtitle: 'Continuous 2026 E-Commerce Rules Checkout Guard + Signed AP2 Mandate Arbitration on External AI Orders',
    scenarios: [
      {
        id: 'dark_pattern_ci_gate',
        label: 'Scenario A: 2026 Rules Self-Audit & 30-Day Price Gate (AG01 + AG02)',
        confidence: 99,
        branch: 'Branch A · Pre-Publish Compliance Block (Protects Displayed Certificate)',
        branchTone: 'branch-a',
        latency: '1.2s pre-release scan',
        compliance: 'E-Commerce (Amendment) Rules 2026 · CCPA 13 Dark Patterns · 30-Day Prior Price Verified',
        messages: [
          {
            role: 'user',
            sender: 'Growth Experiment Release Candidate (#EXP-441 · Weekend Grocery Promo)',
            text: '[Proposed Checkout Change: Adds ₹15 Handling Fee only on Final Pay screen, pre-ticks ₹1 Membership Pass, and displays "35% OFF" strike-through above ₹170 item sold at ₹155 twelve days ago]'
          },
          {
            role: 'agent',
            sender: '2026 Self-Audit & Prior-Price Compliance Guard (AG01 + AG02)',
            text: 'Blocked release #EXP-441 before reaching production—catching three statutory violations that would contradict the platform’s prominently displayed 2026 Dark-Pattern Self-Audit Certificate: (1) late-revealed ₹15 drip fee, (2) pre-ticked ₹1 pass (basket sneaking), and (3) inflated anchor price vs. the verified 30-day lowest price of ₹155.',
            genui: [
              ['Violation 1 · Drip Pricing', '₹15 Handling Fee Hidden Until Pay Screen → Must Show at Cart'],
              ['Violation 2 · Basket Sneaking', '₹1 Membership Pass Pre-Ticked → Must Require Explicit Opt-In'],
              ['Violation 3 · 30-Day Prior Price', 'Verified 30-Day Low Is ₹155 (12 Days Ago) → Anchor Corrected'],
              ['Certificate Protection', 'Prevented Breach Against Displayed Yearly Self-Audit Certificate']
            ]
          }
        ],
        traces: [
          { step: '1. Multimodal Checkout Crawl', ms: '340ms', detail: 'Rendered cart → pay screens; detected price jump (₹170 → ₹186) and pre-checked toggle.' },
          { step: '2. BigQuery 30-Day Price Check', ms: '260ms', detail: 'Queried 30-day SKU floor ledger: minimum charged price was ₹155 on Nov 25.' },
          { step: '3. CCPA 2026 Rule Mapping', ms: '290ms', detail: 'Mapped violations to Drip Pricing, Basket Sneaking, and 2026 Prior-Price Sub-Rule.' },
          { step: '4. CI/CD Gate & Auto-Fix PR', ms: '310ms', detail: 'Blocked experiment rollout; generated compliant all-in cart diff + immutable audit record.' }
        ]
      },
      {
        id: 'ap2_agent_mistake',
        label: 'Scenario B: External AI Assistant Ordered Wrong SKU (AP2 Mandate)',
        confidence: 95,
        branch: 'Branch A · Cryptographic AP2 Intent Check + Standard Source Refund',
        branchTone: 'branch-a',
        latency: '1.5s mandate audit',
        compliance: 'Google AP2 Signed Mandates · NPCI UPI Reserve Pay Reversal · Consumer Rights Preserved',
        messages: [
          {
            role: 'user',
            sender: 'MCP Shopper (Rishabh Jain · Order #MCP-7721 Placed via External AI Assistant)',
            text: '“I asked my AI assistant for unsweetened almond milk under ₹350, and it placed a ₹1,180 multipack of sweetened milk on your MCP endpoint! Who is responsible for the refund?”'
          },
          {
            role: 'agent',
            sender: 'AP2 Mandate & Agent-Error Arbitrator (AG06 + AG07 + AG04)',
            text: 'Verified the signed AP2 Intent Mandate (cap: ₹350, attribute: "unsweetened") against the executed Cart Mandate (₹1,180 sweetened multipack)—confirming an agent specification mismatch that also exceeded your delegated cap. Preserved your full consumer return rights, cancelled/recalled the dispatch immediately, released the UPI Reserve Pay hold in full, and logged a structured schema alert to the external assistant.',
            genui: [
              ['Signed AP2 Intent Mandate', '“Unsweetened almond milk · Max Cap ₹350” (Cryptographically Verified)'],
              ['Executed Cart Mismatch', 'Sweetened 6-Pack ₹1,180 — Violated Attribute & ₹350 Cap'],
              ['Liability & Return Policy', 'Standard Return Rights Preserved (Zero Waiver for Agent Orders)'],
              ['UPI Reserve Pay Action', '₹1,180 Auth Hold Released Instantly · RRN Pushed to Chat']
            ]
          }
        ],
        traces: [
          { step: '1. AP2 Signature Verification', ms: '290ms', detail: 'Verified cryptographic hashes on user Intent Mandate vs. Merchant Cart Mandate.' },
          { step: '2. Cap & Spec Mismatch Check', ms: '320ms', detail: 'Detected ₹1,180 > ₹350 cap breach and attribute mismatch ("unsweetened" vs. "sweetened").' },
          { step: '3. UPI Reserve Pay Release', ms: '440ms', detail: 'Aborted pre-pack dispatch and released full UPI Reserve Pay authorization hold.' },
          { step: '4. Asymmetric Liability Closure', ms: '450ms', detail: 'Sent confirmed cancellation + ₹0 debit receipt to shopper and MCP telemetry log.' }
        ]
      }
    ]
  }
];

export const WHY_GOOGLE_DATA = {
  pillars: [
    {
      icon: 'layers',
      title: 'Full-Stack Commerce Agentic Platform',
      body: 'Not another chat-deflection wrapper. Google Cloud unifies Gemini Enterprise & GECX, Custom ADK Multi-Agent Orchestration, Vertex Multimodal Vision/Forensics, BigQuery Commerce 360, Cloud Spanner Trust Graphs, Google Maps Platform, and Model Armor in one governed fabric.'
    },
    {
      icon: 'spatial_audio_off',
      title: 'Native Indian Vernacular & Multimodal Precision',
      body: 'Gemini Live and Chirp 3 process code-mixed Hindi, Hinglish, Tamil, Telugu, Marathi, and Bengali voice natively—while Vertex Multimodal inspects dark-store packing clips, doorstep reverse-QC garments, IMEI scans, and AI-altered damage photos in sub-second loops.'
    },
    {
      icon: 'hub',
      title: 'Core-Safe Wrapping & Open Agentic Protocols',
      body: 'Wrap existing OMS, dark-store WMS, 3PL TMS, Seller Panels, and UPI/PG cores via Apigee MCP without rip-and-replace—and lead India’s transition to open UCP, MCP, A2A, and signed AP2 agentic commerce.'
    },
    {
      icon: 'verified_user',
      title: 'Deterministic Money, India Residency & 2026 Compliance',
      body: 'Model Armor and Agent Gateway separate LLM reasoning from deterministic refund/pricing code, while Mumbai/Delhi VPC-SC enclaves and CMEK enforce CCPA 2026 Rules, RBI source-first refunds, Karnataka Gig rules, and May 2027 DPDP erasure.'
    }
  ],
  proofPoints: [
    {
      brand: 'Google AP2 & Universal Commerce Protocol (UCP)',
      metric: 'Open Cryptographic Proof for Agentic Commerce',
      detail: 'Google’s open UCP & AP2 specifications introduce signed Intent, Cart, and Payment mandates so both shopper and merchant hold cryptographic proof of what was offered and agreed—solving the shared-record gap natively.'
    },
    {
      brand: 'Flipkart & Global Retail on Google Cloud',
      metric: 'Hyperscale Indian & Global Retail Proven',
      detail: 'Leading Indian and global retailers run real-time catalog intelligence, multimodal Vertex AI search, BigQuery demand/pricing ledgers, and Google Maps hyperlocal routing at peak festive sale scale.'
    },
    {
      brand: 'Vertex AI Model Garden + Spanner + Model Armor',
      metric: '60–80% AI FinOps Right-Sizing & Inline Safety',
      detail: 'Route millions of daily Hinglish searches and NDR pings to Gemini Flash-Lite, pack/return audits to Flash, and complex commission/empty-box dossiers to frontier models—under one Model Armor guardrail.'
    }
  ]
};

export const COMPLIANCE_ITEMS = [
  {
    law: 'E-Commerce (Amendment) Rules, 2026 (Gazette Sep 2026)',
    penalty: 'CCPA Orders & Fines',
    control: 'Displayed yearly dark-pattern self-audit certificate, 30-day lowest prior price, equal seller-name font on invoices, and mandatory NCH convergence (48h ack).'
  },
  {
    law: 'RBI Payment Aggregator Refund Direction & TAT',
    penalty: '₹100 / day past T+5',
    control: 'Original-payment-method refund default unless payer specifically instructs wallet; automated T+48h stuck-reversal escalation and RRN verification.'
  },
  {
    law: 'FSSAI Shelf-Life & Legal Metrology Rules',
    penalty: 'Store Licence Suspension',
    control: 'Minimum 30% or 45-day remaining shelf life at delivery, pre-cart batch best-before display, searchable country-of-origin filter (Jul 2026), and Schedule-4 chiller telemetry.'
  },
  {
    law: 'Karnataka Gig Workers Law & India DPDP (May 2027)',
    penalty: 'Up to ₹250 Cr (DPDP)',
    control: 'Clear worker deduction terms, 14-day deactivation notice & IDRC dispute resolution; DPDP 3-year inactivity erasure (>2 Cr users) and Mumbai/Delhi VPC-SC residency.'
  }
];
