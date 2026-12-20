import React, { useState } from 'react';
import { PageId } from '../types';
import { INDUSTRIES_DATA } from '../data/industriesData';
import { MediaFrame } from '../components/MediaFrame';
import {
  Building2,
  Factory,
  ShoppingBag,
  Briefcase,
  Rocket,
  Truck,
  Code,
  Coffee,
  GraduationCap,
  HeartPulse,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';

interface IndustriesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [selectedIndustryId, setSelectedIndustryId] = useState<string>(INDUSTRIES_DATA[0].id);

  const activeIndustry = INDUSTRIES_DATA.find((i) => i.id === selectedIndustryId) || INDUSTRIES_DATA[0];

  const iconMap: Record<string, React.ReactNode> = {
    Factory: <Factory className="w-5 h-5" />,
    ShoppingBag: <ShoppingBag className="w-5 h-5" />,
    Briefcase: <Briefcase className="w-5 h-5" />,
    Rocket: <Rocket className="w-5 h-5" />,
    Truck: <Truck className="w-5 h-5" />,
    Code: <Code className="w-5 h-5" />,
    Coffee: <Coffee className="w-5 h-5" />,
    GraduationCap: <GraduationCap className="w-5 h-5" />,
    HeartPulse: <HeartPulse className="w-5 h-5" />,
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-24 text-[#111827] bg-[#F8F9FB]">
      
      {/* Editorial Header */}
      <section className="bg-[#111827] text-white py-16 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-mono-tech uppercase tracking-wider text-[#D8B77A] font-bold">
              INDUSTRY DOMAIN EXPERIENCE
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Industries We Serve
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              We apply our integrated digital, technological, analytical, and strategic capabilities across nine key operational sectors. We tailor solutions to specific commercial dynamics while upholding strict domain honesty.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compliance & Honesty Disclaimer Banner */}
        <div className="p-4 bg-amber-50/80 border border-amber-200 rounded-lg text-xs text-amber-950 flex items-start gap-3 mb-10">
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong>Professional Scope Disclosure: </strong>
            Lomix Consultancy provides digital engineering, business strategy, technology automation, and market research services. We do not claim specialized medical, legal, accredited accounting, or regulated financial advisory capabilities.
          </div>
        </div>

        {/* Sector Tabs Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mb-10">
          {INDUSTRIES_DATA.map((ind) => {
            const isSelected = ind.id === selectedIndustryId;
            return (
              <button
                key={ind.id}
                onClick={() => setSelectedIndustryId(ind.id)}
                className={`p-3.5 rounded-lg border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                  isSelected
                    ? 'bg-[#111827] text-white border-slate-800 shadow-md ring-1 ring-[#D8B77A]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span className={isSelected ? 'text-[#D8B77A]' : 'text-slate-500'}>
                  {iconMap[ind.iconName] || <Building2 className="w-4 h-4" />}
                </span>
                <span className="text-xs font-bold truncate">{ind.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Sector Deep-Dive Card */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 sm:p-10 space-y-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-slate-200 pb-6">
            <div className="lg:col-span-7 space-y-2">
              <div className="text-xs font-medium text-amber-800">
                Sector Profile · Lomix Engagement Scopes
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                {activeIndustry.name}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                {activeIndustry.summary}
              </p>
            </div>
            <div className="lg:col-span-5">
              <MediaFrame
                src={activeIndustry.image}
                alt={activeIndustry.imageAlt || activeIndustry.name}
                fallbackTitle={activeIndustry.name}
                className="aspect-[16/10] w-full rounded-lg border border-slate-200"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Typical Engagements */}
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Typical Lomix Solutions for this Sector</span>
              </h3>
              <ul className="space-y-2.5">
                {activeIndustry.typicalEngagements.map((eng, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D8B77A] shrink-0 mt-1.5" />
                    <span>{eng}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Common Commercial Challenges */}
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-700" />
                <span>Operational Pain Points Addressed</span>
              </h3>
              <ul className="space-y-2.5">
                {activeIndustry.commonChallenges.map((chal, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0 mt-1.5" />
                    <span>{chal}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Bottom Action for Sector */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500">
              Have specific requirements within <strong>{activeIndustry.name}</strong>?
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded transition-colors cursor-pointer"
            >
              Discuss Sector Scope
            </button>
          </div>

        </div>

      </section>

      {/* Cross-Sector Summary Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-6">
          ALL 9 SUPPORTED SECTORS AT A GLANCE
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INDUSTRIES_DATA.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedIndustryId(item.id)}
              className={`p-5 rounded-lg border cursor-pointer transition-all ${
                selectedIndustryId === item.id
                  ? 'border-[#D8B77A] bg-white shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 rounded bg-slate-100 text-[#111827] flex items-center justify-center">
                  {iconMap[item.iconName] || <Building2 className="w-4 h-4" />}
                </div>
                <h4 className="text-sm font-bold text-[#111827]">{item.name}</h4>
              </div>
              <p className="text-xs text-slate-600 line-clamp-2">{item.summary}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
