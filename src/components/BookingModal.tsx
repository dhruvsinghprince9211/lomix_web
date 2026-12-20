import React from 'react';
import { COMPANY_CONFIG, getWhatsAppLink } from '../config/company';
import { X, Calendar, MessageSquare, Mail, ExternalLink, ShieldCheck } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDirectForm: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  onOpenDirectForm,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/80 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative w-full max-w-xl bg-white rounded-xl border border-slate-200 shadow-2xl text-slate-800 overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#111827] text-white">
          <div className="flex items-center gap-2">
            <span className="font-bold text-base text-white">
              Schedule a Consultation // {COMPANY_CONFIG.brandMark}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded transition-colors cursor-pointer"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-sm text-slate-600 leading-relaxed">
            Connect directly with our practice directors. In this 30-minute structured briefing, we evaluate requirements across our five business solution divisions, technical feasibility, and preliminary milestone schedules.
          </p>

          <div className="space-y-3">
            {/* Direct Calendar */}
            <a
              href={COMPANY_CONFIG.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-lg transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-md bg-[#D8B77A]/15 text-[#D8B77A] flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#111827]">Direct Calendar Reservation</div>
                  <div className="text-xs text-slate-500 font-mono-tech">Instant 30-minute scoping session</div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#D8B77A] transition-colors" />
            </a>

            {/* Direct WhatsApp */}
            <a
              href={getWhatsAppLink('Hello Lomix Consultancy, I would like to schedule a business solutions briefing.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-lg transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#111827]">Direct WhatsApp Desk</div>
                  <div className="text-xs text-slate-500 font-mono-tech">Fast intake routing to active consulting directors</div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
            </a>

            {/* Direct Form */}
            <button
              onClick={() => {
                onClose();
                onOpenDirectForm();
              }}
              className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-lg transition-colors cursor-pointer text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-md bg-slate-200/80 text-slate-700 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#111827]">Comprehensive Project Inquiry Form</div>
                  <div className="text-xs text-slate-500 font-mono-tech">Select multiple divisions & specify budget / timeline</div>
                </div>
              </div>
            </button>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500 font-mono-tech">
            <ShieldCheck className="w-4 h-4 text-[#D8B77A] shrink-0" />
            <span>Mutual Non-Disclosure Agreement executed prior to confidential disclosures.</span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs font-mono-tech text-slate-500">
          <span>Phone: {COMPANY_CONFIG.contact.phoneDisplay}</span>
          <button
            onClick={onClose}
            className="text-slate-600 hover:text-slate-900 font-semibold cursor-pointer"
          >
            Dismiss
          </button>
        </div>

      </div>
    </div>
  );
};
