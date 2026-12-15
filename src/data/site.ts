/**
 * VINSPEQ — single source of truth for all site copy.
 * Every page maps over this file; do not duplicate copy in components.
 */

export type IsoKey =
  | 'refinery'
  | 'inspector'
  | 'flange'
  | 'factory'
  | 'weld'
  | 'utprobe'
  | 'crate'
  | 'clipboard'
  | 'globe'
  | 'truck'
  | 'pharma'
  | 'power'
  | 'transport'
  | 'food';

export const BRAND = {
  legalName: 'Vinspeq Global Inspection and Expediting Services Private Limited',
  copyrightName: 'Vinspeq Global Inspection and Expediting Services Pvt. Ltd.',
  shortName: 'VINSPEQ',
  domain: 'vinspeq.com',
  url: 'https://vinspeq.com',
  tagline: ['VERIFY', 'INSPECT', 'ASSURE'] as const,
  subTagline: 'Global Industrial Inspection & Quality Assurance',
  iso: 'ISO 9001:2015 Certified Company',
  pitch:
    'Independent third-party inspection, expediting and QA/QC for manufacturers and EPC projects — delivered from Hyderabad and Melbourne.',
  email: 'info@vinspeq.com', // TODO: confirm the public enquiry address
  phone: 'TODO: +91 XXXXX XXXXX', // TODO: add the real phone number
  phoneHref: '', // TODO: e.g. 'tel:+91XXXXXXXXXX' once the number is confirmed
  logoSrc: null as string | null, // TODO: set to '/logo.png' when the final logo file is supplied
  socials: [
    // TODO: replace with real profile URLs
    { label: 'LinkedIn', href: '#' },
    { label: 'X (Twitter)', href: '#' },
    { label: 'YouTube', href: '#' },
  ],
};

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services', mega: 'services' as const },
  { label: 'Industries', to: '/industries', mega: 'industries' as const },
  { label: 'Contact Us', to: '/contact' },
];

/* ───────────────────────── Services ───────────────────────── */

export type Service = {
  slug: string;
  title: string;
  short: string; // card / menu one-liner
  iso: IsoKey;
  featured?: boolean;
  subServices?: { title: string; text: string }[];
  overview: string[];
  deliverables: string[];
  process: { title: string; text: string }[];
  industries: string[]; // industry slugs
  related: string[]; // service slugs
};

