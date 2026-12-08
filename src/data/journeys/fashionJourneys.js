export const FASHION_JOURNEYS = {
  'fa-cxo-1': [
    {
      step: 1, stage: 'Pre-Buy Fit', shortLabel: '25–30% Fashion Size Returns',
      friction: 'Inconsistent brand sizing pushes shoppers to bracket 2–3 sizes per order, driving massive reverse-logistics bleed.',
      howSolved: 'Alerts shoppers adding multiple sizes at cart with cross-brand fit guidance before checkout completes.',
      agentId: 'FA03', agentLabel: 'Fit & Multi-Size Coach', valueHighlight: 'Prevents bracketing pre-buy', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Visible Choice', shortLabel: 'Abrupt Return Fees Cut Spend 75–100%',
      friction: 'Bower & Maxham (Journal of Marketing) showed customers charged for returns cut later spend sharply—yet Myntra’s own test got 27% to opt into non-returnable coupons.',
      howSolved: 'Offers transparent checkout choices (coupon for non-returnable, or insured return add-on like Seel) instead of surprise penalties.',
      agentId: 'FA01', agentLabel: 'Visible Two-Price Engine', valueHighlight: '27% voluntary opt-in benchmark', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Fraud Rings', shortLabel: '₹1.08 Cr Missing/Fake Claim Ring',
      friction: 'Myntra reported ₹1.08 Cr lost across 5,000+ orders in 4 months via false missing/wrong claims while wardrobing drains brand margins.',
      howSolved: 'Uses graph-based identity linking (device, payout account, address clusters) to isolate rings without penalizing honest repeat buyers.',
      agentId: 'FA04', agentLabel: 'Refund-Ring & Wardrobe Shield', valueHighlight: 'Surgical ring isolation', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Fair Notice', shortLabel: 'Opaque Blocks Freezing Active Refunds',
      friction: 'Silent return-rate blocks ("Sorry, you can’t place a new order") trap active pickups/refunds and spark social-media backlash.',
      howSolved: 'Discloses warnings and account status before checkout (cf. The Retail Equation report) and never freezes in-flight refunds.',
      agentId: 'FA02', agentLabel: 'Activity Report & Appeal', valueHighlight: 'Transparent fair-usage flow', autonomy: 'L3'
    },
    {
      step: 5, stage: 'Instant Keep', shortLabel: '7-Day Refund Wait Kills Exchange',
      friction: 'Slow warehouse QC and 5–7 day bank refunds push shoppers to demand cash back instead of swapping sizes.',
      howSolved: 'Combines doorstep vision QC with instant size swap or immediate source refund once the rider scans the handover.',
      agentId: 'FA08', agentLabel: 'Instant Exchange & Refund', valueHighlight: 'Turns returns into exchanges', autonomy: 'L3–L4'
    }
  ],
  'fa-cxo-2': [
    {
      step: 1, stage: '60-Min Rival', shortLabel: 'Quick-Fashion Try-and-Buy Pressure',
      friction: 'Challengers like Slikk (60-min Try & Buy) and Blinkit (10-min apparel swaps) reset urban expectations for instant fit certainty.',
      howSolved: 'Orchestrates micro-hub inventory, doorstep trial windows, and instant keep/return settlement in top metro pincodes.',
      agentId: 'FA07', agentLabel: '60-Min Try-&-Buy Engine', valueHighlight: 'Instant trial · zero lockup', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Fee Legal Risk', shortLabel: '₹30,023 Order Over ₹23 Platform Fee',
      friction: 'The Kalahandi commission rejected "shown before payment" as voluntary consent on a ₹23 hoodie fee—threatening brand trust.',
      howSolved: 'Audits every mandatory platform/convenience fee for upfront price inclusion and CCPA dark-pattern compliance.',
      agentId: 'AG01', agentLabel: 'Dark-Pattern Self-Audit', valueHighlight: 'Zero surprise fee rulings', autonomy: 'L4'
    },
    {
      step: 3, stage: 'VIP vs. Base', shortLabel: 'Paid Human Support Alienating Base',
      friction: 'Reserving human agents strictly for paid tiers while trapping ordinary buyers in bot loops drives false-category gaming.',
      howSolved: 'Gives VIPs proactive concierge care while ensuring every base customer gets bounded loops and fast human escalation on complex exceptions.',
      agentId: 'FA05', agentLabel: 'Zero-Loop Escalation Router', valueHighlight: 'Clean tiering · zero dead-end', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Doorstep QC', shortLabel: 'Rider Rejects Return of Wrong Item',
      friction: 'When a seller ships the wrong garment, the pickup rider’s app rejects the return because it doesn’t match the expected catalogue photo.',
      howSolved: 'Cross-checks the buyer’s wrong-item ticket and dispatch video so the rider app switches automatically to "wrong-SKU recovery" mode.',
      agentId: 'FA06', agentLabel: 'Doorstep Reverse-QC Copilot', valueHighlight: 'Zero wrongful pickup cancels', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Loyal Recovery', shortLabel: 'Silent Churn of High-LTV Shoppers',
      friction: 'High-LTV fashion buyers who occasionally return multi-item hauls get caught by crude percentage thresholds and quietly switch apps.',
      howSolved: 'Scores net retained LTV rather than raw return percentage—protecting profitable shoppers from unnecessary friction.',
      agentId: 'FA02', agentLabel: 'Activity Report & Appeal', valueHighlight: 'LTV-aware fair usage', autonomy: 'L3'
    }
  ],
  'fa-cx-1': [
    {
      step: 1, stage: 'Size Fit', shortLabel: 'Brand Sizing Varies Wildly',
      friction: 'Rhea orders two sizes of a dress because the brand’s M fits like another brand’s S—inadvertently pushing up her return ratio.',
      howSolved: 'Recommends her exact fit using past kept-vs-returned measurements across brands before she checks out.',
      agentId: 'FA03', agentLabel: 'Fit & Multi-Size Coach', valueHighlight: 'Right size on first order', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Warning First', shortLabel: 'Sudden ₹199 Fee or Account Block',
      friction: 'Without warning, her account crosses an undisclosed return threshold and adds a steep non-refundable convenience fee or blocks orders.',
      howSolved: 'Sends an early "warn" notice before any restriction, showing her exact return activity summary and how to keep standard terms.',
      agentId: 'FA02', agentLabel: 'Activity Report & Appeal', valueHighlight: 'Retail-Equation-style clarity', autonomy: 'L3'
    },
    {
      step: 3, stage: 'Visible Option', shortLabel: 'Forced Fee vs. Informed Discount',
      friction: 'She resents paying hidden surcharges on items she plans to keep.',
      howSolved: 'Lets her opt into a discounted non-returnable price on staples she knows fit, while keeping insured return rights on new brands.',
      agentId: 'FA01', agentLabel: 'Visible Two-Price Engine', valueHighlight: 'Shopper chooses recourse', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Fair Appeal', shortLabel: 'Active Refunds Stuck After Block',
      friction: 'Forum reports show blocked accounts losing visibility into in-progress pickups and pending refunds.',
      howSolved: 'Keeps active returns and refunds 100% accessible and provides a 1-tap human appeal flow when seller-defect returns inflated her score.',
      agentId: 'FA02', agentLabel: 'Activity Report & Appeal', valueHighlight: 'Seller defects excluded', autonomy: 'L3'
    },
    {
      step: 5, stage: 'Clean Refund', shortLabel: 'Store Credit Forced Over Bank',
      friction: 'Her return refund lands as non-transferable store credit while her convenience fee is withheld even on a defective item.',
      howSolved: 'Refunds original payment source by default and auto-reverses shipping/convenience fees whenever the return is a verified defect.',
      agentId: 'AG04', agentLabel: 'RBI Source Refund Tracker', valueHighlight: 'Fee reversed on defect', autonomy: 'L4'
    }
  ],
  'fa-cx-2': [
    {
      step: 1, stage: '60-Min Pick', shortLabel: 'Needs an Outfit Tonight, Zero Fit Risk',
      friction: 'Devika needs an outfit for an evening event and cannot gamble on a 3-day delivery plus a 7-day return refund cycle.',
      howSolved: 'Shows live hyperlocal dark-store inventory eligible for 60-minute Try & Buy with clear trial rules upfront.',
      agentId: 'FA07', agentLabel: '60-Min Try-&-Buy Engine', valueHighlight: 'Live 60-min trial stock', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'UPI Hold', shortLabel: 'Does Not Want ₹8K Locked for 7 Days',
      friction: 'Prepaying for 3 trial sizes ties up her bank balance for a week waiting on reversal.',
      howSolved: 'Uses UPI Reserve Pay / authorization hold so she is debited only for the single garment she keeps at the door.',
      agentId: 'AG07', agentLabel: 'UPI Reserve Pay Guardian', valueHighlight: 'Pay only for kept item', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Doorstep Try', shortLabel: 'Rushed Rider Waiting Outside',
      friction: 'Unclear trial timers create awkward pressure between Devika and the delivery partner waiting in the corridor.',
      howSolved: 'Sets a clear 15-minute paid wait window for the rider (or schedules a 10-minute instant pickup swap—cf. Blinkit apparel).',
      agentId: 'FA07', agentLabel: '60-Min Try-&-Buy Engine', valueHighlight: 'Paid rider wait / 10m swap', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Visual QC', shortLabel: 'Dispute Over Intact Hangtags',
      friction: 'Handing back an unkept garment without a shared receipt risks later claims that a tag was missing.',
      howSolved: 'Rider snaps a 2-second vision QC confirmation on the spot, issuing an instant digital handover receipt to Devika.',
      agentId: 'FA06', agentLabel: 'Doorstep Reverse-QC Copilot', valueHighlight: 'Instant dual-party receipt', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Instant Swap', shortLabel: 'Wants Next Size Immediately',
      friction: 'If both sizes miss slightly, starting a fresh checkout feels tedious.',
      howSolved: 'Dispatches the next size from the nearest hub in 1 tap while releasing the unused authorization hold immediately.',
      agentId: 'FA08', agentLabel: 'Instant Exchange & Refund', valueHighlight: '1-tap size swap + release', autonomy: 'L3–L4'
    }
  ],
  'fa-ex-1': [
    {
      step: 1, stage: 'Cart Score', shortLabel: '<70ms Return Prediction Without Bias',
      friction: 'Cart-stage return models (Kedia et al. 2019) must separate fit uncertainty from deliberate policy abuse in real time.',
      howSolved: 'Splits predicted fit-risk (triggers size coach / coupon choice) from abuse-risk (triggers verification or HITL review).',
      agentId: 'FA01', agentLabel: 'Visible Two-Price Engine', valueHighlight: 'Separates fit vs. abuse risk', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Ring Graph', shortLabel: 'Multi-Account Refund Exploitation',
      friction: 'Abusers rotate phone numbers, addresses, and UPI IDs to farm auto-approved "missing item" refunds.',
      howSolved: 'Clusters shared device, payment, and location graphs in Spanner/BigQuery to block coordinated rings pre-payout.',
      agentId: 'FA04', agentLabel: 'Refund-Ring & Wardrobe Shield', valueHighlight: 'Graph-linked ring blocks', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Explainable Rule', shortLabel: 'Can’t Reveal Thresholds to Abusers',
      friction: 'Disclosing exact numeric return caps lets abusers game right below the line, while zero explanation angers honest buyers.',
      howSolved: 'Generates safe, structured activity summaries (order vs. return history, excluded defects) without leaking model weights.',
      agentId: 'FA02', agentLabel: 'Activity Report & Appeal', valueHighlight: 'Safe transparency + appeal', autonomy: 'L3'
    },
    {
      step: 4, stage: 'Defect Filter', shortLabel: 'Seller Defects Inflating Buyer Score',
      friction: 'Returns caused by wrong-size labels or damaged shipments unfairly push loyal buyers onto the restriction list.',
      howSolved: 'Excludes verified seller/fulfilment faults automatically from the customer’s fair-usage calculation.',
      agentId: 'E1', agentLabel: 'Canonical Trust Graph', valueHighlight: 'Fault-attributed scoring', autonomy: 'L4'
    },
    {
      step: 5, stage: 'Reversal KPI', shortLabel: 'No Visibility Into False Denials',
      friction: 'Fraud teams track money saved but rarely measure how many honest customers were wrongly restricted.',
      howSolved: 'Tracks Appeal Reversal Rate and Post-Warning Retention alongside fraud savings inside Model Armor governance.',
      agentId: 'E2', agentLabel: 'Pre-Action Guardrails', valueHighlight: 'Measures false-denial cost', autonomy: 'L4'
    }
  ],
  'fa-ex-2': [
    {
      step: 1, stage: 'Clean Triage', shortLabel: 'Angry Callers After Bot Dead-Ends',
      friction: 'Customers arrive furious after 4 failed bot turns—and Crolic et al. (2022) show cheerful human-like bots make angry users worse.',
      howSolved: 'Drops anthropomorphic fluff on detected anger, caps bot turns at 2, and routes with full order + QC history to Neha.',
      agentId: 'FA05', agentLabel: 'Zero-Loop Escalation Router', valueHighlight: 'De-escalates angry contacts', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Wrong-SKU Fix', shortLabel: 'Pickup Cancelled Because Item Didn’t Match',
      friction: 'A customer received a blue shirt instead of black, and the reverse-pickup rider cancelled the pickup because the photo didn’t match.',
      howSolved: 'Pulls dispatch pack proof + buyer photo to issue a "wrong-SKU override token" to the courier app in 1 click.',
      agentId: 'FA06', agentLabel: 'Doorstep Reverse-QC Copilot', valueHighlight: '1-click wrong-SKU override', autonomy: 'L3'
    },
    {
      step: 3, stage: 'Fair Appeal', shortLabel: 'Reversing Unfair Account Restrictions',
      friction: 'Neha lacks visibility into why an automated engine added a ₹199 fee or disabled COD on a 5-year customer.',
      howSolved: 'Displays the exact contributing orders, seller-defect tags, and 1-click HITL override with audit logging.',
      agentId: 'FA02', agentLabel: 'Activity Report & Appeal', valueHighlight: 'Audited 1-click reinstatement', autonomy: 'L3'
    },
    {
      step: 4, stage: 'Single-Step', shortLabel: 'Refund Disconnected From Ticket Close',
      friction: 'Promising a refund in chat only for payments ops to fail silently 3 days later creates angry repeat escalations.',
      howSolved: 'Triggers instant source refund inside the same action (cf. Gorgias) and alerts Neha only if bank settlement stalls.',
      agentId: 'AG04', agentLabel: 'RBI Source Refund Tracker', valueHighlight: 'Chat close = refund sent', autonomy: 'L4'
    },
    {
      step: 5, stage: 'VIP Recovery', shortLabel: 'Apology Templates Backfiring',
      friction: 'Repeated generic coupons or apologies fail to recover high-value customers after service failures (Uber / Via studies).',
      howSolved: 'Recommends targeted recovery matched to failure type and customer tenure, skipping empty repeated apologies.',
      agentId: 'FA08', agentLabel: 'Instant Exchange & Refund', valueHighlight: 'Evidence-based recovery', autonomy: 'L3'
    }
  ],
  'fa-px-1': [
    {
      step: 1, stage: 'Doorstep QC', shortLabel: '60-Sec Authenticity & Tag Judgment',
      friction: 'Suresh must inspect garments at the door against tiny catalogue thumbnails while his courier firm bears 7–8% lost/QC costs.',
      howSolved: 'Runs guided mobile camera verification (cf. Shadowfax SF Shield / Happy Returns Vision) highlighting exact tag, stitch, and SKU checks.',
      agentId: 'FA06', agentLabel: 'Doorstep Reverse-QC Copilot', valueHighlight: 'AI-assisted 15s door check', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Wrong-Item Rule', shortLabel: 'Blamed for Rejecting Seller’s Mistake',
      friction: 'When the seller shipped the wrong garment, Suresh’s app forces him to reject pickup—triggering a doorstep argument.',
      howSolved: 'Receives automatic "wrong-item approved" flag from support so he accepts the parcel safely without a QC penalty.',
      agentId: 'FA06', agentLabel: 'Doorstep Reverse-QC Copilot', valueHighlight: 'Protects rider from QC fines', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Seal Proof', shortLabel: 'Blamed for Hub-Level Swaps',
      friction: 'If a high-value apparel return is swapped later at a sorting hub, liability can fall back on the pickup rider.',
      howSolved: 'Logs tamper-evident return bag ID and doorstep photo hash at pickup so Suresh’s chain of custody ends cleanly.',
      agentId: 'HV02', agentLabel: 'Chain-of-Custody Auditor', valueHighlight: 'Clean rider custody handoff', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Wait Time', shortLabel: 'Unpaid Wait During Try-and-Buy',
      friction: 'Doorstep trial orders stall his route when shoppers take 25 minutes to decide.',
      howSolved: 'Tracks transparent paid-wait timers or routes multi-item trials to scheduled 10-minute pickup waves.',
      agentId: 'FA07', agentLabel: '60-Min Try-&-Buy Engine', valueHighlight: 'Compensated trial windows', autonomy: 'L3'
    },
    {
      step: 5, stage: 'Pay Clarity', shortLabel: 'Opaque QC Deductions on Weekly Pay',
      friction: 'Disputed reverse pickups show up as unexplained weekly payout deductions.',
      howSolved: 'Provides per-pickup QC acceptance logs and vernacular deduction appeal tracking under Karnataka’s 14-day rule.',
      agentId: 'QC04', agentLabel: 'Rider Deduction Shield', valueHighlight: 'Per-pickup payout clarity', autonomy: 'L3'
    }
  ]
};
