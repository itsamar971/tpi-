/**
 * Longer page copy, kept apart from site.ts so the core data stays readable.
 * Rule for every line here: no invented numbers, clients or results. Facts only the owner
 * can confirm (turnaround, coverage, hours) live in site.ts COMPANY / CONTACT_FACTS and
 * stay hidden while empty.
 */

/* ───────────────────────── Home ───────────────────────── */

export const HOME = {
  audience: 'For EPC contractors, plant owners and manufacturers buying equipment from vendors in India, Australia and beyond.',
  sampleBullets: ['Every reading set against its requirement', 'Every non-conformance tracked until it is closed', 'Photographs behind every finding'],
  problems: [
    {
      title: 'Your vendor is a long way from your team',
      text: 'We attend the works for you, at the points your ITP calls for, and report what we saw the same way every time.',
    },
    {
      title: 'No inspector is free this week',
      text: 'We supply a qualified inspector for a single visit, a full order or a whole vendor list, without adding to your headcount.',
    },
    {
      title: 'A problem reached site and the next batch is due to ship',
      text: 'We inspect the next batch at the vendor before it leaves, so the same fault is not shipped twice.',
    },
  ],
};

/** One line under each capability tile, keyed by tile title. */
export const CAPABILITY_TEXT: Record<string, string> = {
  'Manufacturing & Engineering': 'Fabrication, machining and assembly checked stage by stage',
  'Dimensional Inspection': 'Measured against the approved drawing, every reading recorded',
  'Material Inspection': 'Certificates, markings and heat numbers traced to the order',
  'Welding & Fabrication QA': 'Procedures, welder qualifications and finished welds reviewed',
  'Supplier Audit & Quality Control': 'Vendor systems and capacity assessed before and during the order',
};

/* ───────────────────────── Services ───────────────────────── */

export type ServiceCopy = {
  use: string; // card line: when you would use it
  problem: string; // third overview paragraph
  when: string[];
  codes: string[]; // TODO: confirm against inspector qualifications
  steps: string[]; // a longer line for each of the service's four steps, in order
  faq: { q: string; a: string }[];
};

