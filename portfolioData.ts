export type ProjectCategory =
  | 'data-cleaning'
  | 'dashboards'
  | 'workflow-trackers'
  | 'billing'
  | 'records';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: ProjectCategory;
  label: string;
  sheetId: string;
  sourceUrl: string;
}

export function getProjectCardPreview(project: ProjectItem): {
  columns: [string, string, string];
  rows: Array<[string, string, string]>;
} {
  switch (project.category) {
    case 'workflow-trackers':
      return {
        columns: ['Workflow Step', 'Owner', 'Status'],
        rows: [
          ['Intake & Validation', 'KC', 'Verified'],
          ['Milestone Tracking', 'KC', 'Organized'],
          ['SOP Handoff Audit', 'KC', 'Complete'],
        ],
      };
    case 'dashboards':
      return {
        columns: ['Metric Layer', 'Scope', 'Status'],
        rows: [
          ['KPI Summary View', project.label, 'Active'],
          ['Trend & Variance', 'Formula-Driven', 'Verified'],
          ['Executive Rollup', 'Audit-Ready', 'Updated'],
        ],
      };
    case 'billing':
      return {
        columns: ['Billing Stage', 'Check', 'Balance'],
        rows: [
          ['Line-Item Ledger', 'Cross-Checked', 'Matched'],
          ['Invoice Reconciliation', 'Verified', 'Balanced'],
          ['Statement Summary', 'Audited', 'Current'],
        ],
      };
    case 'records':
      return {
        columns: ['Record Group', 'Documentation', 'Status'],
        rows: [
          ['Primary Directory', 'Standardized', 'Verified'],
          ['Compliance Fields', 'Validated', 'Complete'],
          ['Archival Log', 'Structured', 'Active'],
        ],
      };
    case 'data-cleaning':
      return {
        columns: ['Field Check', 'Rule Applied', 'Result'],
        rows: [
          ['Duplicate Removal', 'Exact & Fuzzy', 'Cleaned'],
          ['Format Standardization', 'Schema Rules', 'Normalized'],
          ['Validation Audit', 'QA Pass', 'Verified'],
        ],
      };
  }
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface ToolItem {
  name: string;
  detail: string;
  iconKey:
    | 'excel'
    | 'sheets'
    | 'appscript'
    | 'airtable'
    | 'shopify'
    | 'merchant'
    | 'finale'
    | 'asm'
    | 'zendesk'
    | 'chargebee'
    | 'slack'
    | 'teams'
    | 'trello'
    | 'workspace';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  note: string;
  author: string;
  source: string;
  initials: string;
}

export const PROFILE_IMAGE_URL = '/assets/aistudio/profile_f69ffc38.jpg';

export const CONTACT_LINKS = {
  emailCompose:
    'https://mail.google.com/mail/?view=cm&fs=1&to=katrinacalvez@gmail.com&su=Portfolio%20Inquiry',
  emailAddress: 'katrinacalvez@gmail.com',
  calendlyUrl: 'https://calendly.com/katrinacalvez/30min',
  whatsapp: 'https://wa.me/639177609826',
  linkedin: 'https://www.linkedin.com/in/katrina-rose-calvez-2b1034176',
};

export const categoryLabels: Array<[ProjectCategory | 'all', string]> = [
  ['all', 'All Systems'],
  ['data-cleaning', 'Data Cleaning & Validation'],
  ['dashboards', 'Dashboards & Reporting'],
  ['workflow-trackers', 'Workflow Trackers'],
  ['billing', 'Billing & Finance'],
  ['records', 'Records & Documentation'],
];

export const categoryTools: Record<ProjectCategory, string[]> = {
  'data-cleaning': ['Data validation', 'Records cleanup', 'Spreadsheet QA'],
  dashboards: ['Google Sheets', 'Reporting dashboard', 'Operational review'],
  'workflow-trackers': ['Workflow tracker', 'Task status', 'Team coordination'],
  billing: ['Billing tracker', 'Reconciliation', 'Finance records'],
  records: ['Records management', 'Documentation', 'Vendor matrix'],
};

export const categoryToPreview: Record<ProjectCategory, [string, string, string, string]> = {
  dashboards: ['Report Tab', 'Summary View', 'Review Status', 'Notes'],
  billing: ['Invoice Item', 'Billing Stage', 'Review Status', 'Notes'],
  'workflow-trackers': ['Task / Person', 'Workflow Stage', 'Review Status', 'Notes'],
  records: ['Record Item', 'Documentation Stage', 'Review Status', 'Notes'],
  'data-cleaning': ['Data Field', 'Validation Stage', 'Review Status', 'Notes'],
};

export const projects: ProjectItem[] = [
  {
    id: '01',
    title: 'Workflow Mapping & Onboarding SOP Dashboard',
    client: 'SilverPath Senior Transitions',
    category: 'workflow-trackers',
    label: 'Operations',
    sheetId: '163psQY-Yh0uNZT_XCRRWd5KqAEAuLgrQ62m4ey46No4',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/163psQY-Yh0uNZT_XCRRWd5KqAEAuLgrQ62m4ey46No4/edit?usp=drive_link',
  },
  {
    id: '02',
    title: 'Pathfinder Immigration Law Lead & Revenue Dashboard',
    client: 'Pathfinder Immigration Law Group',
    category: 'dashboards',
    label: 'Legal',
    sheetId: '1xH9KwHLSQcp2Y8nP5_8uo_Ntb8Xzn-pPqfKxs2hAWJ0',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1xH9KwHLSQcp2Y8nP5_8uo_Ntb8Xzn-pPqfKxs2hAWJ0/edit?usp=drive_link',
  },
  {
    id: '03',
    title: 'Performance Audit Dashboard: ShiftLogic Lost Lead Analysis',
    client: 'ShiftLogic',
    category: 'dashboards',
    label: 'Analytics',
    sheetId: '1PUpwQrS8VHIb1nNMBpzsaQ4m-DLFwQd-jjL6L4GDJwE',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1PUpwQrS8VHIb1nNMBpzsaQ4m-DLFwQd-jjL6L4GDJwE/edit?usp=drive_link',
  },
  {
    id: '04',
    title: 'Wholesale & Event Invoice System',
    client: 'Velvet Leaf Botanical Bar',
    category: 'billing',
    label: 'Finance',
    sheetId: '1nLl2MQc_3SRjuh-AYYYEjC3mPREgwYi27vPPOKyAHvI',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1nLl2MQc_3SRjuh-AYYYEjC3mPREgwYi27vPPOKyAHvI/edit?usp=drive_link',
  },
  {
    id: '05',
    title: 'Multi-Provider Clinical Engagement & Attrition Risk Monitor',
    client: 'Evergreen Pathways Counseling',
    category: 'dashboards',
    label: 'Healthcare',
    sheetId: '14qNuHhhr3RsZ4NYJM95WNyKop__BAxzpp-httoxuRNE',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/14qNuHhhr3RsZ4NYJM95WNyKop__BAxzpp-httoxuRNE/edit?usp=sharing',
  },
  {
    id: '06',
    title: 'Custom Cabinetry Post-Installation Value & Performance Analysis',
    client: 'Vaulted Oak Finishes',
    category: 'dashboards',
    label: 'Analytics',
    sheetId: '1Z03yr4-mub_-rii6TNmlAcU4Vvxk4EjtyqgQXgzRRUM',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1Z03yr4-mub_-rii6TNmlAcU4Vvxk4EjtyqgQXgzRRUM/edit?usp=drive_link',
  },
  {
    id: '07',
    title: 'Market Rate Benchmarking Tool for Estate Planning Law Firms',
    client: 'Oregon Estate Planning Firms',
    category: 'dashboards',
    label: 'Legal',
    sheetId: '18ecwkjAkCuSzSnVr94S4ciPa3moRiuBhCu6J7FV0Lg4',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/18ecwkjAkCuSzSnVr94S4ciPa3moRiuBhCu6J7FV0Lg4/edit?usp=sharing',
  },
  {
    id: '08',
    title: 'Multi-Branch Marketing Compliance & Process Audit System',
    client: 'ClearPath CFO Services',
    category: 'workflow-trackers',
    label: 'Operations',
    sheetId: '1g2pzq3MykS6pFm-WSC-6T3IBHlcnY7hGlVsJXXRK9Uw',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1g2pzq3MykS6pFm-WSC-6T3IBHlcnY7hGlVsJXXRK9Uw/edit?usp=sharing',
  },
  {
    id: '09',
    title: 'Multi-Phase Treatment & Insurance Reconciliation Invoice System',
    client: 'Pearlescent Orthodontics',
    category: 'billing',
    label: 'Healthcare',
    sheetId: '1mxy9Ex62XzW8kQON0U8kjbmEwWcyCZ0faDY1XLEQjY8',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1mxy9Ex62XzW8kQON0U8kjbmEwWcyCZ0faDY1XLEQjY8/edit?usp=sharing',
  },
  {
    id: '10',
    title: 'High-Performance Coach Conversion & Sales Tracker',
    client: 'Iron & Ink CrossFit',
    category: 'workflow-trackers',
    label: 'Finance',
    sheetId: '1OhnYtf8Xr1yxY-hwSPuHTQa4ld-gOhsmb7b0FsNmzLc',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1OhnYtf8Xr1yxY-hwSPuHTQa4ld-gOhsmb7b0FsNmzLc/edit?usp=sharing',
  },
  {
    id: '11',
    title: 'Vendor Sourcing Matrix',
    client: 'The Copper Sprout Bistro',
    category: 'records',
    label: 'Operations',
    sheetId: '1gN3GVWhqUP4fANhrd9gU_Ds88CD7TiSRh2cgQUjn8bw',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1gN3GVWhqUP4fANhrd9gU_Ds88CD7TiSRh2cgQUjn8bw/edit?usp=sharing',
  },
  {
    id: '12',
    title: 'Silver-Tech Smart Home Accessibility Matrix',
    client: 'Evergreen Senior Tech',
    category: 'dashboards',
    label: 'Analytics',
    sheetId: '1dLsk8IrFxuqR2KWUkxiTMlBdIWaarRKEXXdSEiuaePM',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1dLsk8IrFxuqR2KWUkxiTMlBdIWaarRKEXXdSEiuaePM/edit?usp=sharing',
  },
  {
    id: '13',
    title: 'Specialized Stylist Recruitment Tracker',
    client: 'Salon Recruitment Project',
    category: 'workflow-trackers',
    label: 'Operations',
    sheetId: '1oC3QiThGPMa1AigGKdhvDjPv-0f7aj4C-wczW5dAjWo',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1oC3QiThGPMa1AigGKdhvDjPv-0f7aj4C-wczW5dAjWo/edit?usp=sharing',
  },
  {
    id: '14',
    title: 'Sustainability-Focused Gear Procurement Matrix',
    client: 'Glacier & Grains Boutique Expeditions',
    category: 'records',
    label: 'Operations',
    sheetId: '1L3MIM_NNBdRJeZ05ZYt72ENujV5Upbq9OhE7NhUu-Dg',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1L3MIM_NNBdRJeZ05ZYt72ENujV5Upbq9OhE7NhUu-Dg/edit?usp=sharing',
  },
  {
    id: '15',
    title: 'Tutoring Pod Build-Out: Labor Costing & Project Estimator',
    client: 'Apex Logic Math & Science Lab',
    category: 'billing',
    label: 'Finance',
    sheetId: '1ffaJcp323hKArDHL2jU38ozozVxqftRFd-eRm8-iRtM',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1ffaJcp323hKArDHL2jU38ozozVxqftRFd-eRm8-iRtM/edit?usp=sharing',
  },
  {
    id: '16',
    title: 'Vintage Synth Workshop: Feedback & NPS Dashboard',
    client: 'The Synth Cellar',
    category: 'dashboards',
    label: 'Analytics',
    sheetId: '10SYTU4Hb9-5RNQBGDYiv-k1S4n8bhIBiRhSl6gq4F64',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/10SYTU4Hb9-5RNQBGDYiv-k1S4n8bhIBiRhSl6gq4F64/edit?usp=sharing',
  },
  {
    id: '17',
    title: 'Whispering Pines Glamping: Staff Skills Exchange Planning Tool',
    client: 'Whispering Pines Glamping',
    category: 'workflow-trackers',
    label: 'Operations',
    sheetId: '1rFEhHsqo3YCGBjQJ6pBuDO0UVM8DVlLTef1CrRhkW4E',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1rFEhHsqo3YCGBjQJ6pBuDO0UVM8DVlLTef1CrRhkW4E/edit?usp=sharing',
  },
  {
    id: '18',
    title: 'Data Cleaning & Validation Sample',
    client: 'Personal Sample Work',
    category: 'data-cleaning',
    label: 'Data Cleaning',
    sheetId: '1tCKCny_D1YZ80OQEJHr9dapj3rDJxPZAjxR4kfafY_E',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1tCKCny_D1YZ80OQEJHr9dapj3rDJxPZAjxR4kfafY_E/edit?usp=sharing',
  },
  {
    id: '19',
    title: 'Billing Statement Sample',
    client: 'Personal Sample Work',
    category: 'billing',
    label: 'Finance',
    sheetId: '1Xl9T1zS3m1jeuXZr3FsPbmCnVzU4FGvNoN-BxHyAs2k',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1Xl9T1zS3m1jeuXZr3FsPbmCnVzU4FGvNoN-BxHyAs2k/edit?usp=sharing',
  },
  {
    id: '20',
    title: 'Student Tracker Sample',
    client: 'Personal Sample Work',
    category: 'workflow-trackers',
    label: 'Tracker',
    sheetId: '18JZuORRecwDP5FKIBUbp_sbOIvuC6RT9D3NI9Fm9YuY',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/18JZuORRecwDP5FKIBUbp_sbOIvuC6RT9D3NI9Fm9YuY/edit?usp=sharing',
  },
];

export const servicesList: ServiceItem[] = [
  {
    id: '01',
    title: 'Data Entry & Verification',
    description:
      'I enter high volumes of records and cross-check them against source documents before handing them over.',
  },
  {
    id: '02',
    title: 'Spreadsheet Cleanup & QA',
    description:
      'I remove duplicates, standardize formats, and flag missing or conflicting information so your data is ready to use.',
  },
  {
    id: '03',
    title: 'Dashboards & Automation',
    description:
      'I build Excel and Google Sheets dashboards with PivotTables and lookup formulas, and use Google Apps Script to simplify repeat tasks.',
  },
  {
    id: '04',
    title: 'E-Commerce & Catalog Support',
    description:
      'I maintain Shopify product listings, verify order details, and flag product or order mismatches for review.',
  },
  {
    id: '05',
    title: 'Customer & Billing Support',
    description:
      'I handle Zendesk tickets, check billing details in Chargebee, and follow up with the right team when something needs review.',
  },
  {
    id: '06',
    title: 'Reporting & Workflow Tracking',
    description:
      'I build trackers that show what’s done, what’s pending, and what needs attention across projects or locations.',
  },
];

export const toolsList: ToolItem[] = [
  { name: 'Microsoft Excel', detail: 'PivotTables & Lookups', iconKey: 'excel' },
  { name: 'Google Sheets', detail: 'Dashboards & Tracking', iconKey: 'sheets' },
  { name: 'Google Apps Script', detail: 'Workflow Automation', iconKey: 'appscript' },
  { name: 'Airtable', detail: 'Structured Bases', iconKey: 'airtable' },
  { name: 'Shopify', detail: 'Catalog Operations', iconKey: 'shopify' },
  { name: 'Google Merchant Center', detail: 'Feed & Product QA', iconKey: 'merchant' },
  { name: 'Finale Inventory', detail: 'Order Verification', iconKey: 'finale' },
  { name: 'ASM', detail: 'Bulk CSV Uploads', iconKey: 'asm' },
  { name: 'Zendesk', detail: 'Ticket Resolution', iconKey: 'zendesk' },
  { name: 'Chargebee', detail: 'Billing & Invoices', iconKey: 'chargebee' },
  { name: 'Slack', detail: 'Team Communication', iconKey: 'slack' },
  { name: 'Microsoft Teams', detail: 'Remote Collaboration', iconKey: 'teams' },
  { name: 'Trello', detail: 'Boards & Task Tracking', iconKey: 'trello' },
];

export const whyMeList = [
  {
    title: 'I check details against the source',
    description:
      'I cross-check order IDs and records against source documents and flag anything that doesn’t match before it moves forward.',
  },
  {
    title: 'I ask before making changes',
    description:
      'I follow your process. If an instruction is unclear or two records disagree, I confirm the next step before updating anything.',
  },
  {
    title: 'I make handoffs easy to pick up',
    description:
      'I check and format files before handing them over, and note what’s done and what still needs review.',
  },
];

export const aboutHighlights = [
  {
    title: 'High-Volume Data Entry',
    description:
      'I handled 1,000+ healthcare records on peak days and checked entries against source documents before handoff.',
  },
  {
    title: 'Confidential Records',
    description:
      'I’ve worked with sensitive healthcare and insurance records, using approved tools and sharing information only with authorized people.',
  },
  {
    title: 'Independent Remote Work',
    description:
      'I manage my own work queue, prioritize what’s due, and keep track of deadlines across client accounts.',
  },
  {
    title: 'Excel & Google Sheets',
    description:
      'I build trackers and dashboards with lookup formulas and data validation so teams can use raw data for reporting and daily work.',
  },
];

export const testimonialsList: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Mad props to Katrina on her data entry for Cornerstone! They spot checked a few policies and were very impressed with our accuracy!',
    note: 'Sent via company Slack after a client review',
    author: 'Cameron M.',
    source: 'Verified Source · Slack',
    initials: 'C',
  },
  {
    id: 't2',
    quote:
      'Good job, Katrina. Let’s keep doing this type of monitoring. Tips are coming in after each ticket is processed — this is exactly the kind of work that makes a difference.',
    note: 'Sent via Microsoft Teams during an active project',
    author: 'Kenneth B.',
    source: 'Verified Source · MS Teams',
    initials: 'K',
  },
];

