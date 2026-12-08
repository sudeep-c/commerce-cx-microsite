// Verified Commerce CX 3.0 Agentic Canvas (40 Niche Operational Agents + 5 Core-Safe Enablers = 45 Tiles)
export const PERIODIC_AGENTS = [
  {
    "id": "QC01",
    "canonicalId": "AG-QC-01",
    "num": "01",
    "symbol": "Pv",
    "name": "Pack-Proof & Seal Verifier",
    "fullName": "Shared Pack-Station Proof & Tamper-Seal Verifier",
    "segment": "qcom",
    "segmentLabel": "Quick Commerce & Dark Stores",
    "colorClass": "seg-health",
    "personas": [
      "CX",
      "EX",
      "PX"
    ],
    "personaRoles": [
      "Daily Shopper",
      "Dark-Store Manager",
      "Delivery Partner"
    ],
    "lifecycleStages": "Fulfilment · Handover · Post-Order Claims",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Target <15s symmetric missing-item resolution",
    "kpis": [
      "Target <15s claim closure",
      "100% customer-visible proof on denials",
      "Zero rider dock on intact seals"
    ],
    "problem": "Sealed dark-store grocery bags are never checked at the door; missing-item disputes are decided on unseen internal store logs while riders risk pay deductions.",
    "impact": "Captures a lightweight scan, weight, and pack-station clip (~₹1/order floor) tied to the tamper-seal ID—sharing one verifiable proof card across store, rider, and customer.",
    "hitlBranch": "HITL Controlled Write-Back · Automated approval for verified store mis-picks; Support Lead signs denials where weight + pack clip match.",
    "systemsRead": [
      "Dark-Store WMS Scans",
      "Pack-Bench Weight Scale",
      "Tamper-Seal ID & Clip Vault"
    ],
    "systemsWrite": [
      "Customer Claim Proof Card",
      "Rider Intact-Seal Clearance",
      "Refund Trigger API"
    ],
    "startupPrecedents": [
      "Shiptape (₹1/clip)",
      "vAudit (Support Link)",
      "Rabot Pack",
      "Vimaan PackVIEW"
    ],
    "wedgePilot60d": "Attach scan-count + weight + 8-sec pack clip to high-dispute SKUs across 5 dark stores in 1 city for 60 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Dark-Store WMS Scans, Pack-Bench Weight Scale for trigger: Sealed dark-store grocery bags are never checked at the door; missing-item disputes are decided on unseen internal store logs while riders risk pay deductions."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Tamper-Seal ID & Clip Vault against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Captures a lightweight scan, weight, and pack-station clip (~₹1/order floor) tied to the tamper-seal ID—sharing one verifiable proof card across store, rider, and customer. Writes safely to Customer Claim Proof Card, Rider Intact-Seal Clearance, Refund Trigger API."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Controlled Write-Back · Automated approval for verified store mis-picks; Support Lead signs denials where weight + pack clip match. Tracks target: Target <15s claim closure."
      }
    ],
    "bom": [
      "Gemini Enterprise & ADK",
      "Vertex AI Vision",
      "Cloud Storage Signed URLs",
      "WMS MCP",
      "Model Armor"
    ]
  },
  {
    "id": "QC02",
    "canonicalId": "AG-QC-02",
    "num": "02",
    "symbol": "Et",
    "name": "Calibrated ETA Engine",
    "fullName": "Probabilistic Checkout ETA & Queue Promise Engine",
    "segment": "qcom",
    "segmentLabel": "Quick Commerce & Dark Stores",
    "colorClass": "seg-health",
    "personas": [
      "CX",
      "EX"
    ],
    "personaRoles": [
      "Urban Shopper",
      "Quick-Com CX VP"
    ],
    "lifecycleStages": "Promise · Dispatch · Live Tracking",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Target >94% honest checkout ETA reliability",
    "kpis": [
      "Target >94% on-time vs. checkout ETA",
      "−40% repeat delay contacts",
      "Zero rider speed-penalty coupling"
    ],
    "problem": "After '10-minute' slogans dropped in Jan 2026, checkout ETAs remain unaudited—optimizing conversion while late arrivals punish retention far harder than speed rewards it (Mao et al.).",
    "impact": "Outputs calibrated lognormal delivery windows (mu/sigma) grounded in live picker queue depth, monsoon traffic, and RWA gate dwell without per-minute rider penalties.",
    "hitlBranch": "HITL Operational Gate · CX & Ops jointly approve ETA padding bounds during rain or festival peaks.",
    "systemsRead": [
      "Live Picker Queue Telemetry",
      "Google Maps Traffic & Weather",
      "RWA Gate Dwell Averages"
    ],
    "systemsWrite": [
      "Checkout Calibrated ETA API",
      "Proactive Delay Reason Notice"
    ],
    "startupPrecedents": [
      "parcelLab Promise",
      "Fenix Commerce",
      "Swiggy Probabilistic ETA"
    ],
    "wedgePilot60d": "Shadow-calibrate checkout ETAs vs. actual arrival across 10 dense metro dark stores for 60 days and measure repeat orders.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Live Picker Queue Telemetry, Google Maps Traffic & Weather for trigger: After '10-minute' slogans dropped in Jan 2026, checkout ETAs remain unaudited—optimizing conversion while late arrivals punish retention far harder than speed rewards it (Mao et al.)."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks RWA Gate Dwell Averages against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Outputs calibrated lognormal delivery windows (mu/sigma) grounded in live picker queue depth, monsoon traffic, and RWA gate dwell without per-minute rider penalties. Writes safely to Checkout Calibrated ETA API, Proactive Delay Reason Notice."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Operational Gate · CX & Ops jointly approve ETA padding bounds during rain or festival peaks. Tracks target: Target >94% on-time vs. checkout ETA."
      }
    ],
    "bom": [
      "BigQuery ML",
      "Vertex AI Feature Store",
      "Google Maps Routes",
      "Pub/Sub",
      "Cloud Run"
    ]
  },
  {
    "id": "QC03",
    "canonicalId": "AG-QC-03",
    "num": "03",
    "symbol": "Ex",
    "name": "Batch Expiry & FEFO Guard",
    "fullName": "Pre-Cart Batch Expiry & Produce Freshness Guard",
    "segment": "qcom",
    "segmentLabel": "Quick Commerce & Dark Stores",
    "colorClass": "seg-health",
    "personas": [
      "CX",
      "EX"
    ],
    "personaRoles": [
      "Daily Shopper",
      "Dark-Store Manager"
    ],
    "lifecycleStages": "Discovery · Fulfilment · Quality",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "100% pre-cart batch expiry display",
    "kpis": [
      "100% pre-cart batch date visibility",
      "Zero FSSAI <30% / 45-day violations",
      "Target −55% short-life & weight complaints"
    ],
    "problem": "48% of surveyed online grocery shoppers cannot find expiry dates before ordering; short-life bread/dairy arrive with 1–2 days left and produce draws underweight complaints.",
    "impact": "Surfaces real dark-store FEFO batch expiry windows on item cards, locks sub-threshold stock automatically, and logs digital produce scale weight onto the bag manifest.",
    "hitlBranch": "HITL Store Override · Store Manager must approve markdown clearance or non-sellable segregation of near-expiry batches.",
    "systemsRead": [
      "WMS Batch/Lot Expiry Ledger",
      "Intake Vision Quality Grades",
      "Digital Produce Scale Feed"
    ],
    "systemsWrite": [
      "App Pre-Cart Expiry Badge",
      "Auto-Lock Sub-FSSAI SKUs",
      "Bag Net-Weight Receipt"
    ],
    "startupPrecedents": [
      "Intello Labs",
      "Slinai FEFO Analytics",
      "FirstClub Quality Standards",
      "Fabric Fresh"
    ],
    "wedgePilot60d": "Enable live batch-expiry display and FSSAI 30%/45-day auto-lock on dairy, bread, and staples across 10 stores.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors WMS Batch/Lot Expiry Ledger, Intake Vision Quality Grades for trigger: 48% of surveyed online grocery shoppers cannot find expiry dates before ordering; short-life bread/dairy arrive with 1–2 days left and produce draws underweight complaints."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Digital Produce Scale Feed against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Surfaces real dark-store FEFO batch expiry windows on item cards, locks sub-threshold stock automatically, and logs digital produce scale weight onto the bag manifest. Writes safely to App Pre-Cart Expiry Badge, Auto-Lock Sub-FSSAI SKUs, Bag Net-Weight Receipt."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Store Override · Store Manager must approve markdown clearance or non-sellable segregation of near-expiry batches. Tracks target: 100% pre-cart batch date visibility."
      }
    ],
    "bom": [
      "Vertex AI Vision",
      "Cloud Spanner Inventory",
      "Pub/Sub WMS Sync",
      "Gemini Grounding"
    ]
  },
  {
    "id": "QC04",
    "canonicalId": "AG-QC-04",
    "num": "04",
    "symbol": "Rs",
    "name": "Rider Deduction Shield",
    "fullName": "Rider Intact-Seal Liability Shield & IDRC Copilot",
    "segment": "qcom",
    "segmentLabel": "Quick Commerce & Dark Stores",
    "colorClass": "seg-health",
    "personas": [
      "PX",
      "EX"
    ],
    "personaRoles": [
      "Delivery Partner",
      "Last-Mile Ops Lead"
    ],
    "lifecycleStages": "Handover · Post-Order · Worker Grievance",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Zero rider deductions on intact seals",
    "kpis": [
      "Zero deductions when seal intact",
      "100% Karnataka 14-day notice & IDRC SLA",
      "Vernacular per-order pay clarity"
    ],
    "problem": "Missing-item claims on sealed bags can land as pay deductions on riders who could not inspect contents—sparking doorstep confrontations, strikes, and Karnataka Gig Act exposure.",
    "impact": "Checks tamper-seal status and store pack logs before any worker deduction, delivers clear Hindi/regional payout statements, and routes appeals within Karnataka’s 14-day statutory window.",
    "hitlBranch": "Mandatory HITL Due Process · Named Ops Reviewer signs any deactivation or deduction after 14-day written notice (except bodily harm/fraud).",
    "systemsRead": [
      "Store Pack & Seal Records",
      "Rider Payout & Incentive Ledger",
      "Karnataka Gig Act Rulebook"
    ],
    "systemsWrite": [
      "Intact-Seal Rider Exemption",
      "Vernacular Statement & IDRC Ticket"
    ],
    "startupPrecedents": [
      "Gridwise / Solo (US Worker Ledger)",
      "BetterPlace",
      "KarmaLife",
      "Swiggy Guru (Partner Copilot)"
    ],
    "wedgePilot60d": "Launch read-only per-order deduction statements and intact-seal exemption checks for riders in 1 Bengaluru cluster.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Store Pack & Seal Records, Rider Payout & Incentive Ledger for trigger: Missing-item claims on sealed bags can land as pay deductions on riders who could not inspect contents—sparking doorstep confrontations, strikes, and Karnataka Gig Act exposure."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Karnataka Gig Act Rulebook against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Checks tamper-seal status and store pack logs before any worker deduction, delivers clear Hindi/regional payout statements, and routes appeals within Karnataka’s 14-day statutory window. Writes safely to Intact-Seal Rider Exemption, Vernacular Statement & IDRC Ticket."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "Mandatory HITL Due Process · Named Ops Reviewer signs any deactivation or deduction after 14-day written notice (except bodily harm/fraud). Tracks target: Zero deductions when seal intact."
      }
    ],
    "bom": [
      "ADK Worker Copilot",
      "Chirp 3 Vernacular",
      "Cloud Spanner Ledger",
      "Cloud Audit Logs",
      "Model Armor"
    ]
  },
  {
    "id": "QC05",
    "canonicalId": "AG-QC-05",
    "num": "05",
    "symbol": "Df",
    "name": "Photo Forensics & Refund",
    "fullName": "AI-Altered Damage Photo Forensics & Fair Refund Agent",
    "segment": "qcom",
    "segmentLabel": "Quick Commerce & Dark Stores",
    "colorClass": "seg-health",
    "personas": [
      "CX",
      "EX"
    ],
    "personaRoles": [
      "Support Ops Lead",
      "Daily Shopper"
    ],
    "lifecycleStages": "Post-Order Failure · Support",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Target −65% synthetic damage-photo leakage",
    "kpis": [
      "Target −65% fake-photo refund leakage",
      "<30s instant source refund for trusted claims",
      "Zero silent permanent account bans"
    ],
    "problem": "Fraudsters use AI image generators to fake cracked eggs or ruined cakes for ₹200–₹2,000+ auto-refunds, while blunt auto-denials punish honest customers.",
    "impact": "Screens claim photos for synthetic artifacts, EXIF anomalies, and cross-order duplicates—fast-tracking genuine claims to original UPI source and routing borderline cases to HITL.",
    "hitlBranch": "HITL Confidence Gate · Photos scoring 70–90% synthetic risk pause for human review; customer receives clear appeal option.",
    "systemsRead": [
      "Customer Claim Photo Upload",
      "Cross-Order Perceptual Hash DB",
      "Order Pack & History Graph"
    ],
    "systemsWrite": [
      "Instant Source Refund API",
      "HITL Forensics Queue",
      "Transparent Appeal Card"
    ],
    "startupPrecedents": [
      "Claimlane",
      "Riskified",
      "ToothPic",
      "Zepto Multimodal Support"
    ],
    "wedgePilot60d": "Run shadow image-forensics scoring on 30 days of grocery damage claims to benchmark false-positive vs. fraud catch rate.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Customer Claim Photo Upload, Cross-Order Perceptual Hash DB for trigger: Fraudsters use AI image generators to fake cracked eggs or ruined cakes for ₹200–₹2,000+ auto-refunds, while blunt auto-denials punish honest customers."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Order Pack & History Graph against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Screens claim photos for synthetic artifacts, EXIF anomalies, and cross-order duplicates—fast-tracking genuine claims to original UPI source and routing borderline cases to HITL. Writes safely to Instant Source Refund API, HITL Forensics Queue, Transparent Appeal Card."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Confidence Gate · Photos scoring 70–90% synthetic risk pause for human review; customer receives clear appeal option. Tracks target: Target −65% fake-photo refund leakage."
      }
    ],
    "bom": [
      "Vertex AI Vision Forensics",
      "Model Armor",
      "Cloud Spanner Trust Graph",
      "Deterministic Payout Engine"
    ]
  },
  {
    "id": "QC06",
    "canonicalId": "AG-QC-06",
    "num": "06",
    "symbol": "Fb",
    "name": "Dynamic Fee Clarity Guard",
    "fullName": "All-In Checkout Fee Clarity & Cart Transparency Guard",
    "segment": "qcom",
    "segmentLabel": "Quick Commerce & Dark Stores",
    "colorClass": "seg-health",
    "personas": [
      "CX",
      "EX"
    ],
    "personaRoles": [
      "Value Shopper",
      "Checkout Product Manager"
    ],
    "lifecycleStages": "Cart · Checkout · Pricing",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Zero late-revealed checkout fees",
    "kpis": [
      "Target −80% unexpected-fee complaints",
      "Zero pre-ticked pass/donation defaults",
      "Tracks first-shown vs. final bill gap"
    ],
    "problem": "60% of quick-commerce users in Oct 2026 reported frequent unexpected charges (handling, small-cart, surge, rain), driving CCPA penalties and consumer-commission awards.",
    "impact": "Computes and displays all applicable delivery, handling, and threshold rules early in the basket—blocking pre-selected passes and measuring price-display drift continuously.",
    "hitlBranch": "HITL Release Gate · Legal & Product sign off on any new fee structure only after automated dark-pattern test passes.",
    "systemsRead": [
      "Cart & Pincode Fee Rules",
      "Membership Waiver Matrix",
      "CCPA 13 Dark-Pattern Rules"
    ],
    "systemsWrite": [
      "Upfront Landed-Bill Component",
      "CI/CD Dark-Pattern Audit Log"
    ],
    "startupPrecedents": [
      "darkpattern.in",
      "Invield",
      "Comparify"
    ],
    "wedgePilot60d": "Instrument first-shown vs. final payable price gap across all metro checkouts and eliminate late-stage fee reveals.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Cart & Pincode Fee Rules, Membership Waiver Matrix for trigger: 60% of quick-commerce users in Oct 2026 reported frequent unexpected charges (handling, small-cart, surge, rain), driving CCPA penalties and consumer-commission awards."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks CCPA 13 Dark-Pattern Rules against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Computes and displays all applicable delivery, handling, and threshold rules early in the basket—blocking pre-selected passes and measuring price-display drift continuously. Writes safely to Upfront Landed-Bill Component, CI/CD Dark-Pattern Audit Log."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Release Gate · Legal & Product sign off on any new fee structure only after automated dark-pattern test passes. Tracks target: Target −80% unexpected-fee complaints."
      }
    ],
    "bom": [
      "BigQuery Telemetry",
      "Deterministic Fee Engine",
      "A2UI Components",
      "Model Armor"
    ]
  },
  {
    "id": "QC07",
    "canonicalId": "AG-QC-07",
    "num": "07",
    "symbol": "Pk",
    "name": "120-Sec Pick-Pack Guard",
    "fullName": "Pre-Seal Dark-Store Pick-Pack Error Preventer",
    "segment": "qcom",
    "segmentLabel": "Quick Commerce & Dark Stores",
    "colorClass": "seg-health",
    "personas": [
      "EX"
    ],
    "personaRoles": [
      "Dark-Store Manager",
      "Store Pickers"
    ],
    "lifecycleStages": "Fulfilment · Dark-Store Packing",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H2",
    "horizonKey": "H2",
    "lever": "Target −60% dark-store mis-pick rate",
    "kpis": [
      "Target −60% missing/wrong-item bags",
      "<2s pre-seal bench alert",
      "Protects new pickers amid 15–30% churn"
    ],
    "problem": "Franchise dark-store standards expecting 90% of orders packed in 120 seconds plus high monthly staff turnover create a direct clash between speed and bag accuracy.",
    "impact": "Runs edge camera and smart-scale checks at the packing counter before sealing, nudging pickers gently in <2 seconds when an SKU is missed or swapped.",
    "hitlBranch": "HITL Bench Assist · Picker confirms or corrects alerted item before printing tamper-seal barcode.",
    "systemsRead": [
      "Order Pick List",
      "Overhead Bench Camera Stream",
      "SKU Expected-Weight Catalog"
    ],
    "systemsWrite": [
      "Pack-Bench Visual Alert",
      "Verified Bag Manifest"
    ],
    "startupPrecedents": [
      "Vimaan PackVIEW",
      "Agot AI",
      "Slinai",
      "Unicommerce UniCapture"
    ],
    "wedgePilot60d": "Deploy 1 overhead webcam + scale verification bench inside 2 high-volume dark stores to measure mis-pick drop.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Order Pick List, Overhead Bench Camera Stream for trigger: Franchise dark-store standards expecting 90% of orders packed in 120 seconds plus high monthly staff turnover create a direct clash between speed and bag accuracy."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks SKU Expected-Weight Catalog against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Runs edge camera and smart-scale checks at the packing counter before sealing, nudging pickers gently in <2 seconds when an SKU is missed or swapped. Writes safely to Pack-Bench Visual Alert, Verified Bag Manifest."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Bench Assist · Picker confirms or corrects alerted item before printing tamper-seal barcode. Tracks target: Target −60% missing/wrong-item bags."
      }
    ],
    "bom": [
      "Vertex AI Vision Edge",
      "GDC Connected Edge",
      "WMS MCP",
      "Cloud Run"
    ]
  },
  {
    "id": "QC08",
    "canonicalId": "AG-QC-08",
    "num": "08",
    "symbol": "Dr",
    "name": "Cold-Chain & Hygiene Guard",
    "fullName": "Dark-Store Cold-Chain, Segregation & FDA Sentinel",
    "segment": "qcom",
    "segmentLabel": "Quick Commerce & Dark Stores",
    "colorClass": "seg-health",
    "personas": [
      "EX",
      "CXO"
    ],
    "personaRoles": [
      "Supply Chain SVP",
      "Dark-Store Manager"
    ],
    "lifecycleStages": "Dark-Store Ops · Compliance",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Zero FDA store licence suspensions",
    "kpis": [
      "100% Schedule-4 chiller compliance",
      "Auto-alert on expired-bin mixing",
      "Continuous FSSAI audit readiness"
    ],
    "problem": "State FDA raids suspended dark-store licences across Mumbai, Pune, Thane, and Bengaluru over chiller faults, floor-stacked food, and expired stock mixed with saleable goods.",
    "impact": "Fuses chiller IoT sensors with existing CCTV analytics to flag temperature excursions, floor stacking, and segregated-bin breaches before inspectors or customers find them.",
    "hitlBranch": "HITL Ops Gate · Store Manager logs photo-verified corrective action within 30 minutes; Area Manager escalated on repeat breach.",
    "systemsRead": [
      "Chiller/Freezer IoT Sensors",
      "Dark-Store CCTV Feed",
      "FSSAI Schedule-4 Checklist"
    ],
    "systemsWrite": [
      "Live Store Remediation Alert",
      "Immutable FSSAI Compliance Log"
    ],
    "startupPrecedents": [
      "TagBox",
      "GND Solutions",
      "Slinai",
      "Kirana AI (YC X25)"
    ],
    "wedgePilot60d": "Connect freezer sensors + CCTV segregation alerts across 10 dark stores in Maharashtra and Karnataka.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Chiller/Freezer IoT Sensors, Dark-Store CCTV Feed for trigger: State FDA raids suspended dark-store licences across Mumbai, Pune, Thane, and Bengaluru over chiller faults, floor-stacked food, and expired stock mixed with saleable goods."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks FSSAI Schedule-4 Checklist against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Fuses chiller IoT sensors with existing CCTV analytics to flag temperature excursions, floor stacking, and segregated-bin breaches before inspectors or customers find them. Writes safely to Live Store Remediation Alert, Immutable FSSAI Compliance Log."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Ops Gate · Store Manager logs photo-verified corrective action within 30 minutes; Area Manager escalated on repeat breach. Tracks target: 100% Schedule-4 chiller compliance."
      }
    ],
    "bom": [
      "Pub/Sub IoT Stream",
      "Vertex AI Vision",
      "BigQuery Compliance Lake",
      "Cloud Run"
    ]
  },
  {
    "id": "MK01",
    "canonicalId": "AG-MK-01",
    "num": "09",
    "symbol": "Cd",
    "name": "COD Refusal Verifier",
    "fullName": "Pre-Dispatch COD Risk Triage & Vernacular Verifier",
    "segment": "marketplace",
    "segmentLabel": "Value E-Commerce & COD",
    "colorClass": "seg-auto",
    "personas": [
      "CX",
      "EX",
      "PX"
    ],
    "personaRoles": [
      "Tier-3 Shopper",
      "Trust & Risk Lead",
      "Marketplace Seller"
    ],
    "lifecycleStages": "Checkout · Pre-Dispatch · RTO",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Target −25–35% COD undelivered RTO",
    "kpis": [
      "Target 75.85% → 88%+ COD success",
      "Zero silent unexplained COD blocks",
      "Lower two-way seller freight bleed"
    ],
    "problem": "Meesho’s RHP shows 72.00% COD orders with 75.85% success vs. 96.39% prepaid (~187M undelivered COD shipments in H1 FY26), draining logistics margin and seller profits.",
    "impact": "Scores COD orders pre-manifest and sends calm vernacular WhatsApp/voice confirmations or small prepaid cashback nudges—reserving hard COD caps only for verified abuse.",
    "hitlBranch": "HITL Policy Boundary · Risk Ops sets risk-tier action thresholds; shoppers always see a clear reason when part-payment is requested.",
    "systemsRead": [
      "Order & Address Risk Features",
      "Past Delivery & Refusal History",
      "Seller Dispatch SLA"
    ],
    "systemsWrite": [
      "WhatsApp / Voice Confirmation",
      "Prepaid UPI Nudge Link",
      "Manifest Hold / Release"
    ],
    "startupPrecedents": [
      "GoKwik",
      "Shiprocket Checkout",
      "Razorpay Magic Checkout",
      "Delhivery RTO Predictor",
      "Pragma"
    ],
    "wedgePilot60d": "Run pre-dispatch vernacular WhatsApp + voice verification on top-decile RTO risk COD orders across 2 states for 60 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Order & Address Risk Features, Past Delivery & Refusal History for trigger: Meesho’s RHP shows 72.00% COD orders with 75.85% success vs. 96.39% prepaid (~187M undelivered COD shipments in H1 FY26), draining logistics margin and seller profits."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Seller Dispatch SLA against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Scores COD orders pre-manifest and sends calm vernacular WhatsApp/voice confirmations or small prepaid cashback nudges—reserving hard COD caps only for verified abuse. Writes safely to WhatsApp / Voice Confirmation, Prepaid UPI Nudge Link, Manifest Hold / Release."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Policy Boundary · Risk Ops sets risk-tier action thresholds; shoppers always see a clear reason when part-payment is requested. Tracks target: Target 75.85% → 88%+ COD success."
      }
    ],
    "bom": [
      "Vertex AI Risk Scoring",
      "Gemini Live / WhatsApp MCP",
      "BigQuery ML",
      "Cloud Run"
    ]
  },
  {
    "id": "MK02",
    "canonicalId": "AG-MK-02",
    "num": "10",
    "symbol": "Pd",
    "name": "Price-Drop Protection Agent",
    "fullName": "Post-Order Price-Drop Intercepter for COD Refusals",
    "segment": "marketplace",
    "segmentLabel": "Value E-Commerce & COD",
    "colorClass": "seg-auto",
    "personas": [
      "CX",
      "CXO",
      "PX"
    ],
    "personaRoles": [
      "Festival Buyer",
      "Marketplace CBO",
      "Seller"
    ],
    "lifecycleStages": "Post-Order · In-Transit · Doorstep",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Stops sale-driven COD doorstep refusals",
    "kpis": [
      "Cuts price-drop COD refusals",
      "Lifts prepaid conversion during sales",
      "Preserves seller dispatch freight"
    ],
    "problem": "Bandi et al. (HBS, 2M+ Indian transactions) found shoppers anticipating price drops strategically pick COD—a lower-cost cancellation option—and refuse parcels when prices fall.",
    "impact": "Watches live SKU prices between order placement and delivery; if the price drops, automatically offers instant price-difference credit or adjusted COD payable so the buyer keeps the order.",
    "hitlBranch": "HITL Campaign Cap · Category Manager sets automated price-match guardrails during major festive sales.",
    "systemsRead": [
      "Active In-Transit Orders",
      "Live Catalogue & Promo Prices",
      "Seller Margin / Promo Pool"
    ],
    "systemsWrite": [
      "Proactive Price-Drop Credit",
      "Updated COD Payable Notice"
    ],
    "startupPrecedents": [
      "Bandi et al. HBS Mechanism",
      "BuyHatke / Price History (Consumer)",
      "Boom AI (YC F25)"
    ],
    "wedgePilot60d": "Pilot automated post-order price-drop protection on top 500 high-velocity festive SKUs and measure COD refusal delta.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Active In-Transit Orders, Live Catalogue & Promo Prices for trigger: Bandi et al. (HBS, 2M+ Indian transactions) found shoppers anticipating price drops strategically pick COD—a lower-cost cancellation option—and refuse parcels when prices fall."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Seller Margin / Promo Pool against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Watches live SKU prices between order placement and delivery; if the price drops, automatically offers instant price-difference credit or adjusted COD payable so the buyer keeps the order. Writes safely to Proactive Price-Drop Credit, Updated COD Payable Notice."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Campaign Cap · Category Manager sets automated price-match guardrails during major festive sales. Tracks target: Cuts price-drop COD refusals."
      }
    ],
    "bom": [
      "Pub/Sub Price Events",
      "BigQuery Real-Time Join",
      "Deterministic Promo Solver",
      "WhatsApp MCP"
    ]
  },
  {
    "id": "MK03",
    "canonicalId": "AG-MK-03",
    "num": "11",
    "symbol": "Ad",
    "name": "Geo-LLM & DIGIPIN Resolver",
    "fullName": "State-Level Indian Address & Service-Gate Resolver",
    "segment": "marketplace",
    "segmentLabel": "Value E-Commerce & COD",
    "colorClass": "seg-auto",
    "personas": [
      "CX",
      "EX",
      "PX"
    ],
    "personaRoles": [
      "Tier-3 Shopper",
      "Logistics VP",
      "Courier Partner"
    ],
    "lifecycleStages": "Checkout · Sortation · Last Mile",
    "marketFocus": "India Focus",
    "autonomy": "L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Target >50% cut in last-mile misroutes",
    "kpis": [
      "Target >50% fewer hub misroutes",
      "Resolves pin-vs-text mismatches",
      "Maps exact apartment/village drop points"
    ],
    "problem": "Median Indian PIN codes cover ~90 sq km and ~30% of user-entered PINs are wrong; unstructured landmark addresses drive failed deliveries and high-rise gate confusion.",
    "impact": "Parses free-text regional addresses into H3/DIGIPIN coordinates trained on verified delivery GPS ground truth, checking map-pin vs. typed-text agreement at checkout.",
    "hitlBranch": "HITL Low-Confidence Prompt · When pin and typed landmark diverge >500m, asks shopper 1 quick WhatsApp/app confirmation pre-dispatch.",
    "systemsRead": [
      "Checkout Free-Text Address",
      "Historical Successful-Drop GPS",
      "India Post DIGIPIN & Maps"
    ],
    "systemsWrite": [
      "Validated H3 / DIGIPIN Hub Sort",
      "Service-Gate Courier Pin"
    ],
    "startupPrecedents": [
      "Meesho GeoIndia",
      "Delhivery AddFix / GeoNaksha",
      "DIGIPIN",
      "truemetrics (YC S23)",
      "Latlong"
    ],
    "wedgePilot60d": "Benchmark Geo-LLM + DIGIPIN correction on 100K Tier-2/3 addresses against baseline geocoder and track first-attempt success.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Checkout Free-Text Address, Historical Successful-Drop GPS for trigger: Median Indian PIN codes cover ~90 sq km and ~30% of user-entered PINs are wrong; unstructured landmark addresses drive failed deliveries and high-rise gate confusion."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks India Post DIGIPIN & Maps against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Parses free-text regional addresses into H3/DIGIPIN coordinates trained on verified delivery GPS ground truth, checking map-pin vs. typed-text agreement at checkout. Writes safely to Validated H3 / DIGIPIN Hub Sort, Service-Gate Courier Pin."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Low-Confidence Prompt · When pin and typed landmark diverge >500m, asks shopper 1 quick WhatsApp/app confirmation pre-dispatch. Tracks target: Target >50% fewer hub misroutes."
      }
    ],
    "bom": [
      "Vertex AI Fine-Tuned LLM",
      "Google Maps Platform",
      "DIGIPIN API",
      "BigQuery GIS"
    ]
  },
  {
    "id": "MK04",
    "canonicalId": "AG-MK-04",
    "num": "12",
    "symbol": "Vn",
    "name": "Vernacular Voice Concierge",
    "fullName": "Pre-Purchase Regional Voice Shopping & Fit Assistant",
    "segment": "marketplace",
    "segmentLabel": "Value E-Commerce & COD",
    "colorClass": "seg-auto",
    "personas": [
      "CX",
      "CXO"
    ],
    "personaRoles": [
      "Tier-3 First-Time Buyer",
      "Marketplace CBO"
    ],
    "lifecycleStages": "Discovery · Search · Pre-Checkout",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Higher Tier-3 conversion · fewer returns",
    "kpis": [
      "11+ Indian languages + Hinglish",
      "Clarifies size/fabric pre-checkout",
      "Cuts avoidable wrong-expectation returns"
    ],
    "problem": "First-time online buyers outside top-8 cities struggle with English text filters and regional terms ('kothimbir', 'paal'), leading to zero-result searches or mismatched orders.",
    "impact": "Lets shoppers speak naturally in Hindi, Tamil, Telugu, Marathi, or Bengali to compare quality, check sizing, and understand return rules before tapping Buy.",
    "hitlBranch": "HITL Guardrail · Deterministic catalogue attributes ground every fabric, size, and return-rule answer—no hallucinated specs.",
    "systemsRead": [
      "Multilingual Product Catalogue",
      "Verified Review Summaries",
      "Return-Rule Metadata"
    ],
    "systemsWrite": [
      "Spoken Product Comparison",
      "Pre-Checkout Voice Cart"
    ],
    "startupPrecedents": [
      "Meesho Vaani",
      "Sarvam AI",
      "Uplift AI (YC S25)",
      "Dukesell (YC W22)",
      "Zepto Llama-3 Search"
    ],
    "wedgePilot60d": "Deploy vernacular voice Q&A on top apparel & home categories in 2 Hindi-belt states and measure return-rate delta vs. text.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Multilingual Product Catalogue, Verified Review Summaries for trigger: First-time online buyers outside top-8 cities struggle with English text filters and regional terms ('kothimbir', 'paal'), leading to zero-result searches or mismatched orders."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Return-Rule Metadata against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Lets shoppers speak naturally in Hindi, Tamil, Telugu, Marathi, or Bengali to compare quality, check sizing, and understand return rules before tapping Buy. Writes safely to Spoken Product Comparison, Pre-Checkout Voice Cart."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Guardrail · Deterministic catalogue attributes ground every fabric, size, and return-rule answer—no hallucinated specs. Tracks target: 11+ Indian languages + Hinglish."
      }
    ],
    "bom": [
      "Gemini Live API",
      "Chirp 3 Vernacular",
      "Vertex AI Search",
      "Cloud Run"
    ]
  },
  {
    "id": "MK05",
    "canonicalId": "AG-MK-05",
    "num": "13",
    "symbol": "Vr",
    "name": "Outcome Voice Resolution",
    "fullName": "Outcome-Verified Vernacular Post-Order Voice Agent",
    "segment": "marketplace",
    "segmentLabel": "Value E-Commerce & COD",
    "colorClass": "seg-auto",
    "personas": [
      "CX",
      "EX"
    ],
    "personaRoles": [
      "Tier-3 Shopper",
      "Vernacular Support Manager"
    ],
    "lifecycleStages": "Post-Order Support · Refunds",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Measures zero-reopen & bank-credit FCR",
    "kpis": [
      "Zero-reopen 7-day FCR tracked",
      "100% linked to UPI/bank payout",
      "Seamless warm transfer on anger"
    ],
    "problem": "Voice bots handle 60,000+ daily calls at 75% lower cost, yet undefined 'resolution' counts callers who hang up frustrated without ever receiving their refund.",
    "impact": "Handles post-order Hindi/regional calls end to end—triggering real courier re-attempts or source/COD payout links and scoring resolution only once money lands with zero 7-day reopen.",
    "hitlBranch": "HITL Escalation Cap · Transfers immediately with structured context after 2 failed turns or detected caller distress.",
    "systemsRead": [
      "OMS Order & Courier State",
      "Deterministic Refund Eligibility",
      "Payment Gateway RRN Feed"
    ],
    "systemsWrite": [
      "Pickup / Re-Attempt Action",
      "UPI Payout Link",
      "Outcome-Verified Ticket Close"
    ],
    "startupPrecedents": [
      "Bolna AI (YC F25)",
      "Ringg AI",
      "Sarvam Voice",
      "Zendesk Verification Window",
      "Meesho Voice Bot"
    ],
    "wedgePilot60d": "Re-instrument 1 post-order voice queue on 7-day zero-reopen + RRN settlement instead of raw hang-up containment.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors OMS Order & Courier State, Deterministic Refund Eligibility for trigger: Voice bots handle 60,000+ daily calls at 75% lower cost, yet undefined 'resolution' counts callers who hang up frustrated without ever receiving their refund."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Payment Gateway RRN Feed against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Handles post-order Hindi/regional calls end to end—triggering real courier re-attempts or source/COD payout links and scoring resolution only once money lands with zero 7-day reopen. Writes safely to Pickup / Re-Attempt Action, UPI Payout Link, Outcome-Verified Ticket Close."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Escalation Cap · Transfers immediately with structured context after 2 failed turns or detected caller distress. Tracks target: Zero-reopen 7-day FCR tracked."
      }
    ],
    "bom": [
      "Gemini Live Voice",
      "Chirp 3",
      "ADK Support Agent",
      "Spanner Order Ledger",
      "Model Armor"
    ]
  },
  {
    "id": "MK06",
    "canonicalId": "AG-MK-06",
    "num": "14",
    "symbol": "Sr",
    "name": "Seller Return Arbitrator",
    "fullName": "Multimodal Seller Wrong-Return & SPF Claim Agent",
    "segment": "marketplace",
    "segmentLabel": "Value E-Commerce & COD",
    "colorClass": "seg-auto",
    "personas": [
      "PX",
      "EX"
    ],
    "personaRoles": [
      "Marketplace Seller",
      "Trust & Safety VP"
    ],
    "lifecycleStages": "Reverse Logistics · Seller Disputes",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Hours-fast fair seller claim settlement",
    "kpis": [
      "Target <4h SPF dispute turnaround",
      "Matches dispatch clip vs. return photo",
      "Cuts manual Supplier Panel tickets"
    ],
    "problem": "Under zero-commission models, sellers absorb return freight and fight swapped or damaged returns through slow 7-day Seller Protection Fund tickets.",
    "impact": "Compares seller dispatch videos and return-unboxing photos against catalogue imagery using Vertex Multimodal, auto-settling valid claims and exposing repeat swap patterns.",
    "hitlBranch": "HITL High-Value Gate · Claims above category threshold or contradictory visual confidence route to human Trust analyst.",
    "systemsRead": [
      "Seller Dispatch Video / Photo",
      "Return Unboxing Evidence",
      "Catalogue Reference Images"
    ],
    "systemsWrite": [
      "Automated SPF Reimbursement",
      "Courier / Buyer Fault Tag"
    ],
    "startupPrecedents": [
      "Meesho AI Validation",
      "eVanik Auto-Claim",
      "TrackVid",
      "WareIQ Returns QC"
    ],
    "wedgePilot60d": "Pilot multimodal dispatch-vs-return adjudication on 1 apparel seller cohort and measure settlement TAT and reversal rate.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Seller Dispatch Video / Photo, Return Unboxing Evidence for trigger: Under zero-commission models, sellers absorb return freight and fight swapped or damaged returns through slow 7-day Seller Protection Fund tickets."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Catalogue Reference Images against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Compares seller dispatch videos and return-unboxing photos against catalogue imagery using Vertex Multimodal, auto-settling valid claims and exposing repeat swap patterns. Writes safely to Automated SPF Reimbursement, Courier / Buyer Fault Tag."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL High-Value Gate · Claims above category threshold or contradictory visual confidence route to human Trust analyst. Tracks target: Target <4h SPF dispute turnaround."
      }
    ],
    "bom": [
      "Vertex AI Multimodal",
      "Document AI",
      "BigQuery Fraud Graph",
      "Seller Panel MCP"
    ]
  },
  {
    "id": "MK07",
    "canonicalId": "AG-MK-07",
    "num": "15",
    "symbol": "Qd",
    "name": "Quality-Detractor Guard",
    "fullName": "Net Quality Detractor & Defect-Batch Feed Guard",
    "segment": "marketplace",
    "segmentLabel": "Value E-Commerce & COD",
    "colorClass": "seg-auto",
    "personas": [
      "CX",
      "EX",
      "PX"
    ],
    "personaRoles": [
      "Marketplace CBO",
      "Marketplace Seller"
    ],
    "lifecycleStages": "Discovery · Ranking · Catalogue QA",
    "marketFocus": "India Focus",
    "autonomy": "L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Suppresses defective SKUs before returns spike",
    "kpis": [
      "Forecasts 1–2 star defect share",
      "Fallback to seller category history",
      "Coaches sellers in local language"
    ],
    "problem": "Average star ratings hide rising 1- and 2-star defect clusters on cheap listings, driving waves of predictable returns and support contacts.",
    "impact": "Forecasts Net Quality Detractor ratios per SKU (falling back to seller category priors for new listings), adjusts feed ranking, and coaches sellers in regional languages on exact defect causes.",
    "hitlBranch": "HITL Seller Appeal · Sellers submitting corrective batch proof can request rapid ranking reinstatement.",
    "systemsRead": [
      "1–2 Star Rating & Return Stream",
      "Support Defect Reason Codes",
      "Seller Historical Category Prior"
    ],
    "systemsWrite": [
      "Feed Ranking Quality Weight",
      "Vernacular Seller Coaching Alert"
    ],
    "startupPrecedents": [
      "Meesho Net Quality Detractor",
      "BigQuery ML Ranking"
    ],
    "wedgePilot60d": "Join post-order support defect reasons into SKU detractor forecasting across 3 high-return categories.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors 1–2 Star Rating & Return Stream, Support Defect Reason Codes for trigger: Average star ratings hide rising 1- and 2-star defect clusters on cheap listings, driving waves of predictable returns and support contacts."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Seller Historical Category Prior against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Forecasts Net Quality Detractor ratios per SKU (falling back to seller category priors for new listings), adjusts feed ranking, and coaches sellers in regional languages on exact defect causes. Writes safely to Feed Ranking Quality Weight, Vernacular Seller Coaching Alert."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Seller Appeal · Sellers submitting corrective batch proof can request rapid ranking reinstatement. Tracks target: Forecasts 1–2 star defect share."
      }
    ],
    "bom": [
      "BigQuery ML",
      "Vertex AI Feature Store",
      "Gemini Coaching Summaries",
      "Catalogue API"
    ]
  },
  {
    "id": "MK08",
    "canonicalId": "AG-MK-08",
    "num": "16",
    "symbol": "Cf",
    "name": "Counterfeit & Ring Sentinel",
    "fullName": "Collusive Seller-Buyer Ring & Counterfeit Graph",
    "segment": "marketplace",
    "segmentLabel": "Value E-Commerce & COD",
    "colorClass": "seg-auto",
    "personas": [
      "EX",
      "CXO"
    ],
    "personaRoles": [
      "Trust & Safety VP",
      "Marketplace CBO"
    ],
    "lifecycleStages": "Onboarding · Listing · Post-Order Fraud",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Halts organized multi-crore refund rings",
    "kpis": [
      "Links seller + fake-buyer edges",
      "Blocks counterfeit & misspelt brands",
      "Protects honest buyers from blanket bans"
    ],
    "problem": "Organized rings (e.g., ₹5.5 Cr Meesho seller + fake-buyer scheme) and ~20% surveyed counterfeit exposure drain trust and distort marketplace economics.",
    "impact": "Builds a real-time Spanner/BigQuery entity graph across devices, bank accounts, addresses, and brand-misspelling embeddings to freeze rings before mass payouts.",
    "hitlBranch": "HITL Enforcement Gate · Trust Investigator approves permanent seller/account bans and police-ready evidence exports.",
    "systemsRead": [
      "Device & Network Fingerprints",
      "Seller-Buyer Transaction Graph",
      "Brand IP & Packaging Signatures"
    ],
    "systemsWrite": [
      "Pre-Payout Ring Freeze",
      "Counterfeit Delist & Legal Pack"
    ],
    "startupPrecedents": [
      "Meesho Project Suraksha",
      "Bureau",
      "SHIELD",
      "Incognia",
      "Acviss",
      "MarqVision (YC S21)"
    ],
    "wedgePilot60d": "Run shadow entity-graph detection over 90 days of high-refund sellers and buyers to quantify undetected ring clusters.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Device & Network Fingerprints, Seller-Buyer Transaction Graph for trigger: Organized rings (e.g., ₹5.5 Cr Meesho seller + fake-buyer scheme) and ~20% surveyed counterfeit exposure drain trust and distort marketplace economics."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Brand IP & Packaging Signatures against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Builds a real-time Spanner/BigQuery entity graph across devices, bank accounts, addresses, and brand-misspelling embeddings to freeze rings before mass payouts. Writes safely to Pre-Payout Ring Freeze, Counterfeit Delist & Legal Pack."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Enforcement Gate · Trust Investigator approves permanent seller/account bans and police-ready evidence exports. Tracks target: Links seller + fake-buyer edges."
      }
    ],
    "bom": [
      "Cloud Spanner Graph",
      "BigQuery Fraud ML",
      "Vertex AI Embeddings",
      "Model Armor"
    ]
  },
  {
    "id": "FA01",
    "canonicalId": "AG-FA-01",
    "num": "17",
    "symbol": "Rc",
    "name": "Visible Two-Price Engine",
    "fullName": "Visible Two-Price & Insured Return Choice Engine",
    "segment": "fashion",
    "segmentLabel": "Fashion, Beauty & High-Return",
    "colorClass": "seg-embedded",
    "personas": [
      "CX",
      "CXO",
      "PX"
    ],
    "personaRoles": [
      "Returns Officer",
      "Fashion Shopper",
      "Seller"
    ],
    "lifecycleStages": "Cart · Checkout · Returns Policy",
    "marketFocus": "Global + India",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "27% voluntary non-returnable opt-in benchmark",
    "kpis": [
      "Replaces hidden penalties with choice",
      "Supports 2-price or insured return add-on",
      "Preserves trust among low-return buyers"
    ],
    "problem": "Abrupt return fees cut customer spend 75–100% (Bower & Maxham), yet Myntra’s live test saw 27% voluntarily take a coupon for non-returnability (−4% returns) and Meesho sellers test two-price listings.",
    "impact": "Presents clear, voluntary checkout choices—standard return price, discounted wrong/defective-only price, or insurer-backed return cover (cf. Seel)—grounded in cart return risk.",
    "hitlBranch": "HITL Merchandising Rule · Category & Legal teams approve eligible SKUs and plain-language checkout disclosures.",
    "systemsRead": [
      "Cart-Stage Return Probability",
      "SKU Margin & Reverse Freight",
      "Category Policy Rules"
    ],
    "systemsWrite": [
      "Checkout A2UI Recourse Card",
      "Order-Level Return Entitlement"
    ],
    "startupPrecedents": [
      "Myntra Kedia et al. (2019)",
      "Meesho Two-Price Listing",
      "Seel Worry-Free",
      "Loop Offset"
    ],
    "wedgePilot60d": "A/B test voluntary coupon-for-non-returnable vs. insured return add-on across 1 high-return fashion subcategory for 60 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Cart-Stage Return Probability, SKU Margin & Reverse Freight for trigger: Abrupt return fees cut customer spend 75–100% (Bower & Maxham), yet Myntra’s live test saw 27% voluntarily take a coupon for non-returnability (−4% returns) and Meesho sellers test two-price listings."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Category Policy Rules against canonical Order-Proof-Customer-Rider rules (Global + India)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Presents clear, voluntary checkout choices—standard return price, discounted wrong/defective-only price, or insurer-backed return cover (cf. Seel)—grounded in cart return risk. Writes safely to Checkout A2UI Recourse Card, Order-Level Return Entitlement."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Merchandising Rule · Category & Legal teams approve eligible SKUs and plain-language checkout disclosures. Tracks target: Replaces hidden penalties with choice."
      }
    ],
    "bom": [
      "Vertex AI <70ms Scoring",
      "A2UI Components",
      "Deterministic Pricing Engine",
      "BigQuery A/B"
    ]
  },
  {
    "id": "FA02",
    "canonicalId": "AG-FA-02",
    "num": "18",
    "symbol": "Ar",
    "name": "Activity Report & Appeal",
    "fullName": "Shopper Activity Report & Fair-Usage Appeal Agent",
    "segment": "fashion",
    "segmentLabel": "Fashion, Beauty & High-Return",
    "colorClass": "seg-embedded",
    "personas": [
      "CX",
      "EX"
    ],
    "personaRoles": [
      "Flagged Shopper",
      "Returns Analytics Lead"
    ],
    "lifecycleStages": "Checkout · Account Governance · Support",
    "marketFocus": "Global + India",
    "autonomy": "L3",
    "autonomyKey": "L3",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "100% pre-pay disclosure & appeal path",
    "kpis": [
      "Zero mystery blocks freezing refunds",
      "Excludes seller-defect returns from score",
      "Tracks Restriction Reversal-on-Appeal"
    ],
    "problem": "Fashion apps apply undisclosed return-rate convenience fees or account blocks ('Sorry, you can’t place a new order') that can tangle active refunds with no appeal path.",
    "impact": "Sends an early 'warn' state, discloses consequences before payment, generates a Retail-Equation-style Shopper Activity Report (excluding seller faults), and routes appeals cleanly.",
    "hitlBranch": "HITL Appeal Gate · Human specialist reviews every contested restriction within 24h without exposing anti-abuse thresholds.",
    "systemsRead": [
      "Account Return & LTV History",
      "Verified Seller-Defect Tags",
      "Active Refunds & Wallet Balance"
    ],
    "systemsWrite": [
      "Pre-Pay Warning & Report",
      "1-Tap Appeal Ticket & Override"
    ],
    "startupPrecedents": [
      "Appriss Retail / The Retail Equation",
      "EcoReturns",
      "Pinch AI",
      "Myntra Fair Usage"
    ],
    "wedgePilot60d": "Launch a structured 'Warn + Activity Report + Appeal' workflow on 10% of flagged accounts and measure retention vs. silent fees.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Account Return & LTV History, Verified Seller-Defect Tags for trigger: Fashion apps apply undisclosed return-rate convenience fees or account blocks ('Sorry, you can’t place a new order') that can tangle active refunds with no appeal path."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Active Refunds & Wallet Balance against canonical Order-Proof-Customer-Rider rules (Global + India)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Sends an early 'warn' state, discloses consequences before payment, generates a Retail-Equation-style Shopper Activity Report (excluding seller faults), and routes appeals cleanly. Writes safely to Pre-Pay Warning & Report, 1-Tap Appeal Ticket & Override."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Appeal Gate · Human specialist reviews every contested restriction within 24h without exposing anti-abuse thresholds. Tracks target: Zero mystery blocks freezing refunds."
      }
    ],
    "bom": [
      "Cloud Spanner Trust Graph",
      "ADK Fair-Usage Agent",
      "Cloud Audit Logs",
      "HITL Workbench"
    ]
  },
  {
    "id": "FA03",
    "canonicalId": "AG-FA-03",
    "num": "19",
    "symbol": "Sz",
    "name": "Fit & Multi-Size Coach",
    "fullName": "Cross-Brand Fit Intelligence & Bracketing Coach",
    "segment": "fashion",
    "segmentLabel": "Fashion, Beauty & High-Return",
    "colorClass": "seg-embedded",
    "personas": [
      "CX",
      "CXO"
    ],
    "personaRoles": [
      "Fashion Shopper",
      "Returns Officer"
    ],
    "lifecycleStages": "Product Page · Cart",
    "marketFocus": "Global + India",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Intercepts multi-size cart bracketing",
    "kpis": [
      "Alerts multi-size carts pre-checkout",
      "Uses kept-vs-returned cross-brand fit",
      "Reduces avoidable size returns"
    ],
    "problem": "Size uncertainty across inconsistent Indian and global brand charts drives 25–30% fashion return rates and inflates honest shoppers’ return scores.",
    "impact": "Learns each shopper’s true fit from kept vs. returned garments across brands and triggers a gentle fit recommendation whenever multiple sizes of one SKU enter the cart.",
    "hitlBranch": "HITL Catalog Feedback · Flags brands with systematic size-chart drift (>20% 'too small' returns) to catalog ops.",
    "systemsRead": [
      "Cross-Brand Kept/Returned History",
      "Garment Spec & Review NLP",
      "Live Cart Contents"
    ],
    "systemsWrite": [
      "Cart Fit Recommendation Card",
      "Catalog Size-Drift Alert"
    ],
    "startupPrecedents": [
      "True Fit",
      "Fit Analytics (Snap)",
      "Bold Metrics",
      "3DLOOK",
      "PointAI"
    ],
    "wedgePilot60d": "Enable multi-size cart alerts + cross-brand size guidance on top 20 apparel brands for 60 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Cross-Brand Kept/Returned History, Garment Spec & Review NLP for trigger: Size uncertainty across inconsistent Indian and global brand charts drives 25–30% fashion return rates and inflates honest shoppers’ return scores."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Live Cart Contents against canonical Order-Proof-Customer-Rider rules (Global + India)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Learns each shopper’s true fit from kept vs. returned garments across brands and triggers a gentle fit recommendation whenever multiple sizes of one SKU enter the cart. Writes safely to Cart Fit Recommendation Card, Catalog Size-Drift Alert."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Catalog Feedback · Flags brands with systematic size-chart drift (>20% 'too small' returns) to catalog ops. Tracks target: Alerts multi-size carts pre-checkout."
      }
    ],
    "bom": [
      "Vertex AI Embeddings",
      "BigQuery Return NLP",
      "Gemini Flash-Lite",
      "A2UI Components"
    ]
  },
  {
    "id": "FA04",
    "canonicalId": "AG-FA-04",
    "num": "20",
    "symbol": "Rf",
    "name": "Refund-Ring & Wardrobe Shield",
    "fullName": "Organized Refund-Ring & Wardrobing Detection Agent",
    "segment": "fashion",
    "segmentLabel": "Fashion, Beauty & High-Return",
    "colorClass": "seg-embedded",
    "personas": [
      "EX",
      "CXO"
    ],
    "personaRoles": [
      "Returns Analytics Lead",
      "Returns Officer"
    ],
    "lifecycleStages": "Post-Order Claims · Reverse QC",
    "marketFocus": "Global + India",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Isolates rings without hurting loyal buyers",
    "kpis": [
      "Catches multi-account missing/fake rings",
      "Flags event-based wardrobing patterns",
      "Measures false-positive reversal rate"
    ],
    "problem": "Myntra reported ₹1.08 Cr lost across 5,000+ orders in 4 months via false missing/fake refund claims, while single-wear wardrobing erodes brand partner margins.",
    "impact": "Links identities across emails, devices, UPI handles, and return hubs to stop rehearsed claim rings in real time while leaving honest high-LTV buyers friction-free.",
    "hitlBranch": "HITL Fraud Gate · Account blocks and police-case dossiers require Trust Analyst review and audit sign-off.",
    "systemsRead": [
      "Identity & Device Graph",
      "Claim Velocity & Category Signals",
      "Reverse-QC Inspection Logs"
    ],
    "systemsWrite": [
      "Real-Time Claim Risk Score",
      "Trust Escalation Dossier"
    ],
    "startupPrecedents": [
      "Forter INR Abuse",
      "Riskified Policy Protect",
      "Signifyd",
      "Wyllo / Yofi"
    ],
    "wedgePilot60d": "Deploy identity-linked claim scoring in shadow mode on high-value footwear & branded apparel for 60 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Identity & Device Graph, Claim Velocity & Category Signals for trigger: Myntra reported ₹1.08 Cr lost across 5,000+ orders in 4 months via false missing/fake refund claims, while single-wear wardrobing erodes brand partner margins."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Reverse-QC Inspection Logs against canonical Order-Proof-Customer-Rider rules (Global + India)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Links identities across emails, devices, UPI handles, and return hubs to stop rehearsed claim rings in real time while leaving honest high-LTV buyers friction-free. Writes safely to Real-Time Claim Risk Score, Trust Escalation Dossier."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Fraud Gate · Account blocks and police-case dossiers require Trust Analyst review and audit sign-off. Tracks target: Catches multi-account missing/fake rings."
      }
    ],
    "bom": [
      "Cloud Spanner Graph",
      "Vertex AI Fraud ML",
      "Model Armor",
      "Cloud Audit Logs"
    ]
  },
  {
    "id": "FA05",
    "canonicalId": "AG-FA-05",
    "num": "21",
    "symbol": "Cp",
    "name": "Zero-Loop Escalation Router",
    "fullName": "Hard-Capped Escalation & Paid-Tier Fair Support Router",
    "segment": "fashion",
    "segmentLabel": "Fashion, Beauty & High-Return",
    "colorClass": "seg-embedded",
    "personas": [
      "CX",
      "EX"
    ],
    "personaRoles": [
      "VIP Support Specialist",
      "Fashion Shopper"
    ],
    "lifecycleStages": "Support · Escalations",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Zero bot loops · clean contact-reason data",
    "kpis": [
      "Hard-coded turn & repetition caps",
      "Stops false-category menu gaming",
      "Full context carry-over to humans"
    ],
    "problem": "Putting human help behind paid tiers while trapping base users in rigid bots causes shoppers to pick '3–4 false issues' to reach a person—corrupting contact-reason analytics.",
    "impact": "Detects unstructured exceptions and customer anger early (dropping human-like bot persona per Crolic et al.), caps bot loops, and hands structured context cleanly to agents.",
    "hitlBranch": "HITL Smart Routing · Priority tiers get instant warm voice/chat; base users get guaranteed human handoff on high-stakes exceptions.",
    "systemsRead": [
      "Live Conversation State",
      "Customer Tier & Order Stakes",
      "Backend Order & Refund Status"
    ],
    "systemsWrite": [
      "Agent Workbench Context Card",
      "Verified Contact-Reason Tag"
    ],
    "startupPrecedents": [
      "Swiggy LangGraph Cancellation",
      "Gorgias",
      "Decagon",
      "Sierra",
      "Kapture CX"
    ],
    "wedgePilot60d": "Replace 1 rigid cancellation/return decision tree with a loop-capped ADK router and measure false-category drop.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Live Conversation State, Customer Tier & Order Stakes for trigger: Putting human help behind paid tiers while trapping base users in rigid bots causes shoppers to pick '3–4 false issues' to reach a person—corrupting contact-reason analytics."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Backend Order & Refund Status against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Detects unstructured exceptions and customer anger early (dropping human-like bot persona per Crolic et al.), caps bot loops, and hands structured context cleanly to agents. Writes safely to Agent Workbench Context Card, Verified Contact-Reason Tag."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Smart Routing · Priority tiers get instant warm voice/chat; base users get guaranteed human handoff on high-stakes exceptions. Tracks target: Hard-coded turn & repetition caps."
      }
    ],
    "bom": [
      "GECX Agent Studio",
      "ADK Orchestrator",
      "Firestore Memory Bank",
      "Gemini Flash"
    ]
  },
  {
    "id": "FA06",
    "canonicalId": "AG-FA-06",
    "num": "22",
    "symbol": "Qc",
    "name": "Doorstep Reverse-QC Copilot",
    "fullName": "Vision-Guided Reverse Pickup & Wrong-SKU Override",
    "segment": "fashion",
    "segmentLabel": "Fashion, Beauty & High-Return",
    "colorClass": "seg-embedded",
    "personas": [
      "PX",
      "CX",
      "EX"
    ],
    "personaRoles": [
      "Reverse-Pickup Rider",
      "Support Specialist"
    ],
    "lifecycleStages": "Reverse Pickup · Doorstep QC",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Zero wrongful pickup cancellations",
    "kpis": [
      "15-sec visual tag & SKU verification",
      "Auto-override when seller sent wrong SKU",
      "Protects courier from 7–8% QC loss"
    ],
    "problem": "Doorstep QC riders reject valid returns when the seller originally shipped the wrong item (mismatching the app thumbnail), while couriers absorb ~7–8% lost/QC costs.",
    "impact": "Guides the pickup rider with mobile vision comparison against order/dispatch photos and automatically switches to 'wrong-SKU recovery' mode when support approves a seller-error ticket.",
    "hitlBranch": "HITL Dispute Escalation · Ambiguous condition/tag matches capture a 5-sec clip for instant remote QC sign-off instead of doorstep argument.",
    "systemsRead": [
      "Catalogue & Dispatch Photos",
      "Approved Wrong-Item Ticket",
      "Rider Mobile Camera Stream"
    ],
    "systemsWrite": [
      "Dual-Party Pickup Receipt",
      "Instant Refund Unlock Signal"
    ],
    "startupPrecedents": [
      "Shadowfax SF Shield",
      "Happy Returns Return Vision",
      "Eshopbox",
      "Two Boxes"
    ],
    "wedgePilot60d": "Add wrong-SKU override tokens + guided mobile QC check to 1 metro reverse-pickup courier lane for 60 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Catalogue & Dispatch Photos, Approved Wrong-Item Ticket for trigger: Doorstep QC riders reject valid returns when the seller originally shipped the wrong item (mismatching the app thumbnail), while couriers absorb ~7–8% lost/QC costs."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Rider Mobile Camera Stream against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Guides the pickup rider with mobile vision comparison against order/dispatch photos and automatically switches to 'wrong-SKU recovery' mode when support approves a seller-error ticket. Writes safely to Dual-Party Pickup Receipt, Instant Refund Unlock Signal."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Dispute Escalation · Ambiguous condition/tag matches capture a 5-sec clip for instant remote QC sign-off instead of doorstep argument. Tracks target: 15-sec visual tag & SKU verification."
      }
    ],
    "bom": [
      "Gemini Multimodal Live",
      "Vertex AI Vision",
      "Cloud Run",
      "Courier SDK MCP"
    ]
  },
  {
    "id": "FA07",
    "canonicalId": "AG-FA-07",
    "num": "23",
    "symbol": "Tb",
    "name": "60-Min Try-&-Buy Engine",
    "fullName": "Hyperlocal Try-at-Door & Instant Keep/Return Orchestrator",
    "segment": "fashion",
    "segmentLabel": "Fashion, Beauty & High-Return",
    "colorClass": "seg-embedded",
    "personas": [
      "CX",
      "PX",
      "CXO"
    ],
    "personaRoles": [
      "Urgent Fashion Shopper",
      "Brand Loyalty Head"
    ],
    "lifecycleStages": "Quick Fashion · Doorstep Trial",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H2",
    "horizonKey": "H2",
    "lever": "60-min trial · pay only for kept items",
    "kpis": [
      "Zero 7-day bank refund lockup",
      "Compensated rider wait / 10m swap",
      "Instant inventory return-to-shelf"
    ],
    "problem": "Quick-fashion challengers (Slikk, Blinkit 10-min apparel swaps) battle high burn and awkward unpaid rider waits during doorstep trials unless payment holds and swaps are tightly orchestrated.",
    "impact": "Pairs hyperlocal dark-store sizing availability with UPI Reserve Pay authorization holds, structured trial timers, and instant vision-verified return restocking.",
    "hitlBranch": "HITL Rider Safeguard · Clear trial-window timer protects rider earnings; over-limit trials auto-convert to scheduled 10-min pickup.",
    "systemsRead": [
      "Micro-Hub Size Inventory",
      "UPI Reserve Pay Auth Hold",
      "Rider Route Capacity"
    ],
    "systemsWrite": [
      "Partial-Capture Final Debit",
      "Instant Return-to-Shelf Update"
    ],
    "startupPrecedents": [
      "Slikk (60-min Try & Buy)",
      "Blinkit 10-Min Apparel Swap",
      "KNOT",
      "Myntra M-Now"
    ],
    "wedgePilot60d": "Pilot UPI Reserve Pay partial-capture on doorstep try-and-buy orders across 3 Bengaluru/NCR fashion dark stores.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Micro-Hub Size Inventory, UPI Reserve Pay Auth Hold for trigger: Quick-fashion challengers (Slikk, Blinkit 10-min apparel swaps) battle high burn and awkward unpaid rider waits during doorstep trials unless payment holds and swaps are tightly orchestrated."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Rider Route Capacity against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Pairs hyperlocal dark-store sizing availability with UPI Reserve Pay authorization holds, structured trial timers, and instant vision-verified return restocking. Writes safely to Partial-Capture Final Debit, Instant Return-to-Shelf Update."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Rider Safeguard · Clear trial-window timer protects rider earnings; over-limit trials auto-convert to scheduled 10-min pickup. Tracks target: Zero 7-day bank refund lockup."
      }
    ],
    "bom": [
      "ADK Orchestrator",
      "NPCI UPI Reserve Pay",
      "Cloud Spanner Inventory",
      "Google Maps Routes"
    ]
  },
  {
    "id": "FA08",
    "canonicalId": "AG-FA-08",
    "num": "24",
    "symbol": "Ex",
    "name": "Instant Exchange & Refund",
    "fullName": "Zero-Friction Size Exchange & Source Refund Agent",
    "segment": "fashion",
    "segmentLabel": "Fashion, Beauty & High-Return",
    "colorClass": "seg-embedded",
    "personas": [
      "CX",
      "CXO"
    ],
    "personaRoles": [
      "Fashion Shopper",
      "Returns Officer"
    ],
    "lifecycleStages": "Returns · Exchanges · Recovery",
    "marketFocus": "Global + India",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Converts refund demand into instant swaps",
    "kpis": [
      "Instant exchange on trusted accounts",
      "Source-first refund when swap OOS",
      "No repeated empty apologies"
    ],
    "problem": "Multi-day warehouse inspection and 5–7 day bank refunds turn simple size-swap shoppers into frustrated refund claimants who churn.",
    "impact": "Releases instant size exchange or verified source refund upon doorstep QC scan for trusted accounts—and skips empty apology loops with targeted recovery when delays occur.",
    "hitlBranch": "HITL Cap · High-value instant advances require trusted-tier score or doorstep vision confirmation.",
    "systemsRead": [
      "Trusted Account Score",
      "Live Replacement Size Stock",
      "Doorstep QC Scan Event"
    ],
    "systemsWrite": [
      "Instant Swap Dispatch",
      "Immediate Source Refund API"
    ],
    "startupPrecedents": [
      "REVER (YC S22)",
      "Refundid",
      "Return Prime (GoKwik)",
      "Loop Returns",
      "ClickPost"
    ],
    "wedgePilot60d": "Enable instant size-swap dispatch on doorstep QC scan for top-half trusted accounts across 1 metro for 60 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Trusted Account Score, Live Replacement Size Stock for trigger: Multi-day warehouse inspection and 5–7 day bank refunds turn simple size-swap shoppers into frustrated refund claimants who churn."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Doorstep QC Scan Event against canonical Order-Proof-Customer-Rider rules (Global + India)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Releases instant size exchange or verified source refund upon doorstep QC scan for trusted accounts—and skips empty apology loops with targeted recovery when delays occur. Writes safely to Instant Swap Dispatch, Immediate Source Refund API."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Cap · High-value instant advances require trusted-tier score or doorstep vision confirmation. Tracks target: Instant exchange on trusted accounts."
      }
    ],
    "bom": [
      "ADK Returns Agent",
      "Deterministic Eligibility Engine",
      "Spanner Trust Graph",
      "UPI Instant Refund"
    ]
  },
  {
    "id": "HV01",
    "canonicalId": "AG-HV-01",
    "num": "25",
    "symbol": "Ob",
    "name": "Guided Open-Box Handover",
    "fullName": "Dual-Party Open-Box, IMEI & Reset Verification Agent",
    "segment": "highvalue",
    "segmentLabel": "Electronics, High-Value & Open-Box",
    "colorClass": "seg-life",
    "personas": [
      "CX",
      "PX",
      "CXO"
    ],
    "personaRoles": [
      "Electronics Buyer",
      "Open-Box Partner"
    ],
    "lifecycleStages": "Doorstep Handover · High-Value Returns",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Eliminates OTP-only empty-box ambiguity",
    "kpis": [
      "4-step visual + IMEI handover proof",
      "Zero aborted locked-phone pickups",
      "Clear manufacturing-defect rights"
    ],
    "problem": "Once an Open-Box delivery is accepted, Flipkart’s policy closes damage/missing claims except manufacturing defects—while rushed checks and locked-phone pickups cause bitter disputes.",
    "impact": "Guides buyer and delivery partner through seal check, physical inspection, IMEI barcode scan, and dual-party confirmation before OTP closure—and pre-checks cloud lock removal on phone returns.",
    "hitlBranch": "HITL Spot Rejection · Damaged or mismatched box triggers instant courier rejection log, cash return (COD), and immediate UPI reversal.",
    "systemsRead": [
      "Serialized IMEI / Pack Record",
      "Open-Box Category Checklist",
      "Device Lock-Removal Guide"
    ],
    "systemsWrite": [
      "Dual-Party Handover Certificate",
      "Spot-Reject Instant Refund"
    ],
    "startupPrecedents": [
      "Flipkart Open-Box Delivery",
      "Onfleet Proof Rules",
      "Getcho (YC F24)"
    ],
    "wedgePilot60d": "Roll out guided 4-step IMEI + photo Open-Box checklist on smartphone deliveries across 2 metros for 60 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Serialized IMEI / Pack Record, Open-Box Category Checklist for trigger: Once an Open-Box delivery is accepted, Flipkart’s policy closes damage/missing claims except manufacturing defects—while rushed checks and locked-phone pickups cause bitter disputes."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Device Lock-Removal Guide against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Guides buyer and delivery partner through seal check, physical inspection, IMEI barcode scan, and dual-party confirmation before OTP closure—and pre-checks cloud lock removal on phone returns. Writes safely to Dual-Party Handover Certificate, Spot-Reject Instant Refund."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Spot Rejection · Damaged or mismatched box triggers instant courier rejection log, cash return (COD), and immediate UPI reversal. Tracks target: 4-step visual + IMEI handover proof."
      }
    ],
    "bom": [
      "Gemini Multimodal Live",
      "Vertex AI Vision",
      "Cloud Storage Proof Vault",
      "Courier App MCP"
    ]
  },
  {
    "id": "HV02",
    "canonicalId": "AG-HV-02",
    "num": "26",
    "symbol": "Eb",
    "name": "Chain-of-Custody Auditor",
    "fullName": "Serialized Pack-to-Door Chain-of-Custody Auditor",
    "segment": "highvalue",
    "segmentLabel": "Electronics, High-Value & Open-Box",
    "colorClass": "seg-life",
    "personas": [
      "EX",
      "CXO",
      "PX"
    ],
    "personaRoles": [
      "General Counsel",
      "High-Value VP",
      "Seller"
    ],
    "lifecycleStages": "Packing · Mid-Mile · Dispute Audit",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Commission-grade evidence for empty boxes",
    "kpis": [
      "Links pack video, IMEI & multi-hop weights",
      "Pinpoints exact hub/transit weight drop",
      "Protects honest buyers & couriers"
    ],
    "problem": "In Nov 2026 a Punjab commission ruled OTP and delivery logs do not conclusively prove parcel contents, holding Amazon and the seller liable on a ₹22,440 empty GPU box.",
    "impact": "Binds seller packing video, tamper-evident seal hash (or NFC seal), and hub-by-hub weighbridge deltas into one immutable ledger—proving immediately where a swap occurred.",
    "hitlBranch": "HITL Settlement Trigger · Any unexplained hub weight delta auto-approves buyer refund and opens internal hub/courier recovery.",
    "systemsRead": [
      "Seller Pack Video & Serial",
      "Multi-Hop Hub Weight Scans",
      "Tamper-Seal / NFC Tap Logs"
    ],
    "systemsWrite": [
      "Chain-of-Custody Timeline",
      "Auto-Approve Buyer Refund"
    ],
    "startupPrecedents": [
      "PackingCam (SHA-256)",
      "LINQS NFC Seals",
      "Shiptape",
      "TrackVid",
      "Unicommerce"
    ],
    "wedgePilot60d": "Correlate seller pack weight vs. destination hub weight on >₹10,000 electronics parcels across 3 corridors for 60 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Seller Pack Video & Serial, Multi-Hop Hub Weight Scans for trigger: In Nov 2026 a Punjab commission ruled OTP and delivery logs do not conclusively prove parcel contents, holding Amazon and the seller liable on a ₹22,440 empty GPU box."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Tamper-Seal / NFC Tap Logs against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Binds seller packing video, tamper-evident seal hash (or NFC seal), and hub-by-hub weighbridge deltas into one immutable ledger—proving immediately where a swap occurred. Writes safely to Chain-of-Custody Timeline, Auto-Approve Buyer Refund."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Settlement Trigger · Any unexplained hub weight delta auto-approves buyer refund and opens internal hub/courier recovery. Tracks target: Links pack video, IMEI & multi-hop weights."
      }
    ],
    "bom": [
      "BigQuery Custody Ledger",
      "Cloud Storage Immutable Vault",
      "Pub/Sub Hub Scans",
      "ADK Auditor"
    ]
  },
  {
    "id": "HV03",
    "canonicalId": "AG-HV-03",
    "num": "27",
    "symbol": "In",
    "name": "24-Hr Appliance Install Sync",
    "fullName": "Quick & E-Com Appliance Delivery-to-OEM Install Agent",
    "segment": "highvalue",
    "segmentLabel": "Electronics, High-Value & Open-Box",
    "colorClass": "seg-life",
    "personas": [
      "CX",
      "EX",
      "PX"
    ],
    "personaRoles": [
      "Appliance Buyer",
      "Brand Coordinator",
      "Installer"
    ],
    "lifecycleStages": "Checkout · Delivery · Installation",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H2",
    "horizonKey": "H2",
    "lever": "Seamless <24h delivery-to-install SLA",
    "kpis": [
      "Pre-checks balcony/electrical site",
      "Links courier ETA to OEM tech slot",
      "Zero transit-vs-OEM blame loops"
    ],
    "problem": "Platforms now deliver ACs with 24-hour brand installation promises (cf. Blinkit + Lloyd) while policies warn buyers not to open boxes themselves—creating fragile 3-party handoffs.",
    "impact": "Runs pre-checkout room/bracket checks, synchronizes live parcel tracking directly with OEM technician dispatch, and logs installer unboxing photos to settle transit dents backstage.",
    "hitlBranch": "HITL Slot Shift · Delivery delays automatically re-book OEM installation and notify buyer with zero manual phone calls.",
    "systemsRead": [
      "Live Courier Transit ETA",
      "OEM Partner Technician Slots",
      "Pre-Install Site Photo"
    ],
    "systemsWrite": [
      "Linked Delivery + Install Slot",
      "Installer Unbox Damage Ticket"
    ],
    "startupPrecedents": [
      "Blinkit + Lloyd 24h AC",
      "Bringg",
      "Bernard (YC S26)"
    ],
    "wedgePilot60d": "Connect live delivery webhooks directly into 1 OEM AC brand’s installation dispatch API in Delhi-NCR for 60 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Live Courier Transit ETA, OEM Partner Technician Slots for trigger: Platforms now deliver ACs with 24-hour brand installation promises (cf. Blinkit + Lloyd) while policies warn buyers not to open boxes themselves—creating fragile 3-party handoffs."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Pre-Install Site Photo against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Runs pre-checkout room/bracket checks, synchronizes live parcel tracking directly with OEM technician dispatch, and logs installer unboxing photos to settle transit dents backstage. Writes safely to Linked Delivery + Install Slot, Installer Unbox Damage Ticket."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Slot Shift · Delivery delays automatically re-book OEM installation and notify buyer with zero manual phone calls. Tracks target: Pre-checks balcony/electrical site."
      }
    ],
    "bom": [
      "ADK Multi-Party Orchestrator",
      "Apigee OEM APIs",
      "Gemini Vision Site Check",
      "WhatsApp MCP"
    ]
  },
  {
    "id": "HV04",
    "canonicalId": "AG-HV-04",
    "num": "28",
    "symbol": "Nc",
    "name": "NCH & Legal Dossier Builder",
    "fullName": "NCH 48-Hr Convergence & Commission Dossier Agent",
    "segment": "highvalue",
    "segmentLabel": "Electronics, High-Value & Open-Box",
    "colorClass": "seg-life",
    "personas": [
      "EX",
      "CXO"
    ],
    "personaRoles": [
      "Legal Escalations Manager",
      "General Counsel"
    ],
    "lifecycleStages": "Grievance · NCH · Consumer Court",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "100% <48h NCH ack · proactive settlement",
    "kpis": [
      "Compiles full evidence in <10 sec",
      "Flags weak defences for early settlement",
      "Turns legal spikes into hub/seller fixes"
    ],
    "problem": "NCH facilitated >₹74 Cr in e-commerce refunds across 1,00,466 cases (~₹7,370 average), and 2026 Rules mandate NCH convergence with 48-hour acknowledgement.",
    "impact": "Ingests NCH grievances via convergence webhook, pulls packing/weight/OTP/payment records into one view, recommends immediate settlement when proof is incomplete, and tracks RRN closure.",
    "hitlBranch": "HITL Legal Sign-Off · Legal Escalation Manager approves final NCH response or pre-litigation goodwill payout.",
    "systemsRead": [
      "NCH Convergence Webhook",
      "Canonical Order-Proof Graph",
      "Payment Gateway RRN Logs"
    ],
    "systemsWrite": [
      "48-Hr NCH Ack & Dossier",
      "Proactive Source Settlement"
    ],
    "startupPrecedents": [
      "Jagrik AI (Consumer Side)",
      "Voxya",
      "NCH Convergence Portal"
    ],
    "wedgePilot60d": "Automate dossier assembly and 48-hour acknowledgement drafting on 100% of incoming NCH e-commerce tickets for 60 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors NCH Convergence Webhook, Canonical Order-Proof Graph for trigger: NCH facilitated >₹74 Cr in e-commerce refunds across 1,00,466 cases (~₹7,370 average), and 2026 Rules mandate NCH convergence with 48-hour acknowledgement."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Payment Gateway RRN Logs against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Ingests NCH grievances via convergence webhook, pulls packing/weight/OTP/payment records into one view, recommends immediate settlement when proof is incomplete, and tracks RRN closure. Writes safely to 48-Hr NCH Ack & Dossier, Proactive Source Settlement."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Legal Sign-Off · Legal Escalation Manager approves final NCH response or pre-litigation goodwill payout. Tracks target: Compiles full evidence in <10 sec."
      }
    ],
    "bom": [
      "Document AI",
      "BigQuery Commerce 360",
      "ADK Legal Copilot",
      "Cloud Audit Logs"
    ]
  },
  {
    "id": "HV05",
    "canonicalId": "AG-HV-05",
    "num": "29",
    "symbol": "Sp",
    "name": "Instant Source Refund Guard",
    "fullName": "High-Value Instant Reversal & RBI T+5 SLA Guard",
    "segment": "highvalue",
    "segmentLabel": "Electronics, High-Value & Open-Box",
    "colorClass": "seg-life",
    "personas": [
      "CX",
      "EX"
    ],
    "personaRoles": [
      "Electronics Buyer",
      "Payments Lead"
    ],
    "lifecycleStages": "Cancellation · Spot Rejection · Refunds",
    "marketFocus": "India Focus",
    "autonomy": "L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Zero T+5 RBI compensation breaches",
    "kpis": [
      "Instant reversal on open-box reject",
      "Auto-alerts stuck PG refunds at T+48h",
      "Zero stranded high-value wallet funds"
    ],
    "problem": "When a ₹25,000–₹80,000 electronics order is rejected at open-box or cancelled, slow multi-day gateway reversals trigger anxiety, repeat contacts, and ₹100/day RBI T+5 penalties.",
    "impact": "Triggers instant UPI/card reversal the moment rejection or cancellation is verified and watches bank RRN settlement clocks continuously.",
    "hitlBranch": "HITL Exception Desk · Failed bank reversals at T+48h escalate automatically to Payments Ops with pre-built PG dispute payload.",
    "systemsRead": [
      "Open-Box Rejection Events",
      "Payment Gateway & UPI RRN API",
      "RBI T+5 TAT Clock"
    ],
    "systemsWrite": [
      "Instant Source Reversal Call",
      "Live Customer RRN Tracker"
    ],
    "startupPrecedents": [
      "Razorpay Instant Refunds",
      "Cashfree Instant Refunds",
      "Gorgias Single-Step Refund"
    ],
    "wedgePilot60d": "Wire open-box doorstep rejection scans directly to instant UPI/card reversal APIs with live RRN visibility.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Open-Box Rejection Events, Payment Gateway & UPI RRN API for trigger: When a ₹25,000–₹80,000 electronics order is rejected at open-box or cancelled, slow multi-day gateway reversals trigger anxiety, repeat contacts, and ₹100/day RBI T+5 penalties."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks RBI T+5 TAT Clock against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Triggers instant UPI/card reversal the moment rejection or cancellation is verified and watches bank RRN settlement clocks continuously. Writes safely to Instant Source Reversal Call, Live Customer RRN Tracker."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Exception Desk · Failed bank reversals at T+48h escalate automatically to Payments Ops with pre-built PG dispute payload. Tracks target: Instant reversal on open-box reject."
      }
    ],
    "bom": [
      "Deterministic Payout Engine",
      "Apigee PG MCP",
      "Cloud Spanner Ledger",
      "Pub/Sub"
    ]
  },
  {
    "id": "HV06",
    "canonicalId": "AG-HV-06",
    "num": "30",
    "symbol": "Wc",
    "name": "Brand Service-Centre Bridge",
    "fullName": "Digital DOA Triage & OEM Service-Centre Bridge",
    "segment": "highvalue",
    "segmentLabel": "Electronics, High-Value & Open-Box",
    "colorClass": "seg-life",
    "personas": [
      "CX",
      "EX"
    ],
    "personaRoles": [
      "Electronics Buyer",
      "Brand Warranty Coordinator"
    ],
    "lifecycleStages": "Post-Delivery Fault · 7-Day Replacement",
    "marketFocus": "India Focus",
    "autonomy": "L3",
    "autonomyKey": "L3",
    "horizon": "H2",
    "horizonKey": "H2",
    "lever": "Eliminates paper defect-certificate trips",
    "kpis": [
      "Remote diagnostic + OEM API DOA",
      "Auto-converts OOS replacement to refund",
      "Unified invoice + warranty vault"
    ],
    "problem": "Buyers of defective smartphones under 7-day 'Service Centre Replacement' policies report being sent physically to brand service centres for stamped defect sheets.",
    "impact": "Runs guided remote hardware diagnostics and live video verification integrated with OEM service APIs to issue digital DOA approval and doorstep swap in hours.",
    "hitlBranch": "HITL OEM Verification · Brand Authorised Engineer signs off remote diagnostic log inside shared portal before replacement ships.",
    "systemsRead": [
      "Device Diagnostic Telemetry",
      "OEM Warranty & IMEI API",
      "Replacement Inventory Feed"
    ],
    "systemsWrite": [
      "Digital DOA Approval Token",
      "Doorstep Replacement / Refund"
    ],
    "startupPrecedents": [
      "SureBright (YC S24)",
      "Extend",
      "Claimlane"
    ],
    "wedgePilot60d": "Pilot remote digital DOA verification with 1 major smartphone brand across Bengaluru and NCR for 60 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Device Diagnostic Telemetry, OEM Warranty & IMEI API for trigger: Buyers of defective smartphones under 7-day 'Service Centre Replacement' policies report being sent physically to brand service centres for stamped defect sheets."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Replacement Inventory Feed against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Runs guided remote hardware diagnostics and live video verification integrated with OEM service APIs to issue digital DOA approval and doorstep swap in hours. Writes safely to Digital DOA Approval Token, Doorstep Replacement / Refund."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL OEM Verification · Brand Authorised Engineer signs off remote diagnostic log inside shared portal before replacement ships. Tracks target: Remote diagnostic + OEM API DOA."
      }
    ],
    "bom": [
      "Gemini Multimodal Live",
      "Apigee OEM Bridge",
      "ADK Warranty Agent",
      "Cloud Spanner"
    ]
  },
  {
    "id": "HV07",
    "canonicalId": "AG-HV-07",
    "num": "31",
    "symbol": "Pf",
    "name": "Assurance vs. Fee Shield",
    "fullName": "Checkout Assurance & Open-Box Fee Compliance Guard",
    "segment": "highvalue",
    "segmentLabel": "Electronics, High-Value & Open-Box",
    "colorClass": "seg-life",
    "personas": [
      "CX",
      "CXO"
    ],
    "personaRoles": [
      "High-Value VP",
      "Electronics Buyer"
    ],
    "lifecycleStages": "Checkout · Pricing · Assurance",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Zero forced-assurance dark-pattern risk",
    "kpis": [
      "Separates baseline trust from optional cover",
      "Blocks opaque ₹226 stacked fee bundles",
      "Clear insurer-backed optional warranties"
    ],
    "problem": "Viral bills showing ₹226 in 'Offer Handling', 'Payment Handling', and 'Protect Promise' fees plus ₹149 Open-Box fees sparked Consumer Affairs dark-pattern probes.",
    "impact": "Audits checkout assurance add-ons to ensure basic delivery integrity is never billed as a forced surprise fee and optional extended warranties are clearly opt-in and insurer-backed.",
    "hitlBranch": "HITL Legal Review · Compliance approves any checkout assurance wording and opt-in UI before deployment.",
    "systemsRead": [
      "Checkout Fee & Add-On Config",
      "CCPA Dark-Pattern Guidelines",
      "Insurer Underwriting Terms"
    ],
    "systemsWrite": [
      "Clear Opt-In Assurance Card",
      "Pre-Release Compliance Stamp"
    ],
    "startupPrecedents": [
      "SureBright (YC S24)",
      "Seel",
      "darkpattern.in",
      "Invield"
    ],
    "wedgePilot60d": "Audit all electronics checkout fee and protection add-ons against CCPA dark-pattern rules and Kalahandi consent standards.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Checkout Fee & Add-On Config, CCPA Dark-Pattern Guidelines for trigger: Viral bills showing ₹226 in 'Offer Handling', 'Payment Handling', and 'Protect Promise' fees plus ₹149 Open-Box fees sparked Consumer Affairs dark-pattern probes."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Insurer Underwriting Terms against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Audits checkout assurance add-ons to ensure basic delivery integrity is never billed as a forced surprise fee and optional extended warranties are clearly opt-in and insurer-backed. Writes safely to Clear Opt-In Assurance Card, Pre-Release Compliance Stamp."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Legal Review · Compliance approves any checkout assurance wording and opt-in UI before deployment. Tracks target: Separates baseline trust from optional cover."
      }
    ],
    "bom": [
      "Deterministic Rules",
      "Model Armor",
      "A2UI Components",
      "Cloud Audit Logs"
    ]
  },
  {
    "id": "HV08",
    "canonicalId": "AG-HV-08",
    "num": "32",
    "symbol": "Lw",
    "name": "Fake-Attempt & NDR Guard",
    "fullName": "Live Failed-Delivery & Fake-Attempt Intercepter",
    "segment": "highvalue",
    "segmentLabel": "Electronics, High-Value & Open-Box",
    "colorClass": "seg-life",
    "personas": [
      "CX",
      "EX",
      "PX"
    ],
    "personaRoles": [
      "Courier Ops",
      "Electronics Buyer",
      "Apartment Buyer"
    ],
    "lifecycleStages": "Last Mile · Failed Delivery (NDR)",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Catches fake 'customer unavailable' marks",
    "kpis": [
      "Instant WhatsApp ping on every NDR",
      "Cross-checks GPS + RWA gate logs",
      "Scores courier honesty by pincode"
    ],
    "problem": "High route loads (100+ parcels/day) incentivize agents to mark 'customer unavailable' or 'refused' without visiting—causing missed high-value deliveries and avoidable RTOs.",
    "impact": "Pings the customer via WhatsApp/automated voice the instant an NDR is logged, checks rider geofence + society gate logs, and schedules a verified re-attempt immediately.",
    "hitlBranch": "HITL Courier Penalty Review · Repeated contradicted NDRs on a route trigger supervisor audit rather than blind individual fines.",
    "systemsRead": [
      "Courier NDR Webhook",
      "Rider GPS & RWA Gate Token",
      "Live Customer WhatsApp Reply"
    ],
    "systemsWrite": [
      "Verified Re-Attempt Dispatch",
      "Pincode Courier Honesty Score"
    ],
    "startupPrecedents": [
      "Delhivery Non-Delivery WhatsApp",
      "ClickPost NDR",
      "Veho Perfect Placement",
      "MyGate"
    ],
    "wedgePilot60d": "Deploy real-time customer NDR confirmation + geofence checks on all >₹5,000 parcels across 5 metros for 60 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Courier NDR Webhook, Rider GPS & RWA Gate Token for trigger: High route loads (100+ parcels/day) incentivize agents to mark 'customer unavailable' or 'refused' without visiting—causing missed high-value deliveries and avoidable RTOs."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Live Customer WhatsApp Reply against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Pings the customer via WhatsApp/automated voice the instant an NDR is logged, checks rider geofence + society gate logs, and schedules a verified re-attempt immediately. Writes safely to Verified Re-Attempt Dispatch, Pincode Courier Honesty Score."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Courier Penalty Review · Repeated contradicted NDRs on a route trigger supervisor audit rather than blind individual fines. Tracks target: Instant WhatsApp ping on every NDR."
      }
    ],
    "bom": [
      "Pub/Sub NDR Stream",
      "WhatsApp Business MCP",
      "Google Maps Geofence",
      "BigQuery Analytics"
    ]
  },
  {
    "id": "AG01",
    "canonicalId": "AG-AG-01",
    "num": "33",
    "symbol": "Dp",
    "name": "Dark-Pattern Self-Audit",
    "fullName": "Continuous 2026 Rules Dark-Pattern Audit & Cert Agent",
    "segment": "agentic",
    "segmentLabel": "Checkout, Compliance & Agentic",
    "colorClass": "seg-property",
    "personas": [
      "CXO",
      "EX"
    ],
    "personaRoles": [
      "Chief Compliance Officer",
      "Checkout PM"
    ],
    "lifecycleStages": "Checkout · Compliance · CI/CD",
    "marketFocus": "India Focus",
    "autonomy": "L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "100% continuous self-audit certificate truth",
    "kpis": [
      "Scans all 13 CCPA dark patterns",
      "Audits live app before certificate display",
      "Prevents post-declaration fines"
    ],
    "problem": "E-Commerce (Amendment) Rules 2026 mandate a yearly dark-pattern self-audit with a prominently displayed certificate; Zepto was reportedly fined weeks after declaring itself clean.",
    "impact": "Crawls live checkout, subscription, and cancellation flows continuously against all 13 CCPA patterns—blocking violating UI releases and backing the displayed certificate with live logs.",
    "hitlBranch": "HITL Compliance Sign-Off · Chief Compliance Officer signs annual statutory certificate backed by continuous scan history.",
    "systemsRead": [
      "Live Web/App Checkout Flows",
      "CCPA 2023 & 2026 Rules Text",
      "Experiment Feature Flags"
    ],
    "systemsWrite": [
      "CI/CD Release Gate",
      "Audit-Backed Certificate Dossier"
    ],
    "startupPrecedents": [
      "darkpattern.in",
      "Invield",
      "ASCI Conscious Patterns"
    ],
    "wedgePilot60d": "Run automated 13-pattern checkout scans across mobile/web release candidates for 60 days ahead of 2026 Rules enforcement.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Live Web/App Checkout Flows, CCPA 2023 & 2026 Rules Text for trigger: E-Commerce (Amendment) Rules 2026 mandate a yearly dark-pattern self-audit with a prominently displayed certificate; Zepto was reportedly fined weeks after declaring itself clean."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Experiment Feature Flags against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Crawls live checkout, subscription, and cancellation flows continuously against all 13 CCPA patterns—blocking violating UI releases and backing the displayed certificate with live logs. Writes safely to CI/CD Release Gate, Audit-Backed Certificate Dossier."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Compliance Sign-Off · Chief Compliance Officer signs annual statutory certificate backed by continuous scan history. Tracks target: Scans all 13 CCPA dark patterns."
      }
    ],
    "bom": [
      "ADK Audit Agent",
      "Vertex AI Multimodal UI Scan",
      "Model Armor",
      "Cloud Audit Logs"
    ]
  },
  {
    "id": "AG02",
    "canonicalId": "AG-AG-02",
    "num": "34",
    "symbol": "Pp",
    "name": "30-Day Prior-Price Guard",
    "fullName": "30-Day Lowest Prior-Price & Invoice Parity Guard",
    "segment": "agentic",
    "segmentLabel": "Checkout, Compliance & Agentic",
    "colorClass": "seg-property",
    "personas": [
      "CX",
      "EX",
      "CXO"
    ],
    "personaRoles": [
      "Value Hunter",
      "Checkout PM",
      "Compliance Officer"
    ],
    "lifecycleStages": "Pricing · Promotions · Invoicing",
    "marketFocus": "India Focus",
    "autonomy": "L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "100% 30-day prior-price compliance",
    "kpis": [
      "Tracks 30-day SKU price floor",
      "Blocks fake strike-through promos",
      "Enforces seller-name invoice font parity"
    ],
    "problem": "The 2026 E-Commerce Amendment Rules require displaying the lowest price in the preceding 30 days on every announced price reduction and printing the seller name in equal font size on invoices.",
    "impact": "Maintains an authoritative 30-day SKU price ledger in BigQuery, blocks non-compliant discount badges automatically, and verifies invoice PDFs for statutory parity.",
    "hitlBranch": "HITL Promo Override · Merchandising errors are auto-corrected to true 30-day low; manual overrides are disallowed.",
    "systemsRead": [
      "30-Day SKU Price History",
      "Campaign Discount Feeds",
      "Generated Invoice PDFs"
    ],
    "systemsWrite": [
      "Verified Prior-Price Badge",
      "Invoice Compliance Check"
    ],
    "startupPrecedents": [
      "Price History",
      "BuyHatke",
      "Gazette E-Com Amendment Rules 2026"
    ],
    "wedgePilot60d": "Build a 30-day BigQuery SKU price floor ledger and wire pre-publish validation into the festive promo tool.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors 30-Day SKU Price History, Campaign Discount Feeds for trigger: The 2026 E-Commerce Amendment Rules require displaying the lowest price in the preceding 30 days on every announced price reduction and printing the seller name in equal font size on invoices."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Generated Invoice PDFs against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Maintains an authoritative 30-day SKU price ledger in BigQuery, blocks non-compliant discount badges automatically, and verifies invoice PDFs for statutory parity. Writes safely to Verified Prior-Price Badge, Invoice Compliance Check."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Promo Override · Merchandising errors are auto-corrected to true 30-day low; manual overrides are disallowed. Tracks target: Tracks 30-day SKU price floor."
      }
    ],
    "bom": [
      "BigQuery Price Ledger",
      "Deterministic Rules Engine",
      "Document AI Invoice Check",
      "Cloud Run"
    ]
  },
  {
    "id": "AG03",
    "canonicalId": "AG-AG-03",
    "num": "35",
    "symbol": "Pt",
    "name": "On-Time Health Publisher",
    "fullName": "Audited Checkout Promise & Service-Health Publisher",
    "segment": "agentic",
    "segmentLabel": "Checkout, Compliance & Agentic",
    "colorClass": "seg-property",
    "personas": [
      "CX",
      "CXO"
    ],
    "personaRoles": [
      "Value Hunter",
      "Platform Architect"
    ],
    "lifecycleStages": "Promise · Trust · Analytics",
    "marketFocus": "India Focus",
    "autonomy": "L3",
    "autonomyKey": "L3",
    "horizon": "H2",
    "horizonKey": "H2",
    "lever": "Auditable pincode on-time transparency",
    "kpis": [
      "Tracks checkout ETA vs. actual arrival",
      "Publishes service reliability safely",
      "Decouples honesty from rider pressure"
    ],
    "problem": "After dropping 10-minute taglines in Jan 2026, no Indian platform publishes how often its checkout delivery estimate is met—leaving promises unaudited.",
    "impact": "Measures promise-vs-actual reliability by pincode, weather, and category, giving CX leaders honest visibility and optional customer-facing reliability indicators without punitive rider timers.",
    "hitlBranch": "HITL Publication Gate · CX Leadership reviews regional reliability scorecards before external publishing.",
    "systemsRead": [
      "Checkout Shown ETA Log",
      "Verified Handover Timestamps",
      "Weather & Store Queue State"
    ],
    "systemsWrite": [
      "CX Reliability Scorecard",
      "Pincode Promise Calibration"
    ],
    "startupPrecedents": [
      "Swiggy One BLCK Guarantee",
      "parcelLab",
      "Mao et al. JOM"
    ],
    "wedgePilot60d": "Stand up an internal CX-owned Checkout-Promise Accuracy dashboard across 5 cities decoupled from growth-conversion KPIs.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Checkout Shown ETA Log, Verified Handover Timestamps for trigger: After dropping 10-minute taglines in Jan 2026, no Indian platform publishes how often its checkout delivery estimate is met—leaving promises unaudited."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Weather & Store Queue State against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Measures promise-vs-actual reliability by pincode, weather, and category, giving CX leaders honest visibility and optional customer-facing reliability indicators without punitive rider timers. Writes safely to CX Reliability Scorecard, Pincode Promise Calibration."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Publication Gate · CX Leadership reviews regional reliability scorecards before external publishing. Tracks target: Tracks checkout ETA vs. actual arrival."
      }
    ],
    "bom": [
      "BigQuery Analytics",
      "Pub/Sub Delivery Events",
      "Looker / Cloud Run"
    ]
  },
  {
    "id": "AG04",
    "canonicalId": "AG-AG-04",
    "num": "36",
    "symbol": "Sr",
    "name": "RBI Source Refund Tracker",
    "fullName": "RBI Source-First Refund & Bank RRN Settlement Agent",
    "segment": "agentic",
    "segmentLabel": "Checkout, Compliance & Agentic",
    "colorClass": "seg-property",
    "personas": [
      "CX",
      "EX",
      "CXO"
    ],
    "personaRoles": [
      "Payments Lead",
      "Compliance Officer",
      "Shopper"
    ],
    "lifecycleStages": "Refunds · Payments · Support Closure",
    "marketFocus": "India Focus",
    "autonomy": "L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "100% original-source default + RRN proof",
    "kpis": [
      "Enforces RBI PA original-source rule",
      "Tracks refund to actual bank credit",
      "Closes support only after RRN confirms"
    ],
    "problem": "Wallet-by-default refunds clash with RBI PA directions and CCPA’s Ola order, while support bots declare 'resolved' before money ever reaches the customer’s bank.",
    "impact": "Routes approved refunds to the original UPI/card by default (requiring explicit consent for wallet), sends instant payout links for COD, and confirms bank RRN arrival.",
    "hitlBranch": "HITL Settlement Alert · Any uncredited refund at T+48h opens an automated PG escalation before RBI’s T+5 ₹100/day penalty.",
    "systemsRead": [
      "Approved Refund Events",
      "Explicit Customer Mode Choice",
      "PA / UPI Settlement Webhooks"
    ],
    "systemsWrite": [
      "Source Refund Execution",
      "Verified RRN Customer Receipt"
    ],
    "startupPrecedents": [
      "Razorpay Instant Refunds",
      "Cashfree Cashgram",
      "eVanik Credit Tracking",
      "Gorgias"
    ],
    "wedgePilot60d": "Instrument 'Refund Reached Original Source (RRN Verified)' as a mandatory closure check across 1 quick-commerce & 1 e-commerce flow.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Approved Refund Events, Explicit Customer Mode Choice for trigger: Wallet-by-default refunds clash with RBI PA directions and CCPA’s Ola order, while support bots declare 'resolved' before money ever reaches the customer’s bank."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks PA / UPI Settlement Webhooks against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Routes approved refunds to the original UPI/card by default (requiring explicit consent for wallet), sends instant payout links for COD, and confirms bank RRN arrival. Writes safely to Source Refund Execution, Verified RRN Customer Receipt."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Settlement Alert · Any uncredited refund at T+48h opens an automated PG escalation before RBI’s T+5 ₹100/day penalty. Tracks target: Enforces RBI PA original-source rule."
      }
    ],
    "bom": [
      "Deterministic Payout Engine",
      "Apigee PG MCP",
      "Cloud Spanner Ledger",
      "Pub/Sub"
    ]
  },
  {
    "id": "AG05",
    "canonicalId": "AG-AG-05",
    "num": "37",
    "symbol": "Mc",
    "name": "UCP / MCP Storefront Agent",
    "fullName": "Machine-Readable Storefront, Fee & Return-Policy Agent",
    "segment": "agentic",
    "segmentLabel": "Checkout, Compliance & Agentic",
    "colorClass": "seg-property",
    "personas": [
      "CX",
      "CXO"
    ],
    "personaRoles": [
      "AI-Assistant Shopper",
      "Platform Architect"
    ],
    "lifecycleStages": "Agentic Discovery · Checkout",
    "marketFocus": "Global + India",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H2",
    "horizonKey": "H2",
    "lever": "Captures 86% agent-pick edge on clarity",
    "kpis": [
      "Exposes all-in landed basket quotes",
      "Publishes structured return & expiry terms",
      "Ready for ChatGPT, Claude & Gemini"
    ],
    "problem": "a16z’s reported 11,000-run test found AI shopping agents chose clearer return policies 86% of the time at equal price—yet Swiggy/Zepto MCP endpoints still leave return terms unstructured.",
    "impact": "Publishes deterministic all-in basket totals, batch shelf life, and machine-legible return/refund rules over UCP and MCP so shopping agents pick and trust the platform.",
    "hitlBranch": "HITL Catalog Governance · Pricing & Legal approve structured policy schemas exposed to external assistants.",
    "systemsRead": [
      "Live Pincode Inventory & Fees",
      "Category Return & Refund Rules",
      "Batch Expiry Windows"
    ],
    "systemsWrite": [
      "UCP / MCP Structured Feed",
      "Itemized Agent Cart Quote"
    ],
    "startupPrecedents": [
      "Swiggy MCP",
      "Zepto MCP",
      "Goodshelf (YC W25)",
      "Dukesell (YC W22)",
      "Trepo (YC F26)"
    ],
    "wedgePilot60d": "Expose machine-readable all-in landed prices and structured return-policy metadata on existing MCP endpoints.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Live Pincode Inventory & Fees, Category Return & Refund Rules for trigger: a16z’s reported 11,000-run test found AI shopping agents chose clearer return policies 86% of the time at equal price—yet Swiggy/Zepto MCP endpoints still leave return terms unstructured."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Batch Expiry Windows against canonical Order-Proof-Customer-Rider rules (Global + India)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Publishes deterministic all-in basket totals, batch shelf life, and machine-legible return/refund rules over UCP and MCP so shopping agents pick and trust the platform. Writes safely to UCP / MCP Structured Feed, Itemized Agent Cart Quote."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Catalog Governance · Pricing & Legal approve structured policy schemas exposed to external assistants. Tracks target: Exposes all-in landed basket quotes."
      }
    ],
    "bom": [
      "Vertex AI Search",
      "MCP / UCP Gateway",
      "Apigee",
      "Deterministic Pricing"
    ]
  },
  {
    "id": "AG06",
    "canonicalId": "AG-AG-06",
    "num": "38",
    "symbol": "Ap",
    "name": "AP2 Mandate Arbitrator",
    "fullName": "Signed AP2 Intent-vs-Cart & Agent-Error Arbitrator",
    "segment": "agentic",
    "segmentLabel": "Checkout, Compliance & Agentic",
    "colorClass": "seg-property",
    "personas": [
      "CX",
      "CXO",
      "EX"
    ],
    "personaRoles": [
      "AI-Assistant Shopper",
      "Platform Architect",
      "Legal"
    ],
    "lifecycleStages": "Agentic Checkout · Dispute Settlement",
    "marketFocus": "Global + India",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H2",
    "horizonKey": "H2",
    "lever": "Cryptographic proof for agent-placed orders",
    "kpis": [
      "Compares signed intent vs. cart mandates",
      "Applies standard return policy cleanly",
      "Preserves consumer dispute rights"
    ],
    "problem": "Indian platforms opened ordering to outside AI assistants without stating who is liable when an assistant buys the wrong item; no card/UPI agent-error dispute code exists yet.",
    "impact": "Verifies Google AP2 cryptographic intent, cart, and payment mandates on every external assistant order and settles agent-mistake disputes under clear published return rules.",
    "hitlBranch": "HITL Dispute Gate · Mismatches between user intent mandate and merchant cart auto-approve standard return; ambiguous cases escalate to HITL.",
    "systemsRead": [
      "AP2 Intent Mandate Signature",
      "AP2 Cart & Payment Mandate",
      "Platform Return Policy"
    ],
    "systemsWrite": [
      "Verified Agent Order Receipt",
      "Automated Agent-Error Refund"
    ],
    "startupPrecedents": [
      "Google AP2 & UCP",
      "OpenAI / Stripe ACP",
      "Mastercard Agent Pay",
      "Walmart Agent Gateway"
    ],
    "wedgePilot60d": "Implement AP2 intent + cart mandate verification and publish explicit return/refund rules for external assistant orders.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors AP2 Intent Mandate Signature, AP2 Cart & Payment Mandate for trigger: Indian platforms opened ordering to outside AI assistants without stating who is liable when an assistant buys the wrong item; no card/UPI agent-error dispute code exists yet."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Platform Return Policy against canonical Order-Proof-Customer-Rider rules (Global + India)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Verifies Google AP2 cryptographic intent, cart, and payment mandates on every external assistant order and settles agent-mistake disputes under clear published return rules. Writes safely to Verified Agent Order Receipt, Automated Agent-Error Refund."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Dispute Gate · Mismatches between user intent mandate and merchant cart auto-approve standard return; ambiguous cases escalate to HITL. Tracks target: Compares signed intent vs. cart mandates."
      }
    ],
    "bom": [
      "AP2 / UCP Protocol SDK",
      "Cloud KMS Signing",
      "ADK Dispute Agent",
      "Cloud Audit Logs"
    ]
  },
  {
    "id": "AG07",
    "canonicalId": "AG-AG-07",
    "num": "39",
    "symbol": "Up",
    "name": "UPI Reserve Pay Guardian",
    "fullName": "Delegated Agent Spend-Cap & UPI Reserve Pay Guard",
    "segment": "agentic",
    "segmentLabel": "Checkout, Compliance & Agentic",
    "colorClass": "seg-property",
    "personas": [
      "CX",
      "EX",
      "CXO"
    ],
    "personaRoles": [
      "AI-Assistant Shopper",
      "Payments Lead"
    ],
    "lifecycleStages": "Agentic Payments · Try-&-Buy",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H2",
    "horizonKey": "H2",
    "lever": "Bounded delegated payments with instant revoke",
    "kpis": [
      "Shopper-set rupee & category caps",
      "Partial capture for OOS / Try-&-Buy",
      "1-tap mandate revocation"
    ],
    "problem": "Shoppers hesitate to let AI assistants pay autonomously without hard spending ceilings, instant pause/revoke controls, and clear partial-capture settlement.",
    "impact": "Enforces user-configured UPI Circle / UPI Reserve Pay caps and merchant-category limits on every agentic or try-and-buy order with full auditability.",
    "hitlBranch": "HITL Step-Up Auth · Any basket change exceeding shopper cap or adding restricted categories requires explicit 1-tap UPI confirmation.",
    "systemsRead": [
      "Shopper Spend-Cap Rules",
      "NPCI UPI Reserve Pay Status",
      "AP2 Cart Hash"
    ],
    "systemsWrite": [
      "Bounded Auth Hold / Capture",
      "Instant Revocation Webhook"
    ],
    "startupPrecedents": [
      "NPCI UPI Circle & Reserve Pay",
      "Razorpay Agentic Payments",
      "Visa Trusted Agent"
    ],
    "wedgePilot60d": "Pilot UPI Reserve Pay bounded authorization holds for repeat grocery replenishment and try-and-buy apparel carts.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Shopper Spend-Cap Rules, NPCI UPI Reserve Pay Status for trigger: Shoppers hesitate to let AI assistants pay autonomously without hard spending ceilings, instant pause/revoke controls, and clear partial-capture settlement."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks AP2 Cart Hash against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Enforces user-configured UPI Circle / UPI Reserve Pay caps and merchant-category limits on every agentic or try-and-buy order with full auditability. Writes safely to Bounded Auth Hold / Capture, Instant Revocation Webhook."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Step-Up Auth · Any basket change exceeding shopper cap or adding restricted categories requires explicit 1-tap UPI confirmation. Tracks target: Shopper-set rupee & category caps."
      }
    ],
    "bom": [
      "NPCI UPI MCP",
      "Deterministic Cap Engine",
      "Spanner Mandate Store",
      "Model Armor"
    ]
  },
  {
    "id": "AG08",
    "canonicalId": "AG-AG-08",
    "num": "40",
    "symbol": "Rg",
    "name": "RWA Gate-Token Mesh",
    "fullName": "Gated-Community Entry, Lift-Rule & Guard-Log Mesh",
    "segment": "agentic",
    "segmentLabel": "Checkout, Compliance & Agentic",
    "colorClass": "seg-property",
    "personas": [
      "CX",
      "PX"
    ],
    "personaRoles": [
      "Apartment Buyer",
      "Delivery Partner",
      "RWA Partner"
    ],
    "lifecycleStages": "Last Mile · Gated Handover",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Neutral gate arrival record & faster entry",
    "kpis": [
      "Pre-validates rider at MyGate/NoBrokerHood",
      "Surfaces society lift/night rules pre-order",
      "Neutral 3rd-party drop timestamp"
    ],
    "problem": "Residential societies ban delivery partners from resident lifts or enforce gate-only night rules—creating unpaid rider waits, resident frustration, and 'delivered but missing' disputes.",
    "impact": "Exchanges pre-authorized delivery tokens with MyGate/NoBrokerHood, displays society rules upfront, and logs neutral guard-desk drop timestamps + photo proof.",
    "hitlBranch": "HITL Dispute Lookup · Guard-desk handover photo and resident pickup OTP resolve missing-at-gate claims automatically.",
    "systemsRead": [
      "MyGate / NoBrokerHood Gate API",
      "Society Lift & Night Rule DB",
      "Rider Arrival GPS"
    ],
    "systemsWrite": [
      "Pre-Approved Gate Pass",
      "Neutral Guard-Desk Drop Log"
    ],
    "startupPrecedents": [
      "MyGate Validated Entries",
      "NoBrokerHood",
      "Veho Perfect Placement",
      "truemetrics (YC S23)"
    ],
    "wedgePilot60d": "Connect MyGate/NoBrokerHood pre-validated drop logs into quick-commerce missing-at-gate dispute checks in 1 city.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors MyGate / NoBrokerHood Gate API, Society Lift & Night Rule DB for trigger: Residential societies ban delivery partners from resident lifts or enforce gate-only night rules—creating unpaid rider waits, resident frustration, and 'delivered but missing' disputes."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Rider Arrival GPS against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Exchanges pre-authorized delivery tokens with MyGate/NoBrokerHood, displays society rules upfront, and logs neutral guard-desk drop timestamps + photo proof. Writes safely to Pre-Approved Gate Pass, Neutral Guard-Desk Drop Log."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Dispute Lookup · Guard-desk handover photo and resident pickup OTP resolve missing-at-gate claims automatically. Tracks target: Pre-validates rider at MyGate/NoBrokerHood."
      }
    ],
    "bom": [
      "Apigee RWA Connectors",
      "Cloud Spanner Handover Log",
      "WhatsApp MCP",
      "Google Maps"
    ]
  },
  {
    "id": "E1",
    "canonicalId": "EN-E1",
    "num": "41",
    "symbol": "Tg",
    "name": "Canonical Trust Graph",
    "fullName": "Canonical Order-Proof-Customer-Rider-Seller Trust Graph",
    "segment": "enabler",
    "segmentLabel": "Core-Safe Platform Enablers",
    "colorClass": "seg-enabler",
    "personas": [
      "CX",
      "EX",
      "PX"
    ],
    "personaRoles": [
      "Platform Architect",
      "CX VP",
      "Trust Lead"
    ],
    "lifecycleStages": "All Lifecycle Stages · Core-Safe Data",
    "marketFocus": "Global + India",
    "autonomy": "L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Single source of truth across OMS/WMS/TMS",
    "kpis": [
      "Links order, pack proof, GPS & refund RRN",
      "Separates seller defects from buyer score",
      "Zero core rip-and-replace"
    ],
    "problem": "Siloed OMS, dark-store WMS, courier TMS, and payment systems produce conflicting versions of truth on every missing-item, COD, and NCH dispute.",
    "impact": "Streams read-only events from existing commerce cores into a unified Cloud Spanner Graph & BigQuery Commerce 360 plane with role-scoped visibility.",
    "hitlBranch": "HITL Data Governance · Strict RBAC ensures customers, riders, sellers, and legal see only authorized slices of the proof graph.",
    "systemsRead": [
      "OMS / Cart Core",
      "Dark-Store & Hub WMS",
      "3PL / Captive TMS",
      "Payment Gateway Webhooks"
    ],
    "systemsWrite": [
      "Unified Proof & Dispute View",
      "Normalized Net-Kept & FCR KPIs"
    ],
    "startupPrecedents": [
      "Synder (YC S21 Ledger)",
      "ClickPost",
      "Delhivery Data Stack"
    ],
    "wedgePilot60d": "Build a read-only Spanner + BigQuery Trust Graph over 1 metro’s OMS, WMS, and PG refund events in 60 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors OMS / Cart Core, Dark-Store & Hub WMS for trigger: Siloed OMS, dark-store WMS, courier TMS, and payment systems produce conflicting versions of truth on every missing-item, COD, and NCH dispute."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Payment Gateway Webhooks against canonical Order-Proof-Customer-Rider rules (Global + India)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Streams read-only events from existing commerce cores into a unified Cloud Spanner Graph & BigQuery Commerce 360 plane with role-scoped visibility. Writes safely to Unified Proof & Dispute View, Normalized Net-Kept & FCR KPIs."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Data Governance · Strict RBAC ensures customers, riders, sellers, and legal see only authorized slices of the proof graph. Tracks target: Links order, pack proof, GPS & refund RRN."
      }
    ],
    "bom": [
      "Cloud Spanner Graph",
      "BigQuery Commerce 360",
      "Pub/Sub",
      "Apigee MCP"
    ]
  },
  {
    "id": "E2",
    "canonicalId": "EN-E2",
    "num": "42",
    "symbol": "Ga",
    "name": "Pre-Action Guardrails",
    "fullName": "Model Armor & Deterministic Pre-Action Policy Gateway",
    "segment": "enabler",
    "segmentLabel": "Core-Safe Platform Enablers",
    "colorClass": "seg-enabler",
    "personas": [
      "EX",
      "CXO"
    ],
    "personaRoles": [
      "CTO / Architect",
      "Trust & Support Leads"
    ],
    "lifecycleStages": "All Automated Actions · Safety",
    "marketFocus": "Global + India",
    "autonomy": "L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Zero rogue agent refunds or silent bans",
    "kpis": [
      "Inspects every refund/block before execution",
      "Blocks prompt injections & fake photos",
      "Enforces hard bot-loop caps"
    ],
    "problem": "Autonomous commerce agents can issue unverified refunds (Salus’s core example), fall for prompt injections, or silently lock genuine accounts without audit trails.",
    "impact": "Separates conversational LLMs from deterministic money/eligibility engines and validates every tool call inline through Model Armor and Agent Gateway.",
    "hitlBranch": "Mandatory HITL Gate · High-value payouts, account bans, and borderline forensics (70–90% confidence) require named human approval.",
    "systemsRead": [
      "Agent Tool-Call Payload",
      "Deterministic Policy & Cap Rules",
      "Model Armor Forensics"
    ],
    "systemsWrite": [
      "Allow / Block / Escalate Decision",
      "Immutable Cloud Audit Log"
    ],
    "startupPrecedents": [
      "Salus (YC W26)",
      "Swiggy Deterministic Money Layer",
      "Model Armor"
    ],
    "wedgePilot60d": "Wrap 1 existing automated refund or cancellation bot behind Agent Gateway + Model Armor pre-action checks in 30 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Agent Tool-Call Payload, Deterministic Policy & Cap Rules for trigger: Autonomous commerce agents can issue unverified refunds (Salus’s core example), fall for prompt injections, or silently lock genuine accounts without audit trails."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Model Armor Forensics against canonical Order-Proof-Customer-Rider rules (Global + India)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Separates conversational LLMs from deterministic money/eligibility engines and validates every tool call inline through Model Armor and Agent Gateway. Writes safely to Allow / Block / Escalate Decision, Immutable Cloud Audit Log."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "Mandatory HITL Gate · High-value payouts, account bans, and borderline forensics (70–90% confidence) require named human approval. Tracks target: Inspects every refund/block before execution."
      }
    ],
    "bom": [
      "Model Armor",
      "Agent Gateway",
      "SPIFFE Identity",
      "Cloud Audit Logs"
    ]
  },
  {
    "id": "E3",
    "canonicalId": "EN-E3",
    "num": "43",
    "symbol": "Rc",
    "name": "India Regulatory Sentinel",
    "fullName": "CCPA 2026, RBI, FSSAI, Karnataka Gig & DPDP Sentinel",
    "segment": "enabler",
    "segmentLabel": "Core-Safe Platform Enablers",
    "colorClass": "seg-enabler",
    "personas": [
      "CXO",
      "EX"
    ],
    "personaRoles": [
      "General Counsel",
      "Compliance Officer"
    ],
    "lifecycleStages": "Checkout · Refunds · Workforce · Privacy",
    "marketFocus": "India Focus",
    "autonomy": "L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Continuous audit across 5 Indian mandates",
    "kpis": [
      "2026 E-Com Rules & 30-day prior price",
      "RBI PA source refunds & T+5 watch",
      "DPDP May 2027 3-yr erasure & Karnataka Gig"
    ],
    "problem": "Five overlapping Indian regulatory regimes (CCPA 2026 Rules, Legal Metrology, FSSAI shelf-life, RBI refunds, Karnataka Gig Act, DPDP May 2027) now directly govern CX workflows.",
    "impact": "Encodes statutory clocks, consent rules, dark-pattern checks, and 3-year DPDP inactivity sweeps as deterministic guardrails inside India VPC-SC regions.",
    "hitlBranch": "HITL Legal Sign-Off · General Counsel signs annual self-audit certificates and approves statutory rule updates.",
    "systemsRead": [
      "Checkout & Invoice Streams",
      "Refund RRN & Gig Deduction Logs",
      "DPDP Inactivity & Consent Vault"
    ],
    "systemsWrite": [
      "Statutory Compliance Alerts",
      "Audit-Ready Regulator Exports"
    ],
    "startupPrecedents": [
      "darkpattern.in",
      "Invield",
      "Consentin (Leegality)",
      "Concur"
    ],
    "wedgePilot60d": "Stand up automated compliance telemetry for 2026 Dark-Pattern Certificates, RBI source refunds, and DPDP 3-year erasure.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Checkout & Invoice Streams, Refund RRN & Gig Deduction Logs for trigger: Five overlapping Indian regulatory regimes (CCPA 2026 Rules, Legal Metrology, FSSAI shelf-life, RBI refunds, Karnataka Gig Act, DPDP May 2027) now directly govern CX workflows."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks DPDP Inactivity & Consent Vault against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Encodes statutory clocks, consent rules, dark-pattern checks, and 3-year DPDP inactivity sweeps as deterministic guardrails inside India VPC-SC regions. Writes safely to Statutory Compliance Alerts, Audit-Ready Regulator Exports."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Legal Sign-Off · General Counsel signs annual self-audit certificates and approves statutory rule updates. Tracks target: 2026 E-Com Rules & 30-day prior price."
      }
    ],
    "bom": [
      "VPC-SC & CMEK (Mumbai/Delhi)",
      "DPDP Consent Vault",
      "Deterministic Policy Engine",
      "Cloud Audit Logs"
    ]
  },
  {
    "id": "E4",
    "canonicalId": "EN-E4",
    "num": "44",
    "symbol": "Vv",
    "name": "Vernacular Voice Hub",
    "fullName": "11+ Indian Language Voice & WhatsApp Omnichannel Hub",
    "segment": "enabler",
    "segmentLabel": "Core-Safe Platform Enablers",
    "colorClass": "seg-enabler",
    "personas": [
      "CX",
      "PX"
    ],
    "personaRoles": [
      "Tier-3 Buyers",
      "Riders",
      "Sellers"
    ],
    "lifecycleStages": "Discovery · Confirmation · Support",
    "marketFocus": "India Focus",
    "autonomy": "L3–L4",
    "autonomyKey": "L4",
    "horizon": "H1",
    "horizonKey": "H1",
    "lever": "Zero-app Hindi & regional voice everywhere",
    "kpis": [
      "11+ Indian languages & Hinglish",
      "Persistent cross-channel memory",
      "Serves buyers, riders & sellers equally"
    ],
    "problem": "English-only text UIs and rigid IVRs exclude Tier-2/3 shoppers, vernacular delivery partners, and small-town sellers during high-stress exceptions.",
    "impact": "Delivers low-latency Chirp 3 + Gemini Live voice and stateful WhatsApp experiences across pre-buy clarity, COD checks, post-order claims, and worker payout help.",
    "hitlBranch": "HITL Warm Transfer · Complex or high-distress calls transfer to regional specialists with full translated summary.",
    "systemsRead": [
      "Chirp 3 Speech Stream",
      "Firestore Conversation Memory",
      "Order & Payout Context"
    ],
    "systemsWrite": [
      "Spoken & WhatsApp Responses",
      "Translated Human Escalation Card"
    ],
    "startupPrecedents": [
      "Sarvam AI",
      "Bolna AI (YC F25)",
      "Ringg AI",
      "Uplift AI (YC S25)",
      "Meesho Vaani"
    ],
    "wedgePilot60d": "Connect 1 Hindi/regional WhatsApp + voice exception flow (COD confirm or rider payout help) in 45 days.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Chirp 3 Speech Stream, Firestore Conversation Memory for trigger: English-only text UIs and rigid IVRs exclude Tier-2/3 shoppers, vernacular delivery partners, and small-town sellers during high-stress exceptions."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks Order & Payout Context against canonical Order-Proof-Customer-Rider rules (India Focus)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Delivers low-latency Chirp 3 + Gemini Live voice and stateful WhatsApp experiences across pre-buy clarity, COD checks, post-order claims, and worker payout help. Writes safely to Spoken & WhatsApp Responses, Translated Human Escalation Card."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Warm Transfer · Complex or high-distress calls transfer to regional specialists with full translated summary. Tracks target: 11+ Indian languages & Hinglish."
      }
    ],
    "bom": [
      "Gemini Live API",
      "Chirp 3 Vernacular",
      "GECX Agent Studio",
      "Firestore Memory Bank"
    ]
  },
  {
    "id": "E5",
    "canonicalId": "EN-E5",
    "num": "45",
    "symbol": "Op",
    "name": "Open Agentic Protocol Mesh",
    "fullName": "Unified MCP, UCP, A2A, AP2 & UPI Protocol Mesh",
    "segment": "enabler",
    "segmentLabel": "Core-Safe Platform Enablers",
    "colorClass": "seg-enabler",
    "personas": [
      "CXO",
      "EX"
    ],
    "personaRoles": [
      "Platform Architect",
      "Payments Lead"
    ],
    "lifecycleStages": "External Assistants · Ecosystem APIs",
    "marketFocus": "Global + India",
    "autonomy": "L4",
    "autonomyKey": "L4",
    "horizon": "H2",
    "horizonKey": "H2",
    "lever": "One governed gateway for agentic commerce",
    "kpis": [
      "Standardizes MCP, UCP, AP2 & UPI",
      "Zero vendor lock-in across assistants",
      "Rate-limited, signed & audited"
    ],
    "problem": "Integrating external AI assistants (ChatGPT, Claude, Gemini), courier APIs, RWA gate apps, and NPCI agent payment rails ad hoc creates brittle security and liability gaps.",
    "impact": "Exposes catalog, checkout, return-policy, and signed-mandate endpoints uniformly over Apigee MCP/UCP/AP2/A2A rails with full SPIFFE attribution.",
    "hitlBranch": "HITL Partner Onboarding · Security & Legal approve external assistant scopes, spend limits, and return-liability contracts.",
    "systemsRead": [
      "Internal OMS / Catalog / Policy APIs",
      "External Assistant Requests",
      "NPCI UPI / Card Rails"
    ],
    "systemsWrite": [
      "Governed MCP / UCP Endpoints",
      "Signed AP2 Transaction Receipts"
    ],
    "startupPrecedents": [
      "Google AP2 & UCP",
      "OpenAI / Stripe ACP",
      "Razorpay Agentic",
      "Swiggy & Zepto MCP"
    ],
    "wedgePilot60d": "Place existing or planned MCP catalog/order endpoints behind an Apigee + AP2 mandate verification gateway.",
    "loop": [
      {
        "phase": "01 · PERCEIVE",
        "title": "Exception & Signal Ingest",
        "detail": "Monitors Internal OMS / Catalog / Policy APIs, External Assistant Requests for trigger: Integrating external AI assistants (ChatGPT, Claude, Gemini), courier APIs, RWA gate apps, and NPCI agent payment rails ad hoc creates brittle security and liability gaps."
      },
      {
        "phase": "02 · REASON",
        "title": "Deterministic & Context Audit",
        "detail": "Cross-checks NPCI UPI / Card Rails against canonical Order-Proof-Customer-Rider rules (Global + India)."
      },
      {
        "phase": "03 · ACT (MCP)",
        "title": "Controlled Write-Back",
        "detail": "Exposes catalog, checkout, return-policy, and signed-mandate endpoints uniformly over Apigee MCP/UCP/AP2/A2A rails with full SPIFFE attribution. Writes safely to Governed MCP / UCP Endpoints, Signed AP2 Transaction Receipts."
      },
      {
        "phase": "04 · VERIFY",
        "title": "HITL Gate & Outcome Closure",
        "detail": "HITL Partner Onboarding · Security & Legal approve external assistant scopes, spend limits, and return-liability contracts. Tracks target: Standardizes MCP, UCP, AP2 & UPI."
      }
    ],
    "bom": [
      "Apigee API Management",
      "MCP / UCP / A2A / AP2",
      "NPCI UPI Reserve Pay",
      "SPIFFE Identity"
    ]
  }
];

