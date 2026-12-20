import React, { useState, useEffect } from 'react';
import { PageId, DivisionId, PortfolioItem, ServicePackage } from './types';
import { COMPANY_CONFIG } from './config/company';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { PackageDetailModal } from './components/PackageDetailModal';
import { BookingModal } from './components/BookingModal';
import { ConfigGuideModal } from './components/ConfigGuideModal';

import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PackagesPage } from './pages/PackagesPage';
import { ProcessPage } from './pages/ProcessPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { InsightsPage } from './pages/InsightsPage';
import { FaqPage } from './pages/FaqPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedDivisionId, setSelectedDivisionId] = useState<DivisionId | undefined>(undefined);
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<ServicePackage | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [configGuideOpen, setConfigGuideOpen] = useState(false);
  const [inquiryDivisionId, setInquiryDivisionId] = useState<string | undefined>(undefined);
  const [inquiryDivisions, setInquiryDivisions] = useState<string[] | undefined>(undefined);
  const [inquiryPackageNote, setInquiryPackageNote] = useState<string | undefined>(undefined);

  // Synchronize hash with current page
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      const validPages: PageId[] = [
        'home',
        'services',
        'packages',
        'process',
        'portfolio',
        'industries',
        'insights',
        'about',
        'contact',
        'faq',
        'privacy',
        'terms',
      ];
      if (validPages.includes(hash as PageId)) {
        setCurrentPage(hash as PageId);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId, divisionId?: DivisionId) => {
    setCurrentPage(page);
    if (divisionId) {
      setSelectedDivisionId(divisionId);
    }
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Update document title dynamically
  useEffect(() => {
    const titles: Record<PageId, string> = {
      home: `${COMPANY_CONFIG.brandMark} — ${COMPANY_CONFIG.tagline}`,
      services: `Five Integrated Business Solutions Divisions // ${COMPANY_CONFIG.brandMark}`,
      packages: `Engagement Packages & Milestones // ${COMPANY_CONFIG.brandMark}`,
      process: `Our 5-Stage Framework: Understand → Improve // ${COMPANY_CONFIG.brandMark}`,
      portfolio: `Portfolio & Demonstration Case Studies // ${COMPANY_CONFIG.brandMark}`,
      industries: `Industries We Serve // ${COMPANY_CONFIG.brandMark}`,
      insights: `Executive Briefings & Perspectives // ${COMPANY_CONFIG.brandMark}`,
      about: `About Lomix Consultancy // Integrated Partner`,
      contact: `Discuss Your Requirements // ${COMPANY_CONFIG.brandMark}`,
      faq: `FAQ & Operational Governance // ${COMPANY_CONFIG.brandMark}`,
      privacy: `Privacy & Confidentiality Policy // ${COMPANY_CONFIG.brandMark}`,
      terms: `Terms of Engagement // ${COMPANY_CONFIG.brandMark}`,
    };

    document.title = titles[currentPage] || `${COMPANY_CONFIG.brandMark} Consultancy`;
  }, [currentPage]);

  const handleSelectServiceForInquiry = (divisionId: string) => {
    setInquiryDivisionId(divisionId);
    setInquiryDivisions([divisionId]);
    setInquiryPackageNote(undefined);
    navigateTo('contact');
  };

  const handleRequestPackageQuote = (divisions: DivisionId[], packageName: string) => {
    setInquiryDivisionId(divisions[0]);
    setInquiryDivisions(divisions);
    setInquiryPackageNote(`Inquiry regarding the "${packageName}" engagement package. Please share scoping guidance and milestone schedule.`);
    navigateTo('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#111827] selection:bg-[#D8B77A]/30 selection:text-[#111827]">
      
      {/* Top Bar */}
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenBooking={() => setBookingModalOpen(true)}
      />

      {/* Main View */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onOpenBooking={() => setBookingModalOpen(true)}
            onSelectPortfolioItem={(item) => setSelectedProject(item)}
            onSelectPackage={(pkg) => setSelectedPackage(pkg)}
            onRequestPackageQuote={handleRequestPackageQuote}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={(p) => navigateTo(p)}
            onOpenBooking={() => setBookingModalOpen(true)}
            onSelectServiceForInquiry={handleSelectServiceForInquiry}
            initialDivisionId={selectedDivisionId}
          />
        )}

        {currentPage === 'packages' && (
          <PackagesPage
            onNavigate={navigateTo}
            onOpenBooking={() => setBookingModalOpen(true)}
            onSelectPackage={(pkg) => setSelectedPackage(pkg)}
            onRequestPackageQuote={handleRequestPackageQuote}
          />
        )}

        {currentPage === 'process' && (
          <ProcessPage
            onNavigate={(p) => navigateTo(p)}
            onOpenBooking={() => setBookingModalOpen(true)}
          />
        )}

        {currentPage === 'portfolio' && (
          <PortfolioPage
            onNavigate={(p) => navigateTo(p)}
            onOpenBooking={() => setBookingModalOpen(true)}
            onSelectProject={(project) => setSelectedProject(project)}
          />
        )}

        {currentPage === 'industries' && (
          <IndustriesPage
            onNavigate={(p) => navigateTo(p)}
            onOpenBooking={() => setBookingModalOpen(true)}
          />
        )}

        {currentPage === 'insights' && (
          <InsightsPage
            onNavigate={(p) => navigateTo(p)}
            onOpenBooking={() => setBookingModalOpen(true)}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={(p) => navigateTo(p)}
            onOpenBooking={() => setBookingModalOpen(true)}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={(p) => navigateTo(p)}
            onOpenBooking={() => setBookingModalOpen(true)}
            initialDivisionInterest={inquiryDivisionId}
            initialDivisions={inquiryDivisions}
            initialPackageNote={inquiryPackageNote}
          />
        )}

        {currentPage === 'faq' && (
          <FaqPage
            onNavigate={(p) => navigateTo(p)}
            onOpenBooking={() => setBookingModalOpen(true)}
          />
        )}

        {currentPage === 'privacy' && (
          <PrivacyPage onNavigate={(p) => navigateTo(p)} />
        )}

        {currentPage === 'terms' && (
          <TermsPage onNavigate={(p) => navigateTo(p)} />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenBooking={() => setBookingModalOpen(true)}
        onOpenConfigGuide={() => setConfigGuideOpen(true)}
      />

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectServiceForInquiry={handleSelectServiceForInquiry}
      />

      <PackageDetailModal
        pkg={selectedPackage}
        onClose={() => setSelectedPackage(null)}
        onRequestQuote={handleRequestPackageQuote}
        onOpenBooking={() => setBookingModalOpen(true)}
      />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        onOpenDirectForm={() => navigateTo('contact')}
      />

      <ConfigGuideModal
        isOpen={configGuideOpen}
        onClose={() => setConfigGuideOpen(false)}
      />

    </div>
  );
}