export const SERVICE_COPY: Record<string, ServiceCopy> = {
  'third-party-inspection': {
    use: 'When you need an impartial check at the vendor’s works.',
    problem:
      'A vendor’s own quality team reports to the vendor. An independent inspector reports to you, so problems are named while they are still cheap to fix.',
    when: [
      'Equipment is built to a code and your contract requires third-party witness',
      'Your team cannot attend every hold point at a remote vendor',
      'A new vendor is building to your specification for the first time',
      'An insurer, lender or end client asks for independent verification',
    ],
    codes: ['ASME Sec. VIII', 'ASME B31.3', 'API 598', 'AWS D1.1', 'ISO 3834'],
    steps: [
      'We read the ITP, drawings and order, and agree with you and the vendor where we hold, witness or review.',
      'We attend the agreed points as production moves, so problems are raised while the work can still be changed.',
      'At the end we check dimensions, finish and tests, and confirm the documents match what was built.',
      'You receive the report, and a release note when the item meets the requirement.',
    ],
    faq: [
      { q: 'Do you work to our ITP or your own?', a: 'Yours. If there is no ITP yet, we draft one from the order and the governing code for you and the vendor to approve.' },
      { q: 'Can you cover mechanical, electrical and instrumentation on one order?', a: 'Yes. We assign inspectors by discipline and issue one report format across all of them.' },
      { q: 'What happens if an item fails?', a: 'We raise a non-conformance report, agree the action with you and the vendor, and re-inspect before any release.' },
    ],
  },
  'vendor-inspection': {
    use: 'When one project buys from many vendors.',
    problem:
      'With ten vendors and ten report formats, nobody can see the whole picture. One coordinator, one standard and one status view fix that.',
    when: [
      'A project has many vendors across several regions',
      'Your procurement team needs one status view of inspections',
      'Non-conformances are open at several vendors at once',
      'Inspection is outsourced and you want a single point of contact',
    ],
    codes: ['Client ITPs and specifications', 'ASME Sec. VIII', 'API 598', 'ISO 3834'],
    steps: [
      'A pre-inspection meeting with each vendor fixes the ITP, the contacts and the notice period for visits.',
      'Visits are planned against each vendor’s production schedule, not a generic calendar.',
      'Stage and final visits follow the ITP; non-conformances are raised and tracked to closure.',
      'You receive one consolidated status across every vendor, every order and every open point.',
    ],
    faq: [
      { q: 'Do we still get individual reports?', a: 'Yes. Every visit has its own report, and the status summary links them together.' },
      { q: 'Can you take over inspections already in progress?', a: 'Yes. We review what has been done, agree the remaining points and continue from there.' },
      { q: 'Who talks to the vendors?', a: 'Our coordinator, on your behalf, copying your team on anything that needs a decision.' },
    ],
  },
  'qa-qc': {
    use: 'When you need inspectors inside your team for a period.',
    problem:
      'Peaks in fabrication or construction need more QA/QC people than you carry. We place qualified people for the duration, working to your procedures.',
    when: [
      'A shutdown, expansion or construction phase needs extra QA/QC cover',
      'Your quality plan calls for resident inspection at a vendor',
      'Records and dossiers have fallen behind production',
      'A client requires named, qualified QA/QC personnel on the job',
    ],
    codes: ['Project quality plan', 'ISO 9001', 'ASME Sec. IX', 'AWS D1.1'],
    steps: [
      'We agree the quality plan, ITP and procedures the person will work to before they start.',
      'A qualified inspector is mobilised for the role, with the agreed reporting line into your team.',
      'Daily inspection, surveillance and record keeping, with issues raised the same day.',
      'Records are compiled into the dossier, reviewed and handed over at the end of the work.',
    ],
    faq: [
      { q: 'Is the person resident or visiting?', a: 'Either. Resident at a vendor or site, or periodic visits, depending on what the quality plan needs.' },
      { q: 'Whose procedures do they follow?', a: 'Yours, or the project’s. Where none exist, we propose procedures for your approval.' },
      { q: 'Do they keep the records?', a: 'Yes. Record keeping and dossier compilation are part of the role.' },
    ],
  },
  'vendor-assessment': {
    use: 'Before you place an order with a new supplier.',
    problem:
      'A brochure and a price do not show whether a works can build to your code on your schedule. An on-site assessment does.',
    when: [
      'You are qualifying a vendor for an approved list',
      'A low bid comes from a supplier you have not used',
      'A vendor has moved works, changed owners or added capacity',
      'Repeated non-conformances point to a system problem',
    ],
    codes: ['ISO 9001', 'ISO 3834', 'Client vendor questionnaire'],
    steps: [
      'The vendor completes a questionnaire on facilities, quality system, people and references.',
      'We visit the works to see the equipment, the shop floor, the records and the people.',
      'Findings are scored against the criteria agreed with you before the visit.',
      'You receive a report with the scores, the evidence and a clear recommendation.',
    ],
    faq: [
      { q: 'Can you use our questionnaire?', a: 'Yes. We use your criteria where you have them, or ours where you do not.' },
      { q: 'Do you assess capacity as well as quality?', a: 'Yes. Machines, workload and people are part of every assessment.' },
      { q: 'Is the vendor told the result?', a: 'Only if you decide so. The report belongs to you.' },
    ],
  },
  fat: {
    use: 'Before a skid, panel or machine leaves the factory.',
    problem:
      'Fixing a fault at site costs far more than fixing it in the factory. Factory acceptance testing proves the equipment works before it ships.',
    when: [
      'A packaged skid, panel or machine is built to your specification',
      'The contract carries a performance guarantee',
      'Site installation time is short and leaves no room for rework',
      'Software, controls or interlocks need to be proven with the hardware',
    ],
    codes: ['Approved FAT procedure', 'IEC 61439', 'IEC 62381', 'Client specifications'],
    steps: [
      'We review the FAT procedure and acceptance criteria and agree them with you and the vendor.',
      'Before testing starts we check set-up, calibrated instruments and the documents.',
      'Each test is witnessed and every result recorded against its criterion.',
      'Open points go on a punch list; the report is issued once they are agreed.',
    ],
    faq: [
      { q: 'Can you witness on our behalf?', a: 'Yes. We attend the FAT as your representative and report each result to you.' },
      { q: 'What if a test fails?', a: 'It goes on the punch list with the agreed action, and we witness the re-test.' },
      { q: 'Do you need the procedure in advance?', a: 'Yes, so the criteria are agreed before testing starts.' },
    ],
  },
  ndt: {
    use: 'When welds and materials must be proven without cutting them.',
    problem:
      'Many defects that matter are inside the weld or the plate. Non-destructive testing finds them while the item can still be repaired.',
    when: [
      'The code or your specification requires volumetric or surface examination',
      'A weld repair needs to be checked before release',
      'Material identity must be confirmed by PMI',
      'A vendor’s NDT results need an independent review',
    ],
    codes: ['ASME Sec. V', 'ISO 9712', 'ASNT SNT-TC-1A', 'ISO 17640'],
    steps: [
      'We match the method and procedure to the code, the material and the defect you need to find.',
      'Surfaces, access, equipment and calibration are checked before testing begins.',
      'The examination is carried out and every indication recorded with its location.',
      'Results are judged against the acceptance criteria and reported with the evidence.',
    ],
    faq: [
      { q: 'Which methods do you cover?', a: 'Ultrasonic, radiography film review, magnetic particle, dye penetrant and PMI, as listed for this service.' },
      { q: 'Can you review the vendor’s radiographs?', a: 'Yes. Film or digital review against the code is a common request.' },
      { q: 'Are technicians qualified?', a: 'NDT is carried out by personnel qualified for the method, to the standard your order names.' },
    ],
  },
  expediting: {
    use: 'When delivery dates matter as much as quality.',
    problem:
      'Most late deliveries were visible weeks before they happened. Expediting finds the slip early, while there is still time to recover it.',
    when: [
      'Long-lead items sit on the project’s critical path',
      'A vendor’s progress reports do not match what is on the shop floor',
      'Sub-orders for castings, forgings or bought-out items are at risk',
      'Your team needs regular progress reports without chasing vendors',
    ],
    codes: ['Purchase order schedule', 'Vendor progress reports'],
    steps: [
      'We agree the baseline schedule and milestones with the vendor, including their own sub-orders.',
      'Progress is followed by desk contact and by shop visits that see the actual work.',
      'Slippage is flagged with its cause and a recovery action, and escalated when needed.',
      'You receive regular progress reports in one format across all orders.',
    ],
    faq: [
      { q: 'Desk or field expediting?', a: 'Both. Desk follow-up for routine progress, shop visits when the reports need checking.' },
      { q: 'Can it be combined with inspection?', a: 'Yes. One visit can cover progress and inspection points together.' },
      { q: 'Do you chase the vendor’s suppliers?', a: 'Yes, where the sub-order affects your delivery date.' },
    ],
  },
  'pre-shipment': {
    use: 'Right before goods leave the vendor.',
    problem:
      'Once goods ship, missing parts, wrong markings and incomplete documents become your problem at site. The last check is the cheapest one.',
    when: [
      'Goods are shipped overseas or to a remote site',
      'Payment is released against shipment',
      'The documentation package must be complete on arrival',
      'Packing must survive long transport or storage',
    ],
    codes: ['Purchase order and packing list', 'Client preservation specification', 'ISPM 15 (wooden packing)'],
    steps: [
      'The dossier, certificates and test reports are checked for completeness against the order.',
      'Quantity, identification, marking and condition are verified item by item.',
      'Preservation, crating and shipping marks are checked against the specification.',
      'A release note is issued so the shipment can leave and payment can follow.',
    ],
    faq: [
      { q: 'Do you check the documents too?', a: 'Yes. Document review is part of this service, not an extra.' },
      { q: 'Can you supervise loading?', a: 'Tell us when you enquire and we include it in the scope.' },
      { q: 'What if something is missing?', a: 'It is recorded, the vendor is told, and the release waits until it is resolved.' },
    ],
  },
};

