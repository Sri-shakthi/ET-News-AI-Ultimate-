export const PERSONAS = [
  { id: 'retail', label: 'Retail investor', icon: '📈', desc: 'Stocks, MFs, SIPs' },
  { id: 'student', label: 'Student', icon: '🎓', desc: 'Explainer-first content' },
  { id: 'founder', label: 'Startup founder', icon: '🚀', desc: 'Funding, competition' },
  { id: 'salaried', label: 'Salaried employee', icon: '💼', desc: 'Jobs, salary trends' },
  { id: 'business', label: 'Business owner', icon: '🏢', desc: 'GST, policy, sector' },
  { id: 'farmer', label: 'Farmer', icon: '🌾', desc: 'MSP, commodities' },
];

export const PORTFOLIO = {
  totalValue: 284320,
  todayChange: -1240,
  holdings: [
    { ticker: 'ATHER', name: 'Ather Energy', sector: 'EV', shares: 45, avgPrice: 289.50, currentPrice: 312.40, dayChange: -2.54, dayChangeAbs: -8.15, pnl: 1035, todayImpact: -580 },
    { ticker: 'TATAMOTORS', name: 'Tata Motors', sector: 'Auto', shares: 30, avgPrice: 802.00, currentPrice: 788.60, dayChange: -3.20, dayChangeAbs: -26.10, pnl: -402, todayImpact: -414 },
    { ticker: 'SBIN', name: 'SBI', sector: 'Banking', shares: 60, avgPrice: 718.00, currentPrice: 724.15, dayChange: 0.82, dayChangeAbs: 5.90, pnl: 369, todayImpact: 357 },
    { ticker: 'NIFTYBEES', name: 'Nifty 50 ETF', sector: 'Index', shares: 12, avgPrice: 236.50, currentPrice: 238.70, dayChange: 0.11, dayChangeAbs: 0.26, pnl: 26.4, todayImpact: 32 },
  ]
};

export const PERSONA_GREETINGS = {
  retail: { greeting: 'Good morning, Arjun', subtitle: 'Your portfolio is down ₹1,240 today. 3 stories need your attention.' },
  student: { greeting: 'Good morning, Arjun', subtitle: 'Here\'s what\'s happening in markets today — explained simply.' },
  founder: { greeting: 'Good morning, Arjun', subtitle: '2 funding stories and 1 policy change affect your sector today.' },
  salaried: { greeting: 'Good morning, Arjun', subtitle: 'RBI held rates — here\'s what it means for your home loan and SIP.' },
};

