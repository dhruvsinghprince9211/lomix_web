import React, { useState, useEffect } from 'react';
import { PageId, DivisionId } from '../types';
import { FIVE_DIVISIONS } from '../data/servicesData';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { MediaFrame } from '../components/MediaFrame';
import {
  Globe,
  Cpu,
  TrendingUp,
  BarChart3,
  FlaskConical,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  Layers,
  FileCheck,
  UserCheck,
} from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
  onSelectServiceForInquiry?: (divisionId: string) => void;
  initialDivisionId?: DivisionId;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onOpenBooking,
  onSelectServiceForInquiry,
  initialDivisionId,
}) => {
  const [selectedDivisionId, setSelectedDivisionId] = useState<DivisionId>(initialDivisionId || 'division-a');

  useEffect(() => {
    if (initialDivisionId) {
      setSelectedDivisionId(initialDivisionId);
    }
  }, [initialDivisionId]);

  const activeDivision = FIVE_DIVISIONS.find((d) => d.id === selectedDivisionId) || FIVE_DIVISIONS[0];

  const iconMap: Record<string, React.ReactNode> = {
    Globe: <Globe className="w-5 h-5" />,
    Cpu: <Cpu className="w-5 h-5" />,
    TrendingUp: <TrendingUp className="w-5 h-5" />,
    BarChart3: <BarChart3 className="w-5 h-5" />,
    FlaskConical: <FlaskConical className="w-5 h-5" />,
  };

  const handleInquireAboutDivision = (divId: string) => {
    if (onSelectServiceForInquiry) {
      onSelectServiceForInquiry(divId);
    }
    onNavigate('contact');
  };

  const divisionProjects = PORTFOLIO_DATA.filter((p) => p.divisionId === activeDivision.id);

  return (
    <div className="space-y-16 sm:space-y-24 pb-24 text-[#111827] bg-[#F8F9FB]">
      
      {/* Editorial Header */}
      <section className="bg-[#111827] text-white py-16 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-mono-tech uppercase tracking-wider text-[#D8B77A] font-bold">
              CAPABILITIES & ARCHITECTURE
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Five Specialized Service Divisions. One Integrated Partner.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Every division receives equal prominence in our organization. Whether you require bespoke digital engineering, intelligent workflow automation, SWOT business modeling, empirical market research, or R&D feasibility prototyping, Lomix executes with rigorous standards.
            </p>
          </div>
        </div>
      </section>

      {/* Division Selector Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {FIVE_DIVISIONS.map((div) => {
            const isSelected = div.id === selectedDivisionId;
            return (
              <button
                key={div.id}
                onClick={() => setSelectedDivisionId(div.id)}
                className={`p-4 rounded-lg border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#111827] text-white border-slate-800 shadow-md ring-1 ring-[#D8B77A]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono-tech mb-1">
                  <span className={isSelected ? 'text-[#D8B77A] font-bold' : 'text-slate-500'}>
                    {div.code}
                  </span>
                  <span className={isSelected ? 'text-[#D8B77A]' : 'text-slate-400'}>
                    {iconMap[div.iconName]}
                  </span>
                </div>
                <div className={`text-xs sm:text-sm font-bold truncate ${isSelected ? 'text-white' : 'text-[#111827]'}`}>
                  {div.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Division In-Depth Card */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          
          {/* Division Header Banner */}
          <div className="p-6 sm:p-10 border-b border-slate-200 bg-slate-50/70">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#111827] text-white rounded text-xs font-mono-tech uppercase">
                  <span className="text-[#D8B77A] font-bold">{activeDivision.code}</span>
                  <span>·</span>
                  <span>SPECIFICATION</span>
                </div>
                
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111827]">
                  {activeDivision.title}
                </h2>
                
                <p className="text-sm font-semibold text-[#D8B77A]">
                  {activeDivision.tagline}
                </p>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {activeDivision.fullOverview}
                </p>
              </div>

              {/* Visual & Action Box */}
              <div className="lg:col-span-4 space-y-4">
                <MediaFrame
                  src={activeDivision.image}
                  alt={activeDivision.imageAlt || activeDivision.title}
                  fallbackTitle={activeDivision.title}
                  className="aspect-[16/10] w-full rounded-lg border border-slate-200 shadow-xs"
                />
                <div className="bg-white p-5 rounded-lg border border-slate-200 space-y-3 shadow-xs">
                  <div className="text-xs font-bold text-slate-700">
                    Division Scoping
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Engage this division individually or combine with other Lomix capabilities.
                  </p>
                  <button
                    onClick={() => handleInquireAboutDivision(activeDivision.id)}
                    className="w-full py-2.5 px-4 text-xs font-bold tracking-wide text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded transition-colors cursor-pointer text-center"
                  >
                    Request Scope for this Division
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Deep-Dive Grid: Services Included, Problems Addressed, Deliverables, Process */}
          <div className="p-6 sm:p-10 space-y-12">
            
            {/* Grid 1: Capabilities & Problems Addressed */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Capabilities Included */}
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#D8B77A]" />
                  <span>Services Included in {activeDivision.code}</span>
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeDivision.servicesIncluded.map((srv, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Problems Addressed */}
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-700" />
                  <span>Commercial Problems Addressed</span>
                </h3>
                <ul className="space-y-2.5">
                  {activeDivision.problemsAddressed.map((prob, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0 mt-1.5" />
                      <span>{prob}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Grid 2: Typical Deliverables & Suitable Client Types */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Deliverables */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-emerald-600" />
                  <span>Typical Verified Deliverables</span>
                </h3>
                <ul className="space-y-2.5">
                  {activeDivision.typicalDeliverables.map((del, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D8B77A] shrink-0 mt-1.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Suitable Client Types & Process */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-[#D8B77A]" />
                    <span>Suitable Client Organizations</span>
                  </h3>
                  <ul className="space-y-2">
                    {activeDivision.suitableClients.map((client, idx) => (
                      <li key={idx} className="p-2.5 bg-slate-50 rounded border border-slate-100 text-xs text-slate-700">
                        {client}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span>Division Project Workflow Steps</span>
                  </h3>
                  <div className="space-y-1.5">
                    {activeDivision.projectProcess.map((step, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                        <span className="font-mono-tech text-[10px] text-slate-400">0{idx + 1}.</span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Relevant Demonstration Projects */}
            {divisionProjects.length > 0 && (
              <div className="pt-8 border-t border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Relevant Demonstration Projects in this Division
                  </h3>
                  <button
                    onClick={() => onNavigate('portfolio')}
                    className="text-xs font-semibold text-[#D8B77A] hover:underline cursor-pointer"
                  >
                    View All in Portfolio →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {divisionProjects.map((p) => (
                    <div key={p.id} className="group bg-slate-50 rounded-lg border border-slate-200 overflow-hidden flex flex-col justify-between">
                      <div>
                        <MediaFrame
                          src={p.previewImage}
                          alt={`${p.title} visual showcase`}
                          fallbackTitle={p.title}
                          className="aspect-[16/9] w-full border-b border-slate-200"
                          imgClassName="group-hover:scale-[1.03] transition-transform duration-500"
                        />
                        <div className="p-4">
                          <div className="text-[11px] text-amber-800 font-semibold mb-1">
                            Demonstration Project
                          </div>
                          <h4 className="text-sm font-bold text-[#111827] mb-1">{p.title}</h4>
                          <p className="text-xs text-slate-600 line-clamp-2">{p.summary}</p>
                        </div>
                      </div>
                      <div className="px-4 py-3 border-t border-slate-200/70 flex items-center justify-between text-xs bg-white">
                        <span className="text-[11px] text-slate-500 truncate">{p.toolsUsed.slice(0, 2).join(' · ')}</span>
                        <button
                          onClick={() => onNavigate('portfolio')}
                          className="font-bold text-[#111827] hover:text-[#D8B77A] cursor-pointer whitespace-nowrap shrink-0"
                        >
                          Inspect Case →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Division Inquiry CTA */}
            <div className="p-6 bg-[#111827] text-white rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono-tech text-[#D8B77A] uppercase font-bold">
                  COMMENCE SCOPING // {activeDivision.code}
                </div>
                <div className="text-base font-bold text-white mt-0.5">
                  Ready to discuss your requirements in {activeDivision.title}?
                </div>
              </div>
              <button
                onClick={() => handleInquireAboutDivision(activeDivision.id)}
                className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded transition-colors whitespace-nowrap cursor-pointer shrink-0"
              >
                Inquire on this Division
              </button>
            </div>

          </div>

        </div>

      </section>

      {/* Bottom Conversion Block */}
      <section className="max-w-3xl mx-auto px-4 text-center space-y-4">
        <h2 className="text-2xl font-bold text-[#111827]">
          Need Multi-Division Capabilities Combined?
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Most organizations engage Lomix across multiple complementary disciplines—such as digital platform engineering (Division A) coupled with AI automation (Division B) and growth SWOT planning (Division C). We formulate synchronized milestone contracts.
        </p>
        <div className="pt-2 flex items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded transition-colors cursor-pointer"
          >
            Discuss Multi-Division Scope
          </button>
        </div>
      </section>

    </div>
  );
};