/** What we need from the client to start any service. */
export const CLIENT_INPUTS = ['Purchase order, or its technical part', 'Approved drawings and datasheets', 'ITP, or the code to draft one from', 'Vendor name, works address and contact'];

export const FAMILY_CHOOSE: Record<string, string> = {
  'Inspection & testing':
    'Choose these when an item has to be proven against its drawing, code or test before it is accepted. They can be ordered for one item or a whole order.',
  'Supply chain':
    'Choose these when the risk is in the vendor rather than the item: an unknown supplier, many suppliers at once, or a delivery date that cannot move.',
  'Quality resourcing': 'Choose this when you need qualified QA/QC people inside your team for a period, at a vendor or at site, working to your procedures.',
};

export const SERVICES_FAQ: { q: string; a: string }[] = [
  { q: 'How quickly can an inspector attend?', a: 'It depends on the vendor’s location and the notice the vendor gives. Send the dates with your enquiry and we confirm availability with the quotation.' },
  { q: 'Do you work to our ITP or yours?', a: 'Yours. If you do not have one, we draft it from the order and the code for your approval.' },
  { q: 'Which codes do you cover?', a: 'The codes named in your order. The common ones for each sector are listed on the industry pages.' },
  { q: 'Can you inspect outside India and Australia?', a: 'Tell us where the vendor is. We coordinate from Hyderabad and Melbourne and confirm coverage for each enquiry.' },
  { q: 'How is inspection priced?', a: 'Per visit or per day, depending on scope. We quote once we know the item, the vendor location and the inspection points.' },
];