export const NEWS_FEED = {
  retail: [
    {
      id: 1,
      title: 'RBI holds repo rate at 6.25% — third consecutive pause signals cautious stance',
      summary: 'The monetary policy committee voted 4-2 to hold rates, with the dissent favouring a cut. Markets had priced in a 60% chance of a cut.',
      tags: ['Affects your portfolio', 'Macro'],
      source: 'ET Bureau',
      time: '2 hrs ago',
      icon: '🏦',
      portfolioNote: 'Your SBI (18% of portfolio) and your home loan SIP are both directly affected — tap to see your impact card.',
      isPortfolioLinked: true,
    },
    {
      id: 2,
      title: 'Tata Motors drops 3.2% as JLR misses Q3 volume targets in Europe',
      summary: 'Jaguar Land Rover reported a 7% volume decline in Western Europe, dragging TML\'s consolidated numbers below analyst estimates.',
      tags: ['Affects your portfolio', 'Auto'],
      source: 'ET Markets',
      time: '4 hrs ago',
      icon: '🚗',
      portfolioNote: 'You hold 30 shares of TATAMOTORS — unrealised P&L impact today: ₹-414.',
      isPortfolioLinked: true,
    },
    {
      id: 3,
      title: 'Sebi tightens F&O margin rules — intraday leverage capped from April',
      summary: 'New peak margin norms will require brokers to maintain higher collateral throughout the session, not just end-of-day.',
      tags: ['Regulation', 'Markets'],
      source: 'ET Markets',
      time: '6 hrs ago',
      icon: '📋',
      portfolioNote: null,
      isPortfolioLinked: false,
    },
    {
      id: 4,
      title: 'Sensex closes flat as IT drags, FMCG provides support',
      summary: 'BSE Sensex ended at 73,847 — a marginal 0.04% gain — as TCS and Infosys weighed while HUL and Nestle recovered.',
      tags: ['Markets'],
      source: 'ET Markets',
      time: '7 hrs ago',
      icon: '📊',
      portfolioNote: null,
      isPortfolioLinked: false,
    },
  ],
  student: [
    {
      id: 1,
      title: 'What is the repo rate and why did RBI keep it unchanged?',
      summary: 'The Reserve Bank of India decided not to change the interest rate it charges banks. This affects your education loan EMI and savings account returns.',
      tags: ['Explainer', 'Macro'],
      source: 'ET Learn',
      time: '2 hrs ago',
      icon: '📚',
      portfolioNote: null,
      isPortfolioLinked: false,
    },
    {
      id: 2,
      title: 'EV stocks fell today — here\'s what happened and what EV means for investing',
      summary: 'Electric vehicle companies like Ather and Ola saw price drops because of a government subsidy delay. Here\'s a simple breakdown.',
      tags: ['Beginner', 'EV'],
      source: 'ET Learn',
      time: '3 hrs ago',
      icon: '⚡',
      portfolioNote: null,
      isPortfolioLinked: false,
    },
    {
      id: 3,
      title: 'What are F&O and why is SEBI making new rules?',
      summary: 'Futures and Options are ways to bet on stock prices. SEBI — the market regulator — just made them harder to access. Here\'s why it matters.',
      tags: ['Explainer', 'Regulation'],
      source: 'ET Learn',
      time: '5 hrs ago',
      icon: '🎓',
      portfolioNote: null,
      isPortfolioLinked: false,
    },
  ],
  founder: [
    {
      id: 1,
      title: 'FAME III subsidy delay may hit EV startup unit economics through Q3 FY27',
      summary: 'The government\'s delayed FAME III announcement creates uncertainty for EV startups relying on subsidy-adjusted pricing models.',
      tags: ['Policy', 'EV'],
      source: 'ET Bureau',
      time: '2 hrs ago',
      icon: '⚡',
      portfolioNote: 'If you\'re building in the EV space, subsidy timelines directly affect your GTM pricing.',
      isPortfolioLinked: false,
    },
    {
      id: 2,
      title: 'Sequoia leads $40M Series B in logistics SaaS startup Delhivery competitor',
      summary: 'New funding round signals continued VC appetite for supply chain tech despite broader slowdown.',
      tags: ['Funding', 'Startups'],
      source: 'ET Startups',
      time: '5 hrs ago',
      icon: '💰',
      portfolioNote: null,
      isPortfolioLinked: false,
    },
  ],
  salaried: [
    {
      id: 1,
      title: 'RBI holds rates — your home loan EMI stays the same for now',
      summary: 'No rate cut means your floating rate home loan EMI won\'t decrease this quarter. But a cut in June is increasingly likely.',
      tags: ['Personal finance', 'Macro'],
      source: 'ET Wealth',
      time: '2 hrs ago',
      icon: '🏠',
      portfolioNote: 'Your SBI home loan at 8.5% will stay unchanged. Consider locking in current FD rates before they drop.',
      isPortfolioLinked: true,
    },
    {
      id: 2,
      title: 'IT sector hiring freeze extends — TCS, Infosys delay campus offers',
      summary: 'Major IT firms push back joining dates for 2025 campus hires by 3-6 months, citing project delays.',
      tags: ['Jobs', 'IT'],
      source: 'ET Bureau',
      time: '4 hrs ago',
      icon: '💼',
      portfolioNote: null,
      isPortfolioLinked: false,
    },
  ],
};

