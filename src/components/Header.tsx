import React, { useState, useEffect } from 'react';
import { PageId, DivisionId } from '../types';
import { COMPANY_CONFIG } from '../config/company';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, divisionId?: DivisionId) => void;
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks: { id: PageId; label: string; hasDropdown?: boolean }[] = [
    { id: 'services', label: 'Services', hasDropdown: true },
    { id: 'packages', label: 'Packages' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'process', label: 'Process' },
    { id: 'about', label: 'About' },
  ];

  const divisionsList = [
    { id: 'division-a' as DivisionId, code: 'Division A', name: 'Digital & Creative Solutions' },
    { id: 'division-b' as DivisionId, code: 'Division B', name: 'AI, Automation & Technology' },
    { id: 'division-c' as DivisionId, code: 'Division C', name: 'Business Strategy & Growth' },
    { id: 'division-d' as DivisionId, code: 'Division D', name: 'Market Research & Intelligence' },
    { id: 'division-e' as DivisionId, code: 'Division E', name: 'Research, Development & Innovation' },
  ];

  const handleNavClick = (page: PageId, divisionId?: DivisionId) => {
    onNavigate(page, divisionId);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs'
          : 'bg-white border-b border-slate-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16 sm:h-[72px]">
          
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            onClick={() => handleNavClick('home')}
            className="text-xl font-extrabold tracking-tight text-[#111827] hover:text-amber-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Lomix Consultancy Home"
          >
            {COMPANY_CONFIG.brandMark}
          </button>

          {/* Zone 2: Clean Single-Line Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {navLinks.map((item) => {
              const isActive = currentPage === item.id;

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      onClick={() => handleNavClick('services')}
                      className={`inline-flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive ? 'text-[#111827] font-semibold' : 'text-slate-600 hover:text-[#111827]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                    </button>

                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 w-80 bg-white border border-slate-200 shadow-xl p-2 rounded-xl space-y-0.5">
                        <div className="px-3 py-2 text-[11px] font-semibold text-slate-500 border-b border-slate-100">
                          Five Integrated Divisions
                        </div>
                        {divisionsList.map((div) => (
                          <button
                            key={div.id}
                            onClick={() => handleNavClick('services', div.id)}
                            className="w-full text-left px-3 py-2.5 text-xs rounded-lg hover:bg-slate-50 transition-colors flex items-center justify-between group/item cursor-pointer"
                          >
                            <div>
                              <div className="text-[11px] font-semibold text-amber-800">{div.code}</div>
                              <div className="text-[#111827] font-medium">{div.name}</div>
                            </div>
                            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover/item:text-[#111827] transition-colors" />
                          </button>
                        ))}
                        <div className="pt-1.5 mt-1 border-t border-slate-100">
                          <button
                            onClick={() => handleNavClick('services')}
                            className="w-full text-center py-2 text-xs font-semibold text-[#111827] hover:text-amber-800 hover:bg-slate-50 rounded-lg cursor-pointer"
                          >
                            Browse All Services →
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#111827] font-semibold'
                      : 'text-slate-600 hover:text-[#111827]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-[#D8B77A] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="hidden lg:flex items-center shrink-0">
            <button
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-[#111827] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D8B77A]" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-[#111827] hover:bg-slate-100 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B77A]"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-lg"
          id="mobile-menu"
        >
          <div className="space-y-1">
            {[
              { id: 'home' as PageId, label: 'Home' },
              { id: 'services' as PageId, label: 'Services & Divisions' },
              { id: 'packages' as PageId, label: 'Packages' },
              { id: 'portfolio' as PageId, label: 'Portfolio & Case Studies' },
              { id: 'process' as PageId, label: 'How We Work' },
              { id: 'industries' as PageId, label: 'Industries' },
              { id: 'insights' as PageId, label: 'Insights' },
              { id: 'about' as PageId, label: 'About Lomix' },
              { id: 'faq' as PageId, label: 'FAQ' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-lg ${
                  currentPage === item.id
                    ? 'text-[#111827] bg-slate-100 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold text-white bg-[#111827] hover:bg-slate-800 rounded-lg"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight className="w-4 h-4 text-[#D8B77A]" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