/* ───────────────────────── Industries ───────────────────────── */

export type IndustryCopy = {
  risk: string;
  intro2: string;
  checks: Record<string, string>; // what we check, keyed by equipment line
  findings: string[];
  why: Record<string, string>; // why each service matters here, keyed by service slug
};

export const INDUSTRY_COPY: Record<string, IndustryCopy> = {
  'oil-gas-chemicals': {
    risk: 'A leak at a flange or a weld here is a safety event, not a quality one.',
    intro2: 'Pressure equipment, valves and piping are inspected against their code and the project specification before they reach site.',
    checks: {
      'Pressure vessels, columns and separators': 'Material traceability, weld records, dimensions, hydrotest',
      'Shell-and-tube and air-cooled heat exchangers': 'Tube-to-tubesheet welds, bundle dimensions, pressure tests',
      'Valves, actuators and piping spools': 'Shell and seat tests, dimensions, marking, end preparation',
      'Pumps, compressors and rotating packages': 'Run tests, vibration, alignment, nameplate data',
      'Storage tank plates and structural steel': 'Plate certificates, cutting dimensions, coating thickness',
    },
    findings: ['Nozzle orientation or projection outside tolerance', 'Material certificates that do not match heat numbers', 'Hydrotest gauges out of calibration', 'Weld repairs not recorded on the map', 'Coating thickness below specification'],
    why: {
      'third-party-inspection': 'Code-stamped pressure equipment needs witnessed hold points.',
      ndt: 'Radiography and ultrasonic testing prove the welds that hold pressure.',
      expediting: 'Long-lead vessels and valves often sit on the critical path.',
      'vendor-inspection': 'Projects buy from many vendors at once and need one standard.',
    },
  },
  pharmaceuticals: {
    risk: 'Surface finish, cleanability and documentation decide whether equipment can be validated.',
    intro2: 'We check hygienic finish, welds and the turnover documents that qualification depends on.',
    checks: {
      'Process vessels and reactors': 'Internal finish, weld quality, nozzle positions, pressure tests',
      'Process skids and clean-utility systems': 'Slopes, drainability, instrument tagging, FAT',
      'Purified water and WFI distribution': 'Orbital weld logs, borescope records, passivation reports',
      'Filling and packaging lines': 'Function tests, guarding, change parts, documentation',
      'Documentation packages and turnover dossiers': 'Completeness against the URS, traceability of materials',
    },
    findings: ['Surface roughness above the specified Ra', 'Dead legs or slopes that stop drainage', 'Missing weld logs or borescope records', 'Material certificates without 3.1 traceability', 'FAT protocols signed before tests were run'],
    why: {
      fat: 'Factory testing proves function before validation starts at site.',
      'vendor-assessment': 'GMP equipment needs vendors with a proven quality system.',
      'qa-qc': 'Turnover packages need dedicated record keeping.',
      'pre-shipment': 'Clean equipment must be packed to stay clean in transit.',
    },
  },
  'power-utilities': {
    risk: 'Transformers and switchgear are long-lead items, and a failure in service stops supply.',
    intro2: 'We witness routine and type tests, check pressure parts and follow long-lead items through to dispatch.',
    checks: {
      'Power and distribution transformers': 'Routine tests, ratio, losses, insulation, tank pressure test',
      'Switchgear and control panels': 'Wiring checks, functional tests, insulation, IP rating',
      'Boiler pressure parts and piping': 'Material, weld NDT, hydrotest, IBR documentation',
      'Cables, busducts and balance-of-plant items': 'Routine tests, drum marking, dimensions',
      'Steel structures and towers': 'Dimensions, galvanising thickness, bolt fit-up',
    },
    findings: ['Routine test results outside the guaranteed values', 'Missing or wrong rating plate data', 'Galvanising thickness below specification', 'Wiring that does not match the approved schematic', 'IBR forms incomplete at dispatch'],
    why: {
      'third-party-inspection': 'Routine and type tests need an independent witness.',
      fat: 'Panels and control systems are proven with power on before shipping.',
      expediting: 'Transformers and switchgear have the longest lead times.',
      ndt: 'Boiler pressure parts need examined welds.',
    },
  },
  transportation: {
    risk: 'Structural welds and castings carry fatigue loads for decades in service.',
    intro2: 'We check weld quality, dimensions and traceability on structures, castings and components.',
    checks: {
      'Bogie frames and welded structures': 'Weld quality level, dimensions, NDT records',
      'Castings and forgings': 'Material certificates, surface defects, machining allowances',
      'Machined components and assemblies': 'Dimensions, fits, surface finish, marking',
      'Interior and exterior fabrications': 'Fit-up, finish, coating, assembly checks',
      'Fasteners and bought-out items': 'Grade marking, certificates, quantities',
    },
    findings: ['Weld profiles outside the quality level', 'Casting porosity found at machining', 'Missing traceability on bought-out items', 'Dimensional drift across a production batch', 'Coating defects at edges and welds'],
    why: {
      'vendor-inspection': 'Rolling stock is built from many components at many vendors.',
      ndt: 'Fatigue-loaded welds and castings need examination.',
      'pre-shipment': 'Large components need checked packing and marking.',
      expediting: 'One late component can stop an assembly line.',
    },
  },
  'food-beverage': {
    risk: 'Hygienic design and finish decide whether equipment can be cleaned and kept clean.',
    intro2: 'We check finish, welds, function and documentation before hygienic equipment leaves the vendor.',
    checks: {
      'Hygienic tanks and vessels': 'Internal finish, weld quality, nozzle positions, leak tests',
      'Process lines and CIP systems': 'Slopes, spray coverage, instrument positions',
      'Filling, capping and packaging machinery': 'Function, speed, changeover, guarding',
      'Conveyors and material handling': 'Alignment, belt tracking, guarding, finish',
      'Surface finish and weld records': 'Roughness readings, weld logs, passivation',
    },
    findings: ['Crevices and rough welds in product-contact areas', 'Spray devices that do not cover the tank', 'Wrong gasket material for the product', 'Machine output below the contracted rate at FAT', 'Missing food-contact material declarations'],
    why: {
      fat: 'Filling and packaging lines are proven at rate before shipping.',
      'qa-qc': 'Hygienic fabrication needs close weld and finish control.',
      'vendor-assessment': 'Hygienic fabricators need a proven process.',
      'pre-shipment': 'Equipment must arrive clean, sealed and complete.',
    },
  },
  'manufacturing-heavy-engineering': {
    risk: 'Large fabrications are hard to repair once they leave the shop and expensive to move twice.',
    intro2: 'We follow heavy fabrications from raw material to final release, so faults are fixed where the tools are.',
    checks: {
      'Heavy fabrications and weldments': 'Fit-up, weld quality, distortion, dimensions',
      'Machined parts and assemblies': 'Dimensions, fits, runout, surface finish',
      'Gearboxes and mechanical drives': 'Run tests, noise, temperature, backlash',
      'Cranes, lifting and material handling': 'Load tests, brakes, limits, certification',
      'Castings and forgings': 'Material, heat treatment records, surface defects',
    },
    findings: ['Distortion after welding outside tolerance', 'Machining datums that do not match the drawing', 'Load test certificates missing or unsigned', 'Heat treatment charts that do not match the cycle', 'Lifting lugs without NDT records'],
    why: {
      'third-party-inspection': 'Stage inspection catches distortion before machining.',
      'qa-qc': 'Long fabrication runs benefit from resident inspection.',
      'vendor-inspection': 'Large orders are split across several shops.',
      ndt: 'Structural and lifting welds need examination.',
    },
  },
};

