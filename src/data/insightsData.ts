import { InsightArticle } from '../types';
import { IMAGES } from '../config/assets';

export const INSIGHTS_DATA: InsightArticle[] = [
  {
    id: 'unifying-creative-technical-execution',
    title: 'The Hidden Cost of Agency Handoffs: Why Fragmented Vendors Stifle Growth',
    category: 'Business Strategy',
    readTime: '5 min read',
    date: 'October 2026',
    summary: 'When branding agencies, outsourced developers, and marketing consultants work in silos, miscommunications and scope creep are inevitable. Here is how unifying creative and technical execution under one partner de-risks delivery.',
    keyTakeaways: [
      'Handoff friction between designers and programmers causes up to 40% of project timeline delays.',
      'Integrating design tokens directly into production TypeScript ensures brand fidelity in real browsers.',
      'Single-source milestone accountability prevents finger-pointing when operational bugs arise.',
    ],
    authorRole: 'Lomix Practice Directors',
    image: IMAGES.processCollaboration,
    imageAlt: 'Cross-functional team collaborating across design, technology, and strategy',
  },
  {
    id: 'pragmatic-ai-automation-playbook',
    title: 'Pragmatic AI vs. Speculative Hype: Where Businesses Actually Recover Hours',
    category: 'Technology & Automation',
    readTime: '6 min read',
    date: 'October 2026',
    summary: 'Cutting through the buzzwords to identify where deterministic API workflows, automated document extraction, and customer inquiry triage produce immediate ROI without high engineering overhead.',
    keyTakeaways: [
      'Document parsing (invoices, RFP bids, customer briefs) delivers the highest hours-saved per dollar invested.',
      'Deterministic schemas and human-in-the-loop review gates are essential to prevent automated hallucinations.',
      'Connecting existing tools via webhooks is far more reliable than building monolithic custom software.',
    ],
    authorRole: 'Technology & Automation Lead',
    image: IMAGES.portfolioAiAutomation,
    imageAlt: 'Interconnected automation pipeline architecture visualization',
  },
  {
    id: 'empirical-swot-diagnostics',
    title: 'Transforming Qualitative SWOT Slides into Accountable 90-Day Execution Roadmaps',
    category: 'Strategic Planning',
    readTime: '4 min read',
    date: 'October 2026',
    summary: 'Most SWOT analyses sit forgotten in slide decks because they lack prioritization. Learn our 4-quadrant cross-impact framework that connects Strengths with Opportunities to drive measurable progress.',
    keyTakeaways: [
      'A SWOT matrix without weighted prioritization produces paralysis rather than clarity.',
      'Cross-impact pairing (matching Strengths to Opportunities and Weaknesses to Threats) reveals defensible wedges.',
      'Every strategic recommendation must be assigned to an accountable 30-60-90 day milestone gate.',
    ],
    authorRole: 'Business Strategy & Growth Lead',
    image: IMAGES.packageGrowthStrategy,
    imageAlt: 'Executive roadmap binder and strategic planning desk',
  },
  {
    id: 'accessible-web-performance-imperative',
    title: 'Sub-Second Web Performance as a Commercial Requirement in 2026',
    category: 'Digital Experiences',
    readTime: '5 min read',
    date: 'September 2026',
    summary: 'Why heavy website templates and low-code bloat cost enterprise deals before the first call is booked, and how modern React architectures achieve 95+ Lighthouse ratings effortlessly.',
    keyTakeaways: [
      'Every 100ms of latency reduction directly correlates with lower bounce rates on B2B service sites.',
      'Zero Cumulative Layout Shift (CLS) and keyboard navigation compliance are basic professional baselines.',
      'Clean typography and structured metadata ensure corporate authority across desktop and mobile devices.',
    ],
    authorRole: 'Digital Engineering Lead',
    image: IMAGES.digitalSystems,
    imageAlt: 'Modern web development workstation running responsive interfaces',
  },
];
