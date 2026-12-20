import React, { useState } from 'react';
import { PageId } from '../types';
import { FAQ_DATA } from '../data/faqData';
import { COMPANY_CONFIG } from '../config/company';
import {
  ChevronDown,
  Search,
  HelpCircle,
  ShieldCheck,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';

interface FaqPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const categories = [
    'all',
    'Engagements',
    'Pricing & Terms',
    'Deliverables & Quality',
    'Process & Timelines',
  ];

  const filteredFaqs = FAQ_DATA.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesQuery =
      searchQuery.trim() === '' ||
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="space-y-16 sm:space-y-24 pb-24 text-[#111827] bg-[#F8F9FB]">
      
      {/* Editorial Header */}
      <section className="bg-[#111827] text-white py-16 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-mono-tech uppercase tracking-wider text-[#D8B77A] font-bold">
              OPERATIONAL GOVERNANCE & FAQS
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Frequently Asked Questions
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Transparent guidance regarding our partnership model, multi-disciplinary capabilities, milestone deliverables, IP ownership, and operational standards.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordions List */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-1.5 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#111827] text-[#D8B77A] font-semibold shadow-xs'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat === 'all' ? 'All Questions' : cat}
              </button>
            ))}
          </div>

          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions or keywords..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-300 rounded-md text-slate-900 placeholder-slate-400 focus:border-[#D8B77A] focus:outline-none"
            />
          </div>
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-lg border border-slate-200 text-slate-500 text-sm">
              No questions found matching your search. Please contact us directly for specific inquiries.
            </div>
          ) : (
            filteredFaqs.map((faq, index) => {
              const isExpanded = expandedIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-xs transition-colors"
                >
                  <button
                    onClick={() => setExpandedIndex(isExpanded ? null : index)}
                    className="w-full px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/80 transition-colors focus:outline-none"
                    aria-expanded={isExpanded}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <span className="text-xs font-mono-tech text-[#D8B77A] font-bold">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-base font-semibold text-[#111827]">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-[#D8B77A]' : ''
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="px-6 pb-6 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100 space-y-3">
                      <p>{faq.answer}</p>
                      <div className="pt-2 flex items-center gap-3 text-xs text-slate-400 font-mono-tech">
                        <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-700 font-medium">
                          {faq.category}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1 text-[#D8B77A] font-semibold">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Verified Policy
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

      </section>

      {/* Still Have Questions Banner */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#111827] text-white p-8 sm:p-10 rounded-xl border border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Have a Specific Requirement or Custom Scope?
            </h2>
            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              Our practice directors are available for structured technical and business consultations to evaluate fit and milestones.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded transition-colors cursor-pointer shadow-xs"
            >
              <span>{COMPANY_CONFIG.primaryCtaText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