export const INDUSTRIES_INTRO2 = 'Each sector has its own codes, its own failure modes and its own paperwork. We send inspectors who know which ones apply.';

/* ───────────────────────── How we work ───────────────────────── */

/** Longer text for each of the four process steps, in order. */
export const PROCESS_DETAIL = [
  'Send us the equipment, vendor, location and governing code. We confirm the scope, the inspector qualification needed and a quotation, so nothing is assumed.',
  'We review the ITP and agree the hold, witness and review points with you and the vendor. Visits are then scheduled against the vendor’s production plan.',
  'A qualified inspector attends the works at each agreed point: stage checks, dimensional and visual inspection, test witnessing and document review.',
  'You receive a factual report with photographs. When the item meets the requirement, an inspection release note follows so it can ship.',
];

export const POINT_EXAMPLES: Record<string, string> = {
  H: 'Example: the hydrostatic test. The vendor may not proceed until it has been witnessed.',
  W: 'Example: weld visual inspection. If the inspector cannot attend, work continues and records are reviewed later.',
  R: 'Example: material test certificates, checked against the order before release.',
};

/** Format of each record. Timing stays out until it is confirmed (CONTACT_FACTS.reportTurnaround). */
export const RECORD_FORMAT: Record<string, string> = {
  'Inspection report': 'PDF, numbered and revision-controlled, with photographs',
  'Inspection release note': 'One page, signed, referencing the report and the order',
  'Non-conformance report': 'Numbered, with status kept open until closed',
  'Document review record': 'A checklist against the order and the ITP',
};

