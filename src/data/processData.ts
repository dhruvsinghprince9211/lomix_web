import { ProcessStage } from '../types';

export const FIVE_STAGE_PROCESS: ProcessStage[] = [
  {
    step: 1,
    stageNumberFormatted: '01',
    title: 'Understand',
    summary: 'Understand the client\'s objectives, requirements, operational context, and core commercial challenges.',
    activities: [
      'Comprehensive stakeholder discovery session to clarify strategic priorities and business goals',
      'Inventory of existing digital platforms, operational workflows, and technical constraints',
      'Execution of mutual Non-Disclosure Agreement (NDA) to safeguard proprietary information',
      'Identification of target audience segments, competitive pressures, and key success metrics',
      'Calibration of budget boundaries, milestone gates, and internal review protocols',
    ],
    deliverables: [
      'Initial Discovery Brief outlining project scope and boundaries',
      'Preliminary Project Charter with agreed objectives and mutual expectations',
      'Pre-kickoff technical checklist and communication access protocol',
    ],
    clientParticipation: '2 to 3 hours of structured interview time with key project sponsors.',
  },
  {
    step: 2,
    stageNumberFormatted: '02',
    title: 'Analyze',
    summary: 'Research the situation, market requirements, empirical opportunities, technical dependencies, and constraints.',
    activities: [
      'Empirical competitor landscape teardown and market positioning gap analysis',
      'Technical architecture audit (performance, accessibility, security boundaries, and API integrations)',
      'Operational capacity assessment to identify manual bottlenecks and workflow friction',
      'Review of applicable industry standards, regulatory considerations, and buyer purchasing criteria',
      'Quantitative synthesis of collected data into clear, actionable analytical findings',
    ],
    deliverables: [
      'Comprehensive Analytical Synthesis Brief with empirical benchmark data',
      'Technical Risk Register highlighting dependencies and mitigation strategies',
      'User journey mapping or operational workflow diagram identifying friction points',
    ],
    clientParticipation: '60-minute review of findings to confirm priorities before planning.',
  },
  {
    step: 3,
    stageNumberFormatted: '03',
    title: 'Plan',
    summary: 'Develop an appropriate approach, detailed work breakdown structure, deliverables inventory, and milestone timeline.',
    activities: [
      'Detailed work breakdown structure (WBS) with transparent sprint milestones and sign-off criteria',
      'System architecture diagrams, data schemas, or creative wireframe blueprints',
      'Allocation of multidisciplinary resources across digital, technology, and strategy divisions',
      'Risk containment strategy with established fallback contingencies',
      'Finalization of fixed milestone commercial agreements and sign-off schedules',
    ],
    deliverables: [
      'Master Strategic Blueprint & Technical Specification Document',
      'Sprint Milestone Schedule with defined acceptance criteria for each phase',
      'Interactive wireframes, data models, or research methodology protocols',
    ],
    clientParticipation: 'One 45-minute blueprint sign-off session to approve sprint execution.',
  },
  {
    step: 4,
    stageNumberFormatted: '04',
    title: 'Execute',
    summary: 'Deliver the agreed services through the relevant multidisciplinary capabilities in transparent iterative sprints.',
    activities: [
      'Production-grade engineering adhering to modern TypeScript, modular components, and accessibility',
      'Vector identity design, typography system packaging, and multi-format promotional video cutting',
      'Deterministic workflow automation configuration, webhook engineering, and database integration',
      'Continuous automated linting, unit testing, and cross-browser regression testing',
      'Bi-weekly staging environment releases for asynchronous client review and testing',
    ],
    deliverables: [
      'Functional staging deployments with secure password protection for stakeholder testing',
      'Complete vector design packages, video masters, or production-ready code repositories',
      'Sprint demo notes documenting newly verified features and compliance checks',
    ],
    clientParticipation: 'Bi-weekly 30-minute check-ins or asynchronous review of staging links.',
  },
  {
    step: 5,
    stageNumberFormatted: '05',
    title: 'Improve',
    summary: 'Review the deliverables, collect user and performance feedback, and identify appropriate continuous improvement steps.',
    activities: [
      'Comprehensive user acceptance testing (UAT) and security configuration audit',
      'Production deployment to secure hosting infrastructure or cloud services with zero downtime',
      'Complete operational documentation handover, runbooks, and staff training',
      'Post-launch telemetry verification (monitoring form submissions, uptime, and system performance)',
      '30-day post-launch optimization review to formulate continuous improvement recommendations',
    ],
    deliverables: [
      'Final Production Sign-Off Certificate and Complete Asset Archive',
      'Full intellectual property ownership transfer and source code repository transfer',
      'Post-Launch Continuous Improvement Memo detailing recommended next iterations',
    ],
    clientParticipation: 'Final launch authorization and participation in post-launch review.',
  },
];

export const PROCESS_DATA = FIVE_STAGE_PROCESS;
