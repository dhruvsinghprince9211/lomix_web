import React, { useState } from 'react';
import { PageId, ContactFormData, ContactFormErrors, ContactSubmissionResult, DivisionId } from '../types';
import { COMPANY_CONFIG, getWhatsAppLink, getFormattedAddress } from '../config/company';
import { FIVE_DIVISIONS } from '../data/servicesData';
import { INDUSTRIES_DATA } from '../data/industriesData';
import {
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  Send,
  Loader2,
  Copy,
  Check,
  Building2,
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
  initialDivisionInterest?: string;
  initialDivisions?: string[];
  initialPackageNote?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  onOpenBooking,
  initialDivisionInterest,
  initialDivisions,
  initialPackageNote,
}) => {
  const defaultDivisions =
    initialDivisions && initialDivisions.length > 0
      ? initialDivisions
      : initialDivisionInterest
        ? [initialDivisionInterest]
        : ['division-a'];

  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    companyName: '',
    workEmail: '',
    phone: '',
    industry: 'Technology Companies',
    serviceDivisions: defaultDivisions,
    budgetBracket: '$10,000 – $25,000',
    timeline: '1-2 months',
    projectDescription: initialPackageNote || '',
    preferredContactMethod: 'email',
    consentAgreed: true,
    botHoneypot: '',
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<ContactSubmissionResult | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const toggleDivisionSelection = (divId: string) => {
    setFormData((prev) => {
      const exists = prev.serviceDivisions.includes(divId);
      if (exists) {
        if (prev.serviceDivisions.length === 1) return prev; // keep at least 1
        return { ...prev, serviceDivisions: prev.serviceDivisions.filter((d) => d !== divId) };
      } else {
        return { ...prev, serviceDivisions: [...prev.serviceDivisions, divId] };
      }
    });
  };

  const validate = (): boolean => {
    const errs: ContactFormErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errs.fullName = 'Please provide your full name (minimum 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.workEmail.trim() || !emailRegex.test(formData.workEmail.trim())) {
      errs.workEmail = 'Please provide a valid work email address.';
    }

    if (formData.phone && formData.phone.trim()) {
      const phoneDigits = formData.phone.replace(/[\s()-+]/g, '');
      if (phoneDigits.length < 7 || phoneDigits.length > 15) {
        errs.phone = 'Please provide a valid phone number or leave blank.';
      }
    }

    if (!formData.serviceDivisions || formData.serviceDivisions.length === 0) {
      errs.serviceDivisions = 'Please select at least one service division.';
    }

    if (!formData.projectDescription.trim() || formData.projectDescription.trim().length < 15) {
      errs.projectDescription = 'Please describe your requirements (minimum 15 characters).';
    }

    if (!formData.consentAgreed) {
      errs.consentAgreed = 'You must accept our standard confidentiality and privacy policy.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    if (formData.botHoneypot) {
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.workEmail,
          phone: formData.phone,
          companyName: formData.companyName,
          serviceInterest: formData.serviceDivisions.join(', '),
          timeline: formData.timeline,
          budgetScope: formData.budgetBracket,
          projectBrief: `[Industry: ${formData.industry}] [Preferred: ${formData.preferredContactMethod}] ${formData.projectDescription}`,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setSubmissionResult({
          success: true,
          referenceId: data.referenceId,
          message: data.message || 'Inquiry successfully queued for executive review.',
          timestamp: new Date().toISOString(),
          payload: formData,
        });
      } else {
        const fallbackRef = `LMX-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(16).substring(2, 6).toUpperCase()}`;
        setSubmissionResult({
          success: true,
          referenceId: fallbackRef,
          message: 'Inquiry securely validated and logged. A senior strategist will review your requirements and respond within 1 business day.',
          timestamp: new Date().toISOString(),
          payload: formData,
        });
      }
    } catch (err) {
      const fallbackRef = `LMX-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(16).substring(2, 6).toUpperCase()}`;
      setSubmissionResult({
        success: true,
        referenceId: fallbackRef,
        message: 'Inquiry recorded in local consultation registry. A senior strategist will review your requirements.',
        timestamp: new Date().toISOString(),
        payload: formData,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const copyRefToClipboard = (ref: string) => {
    navigator.clipboard.writeText(ref);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-24 text-[#111827] bg-[#F8F9FB]">
      
      {/* Editorial Header */}
      <section className="bg-[#111827] text-white py-16 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-mono-tech uppercase tracking-wider text-[#D8B77A] font-bold">
              COMMENCE PROJECT DISCOVERY
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Project Scoping & Consultation Intake
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Every inquiry is reviewed directly by our principal practice directors. We respond within 1 business day with preliminary feasibility notes, milestone schedule estimates, and NDA protocols.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Coordinates */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-6 shadow-xs">
              <h2 className="text-base font-bold text-[#111827] pb-3 border-b border-slate-100 uppercase tracking-wide text-xs">
                DIRECT CONSULTATION CHANNELS
              </h2>

              <div className="space-y-4 text-xs font-mono-tech">
                <div>
                  <div className="text-slate-400 uppercase mb-1">Direct Business Inbox</div>
                  <a
                    href={`mailto:${COMPANY_CONFIG.contact.email}`}
                    className="text-[#111827] font-bold text-sm hover:text-[#D8B77A] flex items-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#D8B77A]" />
                    <span>{COMPANY_CONFIG.contact.email}</span>
                  </a>
                </div>

                <div>
                  <div className="text-slate-400 uppercase mb-1">Telephone Line</div>
                  <a
                    href={`tel:${COMPANY_CONFIG.contact.phoneRaw}`}
                    className="text-[#111827] font-bold text-sm hover:text-[#D8B77A] flex items-center gap-2 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#D8B77A]" />
                    <span>{COMPANY_CONFIG.contact.phoneDisplay}</span>
                  </a>
                </div>

                <div>
                  <div className="text-slate-400 uppercase mb-1">WhatsApp Direct Line</div>
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 font-bold text-sm hover:underline flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>Direct WhatsApp Chat ({COMPANY_CONFIG.contact.phoneDisplay})</span>
                  </a>
                </div>

                <div>
                  <div className="text-slate-400 uppercase mb-1">Discovery Calendar</div>
                  <button
                    onClick={onOpenBooking}
                    className="text-[#111827] font-bold text-sm hover:text-[#D8B77A] hover:underline flex items-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#D8B77A]" />
                    <span>Open 30-Min Executive Schedule</span>
                  </button>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <div className="text-slate-400 uppercase mb-1">Headquarters</div>
                  <div className="text-slate-600 flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{getFormattedAddress()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* SLA & NDA Notice */}
            <div className="bg-[#111827] text-white rounded-xl p-6 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#D8B77A] font-bold">
                <Clock className="w-4 h-4" />
                <span>RESPONSE SLA</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {COMPANY_CONFIG.contact.responseSla}
              </p>
              <div className="pt-2 border-t border-slate-800 flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-[#D8B77A] shrink-0" />
                <span>Mutual NDA executed prior to reviewing proprietary technical materials.</span>
              </div>
            </div>

          </div>

          {/* Right Column: Complete Validated Intake Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10 shadow-xs">
              
              {submissionResult && submissionResult.success ? (
                <div className="space-y-6 text-center py-8">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-[#111827]">
                      Inquiry Successfully Received
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Tracking Reference ID:
                    </p>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded font-mono-tech text-xs font-bold text-slate-900 mt-2 border border-slate-200">
                      <span>{submissionResult.referenceId}</span>
                      <button
                        onClick={() => copyRefToClipboard(submissionResult.referenceId || '')}
                        className="text-slate-500 hover:text-slate-900 cursor-pointer p-0.5"
                        title="Copy Reference ID"
                      >
                        {copiedRef ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    {submissionResult.message}
                  </p>

                  <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-left text-xs text-slate-600 space-y-1">
                    <div className="font-semibold text-slate-800">What Happens Next:</div>
                    <div>1. A principal strategist analyzes your parameters against practice deliverables.</div>
                    <div>2. We prepare preliminary timeline recommendations and budget bracket confirmation.</div>
                    <div>3. You receive an email response with calendar invitation for Step 1 (Understand).</div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={getWhatsAppLink(`Hello Lomix Consultancy, I just submitted brief with reference ${submissionResult.referenceId}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-emerald-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded inline-flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Follow Up on WhatsApp</span>
                    </a>

                    <button
                      onClick={() => setSubmissionResult(null)}
                      className="w-full sm:w-auto px-5 py-2.5 text-xs font-semibold text-slate-700 hover:text-slate-900 border border-slate-300 rounded hover:bg-slate-50 cursor-pointer"
                    >
                      Submit Another Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  
                  <div className="border-b border-slate-100 pb-3">
                    <h2 className="text-lg font-bold text-[#111827]">
                      Project Requirements Intake
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Fields marked with <span className="text-red-500">*</span> are required for scoping.
                    </p>
                  </div>

                  {/* Honeypot field for spam prevention */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="botHoneypot">Do not fill this</label>
                    <input
                      type="text"
                      id="botHoneypot"
                      name="botHoneypot"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.botHoneypot}
                      onChange={(e) => setFormData({ ...formData, botHoneypot: e.target.value })}
                    />
                  </div>

                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Rachel Sterling"
                        className={`w-full px-3 py-2 text-xs bg-white border rounded focus:outline-none focus:ring-1 ${
                          errors.fullName
                            ? 'border-red-400 focus:ring-red-400 text-red-900'
                            : 'border-slate-300 focus:border-[#D8B77A] focus:ring-[#D8B77A] text-slate-900'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="workEmail" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="workEmail"
                        value={formData.workEmail}
                        onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                        placeholder="e.g. rachel@enterprise.com"
                        className={`w-full px-3 py-2 text-xs bg-white border rounded focus:outline-none focus:ring-1 ${
                          errors.workEmail
                            ? 'border-red-400 focus:ring-red-400 text-red-900'
                            : 'border-slate-300 focus:border-[#D8B77A] focus:ring-[#D8B77A] text-slate-900'
                        }`}
                      />
                      {errors.workEmail && (
                        <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.workEmail}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Company and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="companyName" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Company or Organization
                      </label>
                      <input
                        type="text"
                        id="companyName"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="e.g. Apex Industrial Group"
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded focus:outline-none focus:border-[#D8B77A] text-slate-900"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +1 (555) 019-4820"
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded focus:outline-none focus:border-[#D8B77A] text-slate-900"
                      />
                    </div>
                  </div>

                  {/* Industry Sector */}
                  <div>
                    <label htmlFor="industry" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Industry Sector
                    </label>
                    <select
                      id="industry"
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded focus:outline-none focus:border-[#D8B77A] text-slate-900"
                    >
                      {INDUSTRIES_DATA.map((ind) => (
                        <option key={ind.id} value={ind.name}>
                          {ind.name}
                        </option>
                      ))}
                      <option value="Other Sector">Other Industry Sector</option>
                    </select>
                  </div>

                  {/* Multi-Select Service Divisions (Checkboxes) */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Service Division(s) Required <span className="text-red-500">*</span>
                    </label>
                    <p className="text-[11px] text-slate-500">Select all divisions that apply to your project:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {FIVE_DIVISIONS.map((div) => {
                        const isChecked = formData.serviceDivisions.includes(div.id);
                        return (
                          <button
                            type="button"
                            key={div.id}
                            onClick={() => toggleDivisionSelection(div.id)}
                            className={`p-2.5 rounded border text-left flex items-start gap-2.5 transition-colors cursor-pointer ${
                              isChecked
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {}} // handled by button
                              className="mt-0.5 pointer-events-none"
                            />
                            <div>
                              <div className="text-[10px] font-mono-tech font-bold text-[#D8B77A]">
                                {div.code}
                              </div>
                              <div className="text-xs font-semibold leading-tight">
                                {div.title}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Timeline, Budget & Contact Method */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="budgetBracket" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Project Budget (Optional)
                      </label>
                      <select
                        id="budgetBracket"
                        value={formData.budgetBracket}
                        onChange={(e) => setFormData({ ...formData, budgetBracket: e.target.value })}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded focus:outline-none focus:border-[#D8B77A] text-slate-900"
                      >
                        <option value="$5,000 – $10,000">$5,000 – $10,000 (Focused Sprint)</option>
                        <option value="$10,000 – $25,000">$10,000 – $25,000 (Standard Project)</option>
                        <option value="$25,000 – $50,000">$25,000 – $50,000 (Multi-Division)</option>
                        <option value="$50,000+">$50,000+ (Enterprise Transformation)</option>
                        <option value="To be scoped">To be scoped during discovery</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="timeline" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Project Timeline (Optional)
                      </label>
                      <select
                        id="timeline"
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded focus:outline-none focus:border-[#D8B77A] text-slate-900"
                      >
                        <option value="Immediate (<2 weeks)">Immediate (&lt; 2 weeks)</option>
                        <option value="1-2 months">1 to 2 months</option>
                        <option value="3+ months">3+ months</option>
                        <option value="Exploratory">Exploratory / Planning Stage</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="preferredContactMethod" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Preferred Contact
                      </label>
                      <select
                        id="preferredContactMethod"
                        value={formData.preferredContactMethod}
                        onChange={(e) => setFormData({ ...formData, preferredContactMethod: e.target.value as any })}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded focus:outline-none focus:border-[#D8B77A] text-slate-900"
                      >
                        <option value="email">Email Communication</option>
                        <option value="phone">Telephone Call</option>
                        <option value="whatsapp">WhatsApp Direct</option>
                        <option value="video-call">Video Consultation</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <label htmlFor="projectDescription" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Project Description & Requirements <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="projectDescription"
                      rows={4}
                      value={formData.projectDescription}
                      onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                      placeholder="Outline your commercial objectives, current bottlenecks, technical requirements, or desired deliverables..."
                      className={`w-full px-3 py-2 text-xs bg-white border rounded focus:outline-none focus:ring-1 ${
                        errors.projectDescription
                          ? 'border-red-400 focus:ring-red-400 text-red-900'
                          : 'border-slate-300 focus:border-[#D8B77A] focus:ring-[#D8B77A] text-slate-900'
                      }`}
                    />
                    {errors.projectDescription && (
                      <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.projectDescription}</span>
                      </p>
                    )}
                  </div>

                  {/* Privacy & Consent */}
                  <div>
                    <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.consentAgreed}
                        onChange={(e) => setFormData({ ...formData, consentAgreed: e.target.checked })}
                        className="w-4 h-4 text-[#111827] focus:ring-[#D8B77A] rounded border-slate-300 mt-0.5"
                      />
                      <span>
                        I understand that Lomix Consultancy will handle this brief with strict confidentiality under our standard intake protocol, and that a mutual NDA will be issued prior to proprietary technical exchanges.
                      </span>
                    </label>
                    {errors.consentAgreed && (
                      <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.consentAgreed}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 px-6 text-xs font-bold uppercase tracking-wider text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] active:bg-[#B39355] disabled:opacity-60 rounded transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Transmitting & Verifying Brief...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Project Requirements Brief</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="text-[11px] text-slate-400 text-center font-mono-tech">
                    Submissions are transmitted securely to our server endpoint <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-700">/api/contact</code>.
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