export const BEFORE_FIRST_VISIT = [
  { title: 'Send the documents', text: 'Purchase order, approved drawings, datasheets and the ITP, or the code to draft one from.' },
  { title: 'Name the contacts', text: 'Your project contact and the vendor’s quality contact, so visits are planned directly.' },
  { title: 'Agree the notice period', text: 'How many working days’ notice the vendor gives before each hold or witness point.' },
  { title: 'Tell the vendor', text: 'A short note to the vendor that VINSPEQ inspects on your behalf.' },
];

/* ───────────────────────── About ───────────────────────── */

export const VALUES = [
  { title: 'Impartial', text: 'We report what the item is, not what anyone hopes it is.' },
  { title: 'Exact', text: 'Every finding is tied to a requirement, a reading and a photograph.' },
  { title: 'Prompt', text: 'Reports go out quickly, because decisions wait on them.' },
];

export const WHO_WE_WORK_FOR = [
  { title: 'EPC contractors', text: 'Inspection and expediting across the vendor list of a project.' },
  { title: 'Plant owners and operators', text: 'Independent checks on equipment bought for new plant, shutdowns and spares.' },
  { title: 'Equipment manufacturers', text: 'Inspection of their own sub-suppliers, and third-party witness their clients ask for.' },
  { title: 'Traders and buyers', text: 'Pre-shipment checks before payment is released against goods.' },
];

