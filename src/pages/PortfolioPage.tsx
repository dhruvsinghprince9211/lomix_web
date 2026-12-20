import React, { useState } from 'react';
import { PageId, PortfolioItem } from '../types';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { MediaFrame } from '../components/MediaFrame';
import {
  ArrowRight,
  Search,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';

interface PortfolioPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
  onSelectProject: (project: PortfolioItem) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onNavigate,
  onSelectProject,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filterTabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'Websites and digital experiences', label: 'Websites & Digital' },
    { id: 'Graphic design and branding', label: 'Design & Branding' },
    { id: 'Video and content', label: 'Video & Content' },
    { id: 'AI automation', label: 'AI Automation' },
    { id: 'Market research', label: 'Market Research' },
    { id: 'Strategy and business analysis', label: 'Strategy & Analysis' },
  ];

  const filteredProjects = PORTFOLIO_DATA.filter((item) => {
    const matchesFilter = selectedFilter === 'all' || item.categoryLabel === selectedFilter;
    const matchesQuery =
      searchQuery.trim() === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.toolsUsed.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesQuery;
  });

  return (
    <div className="space-y-16 sm:space-y-24 pb-24 text-[#111827] bg-[#F8F9FB]">
      
      {/* Editorial Header */}
      <section className="bg-[#111827] text-white py-16 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-medium tracking-wide text-[#D8B77A]">
              Portfolio & Case Studies
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance">
              Demonstrated Technical & Strategic Execution
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              We uphold strict intellectual honesty. Because proprietary client work is protected under mutual non-disclosure agreements, we demonstrate our technical, creative, and analytical standards through purpose-built demonstration projects.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Integrity Standard Disclosure */}
        <div className="p-4 bg-amber-50/80 border border-amber-200 rounded-lg text-xs text-amber-950 flex items-start gap-3 mb-8">
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong>Authentic Demonstration Notice: </strong>
            All projects below are explicitly labeled as <strong>Demonstration Projects</strong>. We never invent fictional clients, claim mock reviews, or present conceptual demonstrations as paid client engagements.
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="space-y-4 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Filter Tabs */}
            <div className="flex items-center gap-1 flex-wrap p-1 bg-slate-200/80 rounded-lg">
              {filterTabs.map((tab) => {
                const isActive = selectedFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#111827] text-white shadow-xs font-semibold'
                        : 'text-slate-700 hover:text-[#111827] hover:bg-slate-300/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Search Box */}
            <div className="relative max-w-xs w-full shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by keyword or tool..."
                className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-300 rounded-md focus:border-[#D8B77A] focus:outline-none text-slate-900"
              />
            </div>
          </div>
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-white rounded-lg border border-slate-200">
            <h3 className="text-base font-bold text-slate-700">No Projects Found</h3>
            <p className="text-xs text-slate-500 mt-1">Try resetting your filters or search terms.</p>
            <button
              onClick={() => {
                setSelectedFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#111827] rounded cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Media-First Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((item) => (
            <article
              key={item.id}
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-slate-300 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Dedicated 4:3 Project Photography */}
                <button
                  type="button"
                  onClick={() => onSelectProject(item)}
                  className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B77A]"
                  aria-label={`Inspect case study: ${item.title}`}
                >
                  <MediaFrame
                    src={item.previewImage}
                    alt={`${item.title} visual showcase`}
                    fallbackTitle={item.title}
                    className="aspect-[4/3] w-full border-b border-slate-100"
                    imgClassName="group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </button>

                <div className="p-6 space-y-4">
                  {/* Unboxed Metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">{item.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-amber-800">Demo Project</span>
                  </div>

                  {/* Title */}
                  <h2 className="text-lg font-bold text-[#111827] group-hover:text-amber-900 transition-colors leading-snug">
                    {item.title}
                  </h2>

                  {/* Summary */}
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>

                  {/* Deliverables Checklist Snippet */}
                  <div className="space-y-1.5 pt-3 border-t border-slate-100">
                    <div className="text-xs font-semibold text-slate-800">
                      Deliverables included
                    </div>
                    {item.deliverables.slice(0, 3).map((del, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-500 truncate">
                  {item.toolsUsed.slice(0, 2).join(' · ')}
                </span>

                <button
                  onClick={() => onSelectProject(item)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#111827] group-hover:text-[#D8B77A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

      </section>

      {/* Bottom Conversion */}
      <section className="max-w-3xl mx-auto px-4 text-center space-y-4">
        <h2 className="text-2xl font-bold text-[#111827]">
          Have a Project With Specific Technical or Brand Criteria?
        </h2>
        <p className="text-sm text-slate-600">
          Explore our structured engagement packages or contact our team directly to scope a custom milestone plan.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 text-xs font-bold text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Discuss Your Requirements
          </button>
          <button
            onClick={() => onNavigate('packages')}
            className="px-6 py-3 text-xs font-semibold text-[#111827] bg-white border border-slate-300 hover:border-slate-400 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            View Packages
          </button>
        </div>
      </section>

    </div>
  );
};