// Lightweight inline SVG thumbnails used by the Partner section mouse-trail effect
export function getTrailThumbnails(): string[] {
  const specs = [
    { label: '01 · SOP Tracker', metric: '24 Active', accent: '#051A24' },
    { label: '02 · Law Revenue', metric: '$142k Tracked', accent: '#0D212C' },
    { label: '05 · Clinical QA', metric: 'QA Reviewed', accent: '#051A24' },
    { label: '09 · Reconciliation', metric: 'Balanced', accent: '#273C46' },
    { label: '11 · Vendor Matrix', metric: 'Verified', accent: '#051A24' },
    { label: '18 · Data Cleaning', metric: 'Deduplicated', accent: '#0D212C' },
  ];

  return specs.map((item) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="140" viewBox="0 0 220 140">
      <rect width="220" height="140" rx="16" fill="#ffffff" stroke="#051A24" stroke-opacity="0.14"/>
      <rect x="14" y="14" width="192" height="22" rx="6" fill="#051A24"/>
      <text x="24" y="29" font-family="monospace" font-size="10" fill="#F6FCFF">${item.label}</text>
      <text x="16" y="58" font-family="sans-serif" font-size="13" font-weight="600" fill="${item.accent}">${item.metric}</text>
      <line x1="16" y1="72" x2="204" y2="72" stroke="#051A24" stroke-opacity="0.12"/>
      <rect x="16" y="82" width="110" height="8" rx="4" fill="#051A24" fill-opacity="0.14"/>
      <rect x="134" y="82" width="70" height="8" rx="4" fill="#051A24" fill-opacity="0.24"/>
      <rect x="16" y="98" width="84" height="8" rx="4" fill="#051A24" fill-opacity="0.1"/>
      <rect x="108" y="98" width="96" height="8" rx="4" fill="#051A24" fill-opacity="0.18"/>
      <rect x="16" y="114" width="140" height="8" rx="4" fill="#051A24" fill-opacity="0.12"/>
    </svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  });
}