export const ATHER_STOCK = {
  ticker: 'ATHER',
  name: 'Ather Energy',
  exchange: 'NSE',
  sector: 'EV',
  price: 312.40,
  dayChange: -8.15,
  dayChangePct: -2.54,
  holding: { shares: 45, avgPrice: 289.50, totalPnl: 1035, todayImpact: -580 },
  impactCard: {
    generatedFor: 'Arjun',
    time: '2 min ago',
    agentsRan: true,
    content: `Today's 2.54% fall in Ather Energy is driven by concerns that the FAME III subsidy programme may be delayed by 6–9 months, based on a government source report by ET Bureau this morning.\n\nFor your position: you hold 45 shares at avg. ₹289.50. You are still +₹1,035 in overall profit on this stock. Today's move erases ₹580 of that. This is not a fundamental change — it is policy sentiment. Ather's Q3 deliveries were strong (28,400 units, +31% YoY).\n\nWhat to watch: Any government statement on FAME III in the next 48 hrs. If no clarity, the stock may remain under pressure near ₹305–310 support.`,
    quickActions: ['What is FAME III?', 'Should I hold?', 'Q3 deliveries'],
  },
  agentPipeline: [
    { letter: 'R', name: 'Research agent', time: '9:14 AM', description: 'Pulled ET Bureau article, last 3 Ather earnings calls, FAME II disbursement data, sector peer moves (Ola, TVS, Hero Electric)' },
    { letter: 'I', name: 'Impact analysis agent', time: '9:15 AM', description: 'Cross-referenced your 45-share position, avg buy price, portfolio weight (16%), and calculated directional impact: bearish short-term, fundamentals intact' },
    { letter: 'P', name: 'Persona adapter agent', time: '9:15 AM', description: 'Rewrote analysis for retail investor profile — simplified policy context, added plain-English P&L summary, removed jargon' },
    { letter: 'D', name: 'Delivery agent', time: '9:16 AM', description: 'Classified as high-priority alert (holding affected >15%). Pushed as banner notification + top of feed placement' },
  ],
  relatedNews: [
    { title: 'FAME III launch pushed to Q3 FY27 as ministry seeks additional cabinet approval', tag: 'Policy', source: 'ET Bureau', time: '2 hrs ago' },
    { title: 'Ather Energy Q3 deliveries at 28,400 units — up 31% year-on-year, beats estimates', tag: 'Results', source: 'ET Markets', time: '3 days ago' },
    { title: 'EV two-wheeler stocks fall across board as subsidy uncertainty returns', tag: 'Sector', source: 'ET Markets', time: '4 hrs ago' },
  ],
  marketSentiment: {
    analystConsensus: 'Hold',
    newsSentiment: 'Bearish',
    weekRange52: '₹241–₹398',
  },
  priceHistory: [
    320.5, 322.1, 319.8, 325.4, 328.0, 326.5, 330.2, 327.8, 324.6, 322.3,
    318.9, 320.4, 323.7, 321.1, 319.5, 315.8, 318.2, 316.9, 314.5, 312.4
  ],
};

