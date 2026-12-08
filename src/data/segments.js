export const COMMERCE_SEGMENTS = [
  {
    id: 'qcom',
    name: 'Quick Commerce & Dark Stores',
    icon: 'bolt',
    accent: '#0D9488',
    colorClass: 'seg-health',
    tagline: 'Solving sealed-bag missing items, expiry opacity, dynamic fee surprises, and rider deduction conflict.',
    overview:
      'Blinkit (2,751 stores, 90% owned inventory) and Instamart (1,240 stores, ₹506 nAOV) dominate urban convenience—yet 60% of users report unexpected checkout fees, 71% put value ahead of speed (LocalCircles Oct 2026), and sealed bags hide pick-pack errors.',
    kpis: [
      { value: 'Target <15s', label: 'Shared-Proof Missing-Item Closure' },
      { value: '100%', label: 'Pre-Cart Batch Expiry Visibility' },
      { value: 'Zero', label: 'Rider Deductions on Intact Seals' },
      { value: 'Calibrated', label: 'Published On-Time Checkout ETA' }
    ],
    cxoPersonas: [
      {
        id: 'qc-cxo-1',
        name: 'Siddharth Menon',
        role: 'VP Customer Experience & Growth — Quick Commerce',
        tag: 'CXO',
        avatar: './images/persona-cxo-male.jpg',
        focus: 'Protecting retention as 71% of users prioritise value over speed, balancing automated refund leakage against genuine-customer denials, and keeping dark-pattern compliance clean.'
      },
      {
        id: 'qc-cxo-2',
        name: 'Nandini Verma',
        role: 'SVP Dark Store Operations & Supply Chain',
        tag: 'CXO',
        avatar: './images/persona-cxo-female.jpg',
        focus: 'Scaling owned-inventory margins (~80–100 bps target) across 2,500+ stores without triggering FDA hygiene suspensions, pick-pack errors, or rider attrition.'
      }
    ],
    deptPersonas: [
      {
        id: 'qc-cx-1',
        name: 'Priya Subramanian',
        role: 'Urban Daily-Basket Shopper',
        tag: 'CX',
        avatar: './images/persona-cx-female.jpg',
        focus: 'Frustrated by short-dated bread/produce with no pre-cart expiry date, missing items in sealed bags, and surprise handling/surge fees at payment.'
      },
      {
        id: 'qc-cx-2',
        name: 'Arjun Kapoor',
        role: 'High-Rise Apartment Late-Night Buyer',
        tag: 'CX',
        avatar: './images/persona-cx-male.jpg',
        focus: 'Deals with RWA lift bans forcing trips to the gate, orders marked delivered when left at the wrong tower, and chat loops that block human escalation.'
      },
      {
        id: 'qc-ex-1',
        name: 'Deepak Nair',
        role: 'Dark-Store Manager & Picker Lead',
        tag: 'EX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Balances intense 120-second packing expectations, 15–30% reported monthly staff churn, FEFO cold-chain rotation, and missing-item audit disputes.'
      },
      {
        id: 'qc-ex-2',
        name: 'Ritika Joshi',
        role: 'Support & Refund Operations Lead',
        tag: 'EX',
        avatar: './images/persona-ex-female.jpg',
        focus: 'Caught between AI-altered egg/cake damage photos exploiting auto-refunds and honest users trapped in fixed-menu bot loops.'
      },
      {
        id: 'qc-px-1',
        name: 'Mahesh Yadav',
        role: 'Quick Commerce Delivery Partner',
        tag: 'PX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Cannot inspect sealed dark-store bags, fears arbitrary missing-item deductions or sudden ID blocks, and absorbs unpaid gate/lift wait times.'
      }
    ],
    journey: []
  },
  {
    id: 'marketplace',
    name: 'Value E-Commerce & COD',
    icon: 'storefront',
    accent: '#1473F2',
    colorClass: 'seg-auto',
    tagline: 'Tackling the 24% COD undelivered gap, price-drop refusals, vernacular clarity, and seller return freight.',
    overview:
      'Meesho’s Nov 2025 RHP shows 72.00% COD orders with 75.85% delivery success vs. 96.39% prepaid (~187M undelivered COD shipments in 6 months), while zero-commission models shift reverse freight directly onto sellers.',
    kpis: [
      { value: '75.85%→88%+', label: 'Target COD Delivery Success' },
      { value: 'Visible', label: 'Two-Price / Recourse Choice' },
      { value: '−50% Misroute', label: 'Geo-LLM + DIGIPIN Accuracy' },
      { value: '11+ Langs', label: 'Vernacular Voice Pre-Check' }
    ],
    cxoPersonas: [
      {
        id: 'mk-cxo-1',
        name: 'Rajeshwar Kulkarni',
        role: 'Chief Business Officer — Value Marketplace',
        tag: 'CXO',
        avatar: './images/persona-cxo-male.jpg',
        focus: 'Lowering per-order logistics cost and COD RTO without alienating Tier-2/3 cash-first households (88–90% of orders outside top 8 cities).'
      },
      {
        id: 'mk-cxo-2',
        name: 'Shruti Chatterjee',
        role: 'VP Trust, Safety & Marketplace Logistics',
        tag: 'CXO',
        avatar: './images/persona-cxo-female.jpg',
        focus: 'Stopping organized seller/buyer fraud rings (₹5.5 Cr cases), improving address geocoding, and cutting false "attempted" courier logs.'
      }
    ],
    deptPersonas: [
      {
        id: 'mk-cx-1',
        name: 'Sunita Devi',
        role: 'Tier-3 First-Time Vernacular COD Shopper',
        tag: 'CX',
        avatar: './images/persona-cx-female.jpg',
        focus: 'Shops by voice in Hindi, uses COD because she does not trust upfront prepayment, and struggles with English text menus when sizes or colours arrive wrong.'
      },
      {
        id: 'mk-cx-2',
        name: 'Rohan Agarwal',
        role: 'Deal-Sensitive Festival Buyer',
        tag: 'CX',
        avatar: './images/persona-cx-male.jpg',
        focus: 'Monitors prices after ordering and refuses COD at the door if a festival sale drops the price—or gets frustrated when COD silently disappears.'
      },
      {
        id: 'mk-ex-1',
        name: 'Ananya Iyer',
        role: 'Trust & Fraud Risk Scoring Lead',
        tag: 'EX',
        avatar: './images/persona-ex-female.jpg',
        focus: 'Balances pre-dispatch RTO risk models and cross-merchant fraud signals against false positives that wrongly restrict honest shoppers.'
      },
      {
        id: 'mk-ex-2',
        name: 'Vikram Singh',
        role: 'Vernacular Support Operations Manager',
        tag: 'EX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Runs 60,000+ daily Hindi/English voice-bot calls and needs real zero-reopen resolution rather than callers hanging up unresolved.'
      },
      {
        id: 'mk-px-1',
        name: 'Harish Patel',
        role: 'Zero-Commission Marketplace Seller',
        tag: 'PX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Absorbs two-way freight on COD refusals and battles swapped-item returns using ₹1 packing videos and Supplier Panel dispute tickets.'
      }
    ],
    journey: []
  },
  {
    id: 'fashion',
    name: 'Fashion, Beauty & High-Return',
    icon: 'checkroom',
    accent: '#7C3AED',
    colorClass: 'seg-embedded',
    tagline: 'Replacing silent return-rate blocks with visible choice, 60-min try-at-door, and fair doorstep QC.',
    overview:
      'Fashion platforms face 25–30% return rates and organized refund rings (Myntra ₹1.08 Cr across 5,000+ orders), prompting silent account scoring, high-return fees, and blocks—while Myntra’s own test saw 27% accept a coupon for non-returnability.',
    kpis: [
      { value: '27% Opt-In', label: 'Visible Non-Returnable Choice' },
      { value: '60-Min', label: 'Try-at-Door Urban Fashion Flow' },
      { value: '100%', label: 'Pre-Pay Notice on Account Fees' },
      { value: 'Target <5%', label: 'False-Denial Reversal Rate' }
    ],
    cxoPersonas: [
      {
        id: 'fa-cxo-1',
        name: 'Meenakshi Rao',
        role: 'Chief Product & Returns Officer — Fashion',
        tag: 'CXO',
        avatar: './images/persona-cxo-female.jpg',
        focus: 'Curbing wardrobing, empty-box fraud, and 30% reverse-logistics bleed without triggering the 75–100% spend drop seen when loyal buyers face abrupt return fees.'
      },
      {
        id: 'fa-cxo-2',
        name: 'Kabir Malhotra',
        role: 'Head of Brand Experience & Loyalty',
        tag: 'CXO',
        avatar: './images/persona-cxo-male.jpg',
        focus: 'Protecting Insider/VIP retention while competing against 60-minute try-and-buy challengers (Slikk, Blinkit 10-min apparel swaps).'
      }
    ],
    deptPersonas: [
      {
        id: 'fa-cx-1',
        name: 'Rhea Sengupta',
        role: 'Frequent Fashion Buyer (Flagged Account)',
        tag: 'CX',
        avatar: './images/persona-cx-female.jpg',
        focus: 'Returns ill-fitting sizes across inconsistent brand charts, then suddenly faces a hidden high-return convenience fee or account block freezing active refunds.'
      },
      {
        id: 'fa-cx-2',
        name: 'Devika Sharma',
        role: 'Urgent Occasion Try-and-Buy Shopper',
        tag: 'CX',
        avatar: './images/persona-cx-female.jpg',
        focus: 'Wants two sizes delivered in 60 minutes to try at home and hand one back immediately—without locking ₹8,000 for 7 days in bank refund transit.'
      },
      {
        id: 'fa-ex-1',
        name: 'Pranav Deshpande',
        role: 'Returns Policy & Abuse Analytics Lead',
        tag: 'EX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Operates cart-stage return-risk models (<70 ms) and needs fair activity reports + appeal workflows instead of blunt account bans.'
      },
      {
        id: 'fa-ex-2',
        name: 'Neha Bhatia',
        role: 'VIP & Escalations Support Specialist',
        tag: 'EX',
        avatar: './images/persona-ex-female.jpg',
        focus: 'Handles angry shoppers whose valid returns were rejected at doorstep QC because the seller originally shipped the wrong SKU.'
      },
      {
        id: 'fa-px-1',
        name: 'Suresh Gowda',
        role: 'Reverse-Pickup Courier & Doorstep QC Agent',
        tag: 'PX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Expected to judge garment authenticity, tags, and SKU match on the doorstep in 60 seconds while his courier firm bears 7–8% lost/QC cost.'
      }
    ],
    journey: []
  },
  {
    id: 'highvalue',
    name: 'Electronics, High-Value & Open-Box',
    icon: 'devices',
    accent: '#EA580C',
    colorClass: 'seg-life',
    tagline: 'Eliminating empty-box litigation, ₹149 inspection backlash, and brand service-centre runarounds.',
    overview:
      'High-ticket orders dominate National Consumer Helpline escalations (~₹7,370 average e-commerce refund across 1,00,466 cases), and commissions routinely reject OTP logs and intermediary defences in empty-box rulings.',
    kpis: [
      { value: 'Zero', label: 'Unverified Empty-Box Claims' },
      { value: '24-Hr', label: 'Appliance Install & Handover' },
      { value: '1-Click', label: 'NCH & Commission Evidence Pack' },
      { value: 'No Loop', label: 'Brand Service-Centre Sync' }
    ],
    cxoPersonas: [
      {
        id: 'hv-cxo-1',
        name: 'Anirudh Banerjee',
        role: 'VP High-Value Categories & Assurance',
        tag: 'CXO',
        avatar: './images/persona-cxo-male.jpg',
        focus: 'Growing smartphones, GPUs, and ACs across e-commerce and quick commerce (Blinkit 24h AC install) without empty-box fraud or paid-inspection backlash.'
      },
      {
        id: 'hv-cxo-2',
        name: 'Vasudha Krishnan',
        role: 'General Counsel & Regulatory Compliance Head',
        tag: 'CXO',
        avatar: './images/persona-cxo-female.jpg',
        focus: 'Reducing consumer commission joint-liability awards (empty boxes, expired stock, platform fees) and preparing for mandatory NCH convergence.'
      }
    ],
    deptPersonas: [
      {
        id: 'hv-cx-1',
        name: 'Karan Mehta',
        role: 'High-Ticket Electronics Buyer',
        tag: 'CX',
        avatar: './images/persona-cx-male.jpg',
        focus: 'Fears receiving soap bars or an empty box after sharing an OTP, resents paying ₹149 for open-box inspection, and hates being sent to brand service centres for DOA phones.'
      },
      {
        id: 'hv-cx-2',
        name: 'Shalini Verma',
        role: 'Large Appliance & Quick-AC Buyer',
        tag: 'CX',
        avatar: './images/persona-cx-female.jpg',
        focus: 'Orders an AC or TV expecting seamless 24-hour installation, not a finger-pointing loop between platform, courier, and OEM technician.'
      },
      {
        id: 'hv-ex-1',
        name: 'Gaurav Saxena',
        role: 'NCH & Legal Escalations Manager',
        tag: 'EX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Manages thousands of helpline and consumer-court notices with fragmented hub weights, packing clips, and courier logs.'
      },
      {
        id: 'hv-ex-2',
        name: 'Pooja Menon',
        role: 'Brand Warranty & Service-Center Coordinator',
        tag: 'EX',
        avatar: './images/persona-ex-female.jpg',
        focus: 'Bridges 7-day replacement-only electronics claims with OEM authorised service centres to eliminate paper defect-certificate delays.'
      },
      {
        id: 'hv-px-1',
        name: 'Imran Khan',
        role: 'Open-Box Delivery & Installation Partner',
        tag: 'PX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Conducts high-stakes doorstep unboxing, IMEI scans, and COD cash-return handoffs under tight route schedules.'
      }
    ],
    journey: []
  },
  {
    id: 'agentic',
    name: 'Checkout Fees, Compliance & Agentic',
    icon: 'smart_toy',
    accent: '#0284C7',
    colorClass: 'seg-property',
    tagline: 'Operationalizing 2026 E-Commerce Rules, RBI source-first refunds, and signed AP2/MCP agentic orders.',
    overview:
      'With the 2026 E-Commerce Amendment Rules (displayed dark-pattern certificates, 30-day prior price, NCH convergence), RBI source-default refund rules, and Swiggy/Zepto MCP ordering, checkout governance is now core CX architecture.',
    kpis: [
      { value: '100%', label: '2026 Rules Certificate Readiness' },
      { value: 'Source First', label: 'RBI Default Refund Compliance' },
      { value: 'AP2 Signed', label: 'Intent + Cart Agent Mandates' },
      { value: '86% Win', label: 'Agent Pick on Clear Return Terms' }
    ],
    cxoPersonas: [
      {
        id: 'ag-cxo-1',
        name: 'Tarun Khanna',
        role: 'Chief Technology & Platform Architect',
        tag: 'CXO',
        avatar: './images/persona-cxo-male.jpg',
        focus: 'Opening catalogues safely to external AI assistants (MCP/UCP/AP2) while keeping pricing, refund caps, and DPDP consent deterministic.'
      },
      {
        id: 'ag-cxo-2',
        name: 'Aparna Nair',
        role: 'Chief Compliance & Payments Officer',
        tag: 'CXO',
        avatar: './images/persona-cxo-female.jpg',
        focus: 'Ensuring displayed dark-pattern certificates never contradict live checkout fees, enforcing RBI source-first refunds, and meeting May 2027 DPDP erasure deadlines.'
      }
    ],
    deptPersonas: [
      {
        id: 'ag-cx-1',
        name: 'Rishabh Jain',
        role: 'AI-Assistant & MCP Power Shopper',
        tag: 'CX',
        avatar: './images/persona-cx-male.jpg',
        focus: 'Orders groceries and essentials via ChatGPT/Claude/Gemini assistants—and wants crystal-clear return rights and spending caps if an agent buys the wrong item.'
      },
      {
        id: 'ag-cx-2',
        name: 'Kavya Reddy',
        role: 'Price-Transparent Value Hunter',
        tag: 'CX',
        avatar: './images/persona-cx-female.jpg',
        focus: 'Compares baskets across Blinkit, Zepto, Instamart, and Amazon Now; abandons apps that hide handling/surge fees until the Pay screen or force wallet refunds.'
      },
      {
        id: 'ag-ex-1',
        name: 'Aditya Kulkarni',
        role: 'Checkout & Pricing Product Manager',
        tag: 'EX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Needs to protect unit economics without triggering drip-pricing enforcement, pre-ticked basket-sneaking penalties, or 30-day prior-price breaches.'
      },
      {
        id: 'ag-ex-2',
        name: 'Meera Krishnan',
        role: 'Payments & Refund Settlement Lead',
        tag: 'EX',
        avatar: './images/persona-ex-female.jpg',
        focus: 'Tracks refund settlement through UPI/PA rails to eliminate T+5 RBI compensation exposure and unauthorized wallet-only redirects.'
      },
      {
        id: 'ag-px-1',
        name: 'Raghavendra Rao',
        role: 'Gated-Community RWA & Courier Network Partner',
        tag: 'PX',
        avatar: './images/persona-px-male.jpg',
        focus: 'Connects apartment gate-entry validation (MyGate/NoBrokerHood) and courier APIs so drop-offs have neutral arrival timestamps without lift conflicts.'
      }
    ],
    journey: []
  }
];
