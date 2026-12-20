/**
 * Central Configuration for LOMIX CONSULTANCY
 * Integrated Business Solutions Partner
 */

export interface CompanyConfig {
  name: string;
  brandMark: string;
  coreMessage: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroKickerStatement: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  domain: string;
  
  mission: string;
  vision: string;
  coreValues: { title: string; description: string }[];

  contact: {
    email: string;
    phoneDisplay: string;
    phoneRaw: string;
    whatsappNumber: string;
    whatsappPrefill: string;
    address: {
      street: string;
      suite?: string;
      city: string;
      stateProvince: string;
      postalCode: string;
      country: string;
    };
    workingHours: string;
    responseSla: string;
  };

  bookingUrl: string;

  socials: {
    linkedin?: string;
    x?: string;
    github?: string;
    instagram?: string;
    youtube?: string;
  };

  standards: {
    ndaPolicy: string;
    zeroFabricationNotice: string;
    governanceModel: string;
  };
}

export const COMPANY_CONFIG: CompanyConfig = {
  name: 'LOMIX CONSULTANCY',
  brandMark: 'LOMIX',
  coreMessage: 'One Partner. Every Business Solution.',
  tagline: 'Ideas, Intelligence & Execution — All Under One Roof.',
  heroHeadline: 'Complex Business Challenges. Connected Solutions.',
  heroSubheadline: 'From digital experiences and intelligent automation to market intelligence and business strategy, Lomix brings the capabilities businesses need to move forward.',
  heroKickerStatement: 'One partner for digital execution, intelligent systems, business insight and strategic growth.',
  primaryCtaText: 'Discuss Your Requirements',
  secondaryCtaText: 'Explore Our Solutions',
  domain: 'https://lomixconsultancy.com',

  mission: 'To make valuable business capabilities more accessible by bringing digital solutions, intelligent technology and strategic thinking together.',
  vision: 'To become a trusted business solutions partner for organizations seeking practical innovation and sustainable progress.',
  coreValues: [
    {
      title: 'Client-Focused Thinking',
      description: 'We align our multidisciplinary resources directly with your commercial objectives, measuring success by tangible business progress rather than vanity activity.',
    },
    {
      title: 'Quality & Accountability',
      description: 'Every project operates with documented deliverables, transparent milestone acceptance criteria, and clear single-point ownership.',
    },
    {
      title: 'Innovation with Purpose',
      description: 'We deploy technology, automation, and creative design where they solve concrete operational bottlenecks—avoiding hype and unnecessary complexity.',
    },
    {
      title: 'Transparent Communication',
      description: 'Direct collaboration with our senior practice leads. We provide honest feasibility appraisals, transparent milestone pricing, and proactive status updates.',
    },
    {
      title: 'Practical Problem-Solving',
      description: 'We bridge high-level corporate strategy with ground-level technical execution, ensuring plans turn into working systems on schedule.',
    },
    {
      title: 'Continuous Improvement',
      description: 'Delivery is never static. We review real performance data, collect user feedback, and provide continuous recommendations for post-launch optimization.',
    },
  ],

  contact: {
    email: 'lomixindia@gmail.com',
    phoneDisplay: '+91 88210 81963',
    phoneRaw: '+918821081963',
    whatsappNumber: '918821081963',
    whatsappPrefill: 'Hello Lomix Consultancy, I would like to discuss our business requirements.',
    address: {
      street: '100 Innovation Way',
      suite: 'Suite 400',
      city: 'Metropolis',
      stateProvince: 'NY',
      postalCode: '10001',
      country: 'United States',
    },
    workingHours: 'Monday – Friday: 9:00 AM – 6:00 PM EST',
    responseSla: 'Every consultation inquiry is reviewed and answered within 1 business day with preliminary scoping notes.',
  },

  bookingUrl: 'https://calendly.com/lomix-consultancy/discovery-session',

  socials: {
    linkedin: 'https://www.linkedin.com/company/lomix-consultancy',
    x: 'https://x.com/lomixconsultancy',
    github: 'https://github.com/lomix-consultancy',
    instagram: 'https://instagram.com/lomixconsultancy',
  },

  standards: {
    ndaPolicy: 'Mutual Non-Disclosure Agreements (NDAs) are executed prior to deep-dive strategic, proprietary or technological exchanges.',
    zeroFabricationNotice: 'We operate with absolute transparency: we do not invent client logos, purchased awards, artificial statistics, or unverified testimonials. All showcase works are explicitly identified as authenticated engagements or demonstration prototypes.',
    governanceModel: 'Fixed-fee milestone contracts with objective review gates, dedicated retainers, and 100% intellectual property transfer upon milestone completion.',
  },
};

export function getWhatsAppLink(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || COMPANY_CONFIG.contact.whatsappPrefill);
  return `https://wa.me/${COMPANY_CONFIG.contact.whatsappNumber}?text=${text}`;
}

export function getFormattedAddress(): string {
  const { street, suite, city, stateProvince, postalCode, country } = COMPANY_CONFIG.contact.address;
  return `${street}${suite ? ', ' + suite : ''}, ${city}, ${stateProvince} ${postalCode}, ${country}`;
}
