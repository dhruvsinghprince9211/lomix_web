import React from 'react';
import { PageId } from '../types';
import { COMPANY_CONFIG } from '../config/company';
import { ShieldCheck, ArrowLeft, Lock, FileText, CheckCircle2 } from 'lucide-react';

interface PrivacyPageProps {
  onNavigate: (page: PageId) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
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
            GOVERNANCE & DATA PROTECTION
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Privacy & Confidentiality Policy
          </h1>
          <p className="text-xs font-mono-tech text-slate-400">
            Effective Date: October 2026 // Lomix Consultancy Corporate Standard
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Core Guarantee Card */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-xs flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#D8B77A]/15 text-[#D8B77A] flex items-center justify-center shrink-0 mt-0.5">
            <Lock className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-sm text-slate-600">
            <h2 className="text-base font-bold text-[#111827]">
              Commercial Confidentiality & Non-Disclosure Commitment
            </h2>
            <p>
              At {COMPANY_CONFIG.name}, we treat all client inquiries, research scopes, market intelligence data, code repositories, and operational blueprints with institutional confidentiality. Mutual Non-Disclosure Agreements (NDAs) are executed prior to reviewing proprietary assets or confidential business records.
            </p>
          </div>
        </div>

        <div className="space-y-8 text-sm text-slate-700 leading-relaxed bg-white p-8 sm:p-10 rounded-xl border border-slate-200 shadow-xs">
          
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#111827]">
              1. Information We Collect
            </h2>
            <p>
              We collect information strictly necessary to scope consulting engagements, respond to business inquiries, and execute contracted service deliverables:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
              <li><strong>Contact Information:</strong> Full name, professional email address, organization name, phone/WhatsApp number, and communication preferences.</li>
              <li><strong>Project Scoping Details:</strong> Service divisions requested, operational sector, budget range, target milestones, and brief project descriptions.</li>
              <li><strong>Technical Engagement Artifacts:</strong> Specifications, architectural requirements, and business assets provided during contract execution.</li>
              <li><strong>Security & Operational Logs:</strong> Masked access timestamps and request logs utilized exclusively for spam prevention and firewall defense.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#111827]">
              2. How We Use Collected Data
            </h2>
            <p>
              Your data is utilized solely for legitimate business engagements. We do not sell, rent, monetize, or disclose client information to third-party marketing networks or data brokers under any circumstances.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
              <li>Facilitating discovery sessions and technical feasibility assessments.</li>
              <li>Preparing accurate proposals, deliverables, and service level milestones.</li>
              <li>Fulfilling contracted agreements under Divisions A, B, C, D, and E.</li>
              <li>Meeting applicable legal, financial, and tax accounting obligations.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#111827]">
              3. Data Protection & Security Controls
            </h2>
            <p>
              We enforce strict administrative, physical, and technological security controls to safeguard data against unauthorized access, alteration, or disclosure. Communications through our web infrastructure are encrypted using Transport Layer Security (TLS 1.3). Access to client project directories is restricted on a strict need-to-know basis.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#111827]">
              4. Client Rights & Data Retention
            </h2>
            <p>
              Clients may request a complete copy of their stored inquiry data or request permanent deletion of scoping submissions by contacting our privacy compliance officer directly at <a href={`mailto:${COMPANY_CONFIG.contact.email}`} className="text-[#D8B77A] font-semibold hover:underline">{COMPANY_CONFIG.contact.email}</a>.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xl font-bold text-[#111827]">
              5. Contacting the Governance Office
            </h2>
            <p>
              For privacy, compliance, or NDA inquiries, please contact:
            </p>
            <div className="p-4 bg-slate-50 rounded border border-slate-200 text-xs font-mono-tech text-slate-700 space-y-1">
              <div><strong>Entity:</strong> {COMPANY_CONFIG.name}</div>
              <div><strong>Email:</strong> {COMPANY_CONFIG.contact.email}</div>
              <div><strong>Phone:</strong> {COMPANY_CONFIG.contact.phoneDisplay}</div>
              <div><strong>Location:</strong> {COMPANY_CONFIG.contact.address.city}, {COMPANY_CONFIG.contact.address.country}</div>
            </div>
          </section>

        </div>

      </div>

    </div>
  );
};
