import React, { useState } from 'react';
import { PageId, InsightArticle } from '../types';
import { INSIGHTS_DATA } from '../data/insightsData';
import { MediaFrame } from '../components/MediaFrame';
import { BookOpen, Clock, ArrowRight, CheckCircle2, Search } from 'lucide-react';

interface InsightsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(INSIGHTS_DATA[0]);

  const filteredArticles = INSIGHTS_DATA.filter(
    (a) =>
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-16 sm:space-y-24 pb-24 text-[#111827] bg-[#F8F9FB]">
      
      {/* Editorial Header */}
      <section className="bg-[#111827] text-white py-16 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-mono-tech uppercase tracking-wider text-[#D8B77A] font-bold">
              STRATEGIC INTEL & METHODOLOGY
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Insights & Resources
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Executive briefings, analytical frameworks, and practical perspectives from our practice directors across business strategy, technology automation, and digital engineering.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search */}
        <div className="mb-10 max-w-md">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search briefings by keyword or topic..."
              className="w-full pl-10 pr-4 py-2 text-xs bg-white border border-slate-300 rounded-md focus:border-[#D8B77A] focus:outline-none text-slate-900"
            />
          </div>
        </div>

        {/* Selected Article Reading View */}
        {selectedArticle && (
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden mb-12 shadow-xs">
            {selectedArticle.image && (
              <MediaFrame
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt || selectedArticle.title}
                fallbackTitle={selectedArticle.title}
                className="aspect-[21/9] max-h-80 w-full border-b border-slate-200"
              />
            )}
            <div className="p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 text-xs text-slate-500">
              <span className="text-amber-800 font-semibold">{selectedArticle.category}</span>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{selectedArticle.readTime}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.date}</span>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] text-balance">
              {selectedArticle.title}
            </h2>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {selectedArticle.summary}
            </p>

            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Executive Takeaways & Strategic Implications</span>
              </h3>
              <ul className="space-y-2">
                {selectedArticle.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D8B77A] shrink-0 mt-1.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 text-xs text-slate-500 font-mono-tech">
              <span>Authored by: {selectedArticle.authorRole}</span>
              <button
                onClick={() => onNavigate('contact')}
                className="text-xs font-bold text-[#111827] hover:text-[#D8B77A] cursor-pointer"
              >
                Discuss Applying this Framework →
              </button>
            </div>
            </div>
          </div>
        )}

        {/* All Articles Grid */}
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-6">
          ALL EXECUTIVE BRIEFINGS
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.map((article) => {
            const isSelected = selectedArticle?.id === article.id;
            return (
              <div
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className={`group bg-white rounded-xl border overflow-hidden cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected ? 'border-[#D8B77A] shadow-md ring-1 ring-[#D8B77A]/40' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <MediaFrame
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    fallbackTitle={article.title}
                    className="aspect-[16/9] w-full border-b border-slate-100"
                    imgClassName="group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="text-amber-800 font-semibold">{article.category}</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h4 className="text-base font-bold text-[#111827] leading-snug">
                      {article.title}
                    </h4>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{article.date}</span>
                  <span className="font-bold text-[#111827] group-hover:text-[#D8B77A] inline-flex items-center gap-1">
                    <span>Read Briefing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </section>

    </div>
  );
};
