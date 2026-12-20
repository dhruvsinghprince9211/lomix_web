import React, { useState } from 'react';
import { COMPANY_CONFIG } from '../config/company';
import { X, Check, Copy, Settings, Terminal, Shield, Globe, Mail } from 'lucide-react';

interface ConfigGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConfigGuideModal: React.FC<ConfigGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/80 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="config-guide-title"
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-xl border border-slate-200 shadow-2xl text-slate-800 overflow-y-auto">
        
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#111827] text-white border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#D8B77A] text-[#111827] flex items-center justify-center font-bold">
              <Settings className="w-4 h-4" />
            </div>
            <div>
              <h2 id="config-guide-title" className="text-base font-bold text-white">
                {COMPANY_CONFIG.brandMark} Consultancy: Central Configuration & Deployment Guide
              </h2>
              <p className="text-xs font-mono-tech text-slate-400">
                Single configuration file: <code className="text-[#D8B77A]">src/config/company.ts</code>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded transition-colors cursor-pointer"
            aria-label="Close configuration guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6 text-sm text-slate-600">
          
          {/* Section 1 */}
          <div className="space-y-3">
            <h3 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#111827] flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#D8B77A]" />
              <span>1. UPDATING BRAND & CONTACT DETAILS</span>
            </h3>
            <p className="text-xs leading-relaxed">
              All company details (name, tagline, phone, email, WhatsApp, address, social handles, and booking URL) reside in <code className="text-[#111827] font-semibold font-mono bg-slate-100 px-1 py-0.5 rounded">src/config/company.ts</code>. Modifying this single file instantly updates all header, footer, contact form, and meta references throughout the site.
            </p>

            <div className="relative bg-[#111827] text-slate-200 rounded-lg border border-slate-800 p-4 font-mono-tech text-xs overflow-x-auto">
              <pre>{`export const COMPANY_CONFIG = {
  name: 'LOMIX CONSULTANCY',
  brandMark: 'LOMIX',
  tagline: 'One Partner. Every Business Solution.',
  email: 'lomixindia@gmail.com',
  phone: '+91 88210 81963',
  whatsappNumber: '918821081963',
  domain: 'https://lomix-consultancy.ai.studio',
  bookingUrl: 'https://calendly.com/lomix-consultancy/briefing',
  ...
};`}</pre>
              <button
                onClick={() => copyToClipboard('src/config/company.ts', 'config-path')}
                className="absolute top-3 right-3 px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-[#D8B77A] text-[10px] font-mono-tech rounded flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === 'config-path' ? <Check className="w-3 h-3 text-[#D8B77A]" /> : <Copy className="w-3 h-3" />}
                <span>{copiedKey === 'config-path' ? 'COPIED' : 'COPY PATH'}</span>
              </button>
            </div>
          </div>

          {/* Section 2 */}
          <div className="space-y-3">
            <h3 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#111827] flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#D8B77A]" />
              <span>2. BACKEND API & SECURE INQUIRY DISPATCH</span>
            </h3>
            <p className="text-xs leading-relaxed">
              The project includes an operational backend route at <code className="text-[#111827] font-semibold font-mono bg-slate-100 px-1 py-0.5 rounded">POST /api/contact</code> in <code className="font-mono text-slate-800">server.ts</code>. It validates multiple service division selections, industry classifications, honeypot spam protection, logs masked IP telemetry, and returns a verified inquiry reference ID.
            </p>
            <p className="text-xs leading-relaxed">
              To route submissions to your production CRM, SendGrid, Postmark, or AWS SES, add your API keys to <code className="font-mono text-slate-800">.env</code> and add your webhook or transporter in <code className="font-mono text-slate-800">server.ts</code>. Secrets are protected server-side and never bundled to the client.
            </p>
          </div>

          {/* Section 3 */}
          <div className="space-y-3">
            <h3 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#111827] flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#D8B77A]" />
              <span>3. BUILD & DEPLOYMENT LIFECYCLE</span>
            </h3>
            <div className="bg-slate-900 rounded-lg border border-slate-800 p-4 font-mono-tech text-xs space-y-2 text-slate-300">
              <div className="text-slate-400"># Start local development server (Express backend + Vite frontend)</div>
              <div className="text-[#D8B77A] font-bold">npm run dev</div>
              <div className="pt-2 text-slate-400"># Compile production bundle</div>
              <div className="text-[#D8B77A] font-bold">npm run build</div>
              <div className="pt-2 text-slate-400"># Run full-stack production server</div>
              <div className="text-[#D8B77A] font-bold">node server.ts</div>
            </div>
          </div>

          {/* Integrity Note */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono-tech text-slate-600 flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#D8B77A] shrink-0" />
            <span>Integrity mandate enforced: Zero fabricated client logos, fake ratings, or simulated credentials.</span>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 text-xs font-bold uppercase tracking-wider text-[#111827] bg-[#D8B77A] hover:bg-[#C5A465] rounded cursor-pointer"
          >
            Dismiss
          </button>
        </div>

      </div>
    </div>
  );
};
