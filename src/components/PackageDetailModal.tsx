import React, { useEffect } from 'react';
import { ServicePackage, DivisionId } from '../types';
import { MediaFrame } from './MediaFrame';
import { X, CheckCircle2, Clock, ShieldCheck, ArrowRight, Calendar } from 'lucide-react';

interface PackageDetailModalProps {
  pkg: ServicePackage | null;
  onClose: () => void;
  onRequestQuote: (divisions: DivisionId[], packageName: string) => void;
  onOpenBooking: () => void;
}

export const PackageDetailModal: React.FC<PackageDetailModalProps> = ({
  pkg,
  onClose,
  onRequestQuote,
  onOpenBooking,
}) => {
  useEffect(() => {
    if (!pkg) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [pkg, onClose]);

  if (!pkg) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="package-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-xl border border-slate-200 shadow-2xl overflow-y-auto text-[#111827]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image Banner */}
        <div className="relative border-b border-slate-200">
          <MediaFrame
            src={pkg.image}
            alt={pkg.imageAlt}
            fallbackTitle={pkg.name}
            className="aspect-[21/9] max-h-64 w-full"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-[#111827] shadow-md flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Close package details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
              <span className="font-semibold text-[#111827]">{pkg.code}. {pkg.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{pkg.divisionLabels.join(' & ')}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-amber-800">{pkg.pricingModel}</span>
            </div>

            <h2 id="package-modal-title" className="text-2xl sm:text-3xl font-extrabold text-[#111827] text-balance">
              {pkg.name}
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed">
              {pkg.summary}
            </p>
          </div>

          {/* Quick Facts Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-100 text-xs">
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-[#111827]">Typical Timeline</div>
                <div className="text-slate-600 tabular-nums">{pkg.timelineEstimate}</div>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-[#111827]">Delivery Assurance</div>
                <div className="text-slate-600">NDA protected · Milestone gates · 100% IP transfer</div>
              </div>
            </div>
          </div>

          {/* Inclusions & Deliverables */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#111827]">What is included</h3>
              <ul className="space-y-2">
                {pkg.inclusions.map((inc, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#111827]">Final deliverables</h3>
              <ul className="space-y-2">
                {pkg.deliverables.map((del, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-slate-100 text-xs text-slate-600">
                <span className="font-semibold text-[#111827]">Best suited for: </span>
                {pkg.bestFor}
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="sticky bottom-0 px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#111827] bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Schedule Free Call</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestQuote(pkg.divisionsIncluded, pkg.name);
            }}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-bold text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Request Quote for This Package</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
