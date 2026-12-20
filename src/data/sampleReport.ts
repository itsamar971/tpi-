/**
 * Sample inspection report: an illustration of the format VINSPEQ issues.
 * Every value here is illustrative, and client, vendor and project details are withheld.
 * Shown with a "Sample" watermark and a notice; never present it as a real job.
 */
export const SAMPLE_REPORT = {
  number: 'VQ-IR-SAMPLE-001',
  revision: '0',
  visit: 'Final inspection',
  header: [
    { k: 'Client', v: 'Withheld' },
    { k: 'Project', v: 'Withheld' },
    { k: 'Purchase order', v: 'Withheld' },
    { k: 'Vendor', v: 'Withheld' },
    { k: 'Location', v: 'Vendor works, India' },
    { k: 'Inspection date', v: 'DD/MM/YYYY' },
    { k: 'ITP reference', v: 'ITP-XXX-001, rev. 2' },
    { k: 'Inspector', v: 'Name withheld' },
  ],
  item: {
    description: 'Horizontal pressure vessel (separator), 1 no.',
    tag: 'V-XXXX',
    design: 'ASME Sec. VIII Div. 1',
    material: 'SA-516 Gr. 70 shell and heads',
    size: 'ID 1,800 mm × T/T 6,000 mm',
  },
  scope: [
    'Review of material test certificates against the purchase order',
    'Visual and dimensional inspection against the approved drawing',
    'Review of radiography films and NDT reports',
    'Witness of hydrostatic test',
    'Check of nameplate, marking and painting',
  ],
  checks: [
    { activity: 'Material test certificates', ref: 'PO / ASME Sec. II', point: 'R', result: 'Accepted' },
    { activity: 'Dimensional check: shell, heads, nozzles', ref: 'Drawing rev. 3', point: 'W', result: 'Accepted' },
    { activity: 'Nozzle orientation and projection', ref: 'Drawing rev. 3', point: 'W', result: 'Accepted with NCR' },
    { activity: 'Weld visual inspection', ref: 'ASME Sec. VIII UW-35', point: 'W', result: 'Accepted' },
    { activity: 'Radiography film review', ref: 'ASME Sec. V Art. 2', point: 'R', result: 'Accepted' },
    { activity: 'Hydrostatic test, 1.3 × MAWP, 60 min hold', ref: 'ASME Sec. VIII UG-99', point: 'H', result: 'Accepted' },
    { activity: 'Surface preparation and DFT', ref: 'Painting spec.', point: 'W', result: 'Accepted' },
    { activity: 'Nameplate and stamping', ref: 'ASME Sec. VIII UG-116', point: 'R', result: 'Accepted' },
  ],
  measurements: [
    { feature: 'Shell inside diameter', required: '1,800 ± 9 mm', measured: '1,804 mm' },
    { feature: 'Tangent-to-tangent length', required: '6,000 ± 6 mm', measured: '5,997 mm' },
    { feature: 'Nozzle N3 projection', required: '250 ± 3 mm', measured: '256 mm' },
    { feature: 'Hydrotest pressure', required: '19.5 barg', measured: '19.6 barg' },
    { feature: 'Paint DFT (average)', required: '≥ 240 µm', measured: '262 µm' },
  ],
  ncrs: [
    {
      number: 'NCR-SAMPLE-01',
      finding: 'Nozzle N3 projection measured 256 mm against 250 ± 3 mm on the drawing.',
      action: 'Vendor to submit a concession request or trim and re-weld the nozzle. Re-inspection required before release.',
      status: 'Open',
    },
  ],
  conclusion:
    'The vessel meets the drawing and the ITP except for NCR-SAMPLE-01. An inspection release note will be issued once the NCR is closed and the nozzle has been re-inspected.',
  photos: ['General arrangement', 'Hydrostatic test gauge', 'Nozzle N3 measurement', 'Nameplate'],
};

export const POINT_LEGEND = [
  { k: 'H', v: 'Hold point: work stops until the inspector attends' },
  { k: 'W', v: 'Witness point: the inspector is notified and may attend' },
  { k: 'R', v: 'Review: documents are checked' },
];
