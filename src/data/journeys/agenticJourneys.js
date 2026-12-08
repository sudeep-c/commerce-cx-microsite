export const AGENTIC_JOURNEYS = {
  'ag-cxo-1': [
    {
      step: 1, stage: 'Agent Shelf', shortLabel: 'External AI Agents Skipping Opaque Terms',
      friction: 'a16z’s reported 11,000-run test found shopping agents picked the clearer return policy 86% of the time at equal price—filtering out vague listings.',
      howSolved: 'Publishes machine-legible all-in prices, stock, shelf life, and return policies via UCP and MCP endpoints.',
      agentId: 'AG05', agentLabel: 'UCP / MCP Storefront Agent', valueHighlight: '86% agent-pick edge on clarity', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Signed Proof', shortLabel: 'Undefined Liability on Agent Mistakes',
      friction: 'Swiggy and Zepto opened MCP ordering, yet no Indian platform publishes who pays when an outside assistant orders the wrong SKU.',
      howSolved: 'Adopts Google AP2 signed intent + cart + payment mandates so every agent order carries cryptographic proof verifiable by both sides.',
      agentId: 'AG06', agentLabel: 'AP2 Mandate Arbitrator', valueHighlight: 'Cryptographic intent-to-cart', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Action Guards', shortLabel: 'Rogue Agent Refunds & Tool Calls',
      friction: 'Autonomous support and commerce agents risk issuing unverified refunds or bypassing policy caps (the exact gap YC W26 Salus targets).',
      howSolved: 'Separates LLM dialogue from deterministic money/order services and enforces Model Armor + Agent Gateway pre-execution checks.',
      agentId: 'E2', agentLabel: 'Pre-Action Guardrails', valueHighlight: '100% deterministic money ops', autonomy: 'L4'
    },
    {
      step: 4, stage: 'ETA Audit', shortLabel: 'Checkout Promise Never Externally Audited',
      friction: 'Internal ETA models optimize conversion while masking pincode-level lateness that erodes repeat frequency.',
      howSolved: 'Audits checkout promise accuracy across stores and weather bands, publishing transparent reliability metrics without rider pressure.',
      agentId: 'AG03', agentLabel: 'On-Time Health Publisher', valueHighlight: 'Auditable promise reliability', autonomy: 'L3'
    },
    {
      step: 5, stage: 'Open Mesh', shortLabel: 'Point-to-Point Protocol Fragmentation',
      friction: 'Integrating ChatGPT ACP, Google AP2/UCP, NPCI UPI Reserve Pay, and courier APIs separately creates fragile spaghetti code.',
      howSolved: 'Standardizes external assistant, payment, and courier rails behind one Apigee + ADK Open Protocol Mesh.',
      agentId: 'E5', agentLabel: 'Open Agentic Protocol Mesh', valueHighlight: 'One gateway for MCP/AP2/UPI', autonomy: 'L4'
    }
  ],
  'ag-cxo-2': [
    {
      step: 1, stage: '2026 Certs', shortLabel: 'Displayed Self-Audit Certificate Liability',
      friction: 'The 2026 E-Commerce Amendment Rules require a prominently displayed yearly dark-pattern certificate; Zepto was reportedly fined weeks after declaring clean.',
      howSolved: 'Runs continuous automated checkout flow audits against all 13 CCPA patterns so displayed certificates match live production UI.',
      agentId: 'AG01', agentLabel: 'Dark-Pattern Self-Audit', valueHighlight: 'Continuous certificate proof', autonomy: 'L4'
    },
    {
      step: 2, stage: '30-Day Price', shortLabel: 'Mandatory 30-Day Prior-Price Rule',
      friction: '2026 Rules mandate showing the lowest price charged in the prior 30 days whenever a price reduction is announced.',
      howSolved: 'Computes authoritative 30-day SKU price floors in BigQuery and blocks non-compliant strike-through promos before launch.',
      agentId: 'AG02', agentLabel: '30-Day Prior-Price Guard', valueHighlight: '100% promo anchor compliance', autonomy: 'L4'
    },
    {
      step: 3, stage: 'RBI Refunds', shortLabel: 'Wallet-Default Refunds Violating RBI/CCPA',
      friction: 'RBI PA directions require original-method refunds unless specifically instructed otherwise, and CCPA rejected Ola’s coupon-only flow.',
      howSolved: 'Routes all refunds to original payment source by default (requiring explicit opt-in for wallet) and tracks T+5 RRN deadlines.',
      agentId: 'AG04', agentLabel: 'RBI Source Refund Tracker', valueHighlight: 'Zero forced-wallet exposure', autonomy: 'L4'
    },
    {
      step: 4, stage: 'Agent Caps', shortLabel: 'UPI Agentic Payments & Dispute Rights',
      friction: 'NPCI’s UPI Circle and Reserve Pay enable delegated payments while agent liability rules are still forming.',
      howSolved: 'Enforces per-order spending caps, instant revocation, and full consumer dispute preservation on every delegated payment.',
      agentId: 'AG07', agentLabel: 'UPI Reserve Pay Guardian', valueHighlight: 'Bounded delegated payments', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'DPDP 2027', shortLabel: '3-Year Inactivity Erasure & Consent',
      friction: 'DPDP Rules (May 2027) mandate erasing inactive user data after 3 years for platforms >2 crore users and explicit consent for private-label targeting.',
      howSolved: 'Automates 3-year inactivity sweeps (preserving active wallet tokens), consent-manager webhooks, and India VPC-SC residency.',
      agentId: 'E3', agentLabel: 'India Regulatory Sentinel', valueHighlight: 'Ready for May 2027 DPDP', autonomy: 'L4'
    }
  ],
  'ag-cx-1': [
    {
      step: 1, stage: 'Agent Shop', shortLabel: 'AI Assistant Compares Baskets Blindly',
      friction: 'Rishabh asks his AI assistant to order weekly groceries, but hidden handling/surge fees distort which platform is actually cheapest.',
      howSolved: 'Platform exposes true all-in landed basket totals, remaining expiry windows, and clear return terms over UCP/MCP.',
      agentId: 'AG05', agentLabel: 'UCP / MCP Storefront Agent', valueHighlight: 'True all-in agent comparison', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Spend Cap', shortLabel: 'Afraid to Let an Agent Pay Autonomously',
      friction: 'Like most shoppers (a16z), Rishabh uses AI to research but hesitates to hand over open-ended UPI or card checkout authority.',
      howSolved: 'Sets explicit category/rupee caps and 1-tap approval via UPI Reserve Pay + signed AP2 intent mandates.',
      agentId: 'AG07', agentLabel: 'UPI Reserve Pay Guardian', valueHighlight: 'Shopper-controlled spend cap', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Wrong Buy', shortLabel: 'Assistant Orders Wrong Brand or Size',
      friction: 'His assistant misinterprets "low-fat almond milk" and orders a ₹1,200 pack he did not intend—with unclear dispute rules.',
      howSolved: 'Compares the signed AP2 intent mandate against the cart mandate and applies standard return/refund rights cleanly.',
      agentId: 'AG06', agentLabel: 'AP2 Mandate Arbitrator', valueHighlight: 'Standard return rights intact', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Auto Gate', shortLabel: 'Agent Order Arrives While in a Meeting',
      friction: 'An assistant-triggered replenishment order arrives at his apartment gate while he cannot answer his phone.',
      howSolved: 'Pre-authorizes a MyGate/NoBrokerHood guard-desk drop token with arrival photo proof automatically.',
      agentId: 'AG08', agentLabel: 'RWA Gate-Token Mesh', valueHighlight: 'Zero missed-call handover', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Source Back', shortLabel: 'Agent Refund Vanishes Into App Credit',
      friction: 'Refunds from an agent-cancelled order get stranded in an app wallet he rarely opens directly.',
      howSolved: 'Returns money automatically to his original UPI account and pushes the verified RRN receipt back to his assistant thread.',
      agentId: 'AG04', agentLabel: 'RBI Source Refund Tracker', valueHighlight: 'Verified UPI RRN in thread', autonomy: 'L4'
    }
  ],
  'ag-cx-2': [
    {
      step: 1, stage: 'Compare All', shortLabel: 'Shelf Price ≠ Final Checkout Bill',
      friction: 'Kavya compares items across Blinkit, Zepto, and Instamart, only to discover ₹43–₹70+ in stacked small-cart/handling fees at payment.',
      howSolved: 'Displays exact all-in landed basket pricing on the first cart preview with zero late-added surprise fees.',
      agentId: 'QC06', agentLabel: 'Dynamic Fee Clarity Guard', valueHighlight: 'All-in price on first screen', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Real Deal', shortLabel: 'Suspicious "Flash Sale" Discounts',
      friction: 'She spots identical items priced differently across phones or marked "40% off" after quiet base-price hikes.',
      howSolved: 'Shows audited 30-day lowest-price history on every discounted SKU and guarantees device-neutral base pricing.',
      agentId: 'AG02', agentLabel: '30-Day Prior-Price Guard', valueHighlight: 'Verified 30-day low price', autonomy: 'L4'
    },
    {
      step: 3, stage: 'No Sneaking', shortLabel: 'Pre-Ticked Pass or Donation Add-Ons',
      friction: 'A ₹1 membership trial or packaging add-on slips into her cart pre-selected unless she hunts for the untick box.',
      howSolved: 'Enforces strict opt-in defaults across all memberships and add-ons, backed by a live dark-pattern audit certificate.',
      agentId: 'AG01', agentLabel: 'Dark-Pattern Self-Audit', valueHighlight: 'Zero basket sneaking', autonomy: 'L4'
    },
    {
      step: 4, stage: 'Honest ETA', shortLabel: 'Wants Reliable Delivery Over Hype',
      friction: 'Like 71% of surveyed quick-commerce buyers, she prefers honest pricing and reliable arrival over broken 8-minute promises.',
      howSolved: 'Displays realistic pincode delivery windows backed by published historical on-time reliability.',
      agentId: 'AG03', agentLabel: 'On-Time Health Publisher', valueHighlight: 'Published pincode reliability', autonomy: 'L3'
    },
    {
      step: 5, stage: 'Bank Refund', shortLabel: 'Refuses Forced Store-Wallet Credit',
      friction: 'When an out-of-stock item is cancelled, she wants her money back in her bank account—not locked into app cash.',
      howSolved: 'Defaults every cancellation and partial-fulfilment refund straight to original UPI/card with live status tracking.',
      agentId: 'AG04', agentLabel: 'RBI Source Refund Tracker', valueHighlight: 'Bank-first by default', autonomy: 'L4'
    }
  ],
  'ag-ex-1': [
    {
      step: 1, stage: 'CI/CD Audit', shortLabel: 'Growth Experiments Breaching CCPA Rules',
      friction: 'A conversion A/B test adding a late checkout fee or pre-ticked pass risks invalidating the platform’s signed self-audit certificate.',
      howSolved: 'Runs automated dark-pattern UI tests in CI/CD before any checkout experiment ships to production.',
      agentId: 'AG01', agentLabel: 'Dark-Pattern Self-Audit', valueHighlight: 'Blocks non-compliant UI PRs', autonomy: 'L4'
    },
    {
      step: 2, stage: 'Price Floor', shortLabel: 'Promo Engine Missing 30-Day Anchor',
      friction: 'Thousands of dynamic daily discounts across dark stores and sellers make manual 30-day prior-price checks impossible.',
      howSolved: 'Queries BigQuery 30-day SKU price ledgers automatically whenever a campaign badge is generated.',
      agentId: 'AG02', agentLabel: '30-Day Prior-Price Guard', valueHighlight: 'Automated 30-day promo check', autonomy: 'L4'
    },
    {
      step: 3, stage: 'Fee Design', shortLabel: 'Balancing Unit Economics & Honesty',
      friction: 'Cutting fees blindly burned ~₹100 Cr at rivals without lasting stickiness, yet hiding fees until payment triggers legal action.',
      howSolved: 'Surfaces transparent membership/threshold rules early and tracks the gap between first-shown and final payable price.',
      agentId: 'QC06', agentLabel: 'Dynamic Fee Clarity Guard', valueHighlight: 'Tracks first-vs-final price', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Agent Feeds', shortLabel: 'External AI Assistants Misreading Fees',
      friction: 'When external MCP assistants build carts, omitted handling or delivery charges break checkout authorization.',
      howSolved: 'Returns exact itemized landed-price quotes (including delivery, taxes, and return terms) in every MCP cart response.',
      agentId: 'AG05', agentLabel: 'UCP / MCP Storefront Agent', valueHighlight: 'Zero MCP quote mismatch', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Consent Log', shortLabel: 'Proving Explicit Affirmative Consent',
      friction: 'Consumer commissions now reject "completing purchase" as voluntary consent to added charges or private-label data use.',
      howSolved: 'Stores immutable timestamped affirmative-consent receipts per optional add-on in Cloud Audit Logs.',
      agentId: 'E3', agentLabel: 'India Regulatory Sentinel', valueHighlight: 'Audit-ready consent receipts', autonomy: 'L4'
    }
  ],
  'ag-ex-2': [
    {
      step: 1, stage: 'Default Rail', shortLabel: 'Wallet-Default Logic Clashing With RBI',
      friction: 'Legacy refund flows default to app wallet to save PG costs and keep liquidity, creating regulatory and CCPA risk.',
      howSolved: 'Enforces original-payment-method routing by default and logs explicit user choice whenever wallet credit is selected.',
      agentId: 'AG04', agentLabel: 'RBI Source Refund Tracker', valueHighlight: '100% RBI PA alignment', autonomy: 'L4'
    },
    {
      step: 2, stage: 'T+5 Watch', shortLabel: 'Failed UPI Reversals Triggering ₹100/Day',
      friction: 'Stuck gateway reversals silently breach RBI’s T+5 turnaround window, creating automatic compensation liability and repeat tickets.',
      howSolved: 'Monitors pending PG/UPI refund states continuously and auto-retries or escalates exceptions at T+48h.',
      agentId: 'HV05', agentLabel: 'Instant Source Refund Guard', valueHighlight: 'Zero T+5 SLA breaches', autonomy: 'L4'
    },
    {
      step: 3, stage: 'COD Payout', shortLabel: 'COD Refunds Stranded in Non-Bank Cash',
      friction: 'Cash-on-delivery customers cannot withdraw wallet-only refunds to their bank account.',
      howSolved: 'Dispatches secure instant UPI/bank payout links (cf. Razorpay/Cashfree) on approved COD claims and tracks completion.',
      agentId: 'AG04', agentLabel: 'RBI Source Refund Tracker', valueHighlight: 'Direct COD-to-UPI payout', autonomy: 'L4'
    },
    {
      step: 4, stage: 'Agent Mandate', shortLabel: 'Reconciling UPI Reserve Pay & AP2',
      friction: 'Delegated agent payments introduce partial captures (e.g., try-and-buy or out-of-stock adjustments) and new dispute paths.',
      howSolved: 'Binds every UPI Reserve Pay capture and reversal cryptographically to the signed AP2 cart mandate hash.',
      agentId: 'AG07', agentLabel: 'UPI Reserve Pay Guardian', valueHighlight: 'Hash-linked agent settlement', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Chargebacks', shortLabel: 'Disputes & NCH Refunds Disconnected',
      friction: 'Card chargebacks, UPI disputes, and NCH refund claims sit in separate finance and legal silos.',
      howSolved: 'Unifies bank chargebacks, NCH cases, and in-app refunds in one ledger so Finance and CX see true refund health.',
      agentId: 'E1', agentLabel: 'Canonical Trust Graph', valueHighlight: 'Unified refund & dispute KPI', autonomy: 'L4'
    }
  ],
  'ag-px-1': [
    {
      step: 1, stage: 'Gate Auth', shortLabel: 'Manual Guard Registers Delay Riders',
      friction: 'Hundreds of daily quick-commerce and parcel riders queue at apartment gates waiting for manual intercom approvals.',
      howSolved: 'Exchanges pre-validated delivery tokens between platforms and MyGate/NoBrokerHood so legitimate riders enter in seconds.',
      agentId: 'AG08', agentLabel: 'RWA Gate-Token Mesh', valueHighlight: 'Instant pre-approved entry', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Lift Rules', shortLabel: 'RWA Lift Bans & Resident Conflicts',
      friction: 'Societies ban riders from resident lifts or enforce gate-only late-night rules, causing friction between guards, riders, and residents.',
      howSolved: 'Surfaces exact society delivery rules (service lift, gate drop, night cutoff) inside the buyer’s checkout and rider’s app.',
      agentId: 'AG08', agentLabel: 'RWA Gate-Token Mesh', valueHighlight: 'Rule clarity before dispatch', autonomy: 'L3'
    },
    {
      step: 3, stage: 'Neutral Log', shortLabel: 'Missing "Leave at Gate" Parcels',
      friction: 'When a resident claims a parcel left at the guard desk never arrived, neither platform nor RWA shares one verified log.',
      howSolved: 'Creates a neutral, timestamped gate-handover entry linking rider ID, bag photo, and resident pickup OTP.',
      agentId: 'HV08', agentLabel: 'Fake-Attempt & NDR Guard', valueHighlight: 'Neutral 3rd-party drop log', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Entrance Map', shortLabel: 'GPS Pin Lands on Wrong Tower Gate',
      friction: 'Standard maps drop couriers at the main highway frontage instead of the service gate of a 12-tower complex (cf. truemetrics).',
      howSolved: 'Maps exact courier parking, service-gate coordinates, and tower entrances from verified past deliveries.',
      agentId: 'MK03', agentLabel: 'Geo-LLM & DIGIPIN Resolver', valueHighlight: 'Exact service-gate routing', autonomy: 'L4'
    },
    {
      step: 5, stage: 'ETA Sync', shortLabel: 'Gate Queues Breaking Checkout Promises',
      friction: 'Peak-hour society gate congestion adds 6–10 minutes that static road-speed ETA models completely ignore.',
      howSolved: 'Feeds anonymized gate-dwell averages into the platform’s checkout ETA engine for realistic high-rise delivery windows.',
      agentId: 'AG03', agentLabel: 'On-Time Health Publisher', valueHighlight: 'Gate-aware honest ETAs', autonomy: 'L3'
    }
  ]
};
