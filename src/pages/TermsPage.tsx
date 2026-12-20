import React from 'react';
import { PageId } from '../types';
import { COMPANY_CONFIG } from '../config/company';
import { FileText, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface TermsPageProps {
  onNavigate: (page: PageId) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 sm:space-y-24 pb-24 text-[#111827] bg-[#F8F9FB]">
      
      {/* Editorial Header */}
      <section className="bg-[#111827] text-white py-16 sm:py-20 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div>
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider text-slate-400 hover:text-[#D8B77A] cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </button>
          </div>
          <div className="text-xs font-mono-tech uppercase tracking-wider text-[#D8B77A] font-bold">
            MASTER SERVICES AGREEMENT FRAMEWORK
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Terms of Engagement & Service Governance
          </h1>
          <p className="text-xs font-mono-tech text-slate-400">
            Governing Master Services & Milestone Deliveries with {COMPANY_CONFIG.name}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* IP Transfer Guarantee Banner */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-xs flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#D8B77A]/15 text-[#D8B77A] flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-sm text-slate-600">
            <h2 className="text-base font-bold text-[#111827]">
              Complete Intellectual Property Ownership Transfer
            </h2>
            <p>
              Upon final milestone settlement, 100% of custom client deliverables—including production code, brand asset source files, research datasets, proprietary workflows, and strategy documentation—are assigned exclusively to the client without recurring royalty claims.
            </p>
          </div>
        </div>

        <div className="space-y-8 text-sm text-slate-700 leading-relaxed bg-white p-8 sm:p-10 rounded-xl border border-slate-200 shadow-xs">
          
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#111827]">
              1. Statements of Work & Five-Stage Process
            </h2>
            <p>
              All professional engagements across our five divisions (A: Digital & Creative, B: AI & Technology, C: Business Strategy, D: Market Research, E: R&D) are executed under a written Statement of Work (SOW). Each SOW specifies discrete deliverables, review gates, and milestones adhering to our structured five-stage framework:
            </p>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-xs font-mono-tech text-slate-800 space-y-1">
              <span className="font-bold text-[#111827]">STAGE FRAMEWORK:</span> 01 Understand → 02 Analyze → 03 Plan → 04 Execute → 05 Improve.
            </div>
            <p className="text-xs text-slate-500">
              * Note: The exact activities and timeline are calibrated to each project&apos;s scope and technical requirements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#111827]">
              2. Milestone Gates & Approval Protocols
            </h2>
            <p>
              To maintain accountability and prevent scope creep, projects proceed through explicit milestone review gates:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
              <li>Clients receive review builds, drafts, and analytical briefings with formal comment windows.</li>
              <li>Each phase requires formal sign-off before proceeding to subsequent technical implementation stages.</li>
              <li>Standard contracts include designated revision rounds specified clearly within the initial proposal.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#111827]">
              3. Independent Contractor & Capability Boundaries
            </h2>
            <p>
              Lomix operates as an independent consulting partner. While our advisory and analytical services provide strategic direction and business insights, Lomix does not provide legal opinions, certified public accounting, or laboratory-certified scientific/medical claims. Clients maintain final operational responsibility for their commercial decisions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#111827]">
              4. Payment Terms & Milestone Invoicing
            </h2>
            <p>
              Invoicing is structured strictly against predetermined milestones (typically initial scoping deposit, mid-project prototype/validation milestone, and final delivery/transfer milestone). Work begins following confirmed execution of the agreement and initial milestone clearance.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#111827]">
              5. Warranties & Post-Launch Support
            </h2>
            <p>
              Digital engineering deliverables include a 30-day post-launch warranty period covering bug fixes and technical rectifications against original specifications. Extended SLAs and continuous optimization support are available under dedicated advisory agreements.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xl font-bold text-[#111827]">
              6. Governing Law & Dispute Resolution
            </h2>
            <p>
              These terms are governed by the commercial laws of the jurisdiction specified in the applicable Statement of Work. Any dispute arising under an engagement shall first be submitted to good-faith executive escalation before formal arbitration.
            </p>
          </section>

        </div>

      </div>

    </div>
  );
};
