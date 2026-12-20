export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'packages'
  | 'portfolio'
  | 'process'
  | 'industries'
  | 'insights'
  | 'contact'
  | 'faq'
  | 'privacy'
  | 'terms';

export type DivisionId =
  | 'division-a'
  | 'division-b'
  | 'division-c'
  | 'division-d'
  | 'division-e';

export interface ServiceDivision {
  id: DivisionId;
  code: string; // e.g. "DIVISION A"
  title: string;
  tagline: string;
  shortDesc: string;
  fullOverview: string;
  servicesIncluded: string[];
  problemsAddressed: string[];
  typicalDeliverables: string[];
  suitableClients: string[];
  projectProcess: string[];
  portfolioCategoryMatch: string;
  iconName: string;
  image?: string;
  imageAlt?: string;
}

export interface ServicePackage {
  id: string;
  code: string; // e.g. "01"
  name: string;
  category: 'digital-brand' | 'ai-automation' | 'strategy-rd';
  categoryLabel: string;
  subtitle: string;
  bestFor: string;
  divisionsIncluded: DivisionId[];
  divisionLabels: string[];
  timelineEstimate: string;
  pricingModel: string;
  summary: string;
  inclusions: string[];
  deliverables: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  divisionId: DivisionId;
  divisionTitle: string;
  categoryLabel: string;
  isDemo: boolean;
  demoDisclaimer: string;
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  outcomeEvidence?: string;
  toolsUsed: string[];
  previewImage?: string;
  interactivePreviewAvailable?: boolean;
}

export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  typicalEngagements: string[];
  commonChallenges: string[];
  iconName: string;
  image?: string;
  imageAlt?: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  keyTakeaways: string[];
  authorRole: string;
  image?: string;
  imageAlt?: string;
}

export interface ProcessStage {
  step: number;
  stageNumberFormatted: string; // e.g. "01"
  title: string;
  summary: string;
  activities: string[];
  deliverables: string[];
  clientParticipation: string;
}

export interface FaqItem {
  category: 'Partnership & Engagement' | 'Service Capabilities' | 'Pricing & Terms' | 'Process & Governance';
  question: string;
  answer: string;
}

export interface ContactFormData {
  fullName: string;
  companyName: string;
  workEmail: string;
  phone?: string;
  industry: string;
  serviceDivisions: string[]; // multi-select
  budgetBracket?: string;
  timeline?: string;
  projectDescription: string;
  preferredContactMethod: 'email' | 'phone' | 'whatsapp' | 'video-call';
  consentAgreed: boolean;
  botHoneypot?: string;
}

export interface ContactFormErrors {
  fullName?: string;
  workEmail?: string;
  phone?: string;
  industry?: string;
  serviceDivisions?: string;
  projectDescription?: string;
  consentAgreed?: string;
}

export interface ContactSubmissionResult {
  success: boolean;
  referenceId?: string;
  message: string;
  timestamp?: string;
  payload?: Partial<ContactFormData>;
}
