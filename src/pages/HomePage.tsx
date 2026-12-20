import React, { useState, useMemo } from 'react';
import { PageId, DivisionId, PortfolioItem, ServicePackage } from '../types';
import { COMPANY_CONFIG, getWhatsAppLink } from '../config/company';
import { FIVE_DIVISIONS } from '../data/servicesData';
import { PACKAGES_DATA } from '../data/packagesData';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { FAQ_DATA } from '../data/faqData';
import { MediaFrame } from '../components/MediaFrame';
import {
  Search,
  ArrowRight,
  CheckCircle2,
  X,
  Clock,
  ShieldCheck,
  Lock,
  Layers,
  FileCheck,
  Globe,
  Cpu,
  TrendingUp,
  BarChart3,
  FlaskConical,
  ChevronDown,
  MessageSquare,
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId, divisionId?: DivisionId) => void;
  onOpenBooking: () => void;
  onSelectPortfolioItem: (item: PortfolioItem) => void;
  onSelectPackage: (pkg: ServicePackage) => void;
  onRequestPackageQuote: (divisions: DivisionId[], packageName: string) => void;
}

type CategoryTab = 'all' | 'digital-brand' | 'ai-automation' | 'strategy-rd';

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenBooking,
  onSelectPortfolioItem,
  onSelectPackage,
  onRequestPackageQuote,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryTab>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const iconMap: Record<string, React.ReactNode> = {
    Globe: <Globe className="w-5 h-5" />,
    Cpu: <Cpu className="w-5 h-5" />,
    TrendingUp: <TrendingUp className="w-5 h-5" />,
    BarChart3: <BarChart3 className="w-5 h-5" />,
    FlaskConical: <FlaskConical className="w-5 h-5" />,
  };

  const categoryTabs: { id: CategoryTab; label: string }[] = [
    { id: 'all', label: 'All Services' },
    { id: 'digital-brand', label: 'Digital, Brand & Video' },
    { id: 'ai-automation', label: 'AI & Automation' },
    { id: 'strategy-rd', label: 'Strategy, Research & R&D' },
  ];

  const popularShortcuts: { label: string; query: string }[] = [
    { label: 'Website Development', query: 'website' },
    { label: 'Brand Identity', query: 'brand' },
    { label: 'AI Automation', query: 'automation' },
    { label: 'Video Editing', query: 'video' },
    { label: 'SWOT & Strategy', query: 'strategy' },
    { label: 'R&D Feasibility', query: 'feasibility' },
  ];

  // Unified live search across Packages, Divisions, and Portfolio Case Studies
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { packages: [], divisions: [], portfolio: [] };

    return {
      packages: PACKAGES_DATA.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
      ).slice(0, 3),
      divisions: FIVE_DIVISIONS.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.servicesIncluded.some((s) => s.toLowerCase().includes(q))
      ).slice(0, 3),
      portfolio: PORTFOLIO_DATA.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q)
      ).slice(0, 2),
    };
  }, [searchQuery]);

  const totalMatches =
    searchResults.packages.length +
    searchResults.divisions.length +
    searchResults.portfolio.length;

  const filteredPackages = PACKAGES_DATA.filter(
    (pkg) => activeCategory === 'all' || pkg.category === activeCategory
  );

  const handleShortcutClick = (query: string) => {
    setSearchQuery(query);
    setSearchFocused(true);
    if (query === 'automation') setActiveCategory('ai-automation');
    else if (query === 'strategy' || query === 'feasibility') setActiveCategory('strategy-rd');
    else setActiveCategory('digital-brand');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.packages[0]) {
      onSelectPackage(searchResults.packages[0]);
      setSearchFocused(false);
    } else if (searchResults.divisions[0]) {
      onNavigate('services', searchResults.divisions[0].id);
      setSearchFocused(false);
    } else if (searchResults.portfolio[0]) {
      onSelectPortfolioItem(searchResults.portfolio[0]);
      setSearchFocused(false);
    } else {
      const el = document.getElementById('service-catalog');
      el?.scrollIntoView({ behavior: 'smooth' });
      setSearchFocused(false);
    }
  };

  const howItWorksSteps = [
    {
      step: '01',
      title: 'Find Your Service',
      description: 'Search or browse clear packages across digital, branding, AI automation, research, and strategy.',
    },
    {
      step: '02',
      title: 'Review Scope & Fit',
      description: 'Inspect included deliverables, typical timelines, and demonstration projects—no hidden agendas.',
    },
    {
      step: '03',
      title: 'Book Directly Under NDA',
      description: 'Skip bidding wars. Schedule a consultation or submit a brief directly to our team.',
    },
    {
      step: '04',
      title: 'Delivered in Milestones',
      description: 'Review progress through clear approval gates with 100% intellectual property transfer.',
    },
  ];

  const comparisonRows = [
    {
      topic: 'Getting Started',
      traditional: 'Wait days for fragmented bids and vague hourly estimates',
      lomix: 'Browse upfront scopes and request a written milestone quote directly',
    },
    {
      topic: 'Vendor Coordination',
      traditional: 'Manage separate freelancers for web, design, AI, and strategy',
      lomix: 'One accountable partner uniting all five capability divisions',
    },
    {
      topic: 'Confidentiality',
      traditional: 'Share briefs publicly across open marketplaces',
      lomix: 'Private inquiry desk backed by mutual NDA protection',
    },
    {
      topic: 'Deliverables & IP',
      traditional: 'Unclear handoffs, extra licensing fees, inconsistent quality',
      lomix: 'Written acceptance gates and 100% custom IP ownership transfer',
    },
  ];

  return (
    <div className="bg-[#F7F9FC] text-[#111827] pb-20 space-y-20 sm:space-y-24">
      
      {/* 1. BRIGHT SEARCH-FIRST HERO (MRSOLVO-STYLE SERVICE DISCOVERY) */}
      <section className="relative bg-white border-b border-slate-200 pt-12 sm:pt-16 pb-14 sm:pb-16">
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            background:
              'radial-gradient(circle at 20% 0%, rgba(216, 183, 122, 0.14), transparent 42%), radial-gradient(circle at 85% 15%, rgba(17, 24, 39, 0.05), transparent 40%)',
          }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          {/* Centered Search-First Header */}
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <p className="text-xs sm:text-sm font-medium text-amber-800">
              {COMPANY_CONFIG.name} · {COMPANY_CONFIG.coreMessage}
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#111827] leading-[1.12] text-balance">
              Find the Right Business Solution.{' '}
              <span className="text-amber-800">Clear Scope. Direct Delivery.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Browse web development, brand identity, video editing, AI automation, market research, and growth strategy packages—built under one roof with zero bidding hassle.
            </p>

            {/* Interactive Smart Search Bar */}
            <div className="relative max-w-2xl mx-auto pt-2 text-left">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-2 p-2 bg-white border border-slate-300 rounded-xl shadow-md focus-within:border-[#111827] focus-within:ring-2 focus-within:ring-[#D8B77A]/40 transition-all"
              >
                <Search className="w-5 h-5 text-slate-400 ml-2.5 shrink-0" aria-hidden="true" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  onFocus={() => setSearchFocused(true)}
                  placeholder="Search services: website, branding, AI automation, video, SWOT..."
                  aria-label="Search Lomix services, packages, and portfolio"
                  className="flex-1 min-w-0 bg-transparent text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none py-2"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold text-white bg-[#111827] hover:bg-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Search
                </button>
              </form>

              {/* Live Dropdown Results */}
              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden z-30 divide-y divide-slate-100">
                  {totalMatches === 0 ? (
                    <div className="p-5 text-center space-y-2">
                      <p className="text-sm text-slate-600">
                        No direct match for &ldquo;{searchQuery}&rdquo;.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchFocused(false);
                          onNavigate('contact');
                        }}
                        className="text-xs font-bold text-amber-800 hover:underline cursor-pointer"
                      >
                        Describe your custom requirement →
                      </button>
                    </div>
                  ) : (
                    <>
                      {searchResults.packages.length > 0 && (
                        <div className="p-2">
                          <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-500">
                            Packages
                          </div>
                          {searchResults.packages.map((pkg) => (
                            <button
                              key={pkg.id}
                              type="button"
                              onClick={() => {
                                onSelectPackage(pkg);
                                setSearchFocused(false);
                              }}
                              className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 flex items-center justify-between gap-3 cursor-pointer"
                            >
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-[#111827] truncate">
                                  {pkg.name}
                                </div>
                                <div className="text-xs text-slate-500 truncate">
                                  {pkg.categoryLabel} · {pkg.pricingModel}
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                            </button>
                          ))}
                        </div>
                      )}

                      {searchResults.divisions.length > 0 && (
                        <div className="p-2">
                          <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-500">
                            Service Divisions
                          </div>
                          {searchResults.divisions.map((div) => (
                            <button
                              key={div.id}
                              type="button"
                              onClick={() => {
                                onNavigate('services', div.id);
                                setSearchFocused(false);
                              }}
                              className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 flex items-center justify-between gap-3 cursor-pointer"
                            >
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-[#111827] truncate">
                                  {div.title}
                                </div>
                                <div className="text-xs text-slate-500 truncate">
                                  {div.code} · {div.servicesIncluded.slice(0, 2).join(', ')}
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                            </button>
                          ))}
                        </div>
                      )}

                      {searchResults.portfolio.length > 0 && (
                        <div className="p-2">
                          <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-500">
                            Demo Portfolio
                          </div>
                          {searchResults.portfolio.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                onSelectPortfolioItem(item);
                                setSearchFocused(false);
                              }}
                              className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 flex items-center justify-between gap-3 cursor-pointer"
                            >
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-[#111827] truncate">
                                  {item.title}
                                </div>
                                <div className="text-xs text-amber-800 truncate">
                                  Demo Project · {item.categoryLabel}
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                  <div className="px-4 py-2 bg-slate-50 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setSearchFocused(false)}
                      className="text-xs font-medium text-slate-500 hover:text-[#111827] cursor-pointer"
                    >
                      Close suggestions
                    </button>
                  </div>
                </div>
              )}

              {/* Popular Quick Shortcuts */}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-slate-500">
                <span className="font-medium text-slate-700">Popular:</span>
                {popularShortcuts.map((shortcut) => (
                  <button
                    key={shortcut.label}
                    type="button"
                    onClick={() => handleShortcutClick(shortcut.query)}
                    className="hover:text-[#111827] underline underline-offset-4 decoration-slate-300 hover:decoration-[#D8B77A] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {shortcut.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Balanced 4-Card Visual Preview Row (Showcasing Our Photography Right Above the Fold) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PACKAGES_DATA.slice(0, 4).map((pkg) => (
              <button
                key={pkg.id}
                type="button"
                onClick={() => onSelectPackage(pkg)}
                className="group text-left bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-slate-300 hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col"
              >
                <MediaFrame
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  fallbackTitle={pkg.name}
                  loading="eager"
                  className="aspect-[4/3] w-full border-b border-slate-100"
                  imgClassName="group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="p-4 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-amber-800 truncate">
                      {pkg.categoryLabel}
                    </div>
                    <div className="text-sm font-bold text-[#111827] truncate">
                      {pkg.name}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#111827] shrink-0 transition-colors" />
                </div>
              </button>
            ))}
          </div>

          {/* Honest Trust Assurances Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-slate-200">
            <div className="flex items-start gap-3">
              <Layers className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-[#111827]">No Bidding Wars</div>
                <div className="text-xs text-slate-600">Clear milestone scopes upfront.</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-[#111827]">Mutual NDA First</div>
                <div className="text-xs text-slate-600">Private, confidential scoping desk.</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FileCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-[#111827]">100% IP Ownership</div>
                <div className="text-xs text-slate-600">Full asset and code handover.</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-[#111827]">Honest Work Policy</div>
                <div className="text-xs text-slate-600">Zero fake ratings or reviews.</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. CATEGORY-BROWSEABLE SERVICE PACKAGES (MRSOLVO CORE EXPERIENCE) */}
      <section id="service-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Explore Services & Ready-to-Scope Packages
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              Select a category to compare packages, review exact deliverables, and request a tailored quote directly.
            </p>
          </div>

          <button
            onClick={() => onNavigate('packages')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-amber-800 transition-colors cursor-pointer self-start lg:self-auto whitespace-nowrap shrink-0"
          >
            <span>Open Full Packages Page</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Category Segmented Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-xl w-fit max-w-full overflow-x-auto">
          {categoryTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#111827] text-white shadow-xs'
                    : 'text-slate-700 hover:text-[#111827] hover:bg-white/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Photographed Package Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              className={`group bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-all duration-200 flex flex-col justify-between ${
                pkg.featured ? 'border-[#D8B77A]' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className="block w-full text-left cursor-pointer"
                  aria-label={`View package details for ${pkg.name}`}
                >
                  <MediaFrame
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    fallbackTitle={pkg.name}
                    className="aspect-[4/3] w-full border-b border-slate-100"
                    imgClassName="group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </button>

                <div className="p-6 space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span className="font-semibold text-amber-800">{pkg.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pkg.divisionLabels.join(' & ')}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#111827] leading-snug">
                    {pkg.name}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pkg.subtitle}
                  </p>

                  <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                    {pkg.inclusions.slice(0, 3).map((inc, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs tabular-nums">
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-[#D8B77A]" />
                      <span>{pkg.timelineEstimate}</span>
                    </span>
                    <span className="font-semibold text-[#111827]">{pkg.pricingModel}</span>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className="text-xs font-semibold text-slate-700 hover:text-[#111827] cursor-pointer whitespace-nowrap shrink-0"
                >
                  View Details
                </button>

                <button
                  type="button"
                  onClick={() => onRequestPackageQuote(pkg.divisionsIncluded, pkg.name)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Book / Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. HOW IT WORKS (4-STEP MRSOLVO-STYLE FLOW) */}
      <section className="bg-white border-y border-slate-200 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                How Lomix Works
              </h2>
              <p className="text-sm text-slate-600 max-w-xl">
                A clear, predictable path from searching a service to receiving finished deliverables.
              </p>
            </div>
            <button
              onClick={() => onNavigate('process')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-amber-800 cursor-pointer self-start md:self-auto whitespace-nowrap"
            >
              <span>See Full 5-Stage Process</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorksSteps.map((step) => (
              <div key={step.step} className="space-y-3 border-t-2 border-[#D8B77A] pt-5">
                <div className="text-sm font-bold text-amber-800 tabular-nums">
                  {step.step}
                </div>
                <h3 className="text-base font-bold text-[#111827]">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BROWSE ALL 5 INTEGRATED DIVISIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Browse by Business Division
            </h2>
            <p className="text-sm text-slate-600 max-w-xl">
              Five specialized teams under one roof—engage a single division or combine them into one roadmap.
            </p>
          </div>
          <button
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-amber-800 cursor-pointer self-start md:self-auto whitespace-nowrap"
          >
            <span>Compare All 5 Divisions</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {FIVE_DIVISIONS.map((div) => (
            <button
              key={div.id}
              type="button"
              onClick={() => onNavigate('services', div.id)}
              className="group text-left bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-[#111827] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <MediaFrame
                  src={div.image}
                  alt={div.imageAlt || div.title}
                  fallbackTitle={div.title}
                  className="aspect-[4/3] w-full border-b border-slate-100"
                  imgClassName="group-hover:scale-[1.04] transition-transform duration-500"
                />
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-amber-800">
                    <span className="text-[11px] font-semibold">{div.code}</span>
                    <span className="text-[#111827]">{iconMap[div.iconName]}</span>
                  </div>
                  <h3 className="text-sm font-bold text-[#111827] leading-snug">
                    {div.title}
                  </h3>
                </div>
              </div>
              <div className="px-4 pb-4 text-xs font-semibold text-slate-500 group-hover:text-[#111827] inline-flex items-center gap-1">
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. SELECTED PORTFOLIO (WITH DEDICATED PHOTOGRAPHY) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Featured Portfolio & Demonstration Work
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              Every sample below is clearly marked as a demonstration project built to show real deliverable quality.
            </p>
          </div>
          <button
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-amber-800 cursor-pointer self-start md:self-auto whitespace-nowrap"
          >
            <span>View All {PORTFOLIO_DATA.length} Case Studies</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.slice(0, 6).map((item) => (
            <article
              key={item.id}
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-slate-300 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectPortfolioItem(item)}
                  className="block w-full text-left cursor-pointer"
                  aria-label={`Inspect project: ${item.title}`}
                >
                  <MediaFrame
                    src={item.previewImage}
                    alt={`${item.title} visual showcase`}
                    fallbackTitle={item.title}
                    className="aspect-[4/3] w-full border-b border-slate-100"
                    imgClassName="group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </button>
                <div className="p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">{item.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-amber-800">Demo Project</span>
                  </div>
                  <h3 className="text-base font-bold text-[#111827] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>
              <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500 truncate">
                  {item.toolsUsed.slice(0, 2).join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectPortfolioItem(item)}
                  className="text-xs font-bold text-[#111827] hover:text-amber-800 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. COMPARISON + LOMIX DELIVERY ASSURANCE */}
      <section className="bg-[#111827] text-white py-16 sm:py-20 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-medium text-[#D8B77A]">
              Why Businesses Work With Lomix
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-balance">
              Direct Execution Without Marketplace Friction
            </h2>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 border-b border-slate-800 px-6 py-4 text-xs font-semibold text-slate-400">
              <div className="md:col-span-3">Area</div>
              <div className="md:col-span-4 mt-1 md:mt-0">Traditional Multi-Vendor Setup</div>
              <div className="md:col-span-5 text-[#D8B77A] mt-1 md:mt-0">Lomix Direct Model</div>
            </div>
            <div className="divide-y divide-slate-800">
              {comparisonRows.map((row) => (
                <div key={row.topic} className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-6 py-4 text-sm items-start">
                  <div className="md:col-span-3 font-semibold text-white">{row.topic}</div>
                  <div className="md:col-span-4 text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {row.traditional}
                  </div>
                  <div className="md:col-span-5 text-slate-100 text-xs sm:text-sm leading-relaxed flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D8B77A] shrink-0 mt-0.5" />
                    <span>{row.lomix}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. QUICK FAQ PREVIEW */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-600">
            Straightforward answers on how engagements, pricing, and confidentiality work.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_DATA.slice(0, 5).map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#111827]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-amber-800' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={() => onNavigate('faq')}
            className="text-sm font-semibold text-[#111827] hover:text-amber-800 inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Read All {FAQ_DATA.length} FAQs</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 8. FINAL CONVERSION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] text-balance">
              Ready to Start Your Next Project?
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Book a free discovery session or send your requirements across one or multiple divisions. We respond within 1 business day.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3.5 text-xs font-bold text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Discuss Your Requirements
            </button>
            <button
              onClick={onOpenBooking}
              className="px-6 py-3.5 text-xs font-semibold text-white bg-[#111827] hover:bg-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Schedule a Call
            </button>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 text-xs font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
