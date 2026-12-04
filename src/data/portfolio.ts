/**
 * Central portfolio data for James Deen De Belen.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 *
 * Optional fields: anything left empty ('' or []) is hidden on the site instead of showing a blank.
 * To fill in later: email, LinkedIn, Trailhead profile, resume PDF, photo, education, experience,
 * project years and project metrics.
 */

/** Prefix for files in public/, so the site works at a sub-path such as /my-portfolio/ on GitHub Pages. */
const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export type Palette = { from: string; via: string; to: string; accent: string };

/** When the Salesforce career started (year, month index 0–11). Years of experience are worked out from this. */
const CAREER_START = new Date(2020, 9, 1); // October 2020

/** Whole years since CAREER_START, recalculated each time the site loads. */
export const yearsExperience = Math.floor((Date.now() - CAREER_START.getTime()) / (365.25 * 24 * 60 * 60 * 1000));

export const profile = {
  careerStart: 'Oct 2020',
  fullName: 'James Deen De Belen',
  displayName: 'James Deen De Belen',
  firstName: 'JAMES DEEN',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A DE BELEN ORIGINAL',
  role: 'Salesforce Developer',
  tagline: ['Salesforce Developer', '6× Certified', 'Integrations'],
  intro:
    `A 6× certified Salesforce Developer with ${yearsExperience}+ years on the platform since October 2020, building Apex, Lightning and OmniStudio solutions and connecting Salesforce to the systems around it — payments, identity verification, e-signature and client platforms.`,
  location: 'Cebu, Philippines',
  /** The About section on LinkedIn, in full. */
  summary: [
    'Passionate and highly motivated Salesforce Developer with experience in Apex development, Lightning Web Components (LWC), API integrations, and Salesforce automation. Detail-oriented and committed to delivering high-quality, scalable, and maintainable solutions that drive business success. Skilled in designing custom Salesforce applications, developing RESTful services, integrating external systems, and troubleshooting complex technical challenges.',
    'Experienced in working with Flows, Process Builder, data integrations, and Salesforce best practices, with a strong understanding of governor limits and platform optimization. Known for being responsible, adaptable, and dedicated to every project and task undertaken. Continuously focused on expanding technical expertise, embracing new technologies, and delivering efficient solutions that enhance user experience and operational performance.',
  ],
  email: 'jd.debelen21@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/debelen21/',
    github: '',
    trailhead: 'https://www.salesforce.com/trailblazer/jd1996',
  },
  /** Put your PDF in public/assets/ and set the path here, e.g. asset('/assets/James_De_Belen_Resume.pdf'). */
  resumePdf: '',
  resumeFileName: 'James_De_Belen_Resume.pdf',
  /** Built from pic1.jpeg + pic.png in the project root by `npm run images`. */
  portrait: {
    src: asset('/assets/portrait-720.webp'),
    srcSet: `${asset('/assets/portrait-420.webp')} 420w, ${asset('/assets/portrait-720.webp')} 720w, ${asset('/assets/portrait-1100.webp')} 1100w` as string | undefined,
    alt: 'Portrait of James Deen De Belen',
  },
  /**
   * AI-animated portrait (made from the photo with vidIQ / MiniMax H3): turns, then smiles.
   * Plays once in the hero, then replays on hover. Set to undefined to use the still photo only.
   */
  /**
   * Music for "▶ Play Intro". Leave undefined for the built-in original ambient score, or point it at a
   * track you own or have licensed, e.g. asset('/assets/intro-music.mp3').
   */
  introMusic: undefined as string | undefined,
  /**
   * Sound for the opening sequence (JAMES DEEN — THE SERIES). Leave undefined for the built-in original
   * score, or point it at an audio file in public/assets/, e.g. asset('/assets/opening.mp3').
   * Only use audio you own or have a licence for: the site is public.
   */
  openingSound: undefined as string | undefined,
  portraitVideo: undefined as
    | { src: string; poster: string }
    | undefined,
  interests: ['Salesforce Integrations', 'OmniStudio', 'Agentforce'],
};

