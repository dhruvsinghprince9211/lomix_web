import { IndustryItem } from '../types';
import { IMAGES } from '../config/assets';

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'manufacturing-industrial',
    name: 'Manufacturing & Industrial',
    summary: 'Assisting industrial equipment, component manufacturers, and fabrication businesses in establishing modern digital portals, streamlining inquiry dispatch, and structuring competitor intelligence.',
    typicalEngagements: [
      'Industrial equipment specification portals and product catalog websites',
      'Automated RFP and inbound technical inquiry intake routing',
      'Competitor feature benchmarking and regional market intelligence',
    ],
    commonChallenges: [
      'Complex technical catalogs that are hard to navigate on mobile devices',
      'Manual, paper-heavy sales intake slowing response times to tier-1 buyers',
    ],
    iconName: 'Factory',
    image: IMAGES.divisionRdInnovation,
    imageAlt: 'Precision industrial prototyping and engineering studio',
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-Commerce',
    summary: 'Engineering high-conversion storefronts, brand identity guidelines, multi-format promotional video assets, and inventory-order automation pipelines.',
    typicalEngagements: [
      'Custom e-commerce web applications with sub-second page performance',
      'Brand refresh and packaging design systems for modern retail shelves',
      'Automated customer support routing and order status update pipelines',
    ],
    commonChallenges: [
      'High shopping cart abandonment caused by slow mobile checkout experiences',
      'Inconsistent visual branding across online advertising and packaging collateral',
    ],
    iconName: 'ShoppingBag',
    image: IMAGES.portfolioBrandIdentity,
    imageAlt: 'Luxury brand packaging and corporate identity materials',
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    summary: 'Partnering with consulting practices, accounting firms, and specialized corporate advisors to project institutional authority, automate client onboarding, and develop market thought leadership.',
    typicalEngagements: [
      'Authoritative corporate websites with WCAG AA accessibility and institutional typography',
      'Automated client onboarding questionnaire and NDA dispatch workflows',
      'Empirical market research briefings and SWOT diagnostic roadmaps',
    ],
    commonChallenges: [
      'Differentiating advisory services from commoditized regional competitors',
      'Manual client intake taking valuable billable hours from senior partners',
    ],
    iconName: 'Briefcase',
    image: IMAGES.boardroomStrategy,
    imageAlt: 'Executive advisory boardroom session',
  },
  {
    id: 'startups-emerging',
    name: 'Startups & Emerging Businesses',
    summary: 'Supporting ambitious founders with launch-ready web platforms, distinctive vector brand identities, functional proof-of-concept software prototypes, and investor briefing decks.',
    typicalEngagements: [
      'End-to-end MVP web development using React, TypeScript, and modern APIs',
      'Complete brand identity packaging, pitch deck templates, and social design tokens',
      'Target buyer persona research and competitor vulnerability mapping',
    ],
    commonChallenges: [
      'Tight capital requiring multidisciplinary capabilities without hiring 5 separate agencies',
      'Need for rapid technical validation before committing enterprise capital',
    ],
    iconName: 'Rocket',
    image: IMAGES.processCollaboration,
    imageAlt: 'Startup planning and product journey collaboration room',
  },
  {
    id: 'logistics-distribution',
    name: 'Logistics & Distribution',
    summary: 'Building high-reliability quote intake portals, dispatch workflow automations, and operational capacity diagnostics for regional carriers and supply chain operators.',
    typicalEngagements: [
      'Freight inquiry and quote request portals with validated specification forms',
      'API webhook bridges connecting shipment notices to customer notifications',
      'Operational bottleneck SWOT analysis mapping dispatch communication delays',
    ],
    commonChallenges: [
      'Siloed communications between dispatch operations, sales, and accounting',
      'Lost shipments or delayed responses due to manual email triage',
    ],
    iconName: 'Truck',
    image: IMAGES.portfolioAiAutomation,
    imageAlt: 'Connected operations and logistics workflow routing diagram',
  },
  {
    id: 'technology-software',
    name: 'Technology Companies',
    summary: 'Assisting software and technical platforms with developer documentation sites, product marketing landing pages, motion explainer videos, and competitive feature teardowns.',
    typicalEngagements: [
      'High-performance developer-facing web portals with code syntax rendering',
      'Kinetic motion graphics showreels explaining intricate technical value propositions',
      'Deep competitor landscape benchmarking mapping feature parity and pricing models',
    ],
    commonChallenges: [
      'Explaining intricate technological advantages in under 60 seconds to buyers',
      'Engineering bandwidth constrained by core product, leaving marketing sites neglected',
    ],
    iconName: 'Code',
    image: IMAGES.digitalSystems,
    imageAlt: 'Digital product engineering desk with interface architecture screen',
  },
  {
    id: 'food-hospitality',
    name: 'Food & Hospitality',
    summary: 'Crafting memorable brand identities, responsive reservation portals, promotional video cuts, and local market positioning studies for culinary brands and hospitality groups.',
    typicalEngagements: [
      'Mobile-first digital menu and reservation booking experiences',
      'Visual branding systems, packaging collateral, and physical signage tokens',
      'Local competitor demographic teardowns and pricing architecture analyses',
    ],
    commonChallenges: [
      'Poor mobile website experiences that cause potential diners to bounce',
      'Inconsistent brand presentation across third-party delivery platforms and in-store menus',
    ],
    iconName: 'Coffee',
    image: IMAGES.portfolioVideoProduction,
    imageAlt: 'Visual content editing and creative production studio',
  },
  {
    id: 'education-training',
    name: 'Education & Training',
    summary: 'Building intuitive course exploration portals, automated student intake pipelines, and branded instructional visual materials for professional training organizations.',
    typicalEngagements: [
      'Course catalog websites with clear curriculum pathways and search filtering',
      'Automated student enrollment application intake and document verification pipelines',
      'Curriculum overview video editing and branded digital course collateral',
    ],
    commonChallenges: [
      'Manual processing of hundreds of admissions applications leading to delayed enrollments',
      'Fragmented student information across disconnected spreadsheets',
    ],
    iconName: 'GraduationCap',
    image: IMAGES.portfolioIndustrialPortal,
    imageAlt: 'Modern web portal interface displayed on laptop and tablet',
  },
  {
    id: 'healthcare-related',
    name: 'Healthcare-Related Businesses',
    summary: 'Assisting wellness clinics, health technology platforms, and medical equipment distributors with accessible digital portals and patient intake workflows. (Note: Non-clinical services; no medical advice provided).',
    typicalEngagements: [
      'WCAG AA accessible patient-facing informational websites with high-contrast text',
      'Secure, encrypted inquiry intake and appointment consultation request forms',
      'Market opportunity research on wellness equipment distribution landscapes',
    ],
    commonChallenges: [
      'Web accessibility failures preventing elderly or disabled patients from navigating services',
      'Unstructured inquiry intake leading to missed appointment requests',
    ],
    iconName: 'HeartPulse',
    image: IMAGES.strategicPlanning,
    imageAlt: 'Market research and accessible digital strategy documentation',
  },
];
