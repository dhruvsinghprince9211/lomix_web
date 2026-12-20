import React from 'react';
import { PageId, DivisionId } from '../types';
import { COMPANY_CONFIG, getWhatsAppLink, getFormattedAddress } from '../config/company';
import { Mail, Phone, MessageSquare, MapPin, Calendar, ExternalLink, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId, divisionId?: DivisionId) => void;
  onOpenBooking: () => void;
  onOpenConfigGuide: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenBooking,
  onOpenConfigGuide,
}) => {
  const currentYear = new Date().getFullYear();

  const handleNav = (page: PageId, divisionId?: DivisionId) => {
    onNavigate(page, divisionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111827] text-slate-300 border-t border-slate-800">
      
      {/* Upper Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Brand & Positioning Column (Col-span 4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[#D8B77A] flex items-center justify-center font-bold text-[#111827] text-base">
                L
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white">
                  {COMPANY_CONFIG.name}
                </span>
                <span className="text-[10px] font-mono-tech tracking-wider text-[#D8B77A] -mt-1 uppercase">
                  INTEGRATED BUSINESS SOLUTIONS
                </span>
              </div>
            </div>

            <p className="text-xs uppercase font-mono-tech tracking-wider text-[#D8B77A] font-semibold">
              &ldquo;{COMPANY_CONFIG.tagline}&rdquo;
            </p>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              An integrated business solutions partner providing digital, technological, analytical, and strategic services under one roof.
            </p>

            {/* Zero-Fabrication Integrity Banner */}
            <div className="p-3.5 bg-slate-900 rounded border border-slate-800 text-xs text-slate-400 space-y-1">
              <div className="flex items-center gap-2 text-slate-200 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#D8B77A]" />
                <span>Zero-Fabrication Integrity Mandate</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                We operate with absolute transparency: no invented customer logos, fake statistics, or bought industry badges. All portfolio exhibits are explicitly marked as production deliverables or demonstration prototypes.
              </p>
            </div>
          </div>

          {/* Navigation Mirrors (Col-span 2) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono-tech font-bold text-white uppercase tracking-wider">
              NAVIGATION
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-[#D8B77A] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-[#D8B77A] transition-colors cursor-pointer"
                >
                  About Lomix
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('packages')}
                  className="hover:text-[#D8B77A] transition-colors cursor-pointer"
                >
                  Engagement Packages
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('portfolio')}
                  className="hover:text-[#D8B77A] transition-colors cursor-pointer"
                >
                  Case Studies & Work
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('process')}
                  className="hover:text-[#D8B77A] transition-colors cursor-pointer"
                >
                  How We Work (5 Stages)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('industries')}
                  className="hover:text-[#D8B77A] transition-colors cursor-pointer"
                >
                  Industries We Serve
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('insights')}
                  className="hover:text-[#D8B77A] transition-colors cursor-pointer"
                >
                  Insights & Resources
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('faq')}
                  className="hover:text-[#D8B77A] transition-colors cursor-pointer"
                >
                  FAQ & Governance
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-[#D8B77A] transition-colors cursor-pointer"
                >
                  Project Inquiry
                </button>
              </li>
            </ul>
          </div>

          {/* Service Divisions (Col-span 3) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono-tech font-bold text-white uppercase tracking-wider">
              FIVE DIVISIONS
            </h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => handleNav('services', 'division-a')}
                  className="hover:text-[#D8B77A] transition-colors text-left cursor-pointer"
                >
                  <strong className="text-[#D8B77A] block font-mono-tech">Division A:</strong>
                  Digital & Creative Solutions
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('services', 'division-b')}
                  className="hover:text-[#D8B77A] transition-colors text-left cursor-pointer"
                >
                  <strong className="text-[#D8B77A] block font-mono-tech">Division B:</strong>
                  AI, Automation & Technology
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('services', 'division-c')}
                  className="hover:text-[#D8B77A] transition-colors text-left cursor-pointer"
                >
                  <strong className="text-[#D8B77A] block font-mono-tech">Division C:</strong>
                  Business Strategy & Growth
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('services', 'division-d')}
                  className="hover:text-[#D8B77A] transition-colors text-left cursor-pointer"
                >
                  <strong className="text-[#D8B77A] block font-mono-tech">Division D:</strong>
                  Market Research & Intelligence
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('services', 'division-e')}
                  className="hover:text-[#D8B77A] transition-colors text-left cursor-pointer"
                >
                  <strong className="text-[#D8B77A] block font-mono-tech">Division E:</strong>
                  R&D and Innovation
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Coordinates (Col-span 3) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono-tech font-bold text-white uppercase tracking-wider">
              DIRECT INTAKE
            </h3>
            <div className="space-y-3 text-xs font-mono-tech">
              <a
                href={`mailto:${COMPANY_CONFIG.contact.email}`}
                className="flex items-start gap-2 hover:text-[#D8B77A] transition-colors group"
              >
                <Mail className="w-4 h-4 text-[#D8B77A] shrink-0 mt-0.5" />
                <span className="break-all text-slate-200">{COMPANY_CONFIG.contact.email}</span>
              </a>

              <a
                href={`tel:${COMPANY_CONFIG.contact.phoneRaw}`}
                className="flex items-center gap-2 hover:text-[#D8B77A] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D8B77A] shrink-0" />
                <span className="text-slate-200">{COMPANY_CONFIG.contact.phoneDisplay}</span>
              </a>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>WhatsApp Direct Desk</span>
              </a>

              <button
                onClick={onOpenBooking}
                className="flex items-center gap-2 text-[#D8B77A] hover:underline cursor-pointer"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>Schedule 30-Min Discovery</span>
              </button>

              <div className="flex items-start gap-2 text-slate-400 text-xs pt-1">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span>{getFormattedAddress()}</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar: Copyright & Legal */}
      <div className="border-t border-slate-800/80 bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono-tech text-slate-400">
          <div className="flex items-center gap-2 flex-wrap">
            <span>&copy; {currentYear} {COMPANY_CONFIG.name}. All rights reserved.</span>
            <span>·</span>
            <span>{COMPANY_CONFIG.coreMessage}</span>
          </div>

          <div className="flex items-center gap-5 flex-wrap">
            <button
              onClick={() => handleNav('privacy')}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => handleNav('terms')}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              Terms of Engagement
            </button>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-200 transition-colors inline-flex items-center gap-1"
            >
              <span>Sitemap</span>
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </a>
            <a
              href="/robots.txt"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-200 transition-colors inline-flex items-center gap-1"
            >
              <span>robots.txt</span>
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </a>
            <button
              onClick={onOpenConfigGuide}
              className="text-[#D8B77A] hover:underline cursor-pointer font-medium"
            >
              Configuration Guide
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
};