export type Education = { school: string; place?: string; degree: string; period: string; score?: string };
export const education: Education[] = [
  {
    school: 'University of Science and Technology of Southern Philippines',
    degree: 'Bachelor of Science — Information Technology',
    period: 'Jun 2018 – Jun 2022',
  },
  {
    school: 'Ozamiz City Technical and Vocational School',
    degree: 'Computer System Servicing NC II',
    period: 'Jun 2014 – Jun 2015',
  },
];

export type Experience = { company: string; role: string; place: string; period: string; points: string[] };
/** Most recent first. Add bullet points to `points` to show them on the resume sheet. */
export const experience: Experience[] = [
  { company: 'Cooper Parry', role: 'Salesforce Developer', place: 'London Area, United Kingdom · Hybrid', period: 'May 2026 – Present', points: [] },
  { company: 'Cloud Orca', role: 'Salesforce Developer', place: 'Greater London, United Kingdom · Remote', period: 'Aug 2022 – Present', points: [] },
  { company: 'Pilipinas Cloud Orca', role: 'Salesforce Developer', place: 'Philippines · Remote', period: 'Aug 2022 – Present', points: [] },
  { company: 'AlphaSys', role: 'Salesforce Developer', place: 'Full-time', period: 'Oct 2021 – Sep 2022', points: [] },
  { company: 'AlphaSys', role: 'Salesforce Administrator', place: 'Australia', period: 'Oct 2020 – Oct 2021', points: [] },
];

export type Metric = { value: string; label: string };

export type Motif = 'shield' | 'flow' | 'tenants' | 'timer' | 'calendar' | 'document' | 'sync' | 'chart' | 'search' | 'route';

