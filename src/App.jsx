import React, { useState } from 'react';
import {
  Compass,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Layers,
  Scale,
  ShieldCheck,
  BellRing,
  Wallet,
  FileText,
  Sparkles,
  TrendingDown,
  Users,
  Building2,
  Briefcase,
  BarChart3,
  Menu,
  X,
  RotateCcw,
  CheckSquare,
  SearchCheck,
  Clock
} from 'lucide-react';

export default function App() {
  const [heroEmail, setHeroEmail] = useState('');
  const [bottomEmail, setBottomEmail] = useState('');
  const [submittedHero, setSubmittedHero] = useState(false);
  const [submittedBottom, setSubmittedBottom] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive Hero $180,000 Overlap Consolidator State
  const [overlapConsolidated, setOverlapConsolidated] = useState(false);

  // Interactive 8-Stage Procurement Operating System Pipeline State
  const [activeStage, setActiveStage] = useState(0);

  // Interactive Quote & Contract Comparison Showdown State
  const [quoteScanState, setQuoteScanState] = useState('revealed'); // 'idle' | 'scanning' | 'revealed'
  const [selectedQuoteTab, setSelectedQuoteTab] = useState('recommended'); // 'recommended' | 'cheapest' | 'incumbent'

  // Interactive CFO Waste & Renewal Radar State
  const [activeLeakId, setActiveLeakId] = useState('overlap');
  const [resolvedLeaks, setResolvedLeaks] = useState({});

  // Interactive Department Budget & Approval Guardrail State
  const [selectedDept, setSelectedDept] = useState('software');
  const [requestPrice, setRequestPrice] = useState(24000);

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    if (heroEmail.trim()) setSubmittedHero(true);
  };

  const handleBottomSubmit = (e) => {
    e.preventDefault();
    if (bottomEmail.trim()) setSubmittedBottom(true);
  };

  const runQuoteComparison = () => {
    setQuoteScanState('scanning');
    setTimeout(() => {
      setQuoteScanState('revealed');
    }, 1450);
  };

  const markLeakResolved = (id) => {
    setResolvedLeaks((prev) => ({ ...prev, [id]: true }));
  };

  const procurementWorkflow = [
    {
      num: '01',
      title: 'Employee Requests Purchase',
      summary: 'Guided Intake in 60 Seconds',
      detail:
        'Any employee submits what they need, why they need it, and the estimated cost through one simple form—no confusing codes or chasing finance for instructions.',
      aiAction: 'Instantly checks if your company already owns a similar tool before a single vendor is contacted.'
    },
    {
      num: '02',
      title: 'Manager Approves',
      summary: 'Budget-Aware Sign-Off',
      detail:
        'The department manager gets a one-click approval alert showing exact remaining department budget so they never approve blind.',
      aiAction: 'Automatically flags if the request exceeds quarterly department limits.'
    },
    {
      num: '03',
      title: 'Procurement Finds Vendors',
      summary: 'Pre-Vetted & Market Options',
      detail:
        'Hielae surfaces trusted suppliers from your approved vendor directory alongside competitive market alternatives.',
      aiAction: 'Matches supplier track records and risk scores against your company standards.'
    },
    {
      num: '04',
      title: 'Quotes Collected',
      summary: 'Zero Email Attachment Chaos',
      detail:
        'Competing suppliers upload their proposals, pricing tiers, and standard contracts directly into one clean comparison room.',
      aiAction: 'Extracts every hidden onboarding fee, seat minimum, and support tier automatically.'
    },
    {
      num: '05',
      title: 'AI Compares Options',
      summary: '5-Pillar Executive Verdict',
      detail:
        'Hielae grades every quote across price, vendor risk, contract terms, historical spending, and better alternatives—recommending the true best value.',
      aiAction: 'Spots sneaky auto-renewal traps and inflated unit rates before negotiation ends.'
    },
    {
      num: '06',
      title: 'Final Approval',
      summary: 'Smart Spending Chain',
      detail:
        'Routes the winning quote through Finance, Legal, or the CFO based on your exact dollar rules with full side-by-side proof attached.',
      aiAction: 'Cuts multi-department approval waiting time from weeks to hours.'
    },
    {
      num: '07',
      title: 'Purchase Completed',
      summary: 'Clean Order & Contract Sync',
      detail:
        'Issues the official purchase order, locks in agreed pricing, and links the signed contract directly to your accounting and spend ledger.',
      aiAction: 'Prevents suppliers from billing higher rates than what was negotiated.'
    },
    {
      num: '08',
      title: 'Renewal Monitoring',
      summary: '90-Day Auto-Renewal Shield',
      detail:
        'Tracks every active subscription and supplier contract year-round, alerting owners 90 days before cancellation windows close.',
      aiAction: 'Shows actual usage vs. paid seats so you never renew unused licenses.'
    }
  ];

  const supplierQuotes = {
    recommended: {
      badge: 'AI BEST VALUE PICK',
      badgeColor: 'bg-[#059669] text-white',
      vendor: 'Clearpath Analytics Co.',
      annualQuote: '$42,000 / yr',
      effectiveSavings: 'Saves $19,500 vs. Incumbent',
      pillars: {
        price: 'Lowest 3-year total cost ($1,400/seat with zero setup fee)',
        vendorRisk: 'Low Risk — Active SOC 2, $10M insurance, 99.98% uptime record',
        contractTerms: 'Clean Terms — Flexible 30-day renewal notice, 3% annual price-increase cap',
        historicalSpending: '22% below what peer mid-sized companies paid for comparable seats',
        alternatives: 'Replaces two legacy reporting tools currently costing $61,500/yr'
      }
    },
    incumbent: {
      badge: 'OVERPRICED & OVERLAPPING',
      badgeColor: 'bg-[#D97706] text-white',
      vendor: 'legacyMetric Suite (Current Vendor)',
      annualQuote: '$61,500 / yr',
      effectiveSavings: '$19,500 Above Market Benchmark',
      pillars: {
        price: 'Includes a 14% renewal price hike over last year’s $53,900 invoice',
        vendorRisk: 'Low Risk — Established supplier, but slow customer support response',
        contractTerms: 'Warning — Locks you into a strict 60-day auto-renewal clause',
        historicalSpending: 'Overlaps 80% with two other analytics tools already paid by Operations',
        alternatives: 'Switching to Clearpath saves $19,500/yr with identical reporting features'
      }
    },
    cheapest: {
      badge: 'HIDDEN CONTRACT TRAP',
      badgeColor: 'bg-rose-600 text-white',
      vendor: 'RapidData Startup Ltd.',
      annualQuote: '$36,000 / yr',
      effectiveSavings: 'Becomes $68,000 in Year 2',
      pillars: {
        price: 'Teaser Year-1 discount jumps 88% in Year 2 plus $9,500 mandatory onboarding',
        vendorRisk: 'High Risk — Missing updated privacy documentation and cyber insurance',
        contractTerms: 'Danger — Non-cancellable 24-month lock-in with steep overage fees',
        historicalSpending: 'No prior company history; high switching cost if vendor underperforms',
        alternatives: 'Clearpath delivers predictable pricing without Year-2 rate shock'
      }
    }
  };

  const activeQuote = supplierQuotes[selectedQuoteTab];

  const cfoWasteAlerts = [
    {
      id: 'overlap',
      tag: 'Duplicate Software Spend',
      title: 'Paying $180,000/year across three software subscriptions with overlapping functionality',
      impact: '$112,000 / yr Recoverable',
      detail:
        'Marketing, Sales, and Operations each purchased separate project & analytics platforms ($68k, $59k, and $53k) that perform the exact same reporting and workflow tasks.',
      actionLabel: 'Consolidate to Single Enterprise Plan',
      resolvedText: 'Consolidation Plan Queued — $112,000/yr Annualized Savings Locked'
    },
    {
      id: 'renewal',
      tag: 'Silent Auto-Renewal Trap',
      title: 'Cloud Storage Contract ($74,000/yr) auto-renews in 11 days with an 18% price hike',
      impact: '$13,320 Hike Prevented',
      detail:
        'The supplier’s contract requires written cancellation notice 10 days prior to renewal. Hielae flagged the deadline and benchmarked competitor rates for immediate renegotiation.',
      actionLabel: 'Send Notice & Lock Flat Rate',
      resolvedText: 'Renewal Hold Sent — Renegotiation Brief Delivered to Finance'
    },
    {
      id: 'variance',
      tag: 'Multi-Office Price Mismatch',
      title: 'Two regional offices paying 34% different prices to the exact same packaging supplier',
      impact: '$41,500 / yr Overpayment',
      detail:
        'Historical spend analysis revealed your Austin branch pays $14.20/unit while your Chicago branch pays $19.10/unit without volume tier consolidation.',
      actionLabel: 'Unify Master Vendor Rate',
      resolvedText: 'Unified Rate Card Issued — $41,500/yr Savings Applied Across Both Sites'
    }
  ];

  const activeLeak = cfoWasteAlerts.find((item) => item.id === activeLeakId) || cfoWasteAlerts[0];

  const departments = {
    software: {
      name: 'IT & Software Subscriptions',
      remainingBudget: 45000,
      owner: 'VP of Technology & CFO'
    },
    operations: {
      name: 'Operations & Logistics',
      remainingBudget: 30000,
      owner: 'Head of Operations & Finance'
    },
    marketing: {
      name: 'Marketing & Growth',
      remainingBudget: 18000,
      owner: 'VP of Marketing & Controller'
    }
  };

  const currentDept = departments[selectedDept];
  const isOverBudget = requestPrice > currentDept.remainingBudget;

  return (
    <div className="min-h-screen bg-[#FBFBF9] text-[#06281E] capital-canvas relative">

      {/* SECTION 1: MINIMALIST ARCHITECTURAL HEADER */}
      <header className="sticky top-0 z-50 bg-[#06281E] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#D97706] text-white flex items-center justify-center rounded-lg shadow-sm">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-white block leading-none">
                Hielae<span className="text-[#F59E0B]">.</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300/70">
                Procurement Operating System
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center space-x-9 text-xs font-bold uppercase tracking-widest text-white/75">
            <a href="#operating-system" className="hover:text-[#F59E0B] transition-colors">
              8-Step Workflow
            </a>
            <a href="#quote-showdown" className="hover:text-[#F59E0B] transition-colors">
              Quote &amp; Contract AI
            </a>
            <a href="#spend-radar" className="hover:text-[#F59E0B] transition-colors">
              Spend Leak Radar
            </a>
            <a href="#budget-guard" className="hover:text-[#F59E0B] transition-colors">
              Budget Controls
            </a>
          </nav>

          <div className="hidden sm:flex items-center space-x-4">
            <a
              href="#early-access"
              className="px-6 py-3 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-bold uppercase tracking-widest rounded-lg transition-colors"
            >
              Join Private Testing
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg border border-white/20 text-white"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#06281E] border-b border-white/15 px-6 py-6 space-y-4">
            <a href="#operating-system" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-white">
              8-Step Procurement Workflow
            </a>
            <a href="#quote-showdown" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-white">
              AI Quote &amp; Contract Comparison
            </a>
            <a href="#spend-radar" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-white">
              CFO Spend Leak Radar
            </a>
            <a href="#budget-guard" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-white">
              Budget &amp; Approval Guardrails
            </a>
            <a
              href="#early-access"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 bg-[#D97706] text-white text-xs font-bold uppercase tracking-widest rounded-lg"
            >
              Request Early Access
            </a>
          </div>
        )}
      </header>

      {/* SECTION 2: FULL-BLEED DARK FOREST HERO + BRIDGING CFO $180K OVERLAP CONSOLIDATOR */}
      <section className="relative">
        {/* Dark Forest Upper Banner */}
        <div className="bg-[#06281E] text-white pt-16 pb-36 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-emerald-400/30 text-emerald-300 text-xs font-bold uppercase tracking-widest mb-8">
                <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span>The Procurement Operating System for Mid-Sized Businesses</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.06] mb-7">
                Control every dollar spent <span className="text-[#F59E0B]">from first request to contract renewal.</span>
              </h1>

              <p className="text-lg sm:text-xl text-emerald-100/80 leading-relaxed max-w-2xl mb-10">
                Stop running company purchasing through scattered emails, Slack messages, and blind credit cards. Hielae brings purchase requests, supplier quotes, contract checks, budget approvals, and renewal alerts into one intelligent command center—protecting your bottom line before a single dollar is spent.
              </p>

              {/* Hero Email Capture */}
              <div className="max-w-xl">
                {!submittedHero ? (
                  <form
                    onSubmit={handleHeroSubmit}
                    className="flex flex-col sm:flex-row gap-3 p-2 bg-white rounded-xl shadow-2xl"
                  >
                    <input
                      type="email"
                      required
                      value={heroEmail}
                      onChange={(e) => setHeroEmail(e.target.value)}
                      placeholder="Enter your corporate finance or ops email..."
                      className="w-full px-4 py-3.5 text-[#06281E] placeholder-[#06281E]/45 focus:outline-none text-base font-medium"
                    />
                    <button
                      type="submit"
                      className="px-7 py-3.5 bg-[#06281E] hover:bg-[#D97706] text-white font-bold uppercase tracking-widest text-xs rounded-lg whitespace-nowrap transition-colors flex items-center justify-center cursor-pointer"
                    >
                      Request Early Access <ArrowRight className="ml-2 h-4 w-4 text-[#F59E0B]" />
                    </button>
                  </form>
                ) : (
                  <div className="p-6 bg-white text-[#06281E] rounded-xl border-2 border-[#059669] shadow-xl flex items-start space-x-4">
                    <CheckCircle2 className="h-7 w-7 text-[#059669] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-black text-sm uppercase tracking-wider">
                        Private Testing Invitation Queued
                      </h4>
                      <p className="text-sm text-[#06281E]/80 mt-1">
                        Your procurement operating system preview is confirmed. Our onboarding specialists will reach out to your team shortly.
                      </p>
                    </div>
                  </div>
                )}
                <p className="text-xs text-emerald-200/60 mt-3.5 font-medium">
                  Built for CFOs, Finance Directors, Heads of Operations, and fast-growing mid-sized companies.
                </p>
              </div>
            </div>

            {/* Right 5 Columns: Live CFO Insight Preview */}
            <div className="lg:col-span-5">
              <div className="bg-white/5 border border-white/15 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">
                    5-Pillar Quote &amp; Spend Intelligence
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                    Always Active
                  </span>
                </div>
                <p className="text-sm text-emerald-100/80 mb-5 leading-relaxed">
                  Before any purchase or renewal is approved, Hielae automatically checks every angle:
                </p>
                <div className="space-y-3 text-sm">
                  {[
                    { title: 'Price Benchmarks', desc: 'Flags inflated supplier quotes above market rate' },
                    { title: 'Vendor Risk', desc: 'Verifies supplier reliability, insurance & compliance' },
                    { title: 'Contract Terms', desc: 'Catches sneaky auto-renewals & lock-in penalties' },
                    { title: 'Historical Spending', desc: 'Spots duplicate subscriptions across departments' },
                    { title: 'Better Alternatives', desc: 'Recommends lower-cost vendors with equal features' }
                  ].map((pillar, i) => (
                    <div key={i} className="flex items-start space-x-3 p-3 rounded-xl bg-white/5">
                      <CheckCircle2 className="h-5 w-5 text-[#F59E0B] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-white block">{pillar.title}</span>
                        <span className="text-xs text-emerald-100/70">{pillar.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bridging CFO Overlapping-Spend Executive Card */}
        <div className="max-w-6xl mx-auto px-6 -mt-20 relative z-10">
          <div className="bg-white rounded-2xl border-2 border-[#06281E] shadow-2xl p-6 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start space-x-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    overlapConsolidated ? 'bg-emerald-100 text-[#059669]' : 'bg-amber-100 text-[#D97706]'
                  }`}
                >
                  {overlapConsolidated ? (
                    <CheckCircle2 className="h-7 w-7" />
                  ) : (
                    <AlertTriangle className="h-7 w-7" />
                  )}
                </div>
                <div>
                  <span
                    className={`text-xs font-black uppercase tracking-widest block mb-1 ${
                      overlapConsolidated ? 'text-[#059669]' : 'text-[#D97706]'
                    }`}
                  >
                    {overlapConsolidated
                      ? 'CFO Savings Action Executed — $112,000/yr Reclaimed'
                      : 'Instant CFO Spend Alert • Overlapping Subscriptions Detected'}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#06281E] leading-snug">
                    {overlapConsolidated
                      ? 'Consolidated from $180,000/year across 3 overlapping subscriptions down to 1 unified contract ($68,000/year).'
                      : '“You’re paying $180,000/year across three software subscriptions that provide overlapping functionality.”'}
                  </h2>
                  <p className="text-sm text-[#06281E]/70 mt-1.5">
                    {overlapConsolidated
                      ? 'Renewal holds placed on the two redundant tools automatically. Zero disruption to team workflows.'
                      : 'Sales, Marketing, and Operations each purchased separate tools doing the exact same job—costing an extra $112,000 every year.'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setOverlapConsolidated(!overlapConsolidated)}
                className={`px-6 py-4 rounded-xl text-xs font-black uppercase tracking-widest whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  overlapConsolidated
                    ? 'bg-[#06281E] text-white hover:bg-[#06281E]/85'
                    : 'bg-[#D97706] text-white hover:bg-[#B45309] shadow-lg'
                }`}
              >
                {overlapConsolidated ? 'Reset Simulation' : 'Consolidate & Save $112,000/yr'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE 8-STAGE PROCUREMENT OPERATING SYSTEM */}
      <section id="operating-system" className="py-24 px-6 border-b border-[#06281E]/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <span className="text-[#D97706] text-xs font-bold uppercase tracking-widest block mb-3">
              One Connected Buying Lifecycle
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#06281E] tracking-tight mb-4">
              Eight purchasing steps unified into one effortless flow.
            </h2>
            <p className="text-lg text-[#06281E]/70">
              Click any step in your company’s procurement lifecycle below to see how Hielae guides employees, managers, and finance from initial request to renewal protection.
            </p>
          </div>

          {/* 8 Interactive Stage Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-8">
            {procurementWorkflow.map((step, index) => (
              <button
                key={index}
                onClick={() => setActiveStage(index)}
                className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                  activeStage === index
                    ? 'bg-[#06281E] text-white border-[#06281E] shadow-lg'
                    : 'bg-white text-[#06281E] border-[#06281E]/15 hover:border-[#D97706]'
                }`}
              >
                <span
                  className={`text-xs font-black block mb-1 ${
                    activeStage === index ? 'text-[#F59E0B]' : 'text-[#D97706]'
                  }`}
                >
                  Step {step.num}
                </span>
                <span className="font-bold text-xs sm:text-sm leading-snug block">{step.title}</span>
              </button>
            ))}
          </div>

          {/* Active Stage Detail Card */}
          <div className="bg-white rounded-2xl border border-[#06281E]/15 p-8 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-[#059669] text-xs font-black uppercase tracking-wider mb-3">
                Stage {procurementWorkflow[activeStage].num} • {procurementWorkflow[activeStage].summary}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#06281E] mb-3">
                {procurementWorkflow[activeStage].title}
              </h3>
              <p className="text-base text-[#06281E]/75 leading-relaxed">
                {procurementWorkflow[activeStage].detail}
              </p>
            </div>

            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#06281E] text-white">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F59E0B] block mb-2">
                Built-In Spend Intelligence
              </span>
              <p className="text-sm sm:text-base text-emerald-50 font-medium leading-relaxed">
                {procurementWorkflow[activeStage].aiAction}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE AI SUPPLIER QUOTE & CONTRACT SHOWDOWN LAB */}
      <section id="quote-showdown" className="py-24 px-6 bg-white border-b border-[#06281E]/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[#D97706] text-xs font-bold uppercase tracking-widest block mb-3">
              Interactive Supplier Comparison Lab
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#06281E] tracking-tight mb-4">
              Never sign a bad quote or hidden contract trap again.
            </h2>
            <p className="text-lg text-[#06281E]/70">
              When three suppliers submit competing proposals, Hielae reads the fine print, checks vendor risk, compares your historical spending, and reveals the true winner.
            </p>
          </div>

          {/* 3 Supplier Proposal Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <button
              onClick={() => setSelectedQuoteTab('recommended')}
              className={`p-5 rounded-xl text-left border-2 transition-all cursor-pointer ${
                selectedQuoteTab === 'recommended'
                  ? 'bg-[#06281E] text-white border-[#06281E]'
                  : 'bg-[#FBFBF9] text-[#06281E] border-[#06281E]/15 hover:border-[#059669]'
              }`}
            >
              <span className="text-[11px] font-black uppercase tracking-widest text-emerald-400 block mb-1">
                Option A • Recommended
              </span>
              <span className="font-black text-lg block">Clearpath Analytics ($42k)</span>
            </button>

            <button
              onClick={() => setSelectedQuoteTab('incumbent')}
              className={`p-5 rounded-xl text-left border-2 transition-all cursor-pointer ${
                selectedQuoteTab === 'incumbent'
                  ? 'bg-[#06281E] text-white border-[#06281E]'
                  : 'bg-[#FBFBF9] text-[#06281E] border-[#06281E]/15 hover:border-[#D97706]'
              }`}
            >
              <span className="text-[11px] font-black uppercase tracking-widest text-amber-400 block mb-1">
                Option B • Renewal Hike
              </span>
              <span className="font-black text-lg block">LegacyMetric Suite ($61.5k)</span>
            </button>

            <button
              onClick={() => setSelectedQuoteTab('cheapest')}
              className={`p-5 rounded-xl text-left border-2 transition-all cursor-pointer ${
                selectedQuoteTab === 'cheapest'
                  ? 'bg-[#06281E] text-white border-[#06281E]'
                  : 'bg-[#FBFBF9] text-[#06281E] border-[#06281E]/15 hover:border-rose-500'
              }`}
            >
              <span className="text-[11px] font-black uppercase tracking-widest text-rose-400 block mb-1">
                Option C • Lock-In Trap
              </span>
              <span className="font-black text-lg block">RapidData Startup ($36k → $68k)</span>
            </button>
          </div>

          {/* Quote Intelligence Console */}
          <div className="rounded-2xl border-2 border-[#06281E] bg-[#FBFBF9] shadow-xl overflow-hidden">
            <div className="bg-[#06281E] text-white px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-300/75 block">
                  AI Quote &amp; Contract Breakdown
                </span>
                <h3 className="text-2xl font-black">{activeQuote.vendor}</h3>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={runQuoteComparison}
                  className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold uppercase tracking-wider flex items-center cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5 mr-1.5" /> Re-Evaluate Quote
                </button>
                <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${activeQuote.badgeColor}`}>
                  {activeQuote.badge}
                </span>
              </div>
            </div>

            {quoteScanState === 'scanning' ? (
              <div className="p-12 text-center">
                <div className="max-w-md mx-auto h-2 bg-[#06281E]/10 rounded-full overflow-hidden mb-4">
                  <div className="w-1/2 h-full bg-[#D97706] animate-capital-sweep"></div>
                </div>
                <p className="text-sm font-black uppercase tracking-wider text-[#06281E]">
                  Comparing Price, Vendor Risk, Contract Clauses &amp; Historical Spend...
                </p>
              </div>
            ) : (
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#06281E]/10">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#06281E]/55 block">
                      Quoted Annual Investment
                    </span>
                    <span className="text-3xl font-black text-[#06281E]">{activeQuote.annualQuote}</span>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-white border border-[#06281E]/15 text-sm font-black text-[#06281E]">
                    {activeQuote.effectiveSavings}
                  </div>
                </div>

                {/* 5 AI Analysis Dimensions */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-5 rounded-xl bg-white border border-[#06281E]/10">
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#D97706] block mb-1">
                      1. Price Analysis
                    </span>
                    <p className="text-sm font-medium text-[#06281E]/85">{activeQuote.pillars.price}</p>
                  </div>

                  <div className="p-5 rounded-xl bg-white border border-[#06281E]/10">
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#D97706] block mb-1">
                      2. Vendor Risk Check
                    </span>
                    <p className="text-sm font-medium text-[#06281E]/85">{activeQuote.pillars.vendorRisk}</p>
                  </div>

                  <div className="p-5 rounded-xl bg-white border border-[#06281E]/10">
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#D97706] block mb-1">
                      3. Contract Terms Review
                    </span>
                    <p className="text-sm font-medium text-[#06281E]/85">{activeQuote.pillars.contractTerms}</p>
                  </div>

                  <div className="p-5 rounded-xl bg-white border border-[#06281E]/10">
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#D97706] block mb-1">
                      4. Historical Spending Match
                    </span>
                    <p className="text-sm font-medium text-[#06281E]/85">{activeQuote.pillars.historicalSpending}</p>
                  </div>

                  <div className="p-5 rounded-xl bg-white border border-[#06281E]/10 md:col-span-2">
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#059669] block mb-1">
                      5. Better Alternatives &amp; Consolidation Insight
                    </span>
                    <p className="text-sm font-bold text-[#06281E]">{activeQuote.pillars.alternatives}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE CFO SPEND LEAK & RENEWAL RADAR */}
      <section id="spend-radar" className="py-24 px-6 border-b border-[#06281E]/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#D97706] text-xs font-bold uppercase tracking-widest block mb-3">
              Proactive CFO Savings Radar
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#06281E] tracking-tight mb-4">
              Spot hidden spend waste before your bank balance feels it.
            </h2>
            <p className="text-lg text-[#06281E]/70 max-w-2xl mx-auto">
              Select any live spending alert below to see how Hielae continuously audits your company’s subscriptions, supplier prices, and upcoming renewal deadlines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {cfoWasteAlerts.map((leak) => (
              <button
                key={leak.id}
                onClick={() => setActiveLeakId(leak.id)}
                className={`p-5 rounded-xl text-left border-2 transition-all cursor-pointer ${
                  activeLeakId === leak.id
                    ? 'bg-[#06281E] text-white border-[#06281E]'
                    : 'bg-white text-[#06281E] border-[#06281E]/15 hover:border-[#D97706]'
                }`}
              >
                <span className="text-[11px] font-black uppercase tracking-widest text-[#F59E0B] block mb-1">
                  {leak.tag}
                </span>
                <span className="font-black text-base block">{leak.impact}</span>
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border-2 border-[#06281E] p-8 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-[#06281E]/10">
              <span className="px-3.5 py-1 rounded-full bg-amber-100 text-[#D97706] text-xs font-black uppercase tracking-wider">
                {activeLeak.tag}
              </span>
              <span className="text-lg font-black text-[#059669]">{activeLeak.impact}</span>
            </div>

            <h3 className="text-2xl font-black text-[#06281E] mb-3">{activeLeak.title}</h3>
            <p className="text-base text-[#06281E]/75 leading-relaxed mb-8">{activeLeak.detail}</p>

            {!resolvedLeaks[activeLeak.id] ? (
              <button
                onClick={() => markLeakResolved(activeLeak.id)}
                className="px-7 py-4 bg-[#06281E] hover:bg-[#D97706] text-white text-xs font-black uppercase tracking-widest rounded-xl transition-colors cursor-pointer"
              >
                {activeLeak.actionLabel}
              </button>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-50 border border-[#059669] text-[#059669] font-bold text-sm flex items-center">
                <CheckCircle2 className="h-5 w-5 mr-2 shrink-0" />
                {activeLeak.resolvedText}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 6: INTERACTIVE DEPARTMENT BUDGET GUARDRAIL & APPROVAL SIMULATOR */}
      <section id="budget-guard" className="py-24 px-6 bg-white border-b border-[#06281E]/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#D97706] text-xs font-bold uppercase tracking-widest block mb-3">
              Real-Time Budget Controls
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#06281E] tracking-tight mb-4">
              Enforce department budgets before money is committed.
            </h2>
            <p className="text-lg text-[#06281E]/70 max-w-2xl mx-auto">
              Choose a department and slide the new purchase amount below to see how Hielae checks available budget and builds the approval chain automatically.
            </p>
          </div>

          <div className="bg-[#FBFBF9] rounded-2xl border border-[#06281E]/15 p-8 sm:p-10 shadow-lg">
            {/* Department Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
              {Object.entries(departments).map(([key, dept]) => (
                <button
                  key={key}
                  onClick={() => setSelectedDept(key)}
                  className={`p-4 rounded-xl text-left border-2 transition-all cursor-pointer ${
                    selectedDept === key
                      ? 'bg-[#06281E] text-white border-[#06281E]'
                      : 'bg-white text-[#06281E] border-[#06281E]/15 hover:border-[#D97706]'
                  }`}
                >
                  <span className="font-black text-sm block">{dept.name}</span>
                  <span className="text-xs opacity-75">
                    Remaining Budget: ${dept.remainingBudget.toLocaleString()}
                  </span>
                </button>
              ))}
            </div>

            {/* Amount Slider */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#06281E]/60">
                  New Purchase Request Amount
                </span>
                <span className="text-4xl font-black text-[#06281E]">
                  ${requestPrice.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="2000"
                max="60000"
                step="1000"
                value={requestPrice}
                onChange={(e) => setRequestPrice(Number(e.target.value))}
                className="w-full h-3 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#D97706]"
              />
            </div>

            {/* Live Budget & Routing Verdict */}
            <div
              className={`p-6 rounded-xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                isOverBudget
                  ? 'bg-rose-50 border-rose-500'
                  : 'bg-emerald-50 border-[#059669]'
              }`}
            >
              <div>
                <span
                  className={`text-xs font-black uppercase tracking-widest block mb-1 ${
                    isOverBudget ? 'text-rose-700' : 'text-[#059669]'
                  }`}
                >
                  {isOverBudget
                    ? `Over Budget by $${(requestPrice - currentDept.remainingBudget).toLocaleString()} — CFO Exception Required`
                    : `Within Budget ($${(currentDept.remainingBudget - requestPrice).toLocaleString()} Remaining After Purchase)`}
                </span>
                <p className="text-sm text-[#06281E]/85 font-medium">
                  Approval Chain: <strong>Department Manager → {currentDept.owner}</strong>
                  {isOverBudget ? ' → Mandatory CFO Budget Override' : ' → Auto-Issued Purchase Order'}
                </p>
              </div>
              <span
                className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider whitespace-nowrap ${
                  isOverBudget ? 'bg-rose-600 text-white' : 'bg-[#059669] text-white'
                }`}
              >
                {isOverBudget ? 'Budget Guard Triggered' : 'Approved to Source'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: OVER-EXAGGERATED 9-PILLAR PROCUREMENT OPERATING SYSTEM */}
      <section className="py-24 px-6 border-b border-[#06281E]/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-[#D97706] text-xs font-bold uppercase tracking-widest block mb-3">
              Complete Spend Command
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#06281E] tracking-tight mb-4">
              Every purchase request, vendor quote, contract, and renewal mastered in one place.
            </h2>
            <p className="text-lg text-[#06281E]/70">
              Hielae replaces five disconnected tools with a single procurement operating system that protects every dollar your company spends.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <div className="spend-card p-8 rounded-2xl">
              <CheckSquare className="h-8 w-8 text-[#D97706] mb-5" />
              <h3 className="text-xl font-black text-[#06281E] mb-2">Guided Purchase Requests</h3>
              <p className="text-sm text-[#06281E]/75 leading-relaxed">
                Employees submit any software, equipment, or service request in under a minute—while Hielae automatically checks if you already own a similar tool.
              </p>
            </div>

            <div className="spend-card p-8 rounded-2xl">
              <Building2 className="h-8 w-8 text-[#059669] mb-5" />
              <h3 className="text-xl font-black text-[#06281E] mb-2">Central Vendor Management</h3>
              <p className="text-sm text-[#06281E]/75 leading-relaxed">
                Keep every supplier’s contact details, tax records, insurance certificates, performance history, and risk score organized in one living directory.
              </p>
            </div>

            <div className="spend-card p-8 rounded-2xl">
              <Layers className="h-8 w-8 text-[#06281E] mb-5" />
              <h3 className="text-xl font-black text-[#06281E] mb-2">Effortless Quote Collection</h3>
              <p className="text-sm text-[#06281E]/75 leading-relaxed">
                Gather competing proposals from multiple suppliers in one structured workspace—eliminating lost PDF attachments and endless email threads.
              </p>
            </div>

            <div className="spend-card p-8 rounded-2xl">
              <Scale className="h-8 w-8 text-[#D97706] mb-5" />
              <h3 className="text-xl font-black text-[#06281E] mb-2">AI Supplier Comparison</h3>
              <p className="text-sm text-[#06281E]/75 leading-relaxed">
                Instantly compares price, vendor risk, contract clauses, historical spending, and market alternatives so your team negotiates from a position of total strength.
              </p>
            </div>

            <div className="spend-card p-8 rounded-2xl">
              <ShieldCheck className="h-8 w-8 text-[#059669] mb-5" />
              <h3 className="text-xl font-black text-[#06281E] mb-2">Custom Approval Chains</h3>
              <p className="text-sm text-[#06281E]/75 leading-relaxed">
                Automatically routes purchases to the exact right department head, finance controller, legal reviewer, or CFO based on spend thresholds.
              </p>
            </div>

            <div className="spend-card p-8 rounded-2xl">
              <Wallet className="h-8 w-8 text-[#06281E] mb-5" />
              <h3 className="text-xl font-black text-[#06281E] mb-2">Live Budget Controls</h3>
              <p className="text-sm text-[#06281E]/75 leading-relaxed">
                Shows managers exact remaining department budget before they approve—stopping surprise overspending weeks before month-end reports.
              </p>
            </div>

            <div className="spend-card p-8 rounded-2xl">
              <BarChart3 className="h-8 w-8 text-[#D97706] mb-5" />
              <h3 className="text-xl font-black text-[#06281E] mb-2">Company-Wide Spend Analytics</h3>
              <p className="text-sm text-[#06281E]/75 leading-relaxed">
                Uncovers overlapping software subscriptions, multi-office price differences, and top cost-saving opportunities across every department in real time.
              </p>
            </div>

            <div className="spend-card p-8 rounded-2xl">
              <FileText className="h-8 w-8 text-[#059669] mb-5" />
              <h3 className="text-xl font-black text-[#06281E] mb-2">Contract Integration</h3>
              <p className="text-sm text-[#06281E]/75 leading-relaxed">
                Links every signed agreement directly to its purchase order and payment schedule—flagging price-hike caps, lock-in terms, and notice deadlines.
              </p>
            </div>

            <div className="spend-card p-8 rounded-2xl">
              <BellRing className="h-8 w-8 text-[#06281E] mb-5" />
              <h3 className="text-xl font-black text-[#06281E] mb-2">90-Day Renewal Tracking</h3>
              <p className="text-sm text-[#06281E]/75 leading-relaxed">
                Never get trapped by a silent auto-renewal again. Hielae alerts owners 90 days in advance with actual seat usage so you only pay for what you use.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: SCATTERED PURCHASING VS. HIELAE OPERATING SYSTEM */}
      <section className="py-24 px-6 bg-white border-b border-[#06281E]/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#D97706] text-xs font-bold uppercase tracking-widest block mb-3">
              Why Mid-Sized Companies Switch
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#06281E] tracking-tight">
              From scattered spreadsheets to total spend command.
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border-2 border-[#06281E] shadow-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#06281E] text-white text-xs uppercase tracking-widest">
                  <th className="p-5 font-bold">Buying Challenge</th>
                  <th className="p-5 font-bold text-rose-300">Emails, Slack &amp; Spreadsheets</th>
                  <th className="p-5 font-bold text-[#F59E0B]">With Hielae</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#06281E]/10 bg-white">
                <tr>
                  <td className="p-5 font-black text-[#06281E]">Overlapping Software</td>
                  <td className="p-5 text-[#06281E]/65">Three teams buy duplicate tools unnoticed</td>
                  <td className="p-5 font-bold text-[#059669]">Instant alerts before duplicate spend happens</td>
                </tr>
                <tr className="bg-[#FBFBF9]">
                  <td className="p-5 font-black text-[#06281E]">Supplier Quotes</td>
                  <td className="p-5 text-[#06281E]/65">Accepting the first quote without benchmarks</td>
                  <td className="p-5 font-bold text-[#059669]">AI compares price, risk &amp; terms side-by-side</td>
                </tr>
                <tr>
                  <td className="p-5 font-black text-[#06281E]">Budget Visibility</td>
                  <td className="p-5 text-[#06281E]/65">Discovered weeks later at month-end close</td>
                  <td className="p-5 font-bold text-[#059669]">Checked in real time before every sign-off</td>
                </tr>
                <tr className="bg-[#FBFBF9]">
                  <td className="p-5 font-black text-[#06281E]">Contract Renewals</td>
                  <td className="p-5 text-[#06281E]/65">Surprise auto-renewals with steep price hikes</td>
                  <td className="p-5 font-bold text-[#059669]">90-day advance alerts with usage &amp; rate proof</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 9: CFO IMPACT BENCHMARKS & BUILT FOR MID-SIZED LEADERSHIP */}
      <section className="py-24 px-6 border-b border-[#06281E]/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-20">
            <div className="p-8 rounded-2xl bg-[#06281E] text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-[#F59E0B] mb-2">
                Annual Spend Saved
              </p>
              <p className="text-5xl sm:text-6xl font-black tracking-tight mb-2">18%</p>
              <p className="text-xs text-emerald-100/70">Eliminate overlapping tools, price hikes &amp; rogue spend</p>
            </div>

            <div className="p-8 rounded-2xl bg-[#06281E] text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-300 mb-2">
                Faster Purchase Approvals
              </p>
              <p className="text-5xl sm:text-6xl font-black tracking-tight mb-2">6×</p>
              <p className="text-xs text-emerald-100/70">Move from request to approved purchase in hours, not weeks</p>
            </div>

            <div className="p-8 rounded-2xl bg-[#06281E] text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-[#F59E0B] mb-2">
                Surprise Auto-Renewals
              </p>
              <p className="text-5xl sm:text-6xl font-black tracking-tight mb-2">Zero</p>
              <p className="text-xs text-emerald-100/70">Every contract renewal flagged 90 days ahead of deadline</p>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#D97706] text-xs font-bold uppercase tracking-widest block mb-3">
              Engineered for Growing Companies
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#06281E] tracking-tight">
              Loved by Finance. Effortless for every employee.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="spend-card p-8 rounded-2xl">
              <TrendingDown className="h-8 w-8 text-[#D97706] mb-5" />
              <h3 className="text-lg font-black text-[#06281E] mb-2">CFOs &amp; Finance Directors</h3>
              <p className="text-sm text-[#06281E]/70 leading-relaxed">
                Cut redundant subscriptions, enforce strict budget controls, and gain complete visibility into committed cash.
              </p>
            </div>

            <div className="spend-card p-8 rounded-2xl">
              <Briefcase className="h-8 w-8 text-[#059669] mb-5" />
              <h3 className="text-lg font-black text-[#06281E] mb-2">Heads of Operations</h3>
              <p className="text-sm text-[#06281E]/70 leading-relaxed">
                Equip teams with the tools and suppliers they need without bottlenecks, delays, or rogue vendor sign-ups.
              </p>
            </div>

            <div className="spend-card p-8 rounded-2xl">
              <SearchCheck className="h-8 w-8 text-[#06281E] mb-5" />
              <h3 className="text-lg font-black text-[#06281E] mb-2">Department Managers</h3>
              <p className="text-sm text-[#06281E]/70 leading-relaxed">
                Approve team requests in one click with live remaining budget numbers right on screen.
              </p>
            </div>

            <div className="spend-card p-8 rounded-2xl">
              <Users className="h-8 w-8 text-[#D97706] mb-5" />
              <h3 className="text-lg font-black text-[#06281E] mb-2">Everyday Employees</h3>
              <p className="text-sm text-[#06281E]/70 leading-relaxed">
                Request any tool or supplier in 60 seconds and track approval progress without chasing emails.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: BOTTOM PRIVATE TESTING CTA & ARCHITECTURAL FOOTER */}
      <section id="early-access" className="py-28 px-6 bg-[#06281E] text-white relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-amber-400/30 text-[#F59E0B] text-xs font-bold uppercase tracking-widest mb-8">
            <Clock className="h-4 w-4" />
            <span>Private Early Access Program</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-6">
            Stop losing money to overlapping tools and unvetted quotes.
          </h2>

          <p className="text-lg text-emerald-100/80 mb-12 max-w-xl mx-auto">
            Join CFOs and Operations leaders in our private testing program. Run your entire company’s purchasing from one smart operating system.
          </p>

          <div className="max-w-lg mx-auto">
            {!submittedBottom ? (
              <form onSubmit={handleBottomSubmit} className="flex flex-col space-y-4">
                <input
                  type="email"
                  required
                  value={bottomEmail}
                  onChange={(e) => setBottomEmail(e.target.value)}
                  placeholder="Enter your work email address..."
                  className="w-full px-6 py-4 rounded-xl bg-white text-[#06281E] placeholder-[#06281E]/45 font-bold text-center text-base focus:outline-none focus:ring-4 focus:ring-[#D97706]"
                />
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-black uppercase tracking-widest text-sm transition-colors flex items-center justify-center cursor-pointer shadow-xl"
                >
                  Join Private Testing <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </form>
            ) : (
              <div className="p-8 rounded-2xl bg-white text-[#06281E] text-center border-2 border-[#059669] shadow-2xl">
                <CheckCircle2 className="h-12 w-12 text-[#059669] mx-auto mb-4" />
                <h4 className="font-black text-xl uppercase tracking-wide mb-2">
                  Private Testing Invitation Queued
                </h4>
                <p className="text-sm text-[#06281E]/80">
                  Your procurement operating system preview is confirmed. Our onboarding specialists will reach out to your team shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 bg-[#FBFBF9] border-t border-[#06281E]/10 text-xs text-[#06281E]/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2.5">
            <Compass className="h-4 w-4 text-[#D97706]" />
            <span className="font-black uppercase tracking-widest text-[#06281E]">Hielae</span>
          </div>
          <p className="font-medium">
            &copy; 2026 Hielae Inc. Procurement Operating System &amp; Spend Intelligence.
          </p>
        </div>
      </footer>

    </div>
  );
}