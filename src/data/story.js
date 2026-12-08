export const STORY_DATA = {
  carouselSlides: [
    {
      id: 'proof-and-cost',
      chapter: '01 · THE COMMERCE CX REALITY: WHOSE WORD, WHOSE COST',
      thumbTitle: 'Whose Word, Whose Cost',
      thumbSub: 'Proof of handover ≠ contents',
      image: './images/hero-sealed-bag.jpg',
      headline: 'Stop Competing Only on Minutes. Orchestrate Proof, Recourse & Resolution.',
      subcopy:
        'When an order goes wrong, platforms automate two unseen decisions: whose account is believed, and who absorbs the loss. A Punjab consumer commission ruled in Nov 2026 that a delivered parcel or OTP does not conclusively establish what was inside—exposing the hidden proof gap across both quick commerce and e-commerce.',
      stats: [
        { val: 'OTP ≠ Proof', lbl: 'Nov 2026 Commission Ruling' },
        { val: '40 Agents', lbl: 'Mapped vs. 220+ Startups & YC' },
        { val: '₹1 / Video', lbl: 'Indian Pack-Proof Floor Cost' }
      ],
      ctaText: 'Explore 40-Agent Periodic Table',
      ctaHref: '#periodic-table'
    },
    {
      id: 'cod-recourse',
      chapter: '02 · INDIA’S COD & RETURNS ECONOMICS',
      thumbTitle: 'Recourse as a Price',
      thumbSub: '187M undelivered COD · silent scores',
      image: './images/hero-cod-doorstep.jpg',
      headline: 'Cash on Delivery Is an Option to Walk Away—And Recourse Is Now Priced.',
      subcopy:
        'Meesho’s Nov 2025 RHP shows 72.00% COD share with 75.85% delivery success vs. 96.39% prepaid—~187M undelivered COD shipments in six months—while Bandi et al. (2M+ Indian orders) link COD to anticipated price drops. Platforms now price recourse three ways: visible choice, disclosed fee, or a silent account score.',
      stats: [
        { val: '75.85% vs 96.39%', lbl: 'COD vs. Prepaid Delivery Success' },
        { val: '27% Uptake', lbl: 'Myntra Non-Returnable Coupon Test' },
        { val: '₹1.08 Cr', lbl: 'Myntra 5,000+ Order Refund Fraud' }
      ],
      ctaText: 'Inspect 5 Sub-Segments & 35 Personas',
      ctaHref: '#personas'
    },
    {
      id: 'resolution-gap',
      chapter: '03 · CONTAINMENT THEATER VS. PUTTING CUSTOMERS RIGHT',
      thumbTitle: 'Counted vs. Put Right',
      thumbSub: '₹74 Cr NCH refunds · paid human help',
      image: './images/hero-support-resolution.jpg',
      headline: 'Ending a Chat Is Counted. Returning the Customer’s Money Is Not.',
      subcopy:
        'Support vendors bill for "assumed resolutions" when customers exit, human agents are moving behind paid tiers (Flipkart Black, Swiggy One BLCK, Zomato VIP), and National Consumer Helpline facilitated >₹74 Cr in e-commerce refunds across 1,00,466 grievances (Apr 2025–Jul 2026) averaging ~₹7,370 per escalated refund.',
      stats: [
        { val: '>₹74 Cr', lbl: 'NCH E-Commerce Refunds (15 Mo)' },
        { val: '1,00,466', lbl: 'E-Commerce Refund Grievances' },
        { val: 'Source First', lbl: 'RBI PA Default Refund Rule' }
      ],
      ctaText: 'Run Live Glass-Box Demos',
      ctaHref: '#demos'
    },
    {
      id: 'fees-agentic',
      chapter: '04 · 2026 COMPLIANCE CLIFF & AGENTIC COMMERCE',
      thumbTitle: '2026 Rules & MCP Ordering',
      thumbSub: 'Self-audit certs · AP2 mandates',
      image: './images/hero-agentic-commerce.jpg',
      headline: 'Self-Audit Certificates & External AI Assistants Are Rewriting Checkout Trust.',
      subcopy:
        'After 26 platforms declared themselves dark-pattern free (Nov 2025), 60% of quick commerce users still reported frequent unexpected charges (LocalCircles Oct 2026, 204K+ responses) and the 2026 E-Commerce Amendment Rules mandate displayed yearly certificates & 30-day prior-price rules. Meanwhile, Swiggy and Zepto opened MCP ordering with return liability still undefined.',
      stats: [
        { val: '60% Users', lbl: 'Report Unexpected Q-Com Fees' },
        { val: '71% Value', lbl: 'Prioritise Value Over Speed' },
        { val: '₹30,023', lbl: 'Kalahandi Order on ₹23 Fee' }
      ],
      ctaText: 'Explore L300 Core-Safe Stack',
      ctaHref: '#why-google'
    }
  ],

  threeTruths: [
    {
      id: 'proof',
      icon: 'inventory_2',
      image: './images/hero-sealed-bag.jpg',
      modalImage: './images/scene-highvalue-openbox.jpg',
      punchline: 'Proof of Handover Is Not Proof of Contents — Whoever Holds the Record Wins the Dispute.',
      heroStats: [
        { val: 'OTP ≠ Proof', lbl: 'Punjab Commission (Nov 2026)' },
        { val: '₹1 / Clip', lbl: 'Indian Seller Pack-Video Cost' },
        { val: '14-Day Notice', lbl: 'Karnataka Gig Worker Rule' }
      ],
      title: '1. Proof of Handover Is Not Proof of Contents',
      body: 'In quick commerce, sealed bags are never checked at the door; in e-commerce, open-box makes acceptance final except for manufacturing defects. Yet internal packing logs and OTPs sit with one party—leaving flagged customers or riders absorbing losses they could not verify.',
      modalLead:
        'Our scan of 220+ startups shows Indian packing-video tools (Shiptape, TrackVid, vAudit) already record parcels for ~₹1/clip—but almost all send evidence to win seller claims, not to show the customer or protect a rider whose tamper seal stayed intact.',
      takeaways: [
        'Share one verifiable pack-and-seal record across store, rider, and customer—especially as quick commerce scales into electronics and apparel.',
        'Decouple sealed-bag picking errors from rider pay deductions; comply natively with Karnataka’s deduction-transparency & 14-day dispute rules.',
        'Pair tamper-evident packing evidence with guided Open-Box checks on high-ticket SKUs so disputes never escalate to consumer commissions.'
      ],
      mappedAgents: ['QC01', 'QC04', 'HV01', 'HV02']
    },
    {
      id: 'recourse',
      icon: 'price_check',
      image: './images/hero-cod-doorstep.jpg',
      modalImage: './images/scene-fashion-returns.jpg',
      punchline: 'Recourse Is Already Priced Three Ways — Visible Choice Builds Trust; Silent Scoring Breeds Backlash.',
      heroStats: [
        { val: '187M COD', lbl: 'Meesho H1 FY26 Undelivered' },
        { val: '27% Opt-In', lbl: 'Myntra Non-Returnable Test' },
        { val: '3 Modes', lbl: 'Choice · Fee · Silent Score' }
      ],
      title: '2. Recourse Has Become a Price — Visible vs. Hidden',
      body: 'Cross-merchant COD scoring (GoKwik, Shiprocket, Razorpay) and cart-stage return prediction (Myntra 2019) are routine—yet while Meesho sellers test visible two-price choices and US tools like The Retail Equation hand denied shoppers an activity report, Indian account restrictions stay invisible.',
      modalLead:
        'Failed COD deliveries and return abuse (Myntra ₹1.08 Cr across 5,000+ orders; Meesho ₹5.5 Cr seller ring) are real operational costs. The CX divide is whether customers choose narrower recourse visibly at checkout or hit an unexplained block.',
      takeaways: [
        'Prefer visible checkout choices (normal vs. wrong/defective-only pricing, or insured return add-ons like Seel) over silent punishment.',
        'Disclose the consequence before payment and provide a structured activity report + appeal path without exposing anti-abuse thresholds.',
        'Track post-order price drops as a direct driver of COD doorstep refusals (Bandi et al., 2M+ Indian transactions) and offer instant price-match credit.'
      ],
      mappedAgents: ['MK01', 'MK02', 'FA01', 'FA02']
    },
    {
      id: 'resolution',
      icon: 'account_balance_wallet',
      image: './images/hero-support-resolution.jpg',
      modalImage: './images/truth-compliance.jpg',
      punchline: 'Ending a Chat Is Counted; Putting the Customer Right (Money Back, Original Source) Is Not.',
      heroStats: [
        { val: '>₹74 Cr', lbl: 'NCH E-Com Refunds (15 Mo)' },
        { val: '75–95%', lbl: 'Claimed Bot Rates (Undefined)' },
        { val: 'RBI Rule', lbl: 'Original Source Refund Default' }
      ],
      title: '3. Counted Containment vs. Verified Money-Back Resolution',
      body: 'Support platforms charge per "resolution" when a user exits chat without asking for more (Intercom) or after inactivity (Zendesk), while paid tiers gate human help. Not one vendor we scanned measures whether the refund actually hit the customer’s bank—and in what form.',
      modalLead:
        'Uber’s 1.5M-rider experiment proved repeated apologies without money backfire, and Via proved proactive credit works for waits, not journeys. Pairing deterministic refund execution with source-first settlement closes the gap between "ticket closed" and "customer put right."',
      takeaways: [
        'Replace raw bot containment with Zero-Reopen Resolution + Original-Source Refund Completion + Reversal-on-Appeal rates.',
        'Enforce RBI Payment Aggregator rules (original method default unless payer specifically instructs wallet) and CCPA Ola choice standards.',
        'Treat NCH cases, consumer commission orders, and UPI/card chargebacks as legal-risk early warning—not as the total failure rate.'
      ],
      mappedAgents: ['QC05', 'MK05', 'FA05', 'AG04']
    }
  ],

  eras: [
    {
      tag: 'COMMERCE CX 1.0 · 2012–2020',
      title: 'Discount Growth & Manual Call Centers',
      desc: 'Subsidized free returns, high-friction IVR queues, manual spreadsheet claim reviews, and unverified COD dispatch across Tier-1 to Tier-3 pincodes.',
      metrics: 'Metric: GMV & App Installs · Result: 20–30%+ fashion returns, high COD RTO & seller burn',
      featured: false
    },
    {
      tag: 'COMMERCE CX 2.0 · 2021–2025',
      title: '10-Min Slogans, Silent Scores & Deflection Bots',
      desc: 'Ultra-fast delivery branding, checkout fee stacking, invisible return/COD scoring, and rigid chatbot trees gating human agents behind paid memberships.',
      metrics: 'Metric: Bot Containment & Gross AOV · Result: CCPA probes, ₹74 Cr NCH refunds & rider friction',
      featured: false
    },
    {
      tag: 'COMMERCE CX 3.0 · 2026–2028+',
      title: 'Verifiable Proof, Visible Recourse & Outcome Resolution',
      desc: '40 exception-scoped operational agents on Gemini Enterprise + ADK sharing pack-to-door proof, transparent checkout compliance, source-first refunds, and AP2/MCP agentic commerce.',
      metrics: 'Metric: Shared-Proof Resolution, Zero-Reopen FCR & Earned Retention · Result: High-Trust Unit Economics',
      featured: true
    }
  ],

  sixShifts: [
    {
      num: 'SHIFT 01',
      icon: 'inventory_2',
      image: './images/hero-sealed-bag.jpg',
      title: 'From One-Sided Packing Logs to Shared Proof of Contents',
      myth: 'Myth: “An OTP handover and internal warehouse scan prove the customer received every item.”',
      reality:
        'A Punjab consumer commission ruled in Nov 2026 that parcel delivery and OTP do not conclusively prove box contents (ordering refund + ₹15,000 compensation on a ₹22,440 empty-box GPU). In quick commerce, sealed bags hide picking errors while worker accounts report missing-item deductions hitting riders.',
      proof: 'Punjab commission Nov 2026 · Shiptape ₹1/video & vAudit support links · Karnataka Gig Ordinance 14-day deduction dispute rules',
      storyTitle: 'Why Unseen Packing Records Fail Customers, Riders, and Consumer Commissions Alike',
      storyBody:
        'Across 220+ startups we scanned, Indian sellers already record packing videos at ₹1/order (Shiptape, TrackVid, Unicommerce) to defend marketplace claims—yet zero quick-commerce platforms show customers or riders what went into the sealed bag. Closing this asymmetry with shared pack/weight/seal proof cuts both genuine frustration and AI-faked damage claims.',
      boardroomQuestion: '“When a customer claims an item is missing from a sealed bag tonight, can we show both the customer and the rider the exact same verifiable packing record—or will one of them absorb a loss blind?”',
      pointOfView: 'Our PoV: Make proof symmetric by category. Capture lightweight pack/weight/seal evidence at dark stores and hubs, share clip/audit links on disputed claims, never penalize riders on intact seals, and deploy guided Open-Box for high-value electronics.',
      mappedAgents: ['QC01', 'QC04', 'HV01', 'HV02']
    },
    {
      num: 'SHIFT 02',
      icon: 'price_check',
      image: './images/hero-cod-doorstep.jpg',
      title: 'COD Refusal & Silent Scoring → Visible Recourse Pricing',
      myth: 'Myth: “Silently blocking cash on delivery or charging surprise return fees is a safe margin fix.”',
      reality:
        'Meesho’s RHP shows 72.00% COD with 75.85% success vs. 96.39% prepaid (~187M undelivered COD parcels in H1 FY26). Bandi et al. (2M+ Indian orders) show buyers pick COD strategically when anticipating price drops. Silent blocks erode trust—whereas Myntra’s own test saw 27% voluntarily take a coupon for non-returnability (−4% returns).',
      proof: 'Meesho Nov 2025 RHP · Bandi et al. HBS 2018 · Myntra Kedia et al. 2019 · The Retail Equation (US) shopper report model',
      storyTitle: 'Replacing Opaque Account Penalties With Explicit Checkout Recourse & Fair-Usage Reports',
      storyBody:
        'Indian checkout networks (GoKwik, Shiprocket, Razorpay, Juspay Breeze) already score hundreds of millions of shoppers across merchants—but shoppers never see or contest the score. Pairing visible two-tier pricing (normal vs. wrong/defective-only returns), pre-delivery price-drop protection, and transparent warning/appeal receipts protects unit economics without blind-siding loyal buyers.',
      boardroomQuestion: '“Are we silently punishing high-intent shoppers with hidden COD blocks and mystery convenience fees—or letting them choose their price-vs-return tier transparently at checkout?”',
      pointOfView: 'Our PoV: Separate abusive rings from rational shoppers. Offer explicit recourse options at checkout, intercept post-order price-drop refusals automatically, and give flagged accounts a clear activity summary and appeal flow before hard blocks.',
      mappedAgents: ['MK01', 'MK02', 'FA01', 'FA02']
    },
    {
      num: 'SHIFT 03',
      icon: 'receipt_long',
      image: './images/truth-compliance.jpg',
      title: 'The 2026 Fee & Self-Audit Cliff: Timing Beats Amount',
      myth: 'Myth: “Showing a ₹23 handling or platform fee right before the Pay button equals customer consent.”',
      reality:
        'In Nov 2026 the Kalahandi commission ordered Myntra to pay ₹30,023 over a ₹23 fee, rejecting "shown before payment" as voluntary consent. Meanwhile, 60% of quick commerce users still report frequent unexpected charges (LocalCircles Oct 2026) and the 2026 E-Commerce Amendment Rules mandate displayed yearly dark-pattern certificates and 30-day prior-price rules.',
      proof: 'Gazette E-Commerce (Amendment) Rules 2026 · PIB 20 Nov 2025 (26 declarations) · Kalahandi order (Dec 2026) · ASCI 43% drip pricing',
      storyTitle: 'Why Displayed Compliance Certificates Turn Late-Revealed Fees Into Legal Statements',
      storyBody:
        'Short-term A/B tests (cf. StubHub +21% spend with hidden fees; Instamart’s ₹100 Cr no-fee spend) tempt growth teams to keep fees late in checkout. Once platforms display mandatory annual self-audit certificates and 30-day prior-price anchors, every drip fee or pre-ticked add-on becomes an auditable breach against the platform’s own signed declaration.',
      boardroomQuestion: '“Does our checkout pipeline continuously audit first-shown price vs. final payable bill and 30-day lowest-price history before every promo goes live—or are we signing a certificate our UI violates?”',
      pointOfView: 'Our PoV: Embed deterministic pre-publish dark-pattern and price-history guards into CI/CD and pricing engines so every mandatory fee is surfaced upfront and every 2026 Rules certificate is backed by continuous automated telemetry.',
      mappedAgents: ['AG01', 'AG02', 'QC06', 'E3']
    },
    {
      num: 'SHIFT 04',
      icon: 'schedule',
      image: './images/scene-darkstore.jpg',
      title: 'The Delivery Promise Left Advertising — And Stayed Unaudited in the App',
      myth: 'Myth: “Dropping ‘10-minute delivery’ from marketing slogans solved speed pressure and promise trust.”',
      reality:
        'After Jan 2026 Labour Ministry advice, Blinkit switched its tagline to "30,000+ products delivered at your doorstep"—yet apps still show 8-minute ETAs, zero Indian platforms publish audited on-time rates, and 71% of quick-commerce users in Oct 2026 prioritised value over speed. Meal-delivery research shows late arrivals are punished far harder than speed is rewarded.',
      proof: 'Jan 2026 tagline shift (ET/Entrackr) · LocalCircles Oct 2026 (71% value > speed) · Mao et al. JOM · BB Now no-speed-incentive policy',
      storyTitle: 'Why Honest, Calibrated Checkout ETAs Beat Aggressive Countdown Timers',
      storyBody:
        'Unrealistic checkout ETAs create a lose-lose trap: customers churn when promises slip, and aggressive per-minute pressure pushes dark-store picking errors (120-sec targets) and unsafe riding. Calibrating ETAs honestly on live store-queue + weather + gate-wait telemetry—without monetizing per-minute rider penalties—wins repeat trust.',
      boardroomQuestion: '“Do we know what share of our checkout ETAs actually land on time by pincode and rain slot—and whether our promise engine is optimizing first-tap conversion at the expense of 90-day retention?”',
      pointOfView: 'Our PoV: Make checkout ETA accuracy a CX-owned metric grounded in live dark-store pick queues and RWA gate delays. Replace blanket lateness bounties (which rebound onto riders) with proactive honest updates and targeted wait-failure recovery.',
      mappedAgents: ['QC02', 'QC03', 'AG03', 'AG08']
    },
    {
      num: 'SHIFT 05',
      icon: 'support_agent',
      image: './images/hero-support-resolution.jpg',
      title: 'Bot Containment Theater vs. Verified Source-First Resolution',
      myth: 'Myth: “80–95% AI bot containment proves our post-order customer care is solved.”',
      reality:
        'Leading support vendors bill when a shopper simply exits chat ("assumed resolution"), human support is increasingly gated behind paid tiers (Flipkart Black, Swiggy One BLCK, Zomato VIP), and customers report picking false issue categories to reach an agent—corrupting contact-reason analytics while NCH facilitated >₹74 Cr in e-commerce refunds.',
      proof: 'PIB NCH Sep 2026 (>₹74 Cr / 1,00,466 cases) · RBI PA Refund Rule · CCPA Ola Order Oct 2024 · Uber 1.5M-rider & Via field studies',
      storyTitle: 'Wiring Support Agents to Actual Refund Settlement, Original-Source Rules & Forensics',
      storyBody:
        'A ticket closed with an unrequested wallet credit or a dead-end loop is not a resolved customer. Next-generation commerce support pairs multimodal damage verification (catching AI-altered photos while fast-tracking genuine claims) with single-step source-first refund settlement and strict zero-reopen measurement.',
      boardroomQuestion: '“What percentage of our ‘AI-resolved’ support tickets end with money back in the customer’s original payment source and zero second contact within 7 days—versus customers silently giving up?”',
      pointOfView: 'Our PoV: Measure true outcome resolution (Zero-Reopen FCR + Original-Source Refund Completion + Reversal-on-Appeal). Deploy runtime action guardrails (cf. YC W26 Salus) so bots never issue rogue payouts or trap honest customers in loops.',
      mappedAgents: ['QC05', 'MK05', 'FA05', 'AG04', 'E2']
    },
    {
      num: 'SHIFT 06',
      icon: 'smart_toy',
      image: './images/hero-agentic-commerce.jpg',
      title: 'Agentic Commerce Arrived in India Before Its Return & Liability Rules',
      myth: 'Myth: “Expose an MCP endpoint to ChatGPT or Claude and our platform is ready for agentic shopping.”',
      reality:
        'Swiggy and Zepto already opened MCP endpoints and Razorpay launched in-chat Agentic Payments—yet public docs leave returns, refunds, and agent-mistake liability undefined. Meanwhile, a16z’s reported 11,000-run test found shopping agents picked the clearer return policy 86% of the time at equal price.',
      proof: 'Swiggy/Zepto MCP (ET/Mint 2026) · Google AP2/UCP signed mandates · NPCI UPI Reserve Pay · YC 2025–26 cohort (Trepo, Goodshelf, Salus)',
      storyTitle: 'Why Machine-Legible Return Terms & Signed AP2 Mandates Are the New Shelf Space',
      storyBody:
        'When personal shopping agents compare baskets across Blinkit, Zepto, Instamart, Amazon, and Flipkart, vague policies, hidden checkout fees, and opaque return windows get filtered out automatically. Publishing machine-readable all-in prices and return terms—and binding every agent order to cryptographic intent + cart mandates (AP2/UCP)—turns trust into conversion.',
      boardroomQuestion: '“When an external AI assistant orders the wrong size or brand on our MCP endpoint tomorrow, what cryptographic mandate proves who authorized the cart—and whose return policy settles the refund?”',
      pointOfView: 'Our PoV: Build agentic commerce trust-first: publish machine-readable all-in prices, expiry SLAs, and return policies over UCP/MCP, adopt signed AP2 intent-and-cart mandates, and wire agent-order disputes straight into standard refund rails.',
      mappedAgents: ['AG05', 'AG06', 'AG07', 'E5']
    }
  ],

  openerScript: {
    duration: '3-Minute Executive Boardroom Opener',
    audience: 'Quick Commerce COO / VP CX, E-Commerce Marketplace CPO, Head of Trust & Fraud, or Enterprise Platform CTO',
    paragraphs: [
      '“Every quick commerce and e-commerce platform in India already knows how to run the happy path—delivering groceries in 10 minutes or shipping millions of value parcels across Tier-3 India. Yet our methodical primary research across company filings, regulator orders, consumer commissions, and engineering blogs shows customer trust is no longer won on the happy path. It is decided in the exceptions: the moment an order goes wrong, when the platform automates two unseen decisions—whose word is believed, and who absorbs the cost.”',
      '“Look at the verified pressure converging right now: a Punjab consumer commission ruled in November 2026 that an OTP and delivery log do not conclusively prove box contents; Meesho’s prospectus shows 72% COD share with ~187 million undelivered COD shipments in six months; a district commission awarded ₹30,023 over a ₹23 platform fee; the 2026 E-Commerce Amendment Rules mandate displayed annual dark-pattern certificates and 30-day prior-price rules; and the National Consumer Helpline recovered over ₹74 crore in e-commerce refunds in 15 months.”',
      '“When we scanned 6,413 Y Combinator companies and 220+ global and Indian commerce startups, one structural asymmetry jumped off the page: products exist for almost every problem as the merchant has it—packing video at ₹1 a clip, cross-merchant COD scoring, per-resolution bots—and almost none for the same problem as the customer or delivery worker has it. This Quick Commerce & E-Commerce CX 3.0 Canvas translates those findings into 5 sub-segments, 35 live persona journeys, 18 full-stack Google Cloud capabilities, and a Periodic Table of 40 niche operational agents built to wrap your existing OMS, WMS, payment, and courier cores without rip-and-replace.”'
    ]
  }
};