export type Project = {
  id: string;
  title: string;
  /** Optional: shown as a badge when set. */
  year?: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  /** Optional: real numbers only. The "Result / Impact" block is hidden while this is empty. */
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: Motif;
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const projects: Project[] = [
  {
    id: 'case-timers',
    title: 'Case Timers',
    genre: 'Service Cloud • LWC • Apex',
    logline: 'Time tracking that lives on the Case record, so service work stays measurable and in context.',
    stack: ['Apex', 'LWC', 'Service Cloud', 'SOQL'],
    build: [
      'Built a case timer that tracks time spent against a Salesforce Case, directly on the record page.',
      'Stored time entries against the Case so service activity stays connected to the record it belongs to.',
    ],
    features: ['Start / pause / stop timer on the Case page', 'Time entries saved to Salesforce', 'Time totals per Case'],
    metrics: [],
    palette: crimson,
    motif: 'timer',
  },
  {
    id: 'working-calendars',
    title: 'Working Calendars',
    genre: 'Integration • Scheduling • LWC',
    logline: 'A working calendar brought into Salesforce, so users can see schedules and add time without leaving the CRM.',
    stack: ['Apex', 'LWC', 'REST API', 'Named Credentials'],
    build: [
      'Integrated a third-party calendar with Salesforce so working schedules appear inside the CRM.',
      'Built the interface for users to view events and add time from Salesforce.',
    ],
    features: ['Calendar view inside Salesforce', 'Add time from the calendar', 'Schedule data synced from the external calendar'],
    metrics: [],
    palette: amber,
    motif: 'calendar',
  },
  {
    id: 'docusign-docgen',
    title: 'DocuSign + DocGen',
    genre: 'Document Automation • E-Signature',
    logline: 'Documents generated from Salesforce data, sent for signature and returned to the record — end to end.',
    stack: ['Apex', 'DocGen', 'DocuSign', 'Flows'],
    build: [
      'Generated documents from Salesforce fields so client paperwork is populated from the record.',
      'Sent generated documents to clients through DocuSign and returned the signed copies to Salesforce.',
    ],
    features: ['Templates populated from Salesforce fields', 'Send for signature from the record', 'Signed documents returned to Salesforce'],
    metrics: [],
    palette: violet,
    motif: 'document',
  },
  {
    id: 'onboarding-portal',
    title: 'Custom Onboarding Portal',
    genre: 'Experience Cloud • LWC',
    logline: 'A guided onboarding portal where clients submit their details and documents straight into Salesforce.',
    stack: ['Experience Cloud', 'LWC', 'Apex', 'Flows'],
    build: [
      'Built a custom onboarding portal so clients can complete onboarding outside the internal org.',
      'Connected portal submissions to Salesforce records so the team works from one source of truth.',
    ],
    features: ['Step-by-step onboarding journey', 'Client submissions written to Salesforce', 'Custom LWC experience'],
    metrics: [],
    palette: ocean,
    motif: 'tenants',
  },
  {
    id: 'guavapay-api',
    title: 'GuavaPay API',
    genre: 'Integration • Payments • Fintech',
    logline: 'Salesforce connected to GuavaPay, bringing payment data and actions into the CRM.',
    stack: ['Apex', 'REST API', 'Named Credentials', 'JSON'],
    build: [
      'Integrated Salesforce with the GuavaPay API using Apex callouts.',
      'Mapped API responses back to Salesforce records so payment information is visible where the team works.',
    ],
    features: ['Apex REST callouts', 'Secure authentication with Named Credentials', 'Responses mapped to Salesforce records'],
    metrics: [],
    palette: amber,
    motif: 'flow',
  },
  {
    id: 'sumsub-api',
    title: 'Sumsub API',
    genre: 'Integration • KYC • Identity',
    logline: 'Identity verification from Sumsub connected to Salesforce, so KYC status sits on the client record.',
    stack: ['Apex', 'REST API', 'Webhooks', 'Named Credentials'],
    build: [
      'Integrated Salesforce with the Sumsub API for identity verification (KYC).',
      'Brought verification results back into Salesforce so the team can see a client’s status on their record.',
    ],
    features: ['KYC applicant creation from Salesforce', 'Verification status on the record', 'Secure API authentication'],
    metrics: [],
    palette: jade,
    motif: 'shield',
  },
  {
    id: 'signable-api',
    title: 'Signable API',
    genre: 'Integration • E-Signature',
    logline: 'E-signature through Signable, launched from Salesforce and tracked back on the record.',
    stack: ['Apex', 'REST API', 'Webhooks'],
    build: [
      'Integrated Salesforce with the Signable API to send documents for e-signature.',
      'Tracked envelope status back in Salesforce so signed documents are linked to the right record.',
    ],
    features: ['Send envelopes from Salesforce', 'Signature status tracking', 'Signed documents linked to the record'],
    metrics: [],
    palette: crimson,
    motif: 'document',
  },
  {
    id: 'client-system-integration',
    title: 'Client System Integration',
    genre: 'Integration • Custom API',
    logline: 'A custom integration between Salesforce and a client’s own system, keeping both sides in sync.',
    stack: ['Apex', 'REST API', 'Platform Events', 'Named Credentials'],
    build: [
      'Designed and built a custom integration between Salesforce and the client’s system.',
      'Kept data flowing between both platforms so teams work from consistent information.',
    ],
    features: ['Custom data mapping', 'Inbound and outbound data flow', 'Error handling and logging'],
    metrics: [],
    palette: violet,
    motif: 'sync',
  },
  {
    id: 'lwc-dashboards',
    title: 'Custom LWC Dashboards',
    genre: 'LWC • Analytics • Apex',
    logline: 'Custom dashboards built as Lightning Web Components, showing the numbers a team needs right where they work.',
    stack: ['LWC', 'Apex', 'SOQL', 'Chart.js'],
    build: [
      'Built custom dashboards as Lightning Web Components for views standard Salesforce dashboards could not give.',
      'Wrote Apex to aggregate the data behind each dashboard and keep it fast to load.',
    ],
    features: ['Custom KPI tiles and charts', 'Live Salesforce data', 'Placed on Lightning pages and app home pages'],
    metrics: [],
    palette: ocean,
    motif: 'chart',
  },
  {
    id: 'lwc-reporting',
    title: 'Custom LWC Reporting',
    genre: 'LWC • Reporting • Apex',
    logline: 'Purpose-built reports in Lightning Web Components, for reporting needs beyond standard Salesforce reports.',
    stack: ['LWC', 'Apex', 'SOQL'],
    build: [
      'Built custom reporting components in LWC for reports that standard Salesforce reports could not produce.',
      'Wrote Apex to gather and shape the report data across related objects.',
    ],
    features: ['Custom report layouts', 'Filtering and sorting', 'Data across related records'],
    metrics: [],
    palette: violet,
    motif: 'document',
  },
  {
    id: 'opportunity-forecasting',
    title: 'Opportunity Forecasting Chart',
    genre: 'Sales Cloud • LWC • Forecasting',
    logline: 'A custom forecasting chart for Opportunities, showing the pipeline ahead at a glance.',
    stack: ['LWC', 'Apex', 'Sales Cloud', 'Chart.js'],
    build: [
      'Built a custom Opportunity forecasting chart as a Lightning Web Component.',
      'Wrote Apex to group Opportunity data for the forecast view.',
    ],
    features: ['Forecast chart over time', 'Built from live Opportunity data', 'Sits on Lightning pages'],
    metrics: [],
    palette: jade,
    motif: 'chart',
  },
  {
    id: 'mass-lead-conversion',
    title: 'Custom Mass Lead Conversion',
    genre: 'Sales Cloud • LWC • Apex',
    logline: 'Convert many Leads in one go, with a custom flow that goes beyond one-at-a-time standard conversion.',
    stack: ['LWC', 'Apex', 'Database.LeadConvert', 'Sales Cloud'],
    build: [
      'Built a custom mass Lead conversion tool so users can convert several Leads at once.',
      'Handled the conversion in Apex, built to respect governor limits when working in bulk.',
    ],
    features: ['Select and convert multiple Leads', 'Bulk-safe Apex conversion', 'Clear results for each Lead'],
    metrics: [],
    palette: amber,
    motif: 'tenants',
  },
  {
    id: 'machine-history-search',
    title: 'Machine History Search',
    genre: 'LWC • Search • Apex',
    logline: 'A custom search that finds machine history records fast, with filters that fit how the team looks things up.',
    stack: ['LWC', 'Apex', 'SOQL / SOSL'],
    build: [
      'Built a custom search component in LWC for finding machine history records.',
      'Wrote the Apex search logic and filters behind it.',
    ],
    features: ['Search across machine history', 'Filters for narrowing results', 'Results linked to the records'],
    metrics: [],
    palette: crimson,
    motif: 'search',
  },
  {
    id: 'companies-house-api',
    title: 'Companies House API',
    genre: 'Integration • UK Company Data',
    logline: 'UK company information from Companies House, pulled straight into Salesforce.',
    stack: ['Apex', 'REST API', 'Named Credentials', 'JSON'],
    build: [
      'Integrated Salesforce with the Companies House API to look up UK company details.',
      'Mapped the returned company data onto Salesforce records.',
    ],
    features: ['Company lookup from Salesforce', 'Company details written to records', 'Secure API authentication'],
    metrics: [],
    palette: ocean,
    motif: 'search',
  },
  {
    id: 'platforma-365-api',
    title: 'Platforma 365 API',
    genre: 'Integration • Custom API',
    logline: 'Salesforce connected to Platforma 365, keeping data flowing between the two systems.',
    stack: ['Apex', 'REST API', 'Named Credentials', 'JSON'],
    build: [
      'Integrated Salesforce with the Platforma 365 API using Apex callouts.',
      'Mapped data between Platforma 365 and Salesforce records.',
    ],
    features: ['Apex REST callouts', 'Data mapping to Salesforce records', 'Error handling and logging'],
    metrics: [],
    palette: violet,
    motif: 'sync',
  },
  {
    id: 'webshield-api',
    title: 'Webshield API',
    genre: 'Integration • Compliance',
    logline: 'Webshield checks connected to Salesforce, with results kept on the client record.',
    stack: ['Apex', 'REST API', 'Named Credentials'],
    build: [
      'Integrated Salesforce with the Webshield API.',
      'Brought the results back into Salesforce so they sit on the right record.',
    ],
    features: ['Checks started from Salesforce', 'Results stored on the record', 'Secure API authentication'],
    metrics: [],
    palette: jade,
    motif: 'shield',
  },
  {
    id: 'braze-api',
    title: 'Braze API Integration',
    genre: 'Integration • Customer Engagement',
    logline: 'Salesforce connected to Braze, so customer data and engagement stay in step across both platforms.',
    stack: ['Apex', 'REST API', 'Named Credentials', 'JSON'],
    build: [
      'Integrated Salesforce with the Braze API using Apex callouts.',
      'Mapped customer data between Salesforce and Braze so both platforms work from the same information.',
    ],
    features: ['Apex REST callouts to Braze', 'Customer data mapping', 'Error handling and logging'],
    metrics: [],
    palette: crimson,
    motif: 'sync',
  },
  {
    id: 'field-service-api',
    title: 'Field Service API',
    genre: 'Field Service • Integration • Apex',
    logline: 'Field Service work connected through the API, keeping jobs, appointments and technicians in sync.',
    stack: ['Apex', 'Field Service', 'REST API'],
    build: [
      'Built a Field Service API integration in Apex.',
      'Kept Field Service records, such as work orders and service appointments, in sync through the API.',
    ],
    features: ['Work orders and service appointments', 'Data synced through the API', 'Built on Salesforce Field Service'],
    metrics: [],
    palette: amber,
    motif: 'route',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'six-certs',
    title: '6× Certified',
    org: 'Salesforce',
    detail: 'Six active Salesforce certifications across Platform and Industries, earned between 2021 and 2024.',
    laurel: 'Certified',
  },
  {
    id: 'pd2',
    title: 'Platform Developer II',
    org: 'Salesforce',
    detail: 'The advanced Salesforce developer certification, earned August 2023.',
    laurel: 'Advanced Developer',
  },
  {
    id: 'omnistudio',
    title: 'OmniStudio Developer',
    org: 'Salesforce Industries',
    detail: 'Certified in OmniStudio for Salesforce Industries, earned April 2024.',
    laurel: 'Industries',
  },
  {
    id: 'csc',
    title: 'Professional Eligibility',
    org: 'Civil Service Commission',
    detail: 'Civil Service Commission Professional Eligibility (Philippines), issued September 2022. Credential ID 100110230238.',
    laurel: 'Government Eligibility',
  },
  {
    id: 'integrations',
    title: `${projects.length} Builds`,
    org: 'Salesforce Projects',
    detail: 'Dashboards, reporting, payments, KYC, company data, e-signature and onboarding — built on and around Salesforce.',
    laurel: 'In Production',
  },
];

export type Certification = { issuer: string; name: string; issued: string; credentialId?: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'Industries', name: 'Salesforce Certified OmniStudio Developer', issued: 'Apr 2024', credentialId: '4337889' },
  { issuer: 'Platform', name: 'Salesforce Certified JavaScript Developer', issued: 'Oct 2023', credentialId: '3744929' },
  { issuer: 'Platform', name: 'Salesforce Certified Platform Developer II', issued: 'Aug 2023', credentialId: '3600949' },
  { issuer: 'Platform', name: 'Salesforce Certified Platform App Builder', issued: 'Jul 2023', credentialId: '3543974' },
  { issuer: 'Platform', name: 'Salesforce Certified Platform Developer', issued: 'Oct 2022', credentialId: '2658916' },
  { issuer: 'Platform', name: 'Salesforce Certified Platform Administrator', issued: 'Aug 2021', credentialId: '22427530' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'apex',
    title: 'Apex & Backend',
    subtitle: 'Reliable platform logic',
    skills: [
      { name: 'Apex', mono: 'Ax', note: 'Primary' },
      { name: 'SOQL / SOSL', mono: 'Sq' },
      { name: 'Triggers', mono: 'Tr' },
      { name: 'Batch Apex', mono: 'Ba' },
      { name: 'Queueable', mono: 'Qu' },
      { name: 'Trigger Framework', mono: 'Tf' },
    ],
  },
  {
    id: 'frontend',
    title: 'Lightning UI',
    subtitle: 'Interfaces built for Salesforce',
    skills: [
      { name: 'LWC', mono: 'Lw' },
      { name: 'Aura', mono: 'Au' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'SLDS', mono: 'Sl' },
      { name: 'Jest', mono: 'Je' },
    ],
  },
  {
    id: 'integrations',
    title: 'Integrations',
    subtitle: 'Connected, secure data flow',
    skills: [
      { name: 'REST / SOAP', mono: 'Ap' },
      { name: 'Named Credentials', mono: 'Nc' },
      { name: 'Platform Events', mono: 'Pe' },
      { name: 'Webhooks', mono: 'Wh' },
    ],
  },
  {
    id: 'platform',
    title: 'Platform & Industries',
    subtitle: 'Data model, security & OmniStudio',
    skills: [
      { name: 'OmniStudio', mono: 'Om' },
      { name: 'Flows', mono: 'Fl' },
      { name: 'Data Model', mono: 'Dm' },
      { name: 'Security Model', mono: 'Se' },
      { name: 'Data Migration', mono: 'Mi' },
    ],
  },
  {
    id: 'clouds',
    title: 'Clouds',
    subtitle: 'Where the work runs',
    skills: [
      { name: 'Sales Cloud', mono: 'Sa' },
      { name: 'Service Cloud', mono: 'Sv' },
      { name: 'Experience Cloud', mono: 'Ex' },
      { name: 'Field Service', mono: 'Fs' },
      { name: 'Agentforce', mono: 'Ag' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & DevOps',
    subtitle: 'Shipping changes safely',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'VS Code + SF CLI', mono: 'Cl' },
      { name: 'Copado', mono: 'Co' },
      { name: 'Gearset', mono: 'Gs' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects and certifications.
 */
export const skillEvidence: Record<string, string[]> = {
  Apex: ['Platform Developer I & II', 'Every project in the Originals'],
  'SOQL / SOSL': ['Platform Developer I & II', 'Case Timers'],
  Triggers: ['Platform Developer II'],
  LWC: ['Custom LWC Dashboards', 'Opportunity Forecasting Chart', 'Machine History Search', 'Case Timers', 'Custom Onboarding Portal'],
  JavaScript: ['JavaScript Developer certification'],
  'REST / SOAP': ['GuavaPay API', 'Sumsub API', 'Companies House API', 'Braze API Integration', 'Field Service API', 'Platforma 365 API', 'Webshield API', 'Signable API'],
  'Field Service': ['Field Service API'],
  'Named Credentials': ['GuavaPay API', 'Sumsub API', 'Working Calendars'],
  'Platform Events': ['Client System Integration'],
  Webhooks: ['Sumsub API', 'Signable API'],
  OmniStudio: ['OmniStudio Developer certification'],
  Flows: ['Platform Administrator', 'Platform App Builder', 'DocuSign + DocGen'],
  'Data Model': ['Platform App Builder'],
  'Security Model': ['Platform Administrator'],
  'Service Cloud': ['Case Timers'],
  'Experience Cloud': ['Custom Onboarding Portal'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: '2020 – 2021',
    synopsis: 'The Salesforce career begins at AlphaSys — learning the platform from the ground up as an Administrator.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Day One',
        description: 'Joined AlphaSys as a Salesforce Administrator (Australia) — users, data, security and automation.',
        tags: ['AlphaSys', 'Administrator'],
        runtime: 'Oct 2020',
        palette: jade,
      },
      {
        code: 'S01 E02',
        title: 'The Admin',
        description: 'Earned Salesforce Certified Platform Administrator — the data model, security, reports and declarative automation.',
        tags: ['Administrator', 'Flows', 'Security'],
        runtime: 'Aug 2021',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: Code',
    period: '2021 – 2022',
    synopsis: 'From clicks to code — promoted to Salesforce Developer at AlphaSys, while finishing a BS in Information Technology.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Developer',
        description: 'Moved from Administrator to Salesforce Developer at AlphaSys — Apex, SOQL and Lightning.',
        tags: ['AlphaSys', 'Apex', 'LWC'],
        runtime: 'Oct 2021',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The Graduate',
        description: 'Completed a Bachelor of Science in Information Technology at the University of Science and Technology of Southern Philippines.',
        tags: ['BS IT', 'USTP'],
        runtime: 'Jun 2022',
        palette: ocean,
      },
    ],
  },
  {
    number: 3,
    title: 'Joining the Pod',
    period: '2022',
    synopsis: 'A new chapter at Cloud Orca and Pilipinas Cloud Orca — remote Salesforce development for UK clients.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Orca',
        description: 'Joined Cloud Orca (Greater London) and Pilipinas Cloud Orca as a Salesforce Developer, working remotely.',
        tags: ['Cloud Orca', 'Remote'],
        runtime: 'Aug 2022',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'Certified Developer',
        description: 'Earned Salesforce Certified Platform Developer — Apex, triggers, SOQL and Lightning components.',
        tags: ['Platform Developer', 'Apex'],
        runtime: 'Oct 2022',
        palette: crimson,
      },
    ],
  },
  {
    number: 4,
    title: 'The Builder',
    period: '2023',
    synopsis: 'Three certifications in one year — app design, advanced Apex and JavaScript.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The App Builder',
        description: 'Earned Salesforce Certified Platform App Builder — designing custom apps on the platform.',
        tags: ['App Builder', 'Data Model'],
        runtime: 'Jul 2023',
        palette: ocean,
      },
      {
        code: 'S04 E02',
        title: 'The Advanced Developer',
        description: 'Earned Salesforce Certified Platform Developer II — advanced Apex, design patterns, testing and performance.',
        tags: ['Platform Developer II', 'Apex'],
        runtime: 'Aug 2023',
        palette: crimson,
      },
      {
        code: 'S04 E03',
        title: 'The Front End',
        description: 'Earned Salesforce Certified JavaScript Developer — the language behind Lightning Web Components.',
        tags: ['JavaScript', 'LWC'],
        runtime: 'Oct 2023',
        palette: jade,
      },
    ],
  },
  {
    number: 5,
    title: 'The Integrator',
    period: '2024 – 2025',
    synopsis: 'Into Salesforce Industries with OmniStudio, and connecting Salesforce to the systems around it.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The OmniStudio Developer',
        description: 'Earned Salesforce Certified OmniStudio Developer — OmniScripts, FlexCards, Data Mappers and Integration Procedures.',
        tags: ['OmniStudio', 'Industries'],
        runtime: 'Apr 2024',
        palette: violet,
      },
      {
        code: 'S05 E02',
        title: 'The Service Tools',
        description: 'Case Timers and Working Calendars — time and scheduling brought onto the Salesforce record.',
        tags: ['Service Cloud', 'LWC'],
        runtime: '2 Originals',
        palette: crimson,
      },
      {
        code: 'S05 E03',
        title: 'The Paper Trail',
        description: 'DocuSign + DocGen and the Signable API — documents generated from Salesforce, signed and returned.',
        tags: ['DocuSign', 'DocGen', 'Signable'],
        runtime: '2 Originals',
        palette: amber,
      },
      {
        code: 'S05 E04',
        title: 'The Connector',
        description: 'GuavaPay, Sumsub, Companies House, Platforma 365, Webshield, Braze, Field Service, a custom onboarding portal and a client-system integration — payments, KYC, company data, compliance, customer engagement, field work and data sync.',
        tags: ['GuavaPay', 'Sumsub', 'Braze', 'Field Service'],
        runtime: '9 Originals',
        palette: ocean,
      },
      {
        code: 'S05 E05',
        title: 'The Analyst',
        description: 'Custom LWC dashboards, custom reporting and an Opportunity forecasting chart — the numbers, where the team works.',
        tags: ['LWC', 'Dashboards', 'Forecasting'],
        runtime: '3 Originals',
        palette: violet,
      },
      {
        code: 'S05 E06',
        title: 'The Power Tools',
        description: 'Custom mass Lead conversion and a machine history search — faster everyday work inside Salesforce.',
        tags: ['Sales Cloud', 'Apex', 'LWC'],
        runtime: '2 Originals',
        palette: amber,
      },
    ],
  },
  {
    number: 6,
    title: 'London Calling',
    period: '2026 – Now',
    synopsis: 'A new role with a London firm, alongside the work at Cloud Orca.',
    episodes: [
      {
        code: 'S06 E01',
        title: 'Cooper Parry',
        description: 'Joined Cooper Parry as a Salesforce Developer — London Area, hybrid.',
        tags: ['Cooper Parry', 'London', 'Hybrid'],
        runtime: 'May 2026',
        palette: jade,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary language', title: 'Apex', detail: 'Platform Developer I & II certified', palette: amber },
  { label: 'Advanced credential', title: 'Platform Developer II', detail: 'Earned Aug 2023', palette: crimson },
  { label: 'Industries', title: 'OmniStudio', detail: 'Certified Developer • Apr 2024', palette: violet },
  { label: 'Payments', title: 'GuavaPay API', detail: 'Payments connected to Salesforce', palette: ocean },
  { label: 'Identity', title: 'Sumsub API', detail: 'KYC status on the client record', palette: jade },
  { label: 'E-signature', title: 'DocuSign + DocGen', detail: 'Generate → sign → return', palette: violet },
  { label: 'Client experience', title: 'Onboarding Portal', detail: 'Experience Cloud + LWC', palette: crimson },
  { label: 'Service', title: 'Case Timers', detail: 'Time tracked on the Case', palette: amber },
  { label: 'Now playing', title: 'Cooper Parry', detail: 'Salesforce Developer • London • May 2026', palette: jade },
  { label: 'On the platform', title: `${yearsExperience}+ Years`, detail: 'Building on Salesforce since Oct 2020', palette: ocean },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'The role',
    title: 'Salesforce Developer',
    lines: [`${yearsExperience}+ years on Salesforce · since October 2020`, 'Apex · Lightning Web Components · OmniStudio', 'Integrations that connect Salesforce to the outside world'],
    chips: ['Apex', 'LWC', 'OmniStudio', 'REST'],
  },
  {
    kicker: 'Career',
    title: 'The Career Arc',
    lines: ['AlphaSys — Administrator → Developer · 2020 – 2022', 'Cloud Orca — Salesforce Developer · since 2022', 'Cooper Parry — Salesforce Developer · London · since 2026'],
  },
  {
    kicker: 'Certified',
    title: '6× Certified',
    lines: ['Administrator · App Builder · Platform Developer I & II', 'JavaScript Developer · OmniStudio Developer'],
  },
  {
    kicker: 'Integrations',
    title: 'The Connector',
    lines: ['GuavaPay — payments', 'Sumsub — identity verification', 'Signable & DocuSign — e-signature'],
  },
  {
    kicker: 'Projects',
    title: `${projects.length} Originals`,
    lines: ['Dashboards · Reporting · Opportunity forecasting', 'Integrations: GuavaPay · Sumsub · Companies House · Braze · Field Service · Platforma 365 · Webshield', 'Case Timers · Mass Lead Conversion · Onboarding Portal · DocuSign + DocGen'],
  },
  {
    kicker: 'Toolkit',
    title: 'Built to ship',
    lines: ['Apex, SOQL, triggers, batch and queueable jobs', 'LWC, Flows, Named Credentials, Platform Events'],
    chips: ['Git', 'SF CLI', 'Copado', 'Gearset'],
  },
  {
    kicker: 'Current mission',
    title: 'Now building',
    lines: ['Salesforce integrations · OmniStudio · Agentforce'],
  },
];

export type ProfileId = 'james' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'james',
    name: 'James',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Certifications, skills & resume first',
    color: '#4cc9ff',
    order: ['moments', 'skills', 'originals', 'story', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects & stack first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: `The Pilot • ${yearsExperience}+ years on Salesforce`, palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • Salesforce`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'Certifications', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • Everything on one page', palette: violet },
};
