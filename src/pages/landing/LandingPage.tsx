import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Boxes,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Leaf,
  LineChart,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  ShieldAlert,
  Sparkles,
  Store,
  TrendingUp,
  Truck,
  X,
} from 'lucide-react';
import { Logo } from '../../components/common/Logo';
import { RoleSelectorModal } from '../../components/modals/RoleSelectorModal';
import { useShongjog } from '../../context/ShongjogContext';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { setActiveRole } = useShongjog();
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const launchPortal = (role: 'retailer' | 'distributor') => {
    setActiveRole(role);
    navigate(role === 'retailer' ? '/retailer' : '/distributor');
  };

  return (
    <div className="min-h-screen bg-[#F7F9F7] text-[#17231D]">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#home" className="focus:outline-none">
            <Logo />
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#738078]">
            <a href="#home" className="hover:text-[#17231D] transition-colors">
              Home
            </a>
            <a href="#features" className="hover:text-[#17231D] transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-[#17231D] transition-colors">
              How It Works
            </a>
            <a href="#for-retailers" className="hover:text-[#17231D] transition-colors">
              For Retailers
            </a>
            <a href="#for-distributors" className="hover:text-[#17231D] transition-colors">
              For Distributors
            </a>
            <a href="#about" className="hover:text-[#17231D] transition-colors">
              About
            </a>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => setRoleModalOpen(true)}
              className="px-4 py-2 text-sm font-medium text-[#104B36] hover:bg-[#EBF8F2] rounded-xl transition-colors"
            >
              Demo Login
            </button>
            <button
              type="button"
              onClick={() => setRoleModalOpen(true)}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#16A36A] hover:bg-[#104B36] rounded-xl shadow-sm transition-colors inline-flex items-center gap-1.5"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-[#17231D] hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm font-medium text-[#17231D]">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                Home
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                How It Works
              </a>
              <a
                href="#for-retailers"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                For Retailers
              </a>
              <a
                href="#for-distributors"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                For Distributors
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                About
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setRoleModalOpen(true);
              }}
              className="w-full py-2.5 text-sm font-semibold text-white bg-[#16A36A] rounded-xl"
            >
              Get Started — Launch Demo
            </button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EBF8F2] border border-[#BCE6D3] text-[#104B36] text-xs font-semibold">
                <Leaf className="w-3.5 h-3.5 text-[#16A36A]" />
                <span>Aethermind 2026 · Aligned with UN SDG 12.3</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17231D] tracking-tight leading-[1.15]">
                One Connected Platform. Smarter Retail Businesses.
              </h1>

              <p className="text-base sm:text-lg text-[#738078] leading-relaxed max-w-xl">
                SHONGJOG connects retailers and distributors, simplifies inventory management,
                prevents expiry losses, and transforms everyday sales data into smarter business
                decisions.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setRoleModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-[#16A36A] hover:bg-[#104B36] text-white text-sm font-semibold shadow-sm transition-colors inline-flex items-center gap-2"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#features"
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#17231D] border border-slate-200 text-sm font-semibold transition-colors"
                >
                  Explore Platform
                </a>
              </div>

              {/* Quick Demo Portal Pills */}
              <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
                <span className="text-xs font-medium text-[#738078]">Direct Demo Access:</span>
                <button
                  type="button"
                  onClick={() => launchPortal('retailer')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#16A36A] text-xs font-semibold text-[#17231D] transition-colors"
                >
                  <Store className="w-3.5 h-3.5 text-[#16A36A]" />
                  Continue as Retailer
                </button>
                <button
                  type="button"
                  onClick={() => launchPortal('distributor')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#104B36] text-xs font-semibold text-[#17231D] transition-colors"
                >
                  <Truck className="w-3.5 h-3.5 text-[#104B36]" />
                  Continue as Distributor
                </button>
              </div>
            </div>

            {/* Product Dashboard Preview Mockup */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-elevated overflow-hidden">
                <div className="px-4 py-3 bg-[#104B36] text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" />
                    <span className="text-xs font-semibold tracking-wide">
                      SHONGJOG Live Preview — Bismillah General Store (Mirpur-10)
                    </span>
                  </div>
                  <span className="text-[11px] bg-white/15 px-2 py-0.5 rounded-full">
                    BDT (৳)
                  </span>
                </div>

                <div className="p-5 space-y-4 bg-[#F7F9F7]">
                  {/* Top KPI row */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                      <p className="text-[10px] font-medium text-[#738078] uppercase">
                        Today&apos;s Sales
                      </p>
                      <p className="text-base font-bold text-[#17231D] mt-1">৳12,450</p>
                      <p className="text-[10px] text-[#16A36A] font-medium mt-0.5">+14.2% vs avg</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                      <p className="text-[10px] font-medium text-[#738078] uppercase">
                        Inventory Value
                      </p>
                      <p className="text-base font-bold text-[#17231D] mt-1">৳185,600</p>
                      <p className="text-[10px] text-[#738078] mt-0.5">248 active units</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                      <p className="text-[10px] font-medium text-[#738078] uppercase">
                        Low Stock
                      </p>
                      <p className="text-base font-bold text-amber-600 mt-1">12 Items</p>
                      <p className="text-[10px] text-amber-700 mt-0.5">Auto reorder ready</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                      <p className="text-[10px] font-medium text-[#738078] uppercase">
                        Expiring Soon
                      </p>
                      <p className="text-base font-bold text-red-600 mt-1">8 Batches</p>
                      <p className="text-[10px] text-red-600 mt-0.5">Action needed</p>
                    </div>
                  </div>

                  {/* Mini Chart + Expiry Alert Preview */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-7 bg-white p-4 rounded-xl border border-slate-200/80">
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-xs font-semibold text-[#17231D]">Weekly Sales Trend</p>
                        <span className="text-[11px] font-medium text-[#16A36A]">
                          ৳91,264 total
                        </span>
                      </div>
                      <div className="flex items-end gap-2 h-24 pt-2">
                        {[58, 72, 54, 68, 82, 94, 76].map((pct, i) => (
                          <div key={i} className="flex-1 flex flex-col items-center gap-1">
                            <div className="w-full bg-[#EBF8F2] rounded-t-md h-20 flex items-end">
                              <div
                                className="w-full bg-[#16A36A] rounded-t-md transition-all"
                                style={{ height: `${pct}%` }}
                              />
                            </div>
                            <span className="text-[10px] text-[#738078]">
                              {['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'][i]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="sm:col-span-5 bg-white p-4 rounded-xl border border-slate-200/80 space-y-2.5">
                      <p className="text-xs font-semibold text-[#17231D]">Expiry Monitor</p>
                      <div className="p-2 rounded-lg bg-red-50 border border-red-100">
                        <p className="text-[11px] font-semibold text-red-800">Aarong Yogurt 500g</p>
                        <p className="text-[10px] text-red-600">2 days left · Apply 15% discount</p>
                      </div>
                      <div className="p-2 rounded-lg bg-amber-50 border border-amber-100">
                        <p className="text-[11px] font-semibold text-amber-900">Fresh Milk 1L</p>
                        <p className="text-[10px] text-amber-700">3 days left · Prioritize shelf</p>
                      </div>
                      <div className="p-2 rounded-lg bg-[#EBF8F2] border border-[#BCE6D3]">
                        <p className="text-[11px] font-semibold text-[#104B36]">
                          Simulated AI Tip
                        </p>
                        <p className="text-[10px] text-[#104B36]/80">
                          Beverages up +16% this week
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#16A36A]">
              The Reality on the Ground
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#17231D]">
              Why Traditional Mudi Dokans &amp; Distributors Lose Margin Every Day
            </h2>
            <p className="mt-2 text-sm text-[#738078]">
              Across Bangladesh&apos;s neighborhood retail ecosystem, paper ledgers and fragmented
              supply chains create preventable stockouts and food waste.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: ClipboardList,
                title: 'Manual Inventory Management',
                desc: 'Shopkeepers rely on paper notebooks or memory, causing frequent stockouts of top sellers and unnoticed overstocking.',
              },
              {
                icon: CalendarClock,
                title: 'Product Expiry & Wastage',
                desc: 'Dairy, snacks, and packaged goods expire silently on back shelves, wiping out daily retail profits and increasing food waste.',
              },
              {
                icon: TrendingUp,
                title: 'Unpredictable Demand',
                desc: 'Without daily sales analytics, retailers cannot tell fast-moving SKUs from slow-moving capital traps.',
              },
              {
                icon: Network,
                title: 'Disconnected Supply Chain',
                desc: 'Retailers juggle phone calls to multiple suppliers while distributors lack real-time visibility into shop-level demand.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-[#F7F9F7] border border-slate-200/80"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#17231D]">{item.title}</h3>
                  <p className="mt-2 text-xs text-[#738078] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solution Section: Retailers vs Distributors */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#16A36A]">
              The SHONGJOG Ecosystem
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#17231D]">
              Two Purpose-Built Portals. One Unified Supply Chain.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* For Retailers */}
            <div
              id="for-retailers"
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF8F2] text-[#104B36] text-xs font-semibold">
                  <Store className="w-3.5 h-3.5 text-[#16A36A]" />
                  <span>For Retailers (Mudi Dokan)</span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#17231D]">
                  Simple Shop Control Without Complex Software
                </h3>
                <p className="mt-2 text-sm text-[#738078]">
                  Built for busy Bangladeshi shopkeepers to log sales in seconds, catch expiring
                  items early, and reorder directly from trusted suppliers.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-[#17231D]">
                  {[
                    'Real-time BDT inventory valuation & low-stock alerts',
                    'Dedicated Expiry Monitor with discount & clearance actions',
                    'One-tap Daily Sales entry and digital Customer Notebook (Baki)',
                    'Direct wholesale ordering from connected distributors',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#16A36A] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => launchPortal('retailer')}
                  className="px-5 py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#104B36] text-white text-sm font-semibold transition-colors inline-flex items-center gap-2"
                >
                  <span>Open Retailer Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* For Distributors */}
            <div
              id="for-distributors"
              className="bg-[#104B36] text-white rounded-2xl p-6 sm:p-8 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-100 text-xs font-semibold">
                  <Truck className="w-3.5 h-3.5 text-emerald-300" />
                  <span>For Distributors &amp; Wholesalers</span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">
                  Operational Visibility Across Every Retail Partner
                </h3>
                <p className="mt-2 text-sm text-emerald-100/80">
                  Manage wholesale SKUs, track incoming and outgoing warehouse batches, process
                  retailer orders, and monitor territory revenue in real time.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-emerald-50">
                  {[
                    'Centralized wholesale catalog & batch expiry tracking',
                    'End-to-end order lifecycle (Pending → Confirmed → Delivered)',
                    'Retailer Network CRM with credit limits & order history',
                    'Warehouse stock movement logs & revenue analytics',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => launchPortal('distributor')}
                  className="px-5 py-2.5 rounded-xl bg-white hover:bg-[#EBF8F2] text-[#104B36] text-sm font-semibold transition-colors inline-flex items-center gap-2"
                >
                  <span>Open Distributor Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Six Main Features */}
      <section id="features" className="py-16 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#16A36A]">
              Core Capabilities
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#17231D]">
              Six Pillars of Smarter FMCG Commerce
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Boxes,
                title: 'Smart Inventory Management',
                desc: 'Track SKU quantities, purchase and selling prices, minimum stock levels, and live valuation in BDT.',
              },
              {
                icon: BarChart3,
                title: 'Daily Sales Tracking',
                desc: 'Fast counter entry for cash, bKash, Nagad, and Baki sales with automatic stock deduction.',
              },
              {
                icon: ShieldAlert,
                title: 'Expiry Date Monitoring',
                desc: 'Color-coded 7-day and 30-day batch alerts with recommended clearance discounts to cut spoilage.',
              },
              {
                icon: Sparkles,
                title: 'Demand Intelligence',
                desc: 'Simulated AI insights classifying Fast-Moving, Slow-Moving, and High-Demand items with restock prompts.',
              },
              {
                icon: Network,
                title: 'Retailer-Distributor Connectivity',
                desc: 'Direct digital ordering between neighborhood shops and verified wholesale distributors.',
              },
              {
                icon: LineChart,
                title: 'Business Analytics',
                desc: 'Visual revenue trends, category growth comparisons, and actionable profit & waste-prevention reports.',
              },
            ].map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="p-6 rounded-2xl bg-[#F7F9F7] border border-slate-200/80 hover:border-[#16A36A]/50 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EBF8F2] text-[#16A36A] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#17231D]">{feature.title}</h3>
                  <p className="mt-2 text-sm text-[#738078] leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#16A36A]">
              How It Works
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#17231D]">
              From Paper Notebooks to Connected Retail in 3 Steps
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Register Your Business',
                desc: 'Set up your Mudi Dokan or Distribution Hub profile with opening product batches and alert thresholds.',
              },
              {
                step: '02',
                title: 'Connect Your Network',
                desc: 'Link your retail store with verified FMCG distributors across Beverage, Dairy, Staples, and Home Care.',
              },
              {
                step: '03',
                title: 'Manage Stock, Sales & Insights',
                desc: 'Monitor daily sales, act on expiry warnings before losses happen, and reorder high-demand items on time.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#104B36] text-white text-xs font-bold">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#17231D]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#738078] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SDG 12.3 Impact & About Section */}
      <section id="about" className="py-16 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#104B36] text-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-200 text-xs font-semibold">
                <Leaf className="w-3.5 h-3.5" />
                <span>UN SDG 12.3 Impact · Responsible Consumption &amp; Production</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
                Fighting Preventable Food &amp; FMCG Expiry Losses Across Bangladesh
              </h2>
              <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
                By giving small retailers early-warning expiry intelligence and connecting them
                directly with distributors for smarter replenishment, SHONGJOG reduces food waste
                across last-mile supply chains while protecting small shopkeepers&apos; livelihoods.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setRoleModalOpen(true)}
                  className="px-5 py-3 rounded-xl bg-[#16A36A] hover:bg-emerald-500 text-white text-sm font-semibold transition-colors inline-flex items-center gap-2"
                >
                  <span>Try Interactive Prototype</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {[
                { label: 'Target Expiry Loss Reduction', value: 'Up to 38%' },
                { label: 'Stockout Prevention', value: '2.4× Faster' },
                { label: 'SDG Focus', value: 'Target 12.3' },
                { label: 'Prototype Showcase', value: 'Aethermind 2026' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/10 border border-white/15 rounded-2xl p-4"
                >
                  <p className="text-xl sm:text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-emerald-100/80 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#17231D] text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-white/10">
            <div className="md:col-span-2 space-y-3">
              <Logo variant="light" showTagline />
              <p className="text-xs text-slate-400 max-w-md leading-relaxed">
                SHONGJOG (সংযোগ) is an interactive B2B FMCG retail and distribution prototype
                built for Aethermind 2026 – National Innovation Challenge, advancing SDG 12.3.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
                Navigation
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <a href="#home" className="hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-white">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-white">
                    How It Works
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => launchPortal('retailer')}
                    className="hover:text-white"
                  >
                    Retailer Portal
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => launchPortal('distributor')}
                    className="hover:text-white"
                  >
                    Distributor Portal
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
                Contact
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#16A36A]" />
                  <span>hello@shongjog.com.bd</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#16A36A]" />
                  <span>+880 1700-000000</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#16A36A]" />
                  <span>Dhaka, Bangladesh</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>© 2026 SHONGJOG (সংযোগ). Frontend Prototype — Illustrative Mock Data Only.</p>
            <div className="flex items-center gap-4">
              <a href="#about" className="hover:text-white">
                SDG 12.3 Initiative
              </a>
              <button
                type="button"
                onClick={() => setRoleModalOpen(true)}
                className="text-emerald-400 hover:text-emerald-300 font-medium"
              >
                Switch Demo Portal
              </button>
            </div>
          </div>
        </div>
      </footer>

      <RoleSelectorModal open={roleModalOpen} onClose={() => setRoleModalOpen(false)} />
    </div>
  );
};