export const PIPELINE_SCENARIOS = [
  {
    id: 'fame3',
    label: 'FAME III delay — Ather Energy affected (your holding)',
    breakingTitle: 'FAME III launch pushed to Q3 FY27 as ministry seeks additional cabinet approval',
    breakingSource: 'ET Bureau · 9:12 AM · tagged: EV, Policy, ATHER, OLA, TVSELEC',
    agents: [
      {
        letter: 'R', name: 'Research agent', status: 'complete',
        description: 'Pulling all relevant context for this news event...',
        findings: [
          'ET Bureau article ingested (published 9:12 AM)',
          'Last 3 Ather earnings calls pulled — Q3 deliveries +31% YoY',
          'FAME II disbursement history & sector peer moves (Ola, TVS) fetched',
        ],
      },
      {
        letter: 'I', name: 'Impact analysis agent', status: 'complete',
        description: 'Analysing impact on your specific portfolio...',
        findings: [
          'Portfolio match: ATHER · 45 shares · 16% weight · avg ₹289.50',
          'Direction: bearish (policy sentiment, not fundamentals)',
        ],
      },
      {
        letter: 'P', name: 'Persona adapter agent', status: 'complete',
        description: 'Rewriting for your profile: retail investor, plain English...',
        findings: [
          'Retail investor profile → plain English',
          'P&L-first, no jargon',
        ],
      },
      {
        letter: 'D', name: 'Delivery agent', status: 'complete',
        description: 'Deciding format, priority, and placement...',
        findings: [
          'Priority: HIGH (holding >15%) → push notification + feed banner',
        ],
      },
    ],
    output: {
      ticker: 'ATHER',
      headline: 'Ather Energy fell 2.54% — here\'s why it affects you',
      subtitle: 'FAME III delay · your 45 shares · ~₹580 today · tap for full analysis',
    },
    impactCard: {
      generatedFor: 'Arjun',
      ticker: 'ATHER',
      content: `Today's 2.54% fall is about policy fear, not company performance. The government may delay FAME III subsidies by 6–9 months. Ather's fundamentals are strong (Q3 deliveries up 31%).\n\nYour position: 45 shares, avg buy ₹289.50. You are still +₹1,035 overall. Today erases ₹580 of that. Watch for any government statement in the next 48 hrs — that's what moves this stock next.`,
    },
  },
  {
    id: 'rbi',
    label: 'RBI rate hold — SBI affected (your holding)',
    breakingTitle: 'RBI holds repo rate at 6.25% — third consecutive pause, dissent grows',
    breakingSource: 'ET Bureau · 10:30 AM · tagged: Macro, Banking, SBIN, HDFCBANK',
    agents: [
      {
        letter: 'R', name: 'Research agent', status: 'complete',
        description: 'Pulling all relevant context for this news event...',
        findings: [
          'RBI policy statement parsed (10:30 AM)',
          'SBI quarterly results + NIM trend data pulled',
          'Historical rate hold impact on banking sector fetched',
        ],
      },
      {
        letter: 'I', name: 'Impact analysis agent', status: 'complete',
        description: 'Analysing impact on your specific portfolio...',
        findings: [
          'Portfolio match: SBIN · 60 shares · 18% weight · avg ₹718',
          'Direction: mildly positive (rate holds protect NIMs)',
        ],
      },
      {
        letter: 'P', name: 'Persona adapter agent', status: 'complete',
        description: 'Rewriting for your profile: retail investor, plain English...',
        findings: [
          'Simplified macro policy language',
          'Added personal home loan context',
        ],
      },
      {
        letter: 'D', name: 'Delivery agent', status: 'complete',
        description: 'Deciding format, priority, and placement...',
        findings: [
          'Priority: MEDIUM → feed highlight + morning digest',
        ],
      },
    ],
    output: {
      ticker: 'SBIN',
      headline: 'RBI held rates — your SBI and home loan are both affected',
      subtitle: 'Rate hold · your 60 SBI shares · NIM protected · tap for details',
    },
    impactCard: {
      generatedFor: 'Arjun',
      ticker: 'SBIN',
      content: `RBI's decision to hold rates at 6.25% is mildly positive for your SBI holding. Banks benefit from stable rates as their net interest margins stay protected.\n\nYour SBI position: 60 shares at avg ₹718. Today's +0.82% move adds ₹357. Your floating rate home loan EMI also stays unchanged this quarter. A cut in June remains likely (60% probability priced in).`,
    },
  },
  {
    id: 'tata',
    label: 'JLR volume miss — Tata Motors affected (your holding)',
    breakingTitle: 'Tata Motors drops 3.2% as JLR misses Q3 volume targets in Europe',
    breakingSource: 'ET Markets · 11:45 AM · tagged: Auto, TATAMOTORS, JLR',
    agents: [
      {
        letter: 'R', name: 'Research agent', status: 'complete',
        description: 'Pulling all relevant context for this news event...',
        findings: [
          'JLR Q3 sales data ingested (Western Europe -7%)',
          'TML consolidated estimates vs actuals pulled',
          'Peer comparison: M&M, Maruti auto sector data fetched',
        ],
      },
      {
        letter: 'I', name: 'Impact analysis agent', status: 'complete',
        description: 'Analysing impact on your specific portfolio...',
        findings: [
          'Portfolio match: TATAMOTORS · 30 shares · 10% weight · avg ₹802',
          'Direction: bearish (fundamental miss, not sentiment)',
        ],
      },
      {
        letter: 'P', name: 'Persona adapter agent', status: 'complete',
        description: 'Rewriting for your profile: retail investor, plain English...',
        findings: [
          'Added P&L impact in rupees',
          'Simplified JLR geography context',
        ],
      },
      {
        letter: 'D', name: 'Delivery agent', status: 'complete',
        description: 'Deciding format, priority, and placement...',
        findings: [
          'Priority: MEDIUM → feed card + portfolio alert',
        ],
      },
    ],
    output: {
      ticker: 'TATAMOTORS',
      headline: 'Tata Motors fell 3.2% — JLR missed targets in Europe',
      subtitle: 'Volume miss · your 30 shares · -₹414 today · tap for analysis',
    },
    impactCard: {
      generatedFor: 'Arjun',
      ticker: 'TATAMOTORS',
      content: `Tata Motors dropped 3.2% after its subsidiary JLR reported a 7% volume decline in Western Europe. Unlike the Ather situation, this is a fundamental miss — actual sales came below estimates.\n\nYour position: 30 shares at avg ₹802. You're currently at -₹402 overall, and today added another -₹414 in unrealised losses. The domestic business remains strong but JLR is 60% of TML's revenue.`,
    },
  },
];

export const BROKERS = ['Zerodha', 'Groww', 'Upstox', 'ET Money', 'Angel One', 'Motilal Oswal'];