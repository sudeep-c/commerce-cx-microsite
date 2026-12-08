export const MARKETPLACE_JOURNEYS = {
  'mk-cxo-1': [
    {
      step: 1, stage: 'COD Economics', shortLabel: '187M Undelivered COD Shipments',
      friction: '72.00% COD share with 75.85% success vs. 96.39% prepaid (Meesho RHP H1 FY26) drains two-way freight across value orders averaging ~₹274.',
      howSolved: 'Replaces blunt COD bans with vernacular pre-dispatch confirmation, small prepaid nudges, and visible two-price recourse options.',
      agentId: 'MK01', agentLabel: 'COD Refusal Verifier', valueHighlight: 'Target −25–35% COD RTO', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Price Drops', shortLabel: 'Sale-Event COD Refusals',
      friction: 'Bandi et al. (2M+ Indian transactions) show shoppers pick COD when anticipating price drops, then refuse the parcel if the price falls.',
      howSolved: 'Monitors post-order price drops across live COD shipments and auto-offers instant price-difference credit to keep the handover.',
      agentId: 'MK02', agentLabel: 'Price-Drop Protection Agent', valueHighlight: 'Converts refusals to keeps', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Tier-3 Growth', shortLabel: '88–90% Orders Outside Top-8 Cities',
      friction: 'Unstructured regional addresses and text-heavy English apps depress conversion and inflate failed delivery attempts in Bharat.',
      howSolved: 'Combines Geo-LLM state-level address resolution with Hindi/regional voice shopping (cf. Vaani) that clarifies size and fabric pre-order.',
      agentId: 'MK04', agentLabel: 'Vernacular Voice Concierge', valueHighlight: 'Higher close · fewer returns', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Catalog Trust', shortLabel: '1–2 Star Defects Hidden by Averages',
      friction: 'Average star ratings hide surging 1-star defect batches on cheap listings until customers suffer high return friction.',
      howSolved: 'Forecasts Net Quality Detractor ratios per SKU and seller category, demoting defective catalogues proactively in feed ranking.',
      agentId: 'MK07', agentLabel: 'Quality-Detractor Guard', valueHighlight: 'Proactive defect demotion', autonomy: 'L4'
    },
    {
      step: 5, stage: 'Zero-Comm Fit', shortLabel: 'Seller Freight vs. Platform Margin',
      friction: 'Zero-commission marketplaces earn from logistics fees; unchecked return legs squeeze sellers and erode long-term supply quality.',
      howSolved: 'Balances logistics cost savings with automated seller wrong-return validation and fair cost allocation across Valmo and 3PLs.',
      agentId: 'MK06', agentLabel: 'Seller Return Arbitrator', valueHighlight: 'Faster fair seller payouts', autonomy: 'L3–L4'
    }
  ],
  'mk-cxo-2': [
    {
      step: 1, stage: 'Address Graph', shortLabel: '30% Wrong Pincodes & Misroutes',
      friction: 'Median Indian PIN codes span ~90 sq km and unstructured landmark addresses drive failed first-attempt deliveries.',
      howSolved: 'Deploys state-trained Geo-LLM + DIGIPIN + successful-delivery GPS ground truth to cut last-mile misroutes by >50%.',
      agentId: 'MK03', agentLabel: 'Geo-LLM & DIGIPIN Resolver', valueHighlight: 'Target >50% fewer misroutes', autonomy: 'L4'
    },
    {
      step: 2, stage: 'Fraud Rings', shortLabel: '₹5.5 Cr Seller + Fake-Buyer Collusion',
      friction: 'Organized rings create fake buyer accounts to order, swap, and claim refunds—costing crores across months before manual audits catch them.',
      howSolved: 'Links device fingerprints, address graphs, and seller return anomalies in real time to freeze collusive rings pre-payout.',
      agentId: 'MK08', agentLabel: 'Counterfeit & Ring Sentinel', valueHighlight: 'Real-time collusion stop', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Fake Attempts', shortLabel: 'Couriers Marking "Unavailable" Blind',
      friction: 'Overloaded routes (100+ parcels/day) prompt fake "customer unavailable" NDR logs, turning genuine COD orders into costly RTOs.',
      howSolved: 'Triggers instant WhatsApp/voice verification to the customer on every failed-attempt mark and scores courier integrity by pincode.',
      agentId: 'HV08', agentLabel: 'Fake-Attempt & NDR Guard', valueHighlight: 'Catches fake NDR closures', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Support Truth', shortLabel: 'Defining Voice-Bot "Resolution"',
      friction: '60,000+ daily Hindi/English voice calls claim 95% resolution, yet undefined metrics mask unresolved Tier-3 refund callbacks.',
      howSolved: 'Audits every voice interaction on 7-day zero-reopen rate and actual bank/UPI payout completion.',
      agentId: 'MK05', agentLabel: 'Outcome Voice Resolution', valueHighlight: 'Verified bank-credit FCR', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Unified Graph', shortLabel: 'Fragmented 3PL & Captive Definitions',
      friction: 'Couriers count RTO legs differently (1 vs. 2 shipments, ~₹7/parcel gap) and filings count handover "regardless of return".',
      howSolved: 'Normalizes net delivered-and-kept rates, RTO root causes, and seller dispute outcomes inside one BigQuery Trust Graph.',
      agentId: 'E1', agentLabel: 'Canonical Trust Graph', valueHighlight: '1 apples-to-apples metric', autonomy: 'L4'
    }
  ],
  'mk-cx-1': [
    {
      step: 1, stage: 'Voice Search', shortLabel: 'Typing Regional Terms Fails Search',
      friction: 'Sunita struggles with English filters and sizes, risking ordering the wrong fabric or fit that she will later have to return.',
      howSolved: 'Lets her speak naturally in Hindi to ask about size, material, and wash care before tapping Buy.',
      agentId: 'MK04', agentLabel: 'Vernacular Voice Concierge', valueHighlight: 'Natural Hindi pre-buy Q&A', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Clear Choice', shortLabel: 'Confusing Return Rules at Checkout',
      friction: 'She picks a cheaper listing without realizing it only allows wrong/defective returns with unboxing video proof.',
      howSolved: 'Explains the two-price difference clearly in Hindi audio + visual GenUI card before she confirms the order.',
      agentId: 'FA01', agentLabel: 'Visible Two-Price Engine', valueHighlight: 'Informed consent pre-order', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Landmark Pin', shortLabel: 'Courier Cannot Find Landmark Address',
      friction: 'Her town address relies on local shop landmarks rather than street numbers, leading to failed delivery calls.',
      howSolved: 'Converts her spoken landmark into a precise H3/DIGIPIN coordinate and confirms delivery slot on WhatsApp.',
      agentId: 'MK03', agentLabel: 'Geo-LLM & DIGIPIN Resolver', valueHighlight: 'First-attempt village drop', autonomy: 'L4'
    },
    {
      step: 4, stage: 'Voice Return', shortLabel: 'Wrong Colour Arrived — Stuck in Menus',
      friction: 'A wrong item arrives and she cannot navigate English photo-upload forms or support bots.',
      howSolved: 'Guides her in calm Hindi voice over phone/WhatsApp to snap one clear photo and schedules reverse pickup immediately.',
      agentId: 'MK05', agentLabel: 'Outcome Voice Resolution', valueHighlight: 'Zero English menu barrier', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'COD Refund', shortLabel: 'Where Does Her Cash Refund Go?',
      friction: 'She paid cash at the door and worries her refund is trapped in an app balance she does not understand.',
      howSolved: 'Sends a verified Hindi UPI/bank payout link and tracks credit arrival straight to her bank account.',
      agentId: 'AG04', agentLabel: 'RBI Source Refund Tracker', valueHighlight: 'Direct UPI/bank settlement', autonomy: 'L4'
    }
  ],
  'mk-cx-2': [
    {
      step: 1, stage: 'Price Check', shortLabel: 'Fake Festival Strike-Through Prices',
      friction: 'Rohan suspects a "50% off" festive discount was inflated yesterday, fueling distrust and return-and-rebuy games.',
      howSolved: 'Shows the verified lowest price over the past 30 days alongside the current deal per the 2026 E-Commerce Rules.',
      agentId: 'AG02', agentLabel: '30-Day Prior-Price Guard', valueHighlight: 'Audited 30-day price anchor', autonomy: 'L4'
    },
    {
      step: 2, stage: 'COD Strategy', shortLabel: 'Picks COD Expecting a Price Drop',
      friction: 'He chooses COD so he can walk away at the door if a flash sale drops the price ₹150 tomorrow.',
      howSolved: 'Offers an instant automated post-order price-drop credit on prepaid orders—removing his reason to refuse COD.',
      agentId: 'MK02', agentLabel: 'Price-Drop Protection Agent', valueHighlight: 'Shifts COD buyers to prepaid', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Score Surprise', shortLabel: 'COD Silently Removed at Checkout',
      friction: 'After two past refusals, COD vanishes silently across multiple D2C/marketplace checkouts with no explanation.',
      howSolved: 'Explains clearly why a small part-payment or prepaid option is shown and gives a transparent route to rebuild status.',
      agentId: 'FA02', agentLabel: 'Activity Report & Appeal', valueHighlight: 'Zero mystery checkout blocks', autonomy: 'L3'
    },
    {
      step: 4, stage: 'Delivery Check', shortLabel: 'Fake "Refused" Status While Home',
      friction: 'The courier marks his festive parcel "customer refused" without visiting, cancelling his deal price.',
      howSolved: 'Sends an immediate 1-tap WhatsApp confirmation check when NDR is logged and forces genuine re-attempt.',
      agentId: 'HV08', agentLabel: 'Fake-Attempt & NDR Guard', valueHighlight: 'Protects deal from fake NDR', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Fast Refund', shortLabel: 'Refund Delayed Past Festive Window',
      friction: 'When he cancels a delayed order, his money stays locked for 7 days instead of returning immediately.',
      howSolved: 'Executes single-step cancellation + instant source reversal with live RRN tracking.',
      agentId: 'AG04', agentLabel: 'RBI Source Refund Tracker', valueHighlight: 'Sub-hour UPI reversal', autonomy: 'L4'
    }
  ],
  'mk-ex-1': [
    {
      step: 1, stage: 'Risk Triage', shortLabel: 'High-RTO Orders Shipping Blind',
      friction: '24% COD undelivered volume burns partner logistics capacity unless high-risk addresses and numbers are triaged before pickup.',
      howSolved: 'Scores orders pre-manifest on address quality, history, and phone reachability—triggering verification rather than blind auto-cancel.',
      agentId: 'MK01', agentLabel: 'COD Refusal Verifier', valueHighlight: 'Targeted verification queue', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Monkey Text', shortLabel: 'Promo-Abuse Fake Addresses',
      friction: 'Discount abusers type random gibberish strings and multi-account device clones to farm new-user coupons.',
      howSolved: 'Detects gibberish addresses, cloned apps, and device clusters before a single parcel is packed.',
      agentId: 'MK08', agentLabel: 'Counterfeit & Ring Sentinel', valueHighlight: 'Stops promo abuse pre-pack', autonomy: 'L4'
    },
    {
      step: 3, stage: 'False Positives', shortLabel: 'Honest Buyers Caught in Cross-Site Bans',
      friction: 'Aggressive cross-merchant scores flag shared family numbers or legitimate high-return shoppers without review.',
      howSolved: 'Applies confidence bands (70–90% routed to HITL/soft warning) and tracks Restriction Reversal-on-Appeal rates.',
      agentId: 'FA02', agentLabel: 'Activity Report & Appeal', valueHighlight: 'Tracks false-block reversals', autonomy: 'L3'
    },
    {
      step: 4, stage: 'Seller Collusion', shortLabel: 'Coordinated Seller-Buyer Fraud Rings',
      friction: 'Rogue sellers partner with fake buyer accounts to trigger mass wrong-return reimbursements.',
      howSolved: 'Runs BigQuery graph anomaly detection across seller payout spikes, return clusters, and shared bank/device edges.',
      agentId: 'MK08', agentLabel: 'Counterfeit & Ring Sentinel', valueHighlight: 'Halts crores in ring leakage', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Policy Guard', shortLabel: 'Model Drift & DPDP Profiling Rules',
      friction: 'Silent automated scoring risks drifting on new Tier-3 cohorts and violating upcoming data-governance transparency rules.',
      howSolved: 'Logs every scoring decision and reason code inside Model Armor & Cloud Audit Logs for continuous bias and DPDP review.',
      agentId: 'E2', agentLabel: 'Pre-Action Guardrails', valueHighlight: 'Auditable risk decisions', autonomy: 'L4'
    }
  ],
  'mk-ex-2': [
    {
      step: 1, stage: 'Call Deflection', shortLabel: '60K Daily Calls With Unclear Resolution',
      friction: 'Voice-bot dashboards celebrate 95% containment, yet repeat callers overwhelm Level-2 Hindi agents.',
      howSolved: 'Replaces hang-up containment with 7-day zero-reopen and bank-credit completion metrics across every voice flow.',
      agentId: 'MK05', agentLabel: 'Outcome Voice Resolution', valueHighlight: 'Measures true voice FCR', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Dialects', shortLabel: 'Code-Mixed Accents Break Static IVR',
      friction: 'Bhojpuri, Marathi, Tamil, and Hinglish callers get misunderstood on order IDs and return reasons.',
      howSolved: 'Uses Chirp 3 + Gemini Live vernacular models tuned for noisy mobile audio and regional product names.',
      agentId: 'E4', agentLabel: 'Vernacular Voice Hub', valueHighlight: '11+ Indian languages live', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Handoff Context', shortLabel: 'Repeat-Your-Order Human Transfers',
      friction: 'When voice bots escalate to Vikram’s human agents, customers must repeat their order ID and complaint from scratch.',
      howSolved: 'Passes structured transcript, order proof, and deterministic refund eligibility straight into the agent workbench.',
      agentId: 'FA05', agentLabel: 'Zero-Loop Escalation Router', valueHighlight: 'Zero repeat-story handoffs', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Refund Action', shortLabel: 'Agents Lack Clear Refund Authority',
      friction: 'Support reps toggle 4 screens to check courier status, seller approval, and UPI payout status.',
      howSolved: 'Executes bounded refunds inside deterministic policy caps in one action while escalating exceptions with evidence attached.',
      agentId: 'E2', agentLabel: 'Pre-Action Guardrails', valueHighlight: 'Bounded 1-click resolution', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Root Cause', shortLabel: 'Bad Sellers Keep Generating Tickets',
      friction: 'Support absorbs thousands of repeat tickets on the same defective SKU without feeding back into catalogue ranking.',
      howSolved: 'Streams verified defect reasons directly into the Quality-Detractor ranking model to suppress bad listings fast.',
      agentId: 'MK07', agentLabel: 'Quality-Detractor Guard', valueHighlight: 'Closes support-to-rank loop', autonomy: 'L4'
    }
  ],
  'mk-px-1': [
    {
      step: 1, stage: 'Two-Price Set', shortLabel: 'Choosing Return Margin vs. Volume',
      friction: 'Harish pays reverse freight on every change-of-mind return under zero commission, squeezing ₹250 apparel margins.',
      howSolved: 'Simulates optimal "All Return" vs. "Wrong/Defective Return" price spreads per SKU using live category return curves.',
      agentId: 'FA01', agentLabel: 'Visible Two-Price Engine', valueHighlight: 'Protects seller unit margin', autonomy: 'L3'
    },
    {
      step: 2, stage: 'Pack Proof', shortLabel: 'Proving Correct Dispatch at ₹1/Order',
      friction: 'When a buyer returns a worn rag or empty box, Harish loses the dispute unless he manually uploads pack footage within 7 days.',
      howSolved: 'Auto-links ₹1 scan-to-record packing video (cf. Shiptape/TrackVid) to the order ID for instant evidence matching.',
      agentId: 'HV02', agentLabel: 'Chain-of-Custody Auditor', valueHighlight: 'Automated pack-clip index', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'COD Filter', shortLabel: 'High-Risk COD Burning Two-Way Freight',
      friction: 'Sending ₹299 COD parcels to fake or high-RTO numbers wipes out profit on 4 good orders.',
      howSolved: 'Flags high-RTO orders before dispatch for automated WhatsApp/voice confirmation or prepaid conversion.',
      agentId: 'MK01', agentLabel: 'COD Refusal Verifier', valueHighlight: 'Cuts avoidable seller RTO', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Return Claim', shortLabel: 'Slow Seller Protection Fund Tickets',
      friction: 'Filing manual Supplier Panel / SPF claim tickets with label photos takes hours every week.',
      howSolved: 'Compares return-unboxing photos against dispatch clips with Vertex Multimodal and settles verified claims in hours.',
      agentId: 'MK06', agentLabel: 'Seller Return Arbitrator', valueHighlight: 'Automated claim settlement', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Listing Health', shortLabel: 'Sudden Catalogue Visibility Drops',
      friction: 'Sellers see sudden 80% view drops from quality penalties without knowing which size or batch triggered 1-star reviews.',
      howSolved: 'Explains exact defect drivers (e.g., "size M runs 1 inch tight") in Gujarati/Hindi so Harish fixes the batch before delisting.',
      agentId: 'MK07', agentLabel: 'Quality-Detractor Guard', valueHighlight: 'Actionable defect coaching', autonomy: 'L3'
    }
  ]
};
