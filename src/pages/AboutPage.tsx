import React from 'react';
import { PageId } from '../types';
import { COMPANY_CONFIG } from '../config/company';
import { IMAGES } from '../config/assets';
import { MediaFrame } from '../components/MediaFrame';
import {
  ShieldCheck,
  Target,
  Layers,
  ArrowRight,
  CheckCircle2,
  Lock,
  Building2,
  Users,
  Compass,
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  return (
    <div className="space-y-16 sm:space-y-24 pb-24 text-[#111827] bg-[#F8F9FB]">
      
      {/* Editorial Header */}
      <section className="bg-[#111827] text-white py-16 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-mono-tech uppercase tracking-wider text-[#D8B77A] font-bold">
              ABOUT LOMIX CONSULTANCY
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Ideas, Intelligence & Execution — All Under One Roof.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Lomix Consultancy is an integrated business solutions partner built around the combination of creative design, technological innovation, empirical research, and strategic execution.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Mission Card */}
          <div className="lg:col-span-6 bg-white p-8 sm:p-10 rounded-xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#D8B77A] font-bold uppercase">
                <Target className="w-4 h-4" />
                <span>OUR MISSION</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
                Practical Innovation Made Accessible
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
                &ldquo;{COMPANY_CONFIG.mission}&rdquo;
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 text-xs text-slate-500">
              Unifying creative, technological, and analytical capabilities to eliminate vendor fragmentation.
            </div>
          </div>

          {/* Vision Card */}
          <div className="lg:col-span-6 bg-white p-8 sm:p-10 rounded-xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#D8B77A] font-bold uppercase">
                <Compass className="w-4 h-4" />
                <span>OUR VISION</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
                A Long-Term Strategic Partner
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
                &ldquo;{COMPANY_CONFIG.vision}&rdquo;
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 text-xs text-slate-500">
              Measuring our success by the durable commercial progress of the organizations we support.
            </div>
          </div>

        </div>
      </section>

      {/* Why Lomix: The Integrated Solutions Advantage */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-mono-tech uppercase tracking-wider text-[#D8B77A] font-bold">
              THE INTEGRATED ADVANTAGE
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Why Multiple Capabilities Belong Under One Roof
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Modern businesses rarely face challenges that fit neatly into a single discipline. An e-commerce platform upgrade requires both creative UI/UX and database automation; a market expansion requires both empirical competitor research and a prioritized commercial roadmap.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              When companies hire separate agencies for each need, valuable momentum is lost to handoff friction, mismatched assumptions, and unaligned incentives. Lomix Consultancy unifies these capabilities into one accountable partner with cohesive execution.
            </p>

            <div className="p-4 bg-slate-100 rounded-lg border border-slate-200 text-xs text-slate-800 space-y-1">
              <span className="font-bold text-[#111827]">Core Brand Positioning: </span>
              <span>Lomix is NOT exclusively a design agency, IT firm, marketing agency, or management consultancy. We bring multiple complementary capabilities together to support businesses across different needs.</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MediaFrame
              src={IMAGES.boardroomStrategy}
              alt="Lomix Consultancy executive strategic alignment session"
              fallbackTitle="Strategic Alignment"
              className="rounded-xl border border-slate-200 shadow-md w-full h-80 sm:h-96"
            />
          </div>

        </div>

        {/* Practice Environment Visual Strip */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <figure className="space-y-2">
            <MediaFrame
              src={IMAGES.portfolioBrandIdentity}
              alt="Brand standards manual and corporate stationery craftsmanship"
              fallbackTitle="Creative & Identity Studio"
              className="aspect-[4/3] w-full rounded-lg border border-slate-200"
            />
            <figcaption className="text-xs text-slate-600">
              <span className="font-semibold text-[#111827]">Brand & Digital Craft</span> · Unified visual systems built for print and web.
            </figcaption>
          </figure>
          <figure className="space-y-2">
            <MediaFrame
              src={IMAGES.portfolioAiAutomation}
              alt="Architectural workflow automation diagram"
              fallbackTitle="Technology & Automation"
              className="aspect-[4/3] w-full rounded-lg border border-slate-200"
            />
            <figcaption className="text-xs text-slate-600">
              <span className="font-semibold text-[#111827]">Connected Systems</span> · Deterministic workflows linking CRM, web, and data pipelines.
            </figcaption>
          </figure>
          <figure className="space-y-2">
            <MediaFrame
              src={IMAGES.divisionRdInnovation}
              alt="Prototyping studio table with precision concept hardware and blueprints"
              fallbackTitle="Research & Prototyping"
              className="aspect-[4/3] w-full rounded-lg border border-slate-200"
            />
            <figcaption className="text-xs text-slate-600">
              <span className="font-semibold text-[#111827]">Research & Feasibility</span> · Structured testing and prototyping before full rollout.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Six Core Values */}
      <section className="bg-[#111827] text-white py-16 sm:py-20 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono-tech uppercase tracking-wider text-[#D8B77A] mb-1 font-bold">
              GOVERNING STANDARDS
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Our Six Core Values
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              Every client interaction, technical architecture, and strategic recommendation is guided by these principles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY_CONFIG.coreValues.map((val, idx) => (
              <div
                key={idx}
                className="bg-slate-900/90 p-6 rounded-lg border border-slate-800 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono-tech text-[#D8B77A] font-bold">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white">
                  {val.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Strict Transparency Charter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl p-8 sm:p-10 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono-tech text-[#D8B77A] font-bold uppercase">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>OUR CODE OF ETHICAL CONDUCT</span>
          </div>

          <h2 className="text-2xl font-bold text-[#111827]">
            Integrity Without Fabricated Claims
          </h2>

          <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
            In an industry often crowded with purchased accolades, fabricated client ratings, and artificial statistics, Lomix takes an uncompromising stance: we do not invent company history, team size, credentials, or client results. We earn trust through transparent milestone contracts, verified deliverables, and rigorous technical execution.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Mutual NDA on every client brief</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>100% intellectual property ownership transfer</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Transparent milestone acceptance gates</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-3xl mx-auto px-4 text-center space-y-4">
        <h2 className="text-2xl font-bold text-[#111827]">
          Ready to Discuss Your Organization&apos;s Needs?
        </h2>
        <p className="text-sm text-slate-600">
          Connect directly with our practice leadership to evaluate feasibility, timing, and milestone scoping.
        </p>
        <div className="pt-2 flex items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded transition-colors cursor-pointer"
          >
            Discuss Your Requirements
          </button>
        </div>
      </section>

    </div>
  );
};
