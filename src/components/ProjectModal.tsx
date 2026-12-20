import React from 'react';
import { PortfolioItem } from '../types';
import { MediaFrame } from './MediaFrame';
import { X, CheckCircle2, ShieldAlert, Wrench, ArrowUpRight, Layers } from 'lucide-react';

interface ProjectModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
  onSelectServiceForInquiry: (divisionId: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectServiceForInquiry,
}) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/80 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-xl border border-slate-200 shadow-2xl overflow-y-auto text-slate-800">
        
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#111827] text-white border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-slate-400">
              <span className="text-[#D8B77A] font-semibold">{project.divisionTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{project.categoryLabel}</span>
              {project.isDemo && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-[#D8B77A]/20 text-[#D8B77A] font-bold">
                    DEMONSTRATION CASE STUDY
                  </span>
                </>
              )}
            </div>
            <h2 id="modal-project-title" className="text-xl sm:text-2xl font-bold text-white mt-1">
              {project.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors cursor-pointer"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Image if available */}
        {project.previewImage && (
          <div className="border-b border-slate-200">
            <MediaFrame
              src={project.previewImage}
              alt={`${project.title} showcase`}
              fallbackTitle={project.title}
              className="aspect-[16/9] max-h-80 w-full"
            />
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Honest Demo Disclaimer */}
          {project.isDemo && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono-tech text-slate-600 flex items-start gap-3">
              <ShieldAlert className="w-4 h-4 text-[#D8B77A] shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900">HONESTY & INTEGRITY STANDARD: </strong>
                {project.demoDisclaimer}
              </div>
            </div>
          )}

          {/* Project Summary */}
          <div>
            <h3 className="text-xs font-mono-tech uppercase tracking-wider text-[#D8B77A] font-bold mb-2">
              EXECUTIVE BRIEF & CONTEXT
            </h3>
            <p className="text-base text-slate-700 leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Challenge and Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5 bg-slate-50 rounded-lg border border-slate-200">
            <div className="space-y-2">
              <h4 className="text-xs font-mono-tech uppercase tracking-wider text-slate-500 font-bold">
                THE CORE CHALLENGE
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-xs font-mono-tech uppercase tracking-wider text-[#111827] font-bold">
                ENGINEERING & STRATEGY ARCHITECTURE
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                {project.approach}
              </p>
            </div>
          </div>

          {/* Deliverables */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono-tech uppercase tracking-wider text-slate-900 font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#D8B77A]" />
              <span>DELIVERABLES PACKAGE</span>
            </h3>
            <ul className="space-y-2">
              {project.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D8B77A] shrink-0 mt-1.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tooling */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono-tech uppercase tracking-wider text-slate-900 font-bold flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#D8B77A]" />
              <span>TECHNOLOGIES & TOOLS DEPLOYED</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.toolsUsed.map((tool, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 text-xs font-mono-tech text-slate-800 bg-slate-100 rounded border border-slate-200"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Actions */}
        <div className="sticky bottom-0 flex items-center justify-between gap-4 px-6 py-4 bg-slate-50 border-t border-slate-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 border border-slate-300 rounded hover:bg-slate-100 cursor-pointer"
          >
            Close
          </button>

          <button
            onClick={() => {
              onClose();
              onSelectServiceForInquiry(project.divisionId);
            }}
            className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded cursor-pointer flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <span>Inquire About Similar Scope</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