/* ───────────────────────── Quality ───────────────────────── */

export const QUALITY_INTRO =
  'The policy is not a poster. It is applied through planned inspections, controlled report formats, records kept for every visit, and the audits that ISO 9001 certification requires.';

export const ISO_MEANING =
  'For you, ISO 9001 means our work is planned, recorded and reviewed in the same way every time, and that an outside certification body checks that it is.';

/** Codes grouped by discipline. TODO: confirm against inspector qualifications. */
export const CODE_GROUPS = [
  { title: 'Pressure equipment and piping', codes: ['ASME Sec. I', 'ASME Sec. VIII', 'ASME B31.3', 'API 650', 'IBR (Indian Boiler Regulations)'] },
  { title: 'Valves and rotating equipment', codes: ['API 598', 'API 6D'] },
  { title: 'Welding', codes: ['ASME Sec. IX', 'AWS D1.1', 'ISO 3834', 'EN ISO 5817', 'EN 15085'] },
  { title: 'Non-destructive testing', codes: ['ASME Sec. V', 'ISO 9712', 'ASNT SNT-TC-1A'] },
  { title: 'Electrical', codes: ['IEC 60076', 'IEC 62271', 'IEC 61439', 'AS/NZS standards'] },
  { title: 'Hygienic and pharmaceutical', codes: ['ASME BPE', '3-A Sanitary Standards', 'EHEDG guidelines', 'ISPE baseline guides', 'cGMP documentation practice'] },
];

/** TODO: how our own work is checked (report review, competence checks, feedback). Hidden while empty. */
export const OWN_CHECKS: { title: string; text: string }[] = [];

/* ───────────────────────── Locations ───────────────────────── */

export const TIME_ZONES = 'Hyderabad works on India Standard Time (UTC+5:30). Melbourne works on Australian Eastern Time (UTC+10, UTC+11 in summer).';

/* ───────────────────────── Contact ───────────────────────── */

export const ENQUIRY_INCLUDES = ['The equipment and its quantity', 'The vendor and the works location', 'The governing code or specification', 'The dates of the inspection points', 'Your purchase order number, if there is one'];

export const NEXT_STEPS = [
  { title: 'We review your enquiry', text: 'Scope, location and code are checked, and we ask if anything is missing.' },
  { title: 'You receive a quotation', text: 'With the inspector qualification, the visits planned and the price.' },
  { title: 'We confirm and plan', text: 'Once approved, we contact the vendor and schedule the first visit.' },
];

/** Facts that only the owner can supply. Text that depends on them stays hidden while null. */
export const CONTACT_FACTS = {
  replyTime: null as string | null, // TODO: e.g. 'one working day'
  reportTurnaround: null as string | null, // TODO: e.g. 'within 24 hours of the visit'
  officeHours: null as string | null, // TODO: e.g. 'Monday to Friday, 9:00 to 18:00 local time'
  coverage: null as string | null, // TODO: regions each office covers
};

export const SAMPLE_INTRO =
  'How to read it: each check names the document it was made against and its point (H, W or R). Results in rust are open. A non-conformance stays open until it is closed and re-inspected.';