export const SERVICES: Service[] = [
  {
    slug: 'third-party-inspection',
    title: 'Third-Party Inspection (TPI)',
    short: 'Independent stage, witness and final inspection at manufacturer works.',
    iso: 'inspector',
    featured: true,
    subServices: [
      {
        title: 'Mechanical Inspection Services',
        text: 'Pressure vessels, heat exchangers, piping, valves, rotating equipment and structural steel.',
      },
      {
        title: 'Electrical Inspection',
        text: 'Transformers, switchgear, MCCs, cables, motors and panels — routine and type-test witnessing.',
      },
      {
        title: 'Instrumentation Inspection',
        text: 'Transmitters, control valves, analysers and DCS/PLC cabinets, including calibration verification.',
      },
    ],
    overview: [
      'Our inspectors act as your independent eyes at the manufacturer’s works. We review the approved Inspection & Test Plan (ITP), attend hold and witness points, and verify that equipment is built to the purchase order, the approved drawings and the applicable codes.',
      'Every visit closes with a factual inspection report, and on final acceptance we issue an Inspection Release Note so the goods can ship with confidence.',
    ],
    deliverables: [
      'ITP review and agreement of hold / witness / review points',
      'Stage inspection during fabrication and assembly',
      'Dimensional and visual checks against approved drawings',
      'Material traceability and Mill Test Certificate (MTC) review',
      'Witnessing of pressure, performance and functional tests',
      'Inspection reports and Inspection Release Notes (IRN)',
    ],
    process: [
      { title: 'ITP review', text: 'Agree intervention points with client and vendor.' },
      { title: 'Stage inspection', text: 'Attend hold and witness points as fabrication progresses.' },
      { title: 'Final inspection', text: 'Dimensional, visual, test witnessing and documentation check.' },
      { title: 'Release', text: 'Report issued and Inspection Release Note raised.' },
    ],
    industries: ['oil-gas-chemicals', 'power-utilities', 'manufacturing-heavy-engineering', 'pharmaceuticals'],
    related: ['vendor-inspection', 'ndt', 'pre-shipment'],
  },
  {
    slug: 'vendor-inspection',
    title: 'Vendor Inspection & Management Services',
    short: 'Shop inspection and vendor coordination across your supply chain.',
    iso: 'weld',
    overview: [
      'We manage inspection across your vendor base so you have one consistent standard, one reporting format and one point of contact — regardless of how many suppliers a project uses.',
      'Our coordinators schedule visits against each vendor’s production plan, track open non-conformances to closure and keep your project team updated.',
    ],
    deliverables: [
      'Pre-inspection meetings (PIM) and kick-off with vendors',
      'Visit scheduling aligned to vendor production plans',
      'Stage and final inspection against approved ITPs',
      'Non-conformance reporting (NCR) and close-out tracking',
      'Consolidated inspection status reporting for the project',
    ],
    process: [
      { title: 'Vendor kick-off', text: 'Pre-inspection meeting and ITP agreement.' },
      { title: 'Scheduling', text: 'Inspection calendar mapped to production.' },
      { title: 'Inspection', text: 'Stage and final visits, NCRs raised where needed.' },
      { title: 'Status reporting', text: 'One consolidated view across every vendor.' },
    ],
    industries: ['oil-gas-chemicals', 'power-utilities', 'manufacturing-heavy-engineering', 'transportation'],
    related: ['third-party-inspection', 'expediting', 'vendor-assessment'],
  },
  {
    slug: 'qa-qc',
    title: 'QA / QC Services',
    short: 'Quality assurance and quality control resources for projects and shops.',
    iso: 'flange',
    overview: [
      'We provide qualified QA/QC engineers and inspectors to support projects in fabrication shops and at site — from document control and procedure review to day-to-day inspection.',
      'Our people work to your quality plan, or help you build one that fits the project and the applicable codes.',
    ],
    deliverables: [
      'Quality plan and ITP preparation and review',
      'Welding procedure (WPS/PQR) and welder qualification review',
      'Dimensional, visual and coating inspection',
      'Calibration status and measuring-equipment checks',
      'MDR / final documentation dossier compilation and review',
    ],
    process: [
      { title: 'Quality planning', text: 'Quality plan, ITP and procedures agreed.' },
      { title: 'Resource deployment', text: 'Qualified QA/QC personnel mobilised.' },
      { title: 'Inspection & control', text: 'Daily inspection and record keeping.' },
      { title: 'Dossier', text: 'MDR compiled, reviewed and handed over.' },
    ],
    industries: ['oil-gas-chemicals', 'manufacturing-heavy-engineering', 'power-utilities', 'food-beverage'],
    related: ['third-party-inspection', 'ndt', 'vendor-assessment'],
  },
  {
    slug: 'vendor-assessment',
    title: 'Vendor Assessment',
    short: 'Capability and quality-system audits before you place the order.',
    iso: 'clipboard',
    overview: [
      'Before a purchase order is placed, we assess whether a supplier can actually deliver: their facilities, manufacturing capability, quality management system and track record.',
      'You receive an objective, scored assessment report that supports vendor qualification and approved-vendor-list decisions.',
    ],
    deliverables: [
      'Facility, machinery and capacity assessment',
      'Quality management system and procedure audit',
      'Review of sub-supplier control and material traceability',
      'Personnel qualification and calibration records review',
      'Scored assessment report with recommendations',
    ],
    process: [
      { title: 'Questionnaire', text: 'Pre-assessment questionnaire issued to the vendor.' },
      { title: 'Site audit', text: 'On-site audit of facilities and quality system.' },
      { title: 'Scoring', text: 'Findings scored against agreed criteria.' },
      { title: 'Report', text: 'Assessment report and recommendation issued.' },
    ],
    industries: ['pharmaceuticals', 'food-beverage', 'manufacturing-heavy-engineering', 'oil-gas-chemicals'],
    related: ['vendor-inspection', 'qa-qc', 'third-party-inspection'],
  },
  {
    slug: 'fat',
    title: 'Factory Acceptance Testing (FAT)',
    short: 'Witnessing functional and performance tests before dispatch.',
    iso: 'factory',
    overview: [
      'Factory Acceptance Testing proves that equipment and systems work as specified before they leave the factory — when problems are still quick and cheap to fix.',
      'We review the FAT procedure, witness the tests, record results against acceptance criteria and track punch-list items to closure.',
    ],
    deliverables: [
      'FAT procedure and acceptance-criteria review',
      'Witnessing of functional, performance and run tests',
      'Verification of test instrument calibration',
      'Punch-list recording and close-out verification',
      'FAT report with test records and release recommendation',
    ],
    process: [
      { title: 'Procedure review', text: 'FAT procedure and criteria agreed.' },
      { title: 'Readiness check', text: 'Set-up, instruments and documentation verified.' },
      { title: 'Test witnessing', text: 'Tests performed and results recorded.' },
      { title: 'Punch list & report', text: 'Open points closed and report issued.' },
    ],
    industries: ['pharmaceuticals', 'food-beverage', 'power-utilities', 'manufacturing-heavy-engineering'],
    related: ['third-party-inspection', 'pre-shipment', 'qa-qc'],
  },
  {
    slug: 'ndt',
    title: 'Non-Destructive Testing (NDT)',
    short: 'Qualified-personnel UT, RT review, MPI, DPT and PMI support.',
    iso: 'utprobe',
    overview: [
      'NDT finds what visual inspection cannot. We provide qualified NDT personnel and review NDT carried out by others, so weld and material quality is verified without damaging the component.',
      'Results are reported against the applicable code and acceptance standard, with clear accept / reject decisions.',
    ],
    deliverables: [
      'Ultrasonic Testing (UT) of welds, plates and forgings',
      'Magnetic Particle (MPI) and Dye Penetrant (DPT) testing',
      'Radiographic film / digital image review',
      'Positive Material Identification (PMI) and hardness testing',
      'NDT procedure and personnel qualification review',
    ],
    process: [
      { title: 'Technique selection', text: 'Method and procedure matched to code.' },
      { title: 'Preparation', text: 'Surface, access and equipment checks.' },
      { title: 'Examination', text: 'Testing performed and indications recorded.' },
      { title: 'Evaluation', text: 'Results assessed against acceptance criteria.' },
    ],
    industries: ['oil-gas-chemicals', 'power-utilities', 'transportation', 'manufacturing-heavy-engineering'],
    related: ['third-party-inspection', 'qa-qc', 'vendor-inspection'],
  },
  {
    slug: 'expediting',
    title: 'Project Expediting Services',
    short: 'Progress tracking at vendor works to protect delivery dates.',
    iso: 'truck',
    overview: [
      'Late equipment delays whole projects. Our expeditors track progress at vendor works — drawings, materials, fabrication and testing — against the agreed schedule.',
      'We flag slippage early and work with the vendor on recovery plans, so you get facts rather than surprises.',
    ],
    deliverables: [
      'Desk and field (shop-visit) expediting',
      'Progress verification against vendor schedules',
      'Tracking of drawings, raw material and sub-orders',
      'Early warning of delays and recovery-plan follow-up',
      'Regular progress reports with photographs',
    ],
    process: [
      { title: 'Baseline', text: 'Vendor schedule and milestones agreed.' },
      { title: 'Tracking', text: 'Desk follow-up and scheduled shop visits.' },
      { title: 'Escalation', text: 'Slippage flagged with recovery actions.' },
      { title: 'Reporting', text: 'Progress reports issued to your team.' },
    ],
    industries: ['oil-gas-chemicals', 'power-utilities', 'transportation', 'manufacturing-heavy-engineering'],
    related: ['vendor-inspection', 'pre-shipment', 'third-party-inspection'],
  },
  {
    slug: 'pre-shipment',
    title: 'Pre-Shipment Inspection & Document Review',
    short: 'Final checks, packing verification and dossier review before dispatch.',
    iso: 'crate',
    overview: [
      'The last check before goods leave the vendor. We verify quantity, condition, marking and packing, and confirm the documentation package is complete and correct.',
      'Document review covers MTCs, test reports, calibration certificates and the MDR — so nothing is missing when the shipment arrives.',
    ],
    deliverables: [
      'Quantity, identification and marking verification',
      'Visual condition and preservation checks',
      'Packing, crating and shipping-mark inspection',
      'MTC, test report and certificate review',
      'MDR / dossier completeness review and release note',
    ],
    process: [
      { title: 'Document review', text: 'MDR and certificates checked for completeness.' },
      { title: 'Final visual', text: 'Quantity, marking and condition verified.' },
      { title: 'Packing check', text: 'Preservation, crating and shipping marks.' },
      { title: 'Release', text: 'Release note issued for dispatch.' },
    ],
    industries: ['oil-gas-chemicals', 'food-beverage', 'pharmaceuticals', 'transportation'],
    related: ['third-party-inspection', 'expediting', 'fat'],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

/* ───────────────────────── Industries ───────────────────────── */

export type Industry = {
  slug: string;
  title: string;
  iso: IsoKey;
  short: string; // menu one-liner
  text: string; // two lines
  services: string[]; // service slugs
};

export const INDUSTRIES: Industry[] = [
  {
    slug: 'oil-gas-chemicals',
    short: 'Upstream, refining & petrochemical equipment',
    title: 'Oil, Gas & Chemicals',
    iso: 'refinery',
    text: 'Static and rotating equipment, piping and valves for upstream, refining and petrochemical projects — inspected to code and to your ITP.',
    services: ['third-party-inspection', 'ndt', 'expediting', 'vendor-inspection'],
  },
  {
    slug: 'pharmaceuticals',
    short: 'Process skids, vessels & clean utilities',
    title: 'Pharmaceuticals',
    iso: 'pharma',
    text: 'Process skids, vessels and clean-utility systems where surface finish, documentation and FAT evidence matter as much as fit-up.',
    services: ['fat', 'vendor-assessment', 'qa-qc', 'pre-shipment'],
  },
  {
    slug: 'power-utilities',
    short: 'Transformers, switchgear & pressure parts',
    title: 'Power & Utilities',
    iso: 'power',
    text: 'Transformers, switchgear, pressure parts and balance-of-plant equipment — routine-test witnessing through to dispatch.',
    services: ['third-party-inspection', 'fat', 'expediting', 'ndt'],
  },
  {
    slug: 'transportation',
    short: 'Rolling stock, castings & fabrications',
    title: 'Transportation',
    iso: 'transport',
    text: 'Rolling-stock components, structural fabrications and castings, verified for dimensional accuracy, weld quality and traceability.',
    services: ['vendor-inspection', 'ndt', 'pre-shipment', 'expediting'],
  },
  {
    slug: 'food-beverage',
    short: 'Hygienic tanks, lines & packaging',
    title: 'Food & Beverage',
    iso: 'food',
    text: 'Hygienic tanks, process lines and packaging machinery, checked for finish, function and complete documentation before shipping.',
    services: ['fat', 'qa-qc', 'vendor-assessment', 'pre-shipment'],
  },
  {
    slug: 'manufacturing-heavy-engineering',
    short: 'Heavy fabrication & machined assemblies',
    title: 'Manufacturing & Heavy Engineering',
    iso: 'factory',
    text: 'Heavy fabrications, machined components and assemblies — stage inspection and QA/QC from raw material to final release.',
    services: ['third-party-inspection', 'qa-qc', 'vendor-inspection', 'ndt'],
  },
];

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);

/* ───────────────────────── Home & shared blocks ───────────────────────── */

export type LineIconKey = 'gear' | 'caliper' | 'material' | 'weld' | 'audit' | 'shield' | 'hardhat' | 'clock' | 'globe' | 'iso';

export const CAPABILITIES: { title: string; icon: LineIconKey }[] = [
  { title: 'Manufacturing & Engineering', icon: 'gear' },
  { title: 'Dimensional Inspection', icon: 'caliper' },
  { title: 'Material Inspection', icon: 'material' },
  { title: 'Welding & Fabrication QA', icon: 'weld' },
  { title: 'Supplier Audit & Quality Control', icon: 'audit' },
];

export const STATS = [
  // TODO: all four figures are placeholders — confirm with VINSPEQ before launch.
  { value: 10, suffix: '+', label: 'Years of combined field experience' }, // TODO:
  { value: 500, suffix: '+', label: 'Inspections completed' }, // TODO:
  { value: 120, suffix: '+', label: 'Vendors inspected' }, // TODO:
  { value: 2, suffix: '', label: 'Offices — India & Australia' },
];

export const PROCESS: { title: string; text: string; iso: IsoKey }[] = [
  {
    title: 'Enquiry & Scope',
    text: 'Tell us the equipment, vendor, location and codes. We confirm scope, inspector qualification and a quotation.',
    iso: 'globe',
  },
  {
    title: 'Inspection Planning (ITP)',
    text: 'We review the ITP, agree hold and witness points with you and the vendor, and schedule the visits.',
    iso: 'clipboard',
  },
  {
    title: 'On-site Inspection',
    text: 'A qualified inspector attends the vendor’s works: stage checks, dimensional and visual inspection, test witnessing.',
    iso: 'inspector',
  },
  {
    title: 'Report & Release Note',
    text: 'You receive a factual report, typically within 24–48 hours, and an Inspection Release Note on acceptance.', // TODO: confirm reporting turnaround
    iso: 'crate',
  },
];

export const WHY: { title: string; text: string; icon: LineIconKey }[] = [
  {
    title: 'Independent & impartial',
    text: 'We have no stake in the vendor or the outcome — only in what the equipment actually is.',
    icon: 'shield',
  },
  {
    title: 'Qualified inspectors',
    text: 'Engineers and inspectors matched to the discipline, the equipment and the governing code.',
    icon: 'hardhat',
  },
  {
    title: 'Fast reporting',
    text: 'Clear, photo-backed reports issued promptly after each visit, so decisions are not left waiting.',
    icon: 'clock',
  },
  {
    title: 'Global coverage',
    text: 'Coordinated from Hyderabad and Melbourne to reach vendors across India, Australia and beyond.',
    icon: 'globe',
  },
  {
    title: 'ISO 9001:2015 quality system',
    text: 'Our own work runs on a certified quality management system — planned, recorded and reviewed.',
    icon: 'iso',
  },
];

export type Office = {
  id: string;
  country: string;
  city: string;
  label: string;
  lines: string[];
  mapQuery: string;
  locality: string;
  region: string;
  postalCode: string;
  countryCode: string;
  street: string;
};

export const OFFICES: Office[] = [
  {
    id: 'hyderabad',
    country: 'India',
    city: 'Hyderabad',
    label: 'India — Hyderabad',
    lines: [
      '4th Floor, The Platina',
      'Sy. No. 134P, 132P, 136/3, 110P, 108P',
      'Gachibowli–Miyapur Road, Gachibowli',
      'Hyderabad, Telangana 500032',
    ],
    street: '4th Floor, The Platina, Sy. No. 134P, 132P, 136/3, 110P, 108P, Gachibowli–Miyapur Road, Gachibowli',
    locality: 'Hyderabad',
    region: 'Telangana',
    postalCode: '500032',
    countryCode: 'IN',
    mapQuery: 'The Platina, Gachibowli, Hyderabad, Telangana 500032',
  },
  {
    id: 'melbourne',
    country: 'Australia',
    city: 'Melbourne',
    label: 'Australia — Melbourne',
    lines: ['#103, 763 Bourke St', 'Docklands VIC 3008', 'Australia'],
    street: '#103, 763 Bourke St',
    locality: 'Docklands',
    region: 'VIC',
    postalCode: '3008',
    countryCode: 'AU',
    mapQuery: '763 Bourke St, Docklands VIC 3008, Australia',
  },
];

export const ABOUT = {
  intro:
    'VINSPEQ is an independent inspection and expediting company. We help buyers, EPC contractors and manufacturers verify that equipment is built right, documented right and delivered on time.',
  overview: [
    'Founded to give project teams a dependable, impartial presence at vendor works, VINSPEQ provides third-party inspection, vendor inspection management, QA/QC, factory acceptance testing, NDT, expediting and pre-shipment inspection.',
    'From offices in Hyderabad, India and Melbourne, Australia, we coordinate qualified inspectors to supplier facilities and project sites — and report back with facts you can act on.',
  ],
  // TODO: replace placeholder mission & vision with the approved statements.
  mission:
    'TODO: To give every client an independent, accurate and timely view of the equipment they are buying — so quality issues are found at the vendor’s works, not at site.',
  vision:
    'TODO: To be the inspection and expediting partner project teams trust first, across India, Australia and the markets they source from.',
  qualityPolicy: [
    'Deliver inspection and expediting services that meet client requirements and applicable codes.',
    'Remain independent and impartial in every assessment we make.',
    'Deploy competent, qualified personnel and keep their skills current.',
    'Continually improve our quality management system to ISO 9001:2015.',
  ],
};

export const CTA = {
  headline: 'Need an inspector on-site this week?',
  text: 'Send us the vendor, location and scope. We’ll confirm availability and a quotation quickly.',
  button: 'Request Inspection',
};

/* ───────────────────────── SEO ───────────────────────── */

export const SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'VINSPEQ | Third-Party Inspection & Expediting Services – Hyderabad & Melbourne',
    description:
      'Independent third-party inspection, vendor inspection, QA/QC, FAT, NDT, expediting and pre-shipment inspection. ISO 9001:2015 certified. Offices in Hyderabad, India and Melbourne, Australia.',
  },
  '/about': {
    title: 'About Us | VINSPEQ',
    description:
      'VINSPEQ is an independent, ISO 9001:2015 certified inspection and expediting company with offices in Hyderabad and Melbourne.',
  },
  '/services': {
    title: 'Inspection Services | VINSPEQ',
    description:
      'Third-party inspection, vendor inspection, QA/QC, vendor assessment, FAT, NDT, expediting and pre-shipment inspection services.',
  },
  '/industries': {
    title: 'Industries We Serve | VINSPEQ',
    description:
      'Inspection and expediting for oil, gas & chemicals, pharmaceuticals, power & utilities, transportation, food & beverage and heavy engineering.',
  },
  '/contact': {
    title: 'Contact Us | VINSPEQ',
    description: 'Request an inspection. VINSPEQ offices in Hyderabad, India and Melbourne, Australia.',
  },
};

export function seoFor(pathname: string) {
  const p = pathname.replace(/\/+$/, '') || '/';
  if (SEO[p]) return SEO[p];
  const m = p.match(/^\/services\/([^/]+)$/);
  const s = m ? getService(m[1]) : undefined;
  if (s) return { title: `${s.title} | VINSPEQ`, description: `${s.short} ${s.overview[0].split('. ')[0]}.` };
  return { title: 'Page not found | VINSPEQ', description: SEO['/'].description };
}