export const ORCHESTRATION_CHOREOGRAPHIES = [
  {
    "id": "CH-01",
    "title": "Quick-Commerce Sealed-Bag Missing Item → Symmetric Proof, Source Refund & Rider Shield",
    "trigger": "Customer Reports Missing Item in Sealed Grocery Bag (or AI-Altered Damage Photo)",
    "agent_sequence": [
      "QC01",
      "QC05",
      "QC04",
      "AG04"
    ]
  },
  {
    "id": "CH-02",
    "title": "Marketplace COD Price-Drop Refusal → Visible Recourse & Vernacular Address Rescue",
    "trigger": "High-RTO COD Order Placed Ahead of Festival Sale Drop in Tier-3 Town",
    "agent_sequence": [
      "MK03",
      "MK01",
      "MK02",
      "FA01",
      "MK06"
    ]
  },
  {
    "id": "CH-03",
    "title": "High-Value Electronics Empty-Box Prevention → Guided Open-Box & Instant Source Reversal",
    "trigger": "₹45,000 Smartphone Ordered With Risk of Hub Tampering or DOA Fault",
    "agent_sequence": [
      "HV02",
      "HV01",
      "HV05",
      "HV06",
      "HV04"
    ]
  },
  {
    "id": "CH-04",
    "title": "External AI Assistant Order Mistake → AP2 Mandate Check, Self-Audit & UPI Source Settlement",
    "trigger": "External MCP Assistant Orders Wrong Brand Under UPI Reserve Pay Cap",
    "agent_sequence": [
      "AG05",
      "AG07",
      "AG06",
      "AG01",
      "AG04"
    ]
  }
];
