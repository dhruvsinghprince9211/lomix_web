import React, { useState } from 'react';
import { PageId } from '../types';
import { FIVE_STAGE_PROCESS } from '../data/processData';
import { IMAGES } from '../config/assets';
import { MediaFrame } from '../components/MediaFrame';
import {
  CheckCircle2,
  Clock,
  UserCheck,
  ShieldCheck,
  ArrowRight,
  FileCheck,
  Lock,
  Layers,
} from 'lucide-react';

interface ProcessPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export const ProcessPage: React.FC<ProcessPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const selectedStage = FIVE_STAGE_PROCESS.find((p) => p.step === activeStep) || FIVE_STAGE_PROCESS[0];

  return (
    <div className="space-y-16 sm:space-y-24 pb-24 text-[#111827] bg-[#F8F9FB]">
      
      {/* Editorial Header */}
      <section className="bg-[#111827] text-white py-16 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-mono-tech uppercase tracking-wider text-[#D8B77A] font-bold">
              OPERATIONAL METHODOLOGY
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              How We Work: Our Five-Stage Framework
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              We replace chaotic vendor cycles with a disciplined, milestone-driven execution pipeline: <strong>Understand → Analyze → Plan → Execute → Improve</strong>.
            </p>
            <div className="p-3 bg-slate-900 rounded border border-slate-800 text-xs text-[#D8B77A] font-mono-tech">
              * Note: The exact activities and timeline are calibrated to each project&apos;s scope and technical requirements.
            </div>
          </div>
        </div>
      </section>

      {/* 5-Stage Stepper System */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Step Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {FIVE_STAGE_PROCESS.map((stage) => {
            const isCurrent = stage.step === activeStep;
            return (
              <button
                key={stage.step}
                onClick={() => setActiveStep(stage.step)}
                className={`p-4 rounded-lg border text-left transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-[#111827] text-white border-slate-800 shadow-md ring-1 ring-[#D8B77A]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono-tech mb-1">
                  <span className={isCurrent ? 'text-[#D8B77A] font-bold' : 'text-slate-400'}>
                    STAGE {stage.stageNumberFormatted}
                  </span>
                </div>
                <div className={`text-sm font-bold truncate ${isCurrent ? 'text-white' : 'text-[#111827]'}`}>
                  {stage.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Detail Card */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          
          <div className="p-6 sm:p-10 border-b border-slate-200 bg-slate-50/70">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono-tech uppercase tracking-wider text-[#D8B77A] font-bold mb-1">
                  STAGE {selectedStage.stageNumberFormatted} OF 05
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                  {selectedStage.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-2xl leading-relaxed">
                  {selectedStage.summary}
                </p>
              </div>

              <div className="flex items-center gap-2 self-start md:self-auto">
                {selectedStage.step > 1 && (
                  <button
                    onClick={() => setActiveStep(selectedStage.step - 1)}
                    className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-300 rounded hover:bg-slate-100 cursor-pointer"
                  >
                    Previous Stage
                  </button>
                )}
                {selectedStage.step < 5 && (
                  <button
                    onClick={() => setActiveStep(selectedStage.step + 1)}
                    className="px-3.5 py-1.5 text-xs font-semibold text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded cursor-pointer"
                  >
                    Next Stage
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left: Activities */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                  Key Stage Activities & Protocols
                </h3>
                <ul className="space-y-2.5">
                  {selectedStage.activities.map((act, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 leading-normal">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D8B77A] shrink-0 mt-1.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded text-xs text-slate-600 flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#D8B77A] shrink-0" />
                <span>Protected by mutual Non-Disclosure Agreement and documented sign-off criteria.</span>
              </div>
            </div>

            {/* Right: Deliverables and Involvement */}
            <div className="lg:col-span-5 space-y-5">
              
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-emerald-600" />
                  <span>Phase Deliverables</span>
                </h4>
                <ul className="space-y-2">
                  {selectedStage.deliverables.map((del, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50/60 p-6 rounded-lg border border-amber-200 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-amber-700" />
                  <span>Client Time Commitment</span>
                </h4>
                <p className="text-xs text-amber-950 leading-relaxed">
                  {selectedStage.clientParticipation}
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Visual Workspace & Governance */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MediaFrame
          src={IMAGES.processCollaboration}
          alt="Lomix Consultancy innovation space and structured journey mapping"
          fallbackTitle="Milestone Governance"
          className="rounded-xl border border-slate-200 shadow-md w-full h-72 sm:h-80"
          overlay={
            <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/95 via-[#111827]/80 to-transparent flex items-center p-6 sm:p-12">
              <div className="max-w-xl text-white space-y-3">
                <div className="text-xs font-medium tracking-wide text-[#D8B77A]">
                  Milestone Governance
                </div>
                <h3 className="text-2xl font-bold">
                  Why Review Gates Prevent Cost & Timeline Overruns
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  By segmenting engagements into clear gates, you never proceed to execution until research is validated, and never deploy until design and code have passed thorough review.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => onNavigate('contact')}
                    className="px-5 py-2.5 text-xs font-bold tracking-wide text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded transition-colors cursor-pointer"
                  >
                    Discuss Project Roadmap
                  </button>
                </div>
              </div>
            </div>
          }
        />
      </section>

    </div>
  );
};
