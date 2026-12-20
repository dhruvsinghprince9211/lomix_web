import React, { useState } from 'react';
import { PageId, DivisionId, ServicePackage } from '../types';
import { PACKAGES_DATA } from '../data/packagesData';
import { IMAGES } from '../config/assets';
import { MediaFrame } from '../components/MediaFrame';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Lock,
  Layers,
  FileCheck,
  ShieldCheck,
} from 'lucide-react';

interface PackagesPageProps {
  onNavigate: (page: PageId, divisionId?: DivisionId) => void;
  onOpenBooking: () => void;
  onSelectPackage?: (pkg: ServicePackage) => void;
  onRequestPackageQuote: (divisions: DivisionId[], packageName: string) => void;
}

type PackageFilter = 'all' | 'digital-brand' | 'ai-automation' | 'strategy-rd';

export const PackagesPage: React.FC<PackagesPageProps> = ({
  onNavigate,
  onOpenBooking,
  onSelectPackage,
  onRequestPackageQuote,
}) => {
  const [activeFilter, setActiveFilter] = useState<PackageFilter>('all');

  const filterOptions: { id: PackageFilter; label: string }[] = [
    { id: 'all', label: 'All Packages' },
    { id: 'digital-brand', label: 'Digital & Brand' },
    { id: 'ai-automation', label: 'AI & Automation' },
    { id: 'strategy-rd', label: 'Strategy & R&D' },
  ];

  const filteredPackages = PACKAGES_DATA.filter(
    (pkg) => activeFilter === 'all' || pkg.category === activeFilter
  );

  return (
    <div className="space-y-16 sm:space-y-24 pb-24 text-[#111827] bg-[#F7F9FC]">
      {/* Bright White Hero Header */}
      <section className="bg-white border-b border-slate-200 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <div className="text-xs font-semibold tracking-wide text-amber-800">
                Engagement Packages · Scope-Based Milestones
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111827] leading-[1.12] text-balance">
                Structured Packages Built Around Clear Deliverables
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Every organization needs a clear starting scope. Select an individual capability package or combine multiple divisions under one coordinated milestone agreement—quoted transparently against your actual requirements.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold tracking-wide text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Request a Custom Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wide text-[#111827] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Schedule Discovery Call</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <MediaFrame
                src={IMAGES.packageGrowthStrategy}
                alt="Executive roadmap binder showing phased milestone plans on a dark stone desk"
                fallbackTitle="Structured Engagement Packages"
                loading="eager"
                className="w-full h-72 lg:h-80 rounded-xl border border-slate-200 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Packages Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Filter Bar & Honest Pricing Note */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg overflow-x-auto">
            {filterOptions.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#111827] text-white shadow-xs font-semibold'
                      : 'text-slate-700 hover:text-[#111827] hover:bg-slate-300/60'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 max-w-sm">
            Quotes are calibrated strictly after discovery review—no hidden fees, arbitrary tiers, or inflated retainer claims.
          </p>
        </div>

        {/* Media-First Package Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              className={`group bg-white rounded-xl border overflow-hidden transition-all duration-200 flex flex-col justify-between hover:shadow-lg ${
                pkg.featured ? 'border-[#D8B77A] ring-1 ring-[#D8B77A]/40' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div>
                {/* Package Visual Header */}
                <button
                  type="button"
                  onClick={() => onSelectPackage?.(pkg)}
                  className="block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B77A]"
                  aria-label={`View full details for ${pkg.name}`}
                >
                  <MediaFrame
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    fallbackTitle={pkg.name}
                    className="aspect-[4/3] w-full border-b border-slate-100"
                    imgClassName="group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </button>

                <div className="p-6 space-y-4">
                  {/* Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span className="font-semibold text-[#111827]">
                      {pkg.code}. {pkg.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{pkg.divisionLabels.join(' & ')}</span>
                    {pkg.featured && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-amber-800">Multi-Division</span>
                      </>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <div className="space-y-1.5">
                    <h2 className="text-xl font-bold text-[#111827] leading-snug">
                      {pkg.name}
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {pkg.summary}
                    </p>
                  </div>

                  {/* Timeline & Pricing Model */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-3 border-t border-slate-100 text-xs text-slate-600 tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#D8B77A]" />
                      <span>{pkg.timelineEstimate}</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#111827]">{pkg.pricingModel}</span>
                  </div>

                  {/* Key Inclusions */}
                  <div className="space-y-2 pt-3 border-t border-slate-100">
                    <div className="text-xs font-semibold text-slate-800">
                      What is included
                    </div>
                    <ul className="space-y-1.5">
                      {pkg.inclusions.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Best Fit */}
                  <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                    <span className="font-semibold text-slate-700">Best suited for: </span>
                    {pkg.bestFor}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onSelectPackage
                      ? onSelectPackage(pkg)
                      : onNavigate('services', pkg.divisionsIncluded[0])
                  }
                  className="text-xs font-semibold text-slate-700 hover:text-[#111827] cursor-pointer whitespace-nowrap shrink-0"
                >
                  View Details
                </button>

                <button
                  type="button"
                  onClick={() => onRequestPackageQuote(pkg.divisionsIncluded, pkg.name)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Engagement Standards & Governance Strip */}
      <section className="bg-[#111827] text-white py-16 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-medium text-[#D8B77A]">
              Included Across Every Package
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Clear Governance Without Hidden Retainers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-2">
              <Lock className="w-5 h-5 text-[#D8B77A]" />
              <h3 className="text-sm font-bold text-white">Mutual NDA First</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Proprietary business briefs, systems, and market plans remain strictly confidential prior to scoping.
              </p>
            </div>
            <div className="space-y-2">
              <Layers className="w-5 h-5 text-[#D8B77A]" />
              <h3 className="text-sm font-bold text-white">Milestone Payment Gates</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Invoicing maps directly to verified delivery checkpoints rather than open-ended billing cycles.
              </p>
            </div>
            <div className="space-y-2">
              <FileCheck className="w-5 h-5 text-[#D8B77A]" />
              <h3 className="text-sm font-bold text-white">Full IP Ownership</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Source repositories, vector brand masters, video edits, and research reports transfer completely on completion.
              </p>
            </div>
            <div className="space-y-2">
              <ShieldCheck className="w-5 h-5 text-[#D8B77A]" />
              <h3 className="text-sm font-bold text-white">Honest Scope Estimates</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Every timeline and fee is documented in writing inside a Statement of Work before execution begins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Bundling CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl border border-slate-200 p-8 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5">
            <MediaFrame
              src={IMAGES.processCollaboration}
              alt="Consulting team mapping custom multi-division project deliverables"
              fallbackTitle="Custom Multi-Division Scope"
              className="aspect-[4/3] w-full rounded-lg"
            />
          </div>
          <div className="md:col-span-7 space-y-4">
            <div className="text-xs font-medium text-amber-800">
              Custom Bundling
            </div>
            <h2 className="text-2xl font-bold text-[#111827] text-balance">
              Need a Custom Mix of Divisions?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Many engagements combine elements from two or more packages—such as a website rebuild paired with automated lead triage and a competitor audit. Share your objectives and we will build a tailored milestone plan.
            </p>
            <div className="pt-1">
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Build a Custom Scope</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
