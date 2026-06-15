import type { SiteContent } from '@/types'

export const en: SiteContent = {
  nav: {
    approach: 'Approach',
    evidence: 'Evidence',
    projects: 'Projects',
    education: 'Education',
    contact: 'Contact',
    cta: 'Start a conversation',
  },
  hero: {
    eyebrow: 'Complex problem analysis',
    headline: 'I connect technology and business to solve complex problems.',
    subhead:
      'An analyst who connects technology and business to turn high-uncertainty situations into clear direction and measurable results.',
    cta: 'Bring me a problem',
    secondaryCta: 'See how I work',
  },
  valueProp: {
    eyebrow: 'Approach',
    title: 'Rigorous thinking applied to problems that span disciplines.',
    lead: 'The value is not a technology or a title. It is the ability to look at a tangled situation, find the structure underneath it, and decide what to do about it.',
    items: [
      {
        title: 'Analysis under uncertainty',
        body: 'I break ambiguous, high-stakes situations into their underlying drivers — separating what matters from noise before committing to a direction.',
      },
      {
        title: 'Technology meets business',
        body: 'I translate between technical reality and business intent, so engineering effort maps to decisions that move operations and strategy.',
      },
      {
        title: 'Analysis into direction',
        body: 'Insight only counts when it changes what an organization does. I convert findings into decisions, then into execution with concrete results.',
      },
      {
        title: 'Fast domain learning',
        body: 'From mechatronics to logistics to financial data, I learn a new domain quickly when the problem demands it — and connect it to the rest.',
      },
    ],
  },
  evidence: {
    eyebrow: 'Evidence of capability',
    title: 'Problems analyzed, decisions made, results delivered.',
    lead: 'Each case starts with the result. The work behind it is the analysis, the decisions, and the execution that produced it.',
    cases: [
      {
        id: 'noaide',
        result: 'Cut human error and execution time by ~50% across core operational workflows.',
        context:
          'A logistics startup running critical operations on manual, error-prone processes scattered across disconnected sources, with no reliable view for strategic decisions.',
        analysis:
          'Mapped where data entered the business, where it broke, and which decisions depended on it — isolating the workflows where automation would compound, not just patch symptoms.',
        decisions:
          'Prioritized data ingestion and transformation pipelines first, then decision-facing dashboards for routes, budget control, and financial analysis.',
        execution:
          'Built automation in Python and integration tooling, deployed regression models to optimize route selection and cost, and coordinated technical and business teams around data-driven decisions.',
        domains: ['Logistics', 'Automation', 'Regression models', 'BI dashboards'],
      },
      {
        id: 'restaurant',
        result: 'Reshaped a menu and sales strategy around how customers actually buy.',
        context:
          'A restaurant with rich but unused transactional history in SQL — sales records, menus, and customer tickets — and decisions being made on intuition.',
        analysis:
          'Ran market basket analysis and decision trees over the transaction data to surface real consumption patterns and product affinities hidden in the noise.',
        decisions:
          'Identified which products to pair, promote, and reposition, turning statistical patterns into concrete menu and marketing moves.',
        execution:
          'Delivered actionable recommendations in Python and Excel that improved product sales and sharpened marketing decisions.',
        domains: ['Data consulting', 'Market basket analysis', 'Decision trees', 'SQL'],
      },
      {
        id: 'lseg',
        result: 'Strengthened the libraries behind financial data systems at a global provider.',
        context:
          'Refinitiv / LSEG — financial data infrastructure where reliability and correct integration are non-negotiable.',
        analysis:
          'Worked inside existing Java libraries and component migrations, where the hard part is understanding a large system well enough to change it safely.',
        decisions:
          'Focused effort on integration testing and migration correctness to protect the systems depending on that data.',
        execution:
          'Developed and supported Java libraries, contributed to component migrations, and ran integration testing within a corporate project-management setting.',
        domains: ['Financial data', 'Java', 'System migration', 'Integration testing'],
      },
    ],
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Selected work, ordered by impact.',
    lead: 'Independent and academic work where the problem crossed engineering, data, and the physical world.',
    items: [
      {
        id: 'vision-qa',
        outcome: 'An automated quality inspection system for industrial components.',
        title: 'Computer-vision inspection with AR and cloud',
        description:
          'Engineering thesis: a Python computer-vision system that inspects industrial component quality, with augmented-reality visualization and AWS + SQL cloud storage — connecting mechatronics, vision, and cloud data in one pipeline.',
        domains: ['Computer vision', 'Augmented reality', 'AWS', 'Python'],
      },
      {
        id: 'iot-lab',
        outcome: 'Real-time sensor data, visualized on the web.',
        title: 'Virtual IoT laboratory',
        description:
          'A web platform that captures and visualizes sensor data in real time over AWS — bridging physical instrumentation and a cloud-served interface.',
        domains: ['IoT', 'Real-time data', 'AWS', 'Web platform'],
      },
    ],
  },
  education: {
    eyebrow: 'Education',
    title: 'Where the way of thinking was built.',
    lead: 'A path from physical engineering into data and business — the source of the interdisciplinary approach.',
    items: [
      {
        id: 'masters',
        degree: "Master's in Information Technology & Data Analytics",
        institution: 'Universidad Anáhuac',
        period: '2025 — Present',
      },
      {
        id: 'bsc',
        degree: 'B.Sc. in Mechatronics Engineering',
        institution: 'Instituto Politécnico Nacional (UPIIH)',
        period: '2018 — 2023',
        detail:
          'Thesis: computer-vision quality inspection for industrial components with AR and AWS. Exchange semester at Lingnan University, Hong Kong.',
      },
    ],
    languagesLabel: 'Languages',
    languages: ['Spanish — Native', 'English — B2/C1 (TOEFL ITP 553)', 'Italian — A1', 'Japanese — N5/N4'],
    certificationsLabel: 'Certifications',
    certifications: ['Microsoft Azure Fundamentals (AZ-900)', 'Data analysis & visualization (Platzi)'],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Have a problem worth analyzing?',
    lead: 'Describe the situation in your own words. The more tangled it looks, the more interesting it is.',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@company.com',
    messageLabel: 'The problem',
    messagePlaceholder: 'What are you trying to figure out, decide, or fix?',
    submit: 'Send',
    directLine: 'Or reach out directly:',
  },
  footer: {
    tagline: 'Analyzing complex problems correctly is the core of the work.',
    rights: 'All rights reserved.',
  },
  disciplines: ['Engineering', 'Data', 'Business', 'Cloud', 'Strategy', 'Automation'],
}
