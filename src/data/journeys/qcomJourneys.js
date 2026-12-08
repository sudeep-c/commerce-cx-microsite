export const QCOM_JOURNEYS = {
  'qc-cxo-1': [
    {
      step: 1, stage: 'Checkout Trust', shortLabel: '60% Users Hit Unexpected Fees',
      friction: 'Late-revealed handling, small-cart, and rain fees trigger 60% unexpected-bill complaints (LocalCircles Oct 2026) and CCPA dark-pattern scrutiny.',
      howSolved: 'Surfaces deterministic all-in basket charges early in cart and validates checkout screens continuously for the mandatory 2026 self-audit certificate.',
      agentId: 'QC06', agentLabel: 'Dynamic Fee Clarity Guard', valueHighlight: 'Zero surprise checkout drops', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Promise Truth', shortLabel: 'Unaudited Checkout ETAs',
      friction: 'After dropping "10-minute" taglines in Jan 2026, apps still show 8-minute estimates with no published on-time rate while 71% prioritise value over speed.',
      howSolved: 'Calibrates checkout ETAs on live dark-store pick queues, rain, and gate waits—tracking promise reliability as a CX-owned retention metric.',
      agentId: 'QC02', agentLabel: 'Calibrated ETA Engine', valueHighlight: 'Target >94% honest ETA hit', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Proof of Bag', shortLabel: 'Unseen Store Logs on Missing Items',
      friction: 'When a sealed grocery bag arrives short, denials cite unseen store records while approvals risk passing losses onto riders or fueling refund abuse.',
      howSolved: 'Attaches a lightweight time-stamped pack scan, weight, and seal record shared across store, rider, and customer on disputed claims.',
      agentId: 'QC01', agentLabel: 'Pack-Proof & Seal Verifier', valueHighlight: 'Target <15s symmetric proof', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Fraud vs. Fair', shortLabel: 'AI-Altered Photos vs. Bot Loops',
      friction: 'Altered egg/cake photos exploit auto-refund bots while honest customers pick false issue categories to escape fixed-option support menus.',
      howSolved: 'Screens damage uploads via multimodal forensics, fast-tracks trusted buyers to original-source UPI refund, and caps bot turns before human handoff.',
      agentId: 'QC05', agentLabel: 'Photo Forensics & Refund', valueHighlight: 'Target −65% fake-photo leak', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Outcome Metric', shortLabel: 'Containment vs. Money Back',
      friction: 'Statutory filings count only court cases (17–90/yr) and bot containment hides customers who exited chat without receiving a source refund.',
      howSolved: 'Tracks Zero-Reopen Resolution, Original-Source Refund RRN credit, and Reversal-on-Appeal as board-level CX scorecards.',
      agentId: 'AG04', agentLabel: 'RBI Source Refund Tracker', valueHighlight: '100% RRN-verified refunds', autonomy: 'L4'
    }
  ],
  'qc-cxo-2': [
    {
      step: 1, stage: 'Owned Inventory', shortLabel: 'Shelf-Life & FDA Store Liability',
      friction: 'Moving to 90% owned inventory adds ~80–100 bps margin, but shifts direct expiry, cold-chain, and FDA licence-suspension risk onto the platform.',
      howSolved: 'Monitors freezer/chiller sensors, FEFO rotation, and segregated non-sellable bins continuously across all dark stores.',
      agentId: 'QC08', agentLabel: 'Cold-Chain & Hygiene Guard', valueHighlight: 'Zero FDA licence suspensions', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Pre-Cart Expiry', shortLabel: '48% Cannot See Expiry Before Buying',
      friction: 'Shoppers receive bread or dairy with 1–2 days left because listings show generic shelf-life text instead of actual store-batch expiry dates.',
      howSolved: 'Publishes live batch-expiry windows from WMS intake scans and auto-blocks SKUs falling below FSSAI 30% / 45-day thresholds.',
      agentId: 'QC03', agentLabel: 'Batch Expiry & FEFO Guard', valueHighlight: '100% pre-cart batch date', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Speed vs. Error', shortLabel: '120-Sec Packing & 15–30% Churn',
      friction: 'High picker turnover and tight packing timers drive missing/wrong items inside sealed bags—creating costly refunds and picker fines.',
      howSolved: 'Runs real-time overhead vision and weight checks at the pack bench before sealing, catching mis-picks in 2 seconds without slowing queues.',
      agentId: 'QC07', agentLabel: '120-Sec Pick-Pack Guard', valueHighlight: 'Target −60% mis-pick rate', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Rider Friction', shortLabel: 'Intact-Seal Rider Deductions',
      friction: 'Recovering missing-item value from riders who could not inspect sealed bags triggers rider distress, strikes, and Karnataka statutory violations.',
      howSolved: 'Separates store-side seal-intact picking faults from transit faults automatically and publishes clear multilingual payout statements.',
      agentId: 'QC04', agentLabel: 'Rider Deduction Shield', valueHighlight: 'Zero intact-seal deductions', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'High-Value Mix', shortLabel: 'Electronics & Apparel in Dark Stores',
      friction: 'Expanding dark stores into phones, apparel, and ACs breaks grocery-only "no check at door, 24h ticket" assumptions.',
      howSolved: 'Routes high-ticket SKUs automatically into guided Open-Box / IMEI checks and 24-hour OEM installation coordination.',
      agentId: 'HV01', agentLabel: 'Guided Open-Box Handover', valueHighlight: 'Category-tiered door proof', autonomy: 'L3–L4'
    }
  ],
  'qc-cx-1': [
    {
      step: 1, stage: 'Expiry Check', shortLabel: 'No Best-Before Date on Listing',
      friction: 'Priya orders bread and curd only to see "Shelf life: 6 days" with no actual expiry date—and receives items expiring tomorrow.',
      howSolved: 'Displays exact dark-store batch best-before range on the item card and automatically blocks near-expiry dispatch.',
      agentId: 'QC03', agentLabel: 'Batch Expiry & FEFO Guard', valueHighlight: 'Verified batch date pre-cart', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'All-In Cart', shortLabel: 'Surprise Handling & Small-Cart Fees',
      friction: 'Her ₹240 basket jumps at the final Pay screen with handling, surge, and pre-selected pass charges she did not notice.',
      howSolved: 'Shows every applicable fee transparently as items enter the cart with zero pre-ticked membership add-ons.',
      agentId: 'QC06', agentLabel: 'Dynamic Fee Clarity Guard', valueHighlight: 'Zero checkout bill shock', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Honest ETA', shortLabel: '8-Min Timer Stretches to 24 Mins',
      friction: 'An optimistic checkout countdown slips repeatedly in light rain with generic apologies that erode trust.',
      howSolved: 'Gives an honest calibrated window upfront and sends a clear reason + live queue update if store or rain delays occur.',
      agentId: 'QC02', agentLabel: 'Calibrated ETA Engine', valueHighlight: 'Honest rain-calibrated ETA', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Missing Item', shortLabel: 'Sealed Bag Missing ₹180 Item',
      friction: 'One grocery item is missing from the sealed bag; she worries support will reject her or dock the delivery partner’s pay.',
      howSolved: 'Shows the shared pack-station scan/weight proof confirming a store mis-pick, clears the rider automatically, and approves instant refund.',
      agentId: 'QC01', agentLabel: 'Pack-Proof & Seal Verifier', valueHighlight: 'Instant proof · rider safe', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Source Refund', shortLabel: 'Refund Trapped in App Wallet',
      friction: 'Her approved refund defaults to non-withdrawable app cash instead of returning to her original UPI account.',
      howSolved: 'Credits her original UPI source by default per RBI Payment Aggregator rules (wallet only if she explicitly taps it) and confirms bank RRN.',
      agentId: 'AG04', agentLabel: 'RBI Source Refund Tracker', valueHighlight: 'UPI source default + RRN', autonomy: 'L4'
    }
  ],
  'qc-cx-2': [
    {
      step: 1, stage: 'Late-Night Cart', shortLabel: 'Opaque Late-Night Surge Charges',
      friction: 'Arjun orders essentials at 11:30 PM and only discovers late-night and handling surcharges right before payment.',
      howSolved: 'Displays exact late-night and distance fees upfront on the store header before he builds his cart.',
      agentId: 'QC06', agentLabel: 'Dynamic Fee Clarity Guard', valueHighlight: 'Upfront late-night pricing', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Gate Entry', shortLabel: 'RWA Lift Ban & Gate-Only Handover',
      friction: 'His residential society bars delivery partners from resident lifts after 10 PM, forcing repeated phone calls and confusion at the gate.',
      howSolved: 'Syncs pre-approved MyGate/NoBrokerHood entry tokens and confirms preferred gate or guard-desk handover rules before dispatch.',
      agentId: 'AG08', agentLabel: 'RWA Gate-Token Mesh', valueHighlight: 'Neutral gate arrival proof', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Wrong Drop', shortLabel: 'Marked Delivered, Left at Wrong Tower',
      friction: 'The app marks the order delivered, but the bag was left at Tower B’s guard desk—and chat support declines because status says "delivered".',
      howSolved: 'Cross-checks society gate-log timestamp, rider GPS, and drop-off photo to pinpoint the bag or trigger instant replacement.',
      agentId: 'HV08', agentLabel: 'Fake-Attempt & Drop Guard', valueHighlight: 'Photo + gate-log proof', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Support Escape', shortLabel: 'Fixed Menu Loops Blocking a Human',
      friction: 'None of the chat buttons fit "wrong tower drop", forcing Arjun to click false categories just to reach a support agent.',
      howSolved: 'Detects unstructured exception intent on turn 1, caps automated retry loops, and passes full gate + order context to a live agent.',
      agentId: 'FA05', agentLabel: 'Zero-Loop Escalation Router', valueHighlight: 'Zero false-category gaming', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Fast Recovery', shortLabel: 'Empty Apologies on Repeated Delays',
      friction: 'Generic "sorry for the inconvenience" templates on his second failed order in a week push him to uninstall.',
      howSolved: 'Applies field-tested recovery rules (skipping empty repeated apologies) and issues targeted source credit or rapid re-dispatch.',
      agentId: 'QC05', agentLabel: 'Photo Forensics & Refund', valueHighlight: 'Recovery tied to failure type', autonomy: 'L3–L4'
    }
  ],
  'qc-ex-1': [
    {
      step: 1, stage: 'Chiller Audit', shortLabel: 'Expired & Saleable Stock Mixed',
      friction: 'Manual shelf checks miss short-dated dairy or chiller temperature drifts, risking state FDA stop-business notices.',
      howSolved: 'Streams live cold-room telemetry and CCTV FEFO alerts directly to Deepak’s tablet, isolating expiring bins before pickers scan them.',
      agentId: 'QC08', agentLabel: 'Cold-Chain & Hygiene Guard', valueHighlight: 'Continuous Schedule-4 audit', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Pack Bench', shortLabel: '120-Sec Packing Timer vs. Accuracy',
      friction: 'Rushing multi-item bags under strict dispatch SLAs causes omitted items and unfair fines passed onto new pickers.',
      howSolved: 'Verifies scanned SKU count and bag weight against expected weight in 1.5 seconds before sealing, flagging missing items on the spot.',
      agentId: 'QC07', agentLabel: '120-Sec Pick-Pack Guard', valueHighlight: 'Pre-seal error catch in <2s', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Seal Record', shortLabel: 'Blame Wars Between Store & Rider',
      friction: 'Post-delivery missing-item claims trigger manual CCTV scrubbing and disputes over whether the picker omitted it or the bag was opened.',
      howSolved: 'Auto-indexes a 10-second pack-and-seal clip and weight stamp to every order ID—assigning root cause cleanly in seconds.',
      agentId: 'QC01', agentLabel: 'Pack-Proof & Seal Verifier', valueHighlight: 'Zero manual CCTV scrubbing', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Queue Surge', shortLabel: 'Rain Surge Overwhelming Pickers',
      friction: 'Sudden monsoon order spikes break static 10-minute promises and flood the rider bay with delayed handoffs.',
      howSolved: 'Feeds real-time picker queue depth directly into the checkout ETA engine so customer promises adjust honestly during surges.',
      agentId: 'QC02', agentLabel: 'Calibrated ETA Engine', valueHighlight: 'Queue-synced honest promises', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Expiry Pull', shortLabel: 'Near-Expiry Produce Weight Complaints',
      friction: 'Loose produce packs arrive underweight or bruised, causing viral kitchen-scale posts and commission complaints.',
      howSolved: 'Logs digital scale weight and intake quality grade onto the bag manifest before dispatch.',
      agentId: 'QC03', agentLabel: 'Batch Expiry & FEFO Guard', valueHighlight: 'Verified net-weight dispatch', autonomy: 'L3–L4'
    }
  ],
  'qc-ex-2': [
    {
      step: 1, stage: 'Image Check', shortLabel: 'AI-Altered Damage Photos',
      friction: 'Fraudsters use image generators to add cracks to egg trays or spoilage to cakes, draining ₹200–₹2,000+ auto-refunds.',
      howSolved: 'Runs metadata, cross-order hash, and synthetic-artifact checks inline before automated refund release.',
      agentId: 'QC05', agentLabel: 'Photo Forensics & Refund', valueHighlight: 'Stops synthetic damage fraud', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Shared Proof', shortLabel: 'Denied Customers With Zero Evidence',
      friction: 'When Ritika’s team rejects a missing-item claim citing internal logs, angry customers escalate to social media or NCH.',
      howSolved: 'Attaches a privacy-safe pack-proof summary (seal ID, weight match, pack clip link) directly inside the support resolution card.',
      agentId: 'QC01', agentLabel: 'Pack-Proof & Seal Verifier', valueHighlight: 'Transparent dispute closure', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Guardrail Cap', shortLabel: 'Rogue Bot Refunds & Loop Fatigue',
      friction: 'Unbounded LLM bots risk approving refunds without checking order state, while rigid decision trees trap genuine exceptions.',
      howSolved: 'Keeps money calculation and order state in deterministic backend code with runtime pre-action guardrails (cf. Swiggy & Salus).',
      agentId: 'E2', agentLabel: 'Pre-Action Guardrails', valueHighlight: 'Zero unauthorized bot payouts', autonomy: 'L4'
    },
    {
      step: 4, stage: 'Fair Appeal', shortLabel: 'Honest Repeat Claimants Auto-Blocked',
      friction: 'Customers hitting automated claim thresholds get generic "security check" bans with unspent wallet balances locked inside.',
      howSolved: 'Routes borderline accounts (70–90% fraud score) to HITL review with a clear activity summary and preserves existing balances.',
      agentId: 'FA02', agentLabel: 'Activity Report & Appeal', valueHighlight: 'Fair HITL appeal path', autonomy: 'L3'
    },
    {
      step: 5, stage: 'True Closure', shortLabel: 'Tickets Closed Before Bank Credit',
      friction: 'Support dashboards show 85% "resolved" while customers re-open tickets 4 days later asking where their UPI refund went.',
      howSolved: 'Links every support closure to actual payment-gateway RRN settlement confirmation before marking the case resolved.',
      agentId: 'AG04', agentLabel: 'RBI Source Refund Tracker', valueHighlight: 'Outcome-verified FCR metric', autonomy: 'L4'
    }
  ],
  'qc-px-1': [
    {
      step: 1, stage: 'Sealed Pickup', shortLabel: 'Cannot Inspect Sealed Bag Contents',
      friction: 'Mahesh picks up a sealed dark-store bag with no visibility into whether all 12 items were actually packed.',
      howSolved: 'Shows the store’s verified scan count, bag weight, and intact tamper-seal ID on his rider app before he leaves the bay.',
      agentId: 'QC01', agentLabel: 'Pack-Proof & Seal Verifier', valueHighlight: 'Pickup seal & weight receipt', autonomy: 'L3–L4'
    },
    {
      step: 2, stage: 'Safe Routing', shortLabel: 'Speed Pressure & Traffic Fines',
      friction: 'Despite slogans changing in Jan 2026, opaque time-linked incentives push riders toward risky riding and police drives.',
      howSolved: 'Uses honest queue- and traffic-calibrated ETAs with zero per-minute lateness penalties passed to riders.',
      agentId: 'QC02', agentLabel: 'Calibrated ETA Engine', valueHighlight: 'Decouples speed from penalty', autonomy: 'L3–L4'
    },
    {
      step: 3, stage: 'Society Gate', shortLabel: 'Lift Bans & Unpaid Wait Time',
      friction: 'Service-lift queues and manual guard registers burn 8–12 unpaid minutes per apartment drop.',
      howSolved: 'Exchanges pre-validated gate entry tokens with MyGate/NoBrokerHood and logs wait timestamps automatically.',
      agentId: 'AG08', agentLabel: 'RWA Gate-Token Mesh', valueHighlight: 'Verified gate wait logging', autonomy: 'L3–L4'
    },
    {
      step: 4, stage: 'Deduction Shield', shortLabel: 'Charged MRP for Store Picking Error',
      friction: 'After a customer reports a missing item, Mahesh fears sudden earnings deductions or returning to the customer’s door in distress.',
      howSolved: 'Checks intact-seal proof automatically—routing store mis-picks away from rider pay and giving Mahesh a clear vernacular statement.',
      agentId: 'QC04', agentLabel: 'Rider Deduction Shield', valueHighlight: 'Intact seal = zero rider dock', autonomy: 'L3–L4'
    },
    {
      step: 5, stage: 'Due Process', shortLabel: 'Sudden ID Block Without Explanation',
      friction: 'Unverified customer complaints risk abrupt account deactivation, freezing weekly payouts and accident insurance.',
      howSolved: 'Enforces Karnataka’s 14-day written notice, automated-system disclosure in local language, and 14-day IDRC appeal tracking.',
      agentId: 'E3', agentLabel: 'India Regulatory Sentinel', valueHighlight: '100% statutory due process', autonomy: 'L3'
    }
  ]
};
