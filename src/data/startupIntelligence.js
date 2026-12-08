// Synthesized from our 6,413-Company YC Directory Scan + 220-Startup Commerce CX Landscape (7 Dec 2026)
export const STARTUP_INTELLIGENCE = {
  summaryStats: [
    { val: '220+', lbl: 'Commerce CX Startups & Products Mapped' },
    { val: '6,413', lbl: 'YC Companies Scanned (Through Fall 2026)' },
    { val: '8 / 16', lbl: 'YC Quick-Delivery Startups Inactive' },
    { val: '6', lbl: 'Blue-Ocean Whitespaces Found' }
  ],
  verticals: [
    {
      id: 'v1',
      name: '1. Packing Video, Dark-Store Vision & Proof of Contents',
      count: 28,
      accent: '#0D9488',
      examples: 'Shiptape (₹1/video) · TrackVid · vAudit · Unicommerce UniCapture · EasyEcom EasyVMS · Rabot · Vimaan PackVIEW · Agot AI · Slinai · LINQS NFC · Intello Labs · MyGate',
      signal: 'Pack-station recording is cheap in India (~₹1/clip), but built for sellers to win marketplace claims. Only Rabot and vAudit mention sharing video proof into customer support; zero quick-commerce tools show customers or riders what went into a sealed bag.'
    },
    {
      id: 'v2',
      name: '2. Returns Portals, Doorstep QC & Re-Commerce',
      count: 34,
      accent: '#7C3AED',
      examples: 'Return Prime (acq. GoKwik) · Pragma · ClickPost · EcoReturns · ReturnHQ · Loop Returns (Offset) · Narvar Shield · Happy Returns (Return Vision) · Seel · Refundid · Two Boxes · Blubirch · Shadowfax QC · REVER (YC)',
      signal: 'Returns portals measure success by refunds avoided (exchange & store-credit steering). Overseas models like Seel (insured return right on final sale) and Refundid (instant advance) have no Indian equivalents yet.'
    },
    {
      id: 'v3',
      name: '3. Checkout Speed & Cross-Merchant COD Risk Scoring',
      count: 26,
      accent: '#1473F2',
      examples: 'GoKwik (50M+ network) · Shiprocket Checkout · Razorpay Magic Checkout · Juspay Breeze + super.money · Shopflo · Nimbbl · Cashfree One-Click · Delhivery RTO Predictor · Castler Escrow · Simpl (RBI halted)',
      signal: 'In India, 1-click checkout and COD risk scoring are sold as one merchant-paid product. Cross-merchant scores silently hide COD or add fees—with zero consumer-facing report or dispute route.'
    },
    {
      id: 'v4',
      name: '4. Policy Abuse, Fraud & Shopper Activity Transparency',
      count: 24,
      accent: '#EA580C',
      examples: 'Forter (INR Abuse) · Riskified Policy Protect · Signifyd · Wyllo (acq. Yofi) · Pinch AI · Appriss Retail / The Retail Equation · Bureau · SHIELD · Incognia · Sign3 · Chargeflow · Acviss · Ennoventure',
      signal: 'Global fraud vendors shifted from stolen cards to first-party "policy abuse" (INR, serial returns). Only The Retail Equation (US) gives denied shoppers a receipt, free Retail Activity Report, and dispute process.'
    },
    {
      id: 'v5',
      name: '5. AI Support Agents & Resolution-Pricing Vendors',
      count: 36,
      accent: '#0284C7',
      examples: 'Nugget (Zomato/Eternal) · Zepto In-House · Swiggy In-House · Intercom Fin ($0.99) · Zendesk AI · Sierra · Decagon · Ada · Gorgias · Siena · Zowie · Yuma AI (YC) · Minimal AI (YC) · Salus (YC W26) · LimeChat · Kapture CX · DevRev',
      signal: 'Most crowded category in YC (17 support AI firms since 2023) and globally. Resolution definitions vary wildly (Intercom bills "assumed" exits; Zendesk waits 2–72h + LLM check)—and none verifies whether the refund actually hit the customer’s bank.'
    },
    {
      id: 'v6',
      name: '6. Indian Vernacular Voice AI & Address/Last-Mile Tech',
      count: 28,
      accent: '#059669',
      examples: 'Sarvam AI · Bolna AI (YC F25) · Ringg AI · Gnani.ai · Uplift AI (YC S25) · Meesho Vaani · Navana.ai · Delhivery AddFix/GeoNaksha · Meesho GeoIndia · DIGIPIN · Latlong · truemetrics (YC) · Getcho (YC) · Zippee · Pidge · Blitz',
      signal: 'Indian voice AI is heavily funded in 2025–26, leaning toward outbound COD confirmations and sales—while pre-purchase voice clarity (Meesho Vaani) and building-entrance mapping (truemetrics, MyGate) show strong CX pull.'
    },
    {
      id: 'v7',
      name: '7. Next-Wave Quick Commerce & Differentiated Models',
      count: 22,
      accent: '#D91E63',
      examples: 'FirstClub ($255M val, curated grocery) · Slikk (60-min fashion Try & Buy) · Swish (10-min food) · Snabbit & Pronto (instant home help) · Apna Mart · BazaarNow · KPN Fresh · KiranaPro · Kiko Live · Swiggy One BLCK · Flipkart Black',
      signal: 'New Indian entrants compete on curation, published quality/lab standards, try-at-door, or store-anchored small-town economics rather than raw minutes—while YC’s quick-delivery cohort shows 8 of 16 inactive.'
    },
    {
      id: 'v8',
      name: '8. Agentic Commerce Protocols, Compliance & Consumer Tools',
      count: 22,
      accent: '#5B4CC4',
      examples: 'Google AP2 & UCP · OpenAI/Stripe ACP · Visa Trusted Agent · Mastercard Agent Pay · Razorpay Agentic Payments · NPCI UPI Reserve Pay · Swiggy & Zepto MCP · Trepo & Goodshelf (YC) · darkpattern.in · Invield · Jagrik AI · Voxya · Comparify · Pine AI',
      signal: 'Google AP2/UCP introduces signed intent + cart mandates (symmetric proof arriving in the newest channel), while India’s dark-pattern audit tools serve the regulator’s file and consumer-side advocacy remains thin.'
    }
  ],
  redVsBlue: {
    redOceans: [
      'Generic e-commerce FAQ/deflection chatbots disconnected from deterministic refund & order APIs',
      'Standalone "10-minute delivery" clones without density or curated margin (8 of 16 YC quick-delivery plays inactive; Blip closed)',
      'One-sided merchant COD-blocking widgets that silently penalize shoppers without explanation or appeal',
      'Seller-only packing video portals that fight claims after the fact instead of preventing disputes via shared proof',
      'Uninsured pay-after-delivery wallets outside RBI regulatory perimeters (cf. Simpl RBI halt)'
    ],
    blueOceans: [
      'Symmetric Pack-to-Door Proof visible to store, rider, and customer—closing the OTP ≠ Contents gap',
      'Rider Deduction & Dispute Copilots aligned to Karnataka’s 14-day statutory transparency & IDRC rules',
      'Visible Recourse & Activity-Report Checkout (two-price choice + US Retail-Equation-style shopper reports)',
      'Outcome-Verified Support & Source-First Refund Tracking (zero-reopen FCR + RRN bank-credit confirmation)',
      'Continuous 2026 E-Commerce Rules Compliance (30-day prior-price guard + live dark-pattern certificate telemetry)',
      'Agentic Commerce Return & Dispute Infrastructure (machine-legible policies + signed AP2/UCP mandate adjudication)'
    ]
  },
  shakeouts: [
    { name: 'YC Quick-Delivery Cohort (8 of 16 Inactive: Duffl, Cache, Membo, Orchata, Racer, Blink EU, Farmstead, FastFarma)', lesson: 'Speed alone without dense order volume, healthy net basket size, and low error/refund leakage burns out quickly.' },
    { name: 'Blip (India Quick-Fashion Closure)', lesson: 'Ultra-fast fashion delivery collapses under high burn and multi-size reverse logistics unless paired with tight try-at-door economics.' },
    { name: 'Simpl (RBI Stop-Operations Order, Sep 2025)', lesson: 'Pay-after-delivery substitutes for COD cannot scale sustainably outside formal RBI payment/credit regulation.' },
    { name: 'DealShare (Distress Talks, Late 2026)', lesson: 'Discount- and group-buying-led value commerce in smaller cities loses to store-anchored, high-reliability models when subsidies dry up.' }
  ]
};
