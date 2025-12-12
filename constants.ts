import { PersonaData, PricingTier } from './types';

export const PERSONAS: PersonaData[] = [
  {
    id: 'farmer',
    title: 'Producer',
    role: 'Producer',
    problem: 'Scattered systems and formats make it hard to track operations, inputs, advice, and data for productive analysis.',
    description: 'Sense redefines farm management with a next-generation platform that unites your teams, data, and planning—while seamlessly embedding advisers and suppliers into your workflow. Collaboration happens in your space, under your control, unlocking smarter decisions and future-ready farming.\n\nService reports flow directly into your farm, ready for action in clear tables, maps, and graphs.\n\nInvite your trusted advisers and suppliers into the Sense ecosystem—where powerful, tailored features help them deliver more value to you. With Sense, collaboration becomes effortless, and everyone wins.',
    valueProp: 'Unifying systems and formats enables clear visibility of operations, timely inputs, advisor collaboration, and powerful analysis to drive productivity',
    features: [
      'Farm mapping tools',
      'Simple spatial and production data, and reports ingestion',
      'Include your Team members',
      'Allocate tasks, monitor to completion with reminders',
      'Simple planning tools for production, maintenance and other cyclical events',
      'FieldSense for location aware field work, scouting, data collection, sampling',
      'Email and WhatsApp ordering and communication with Sense Service Providers',
      'Laboratory results automatically received',
      'Optional: remote Sensing data and analyses',
      'Optional: BillSlayer energy consumption monitoring and analysis'
    ]
  },
  {
    id: 'advisor',
    title: 'Agric Advisor',
    role: 'Ag Advisor',
    problem: 'Disjointed admin, messy client comms, and limited service channels drain productivity and hinder value delivery.',
    description: 'Sense empowers advisers with a next-generation platform that unites team and client management, instant communication, and advanced workflows. From smart sampling and lab integration to in-field data capture via the Field Sense App, it delivers precision and resilience for tomorrow’s agriculture—helping you turn data into actionable insights for crop planning and performance and unlock data-driven performance insights for clients.',
    valueProp: 'Streamlining admin, simplifying client communication, and unlocking scalable value-add services will boost productivity and strengthen client relationships',
    features: [
      'Team management, task assignment and monitoring',
      'Client management – onboarding, data storage, communications and reporting',
      'Free Sense Enabler for clients',
      'Mapping tools to support your services and client spatial services',
      'Ordering module with your service catalogue, order receipt and tracking',
      'Email and WhatsApp ordering and client comms',
      'FieldSense for location aware field work, multi-option sampling, scouting, data collection',
      'Simplified ordering to laboratories and automated analyses ingestion',
      'Workflows for analysis, mapping and reporting directly into client account',
      'Support client with shared weather, remote sensing data through the season'
    ]
  },
  {
    id: 'env-prac',
    title: 'Environmental Practitioner',
    role: 'Env Prac',
    problem: 'Managing complex workflows, multi-year data, and multi-team reporting across clients creates heavy, fragmented admin loads. Limited avenues for value-add services constrain efficiency.',
    description: 'Sense equips environmental practitioners with a next-generation platform that unites team and client management, effortless onboarding, and real-time service ordering. Clients connect instantly via email or WhatsApp, while integrated workflows—from sampling and lab processes to data mapping—streamline reporting and decision-making. The rugged Field Sense App ensures precision and resilience for tomorrow’s environmental challenges.',
    valueProp: 'Streamlining multi-client workflows and consolidating data reduces admin strain and unlocks efficient reporting. This creates space for scalable value-add services that strengthen client relationships and boost productivity',
    features: [
      'Team management, task assignment and monitoring',
      'Client management – onboarding, data storage, communications and reporting',
      'Free Sense Enabler for clients',
      'Mapping tools to support your services and client spatial services',
      'Ordering module with your service catalogue, order receipt and tracking',
      'Email and WhatsApp ordering and client comms',
      'FieldSense for location aware field work, multi-option sampling, scouting, data collection',
      'Simplified ordering to laboratories and automated analyses ingestion',
      'Workflows for analysis, mapping and reporting directly into client account',
      'Support clients with shared remote sensing and other data through their operations cycles'
    ]
  },
  {
    id: 'drone',
    title: 'Drone Operator',
    role: 'Operator',
    problem: 'Managing multi-format client comms, tight team deadlines, and fragmented reporting systems creates heavy admin and inefficiencies.',
    description: 'Sense reinvents client and team management with a unified platform that streamlines onboarding, communication, and service ordering. Orders flow directly via email or WhatsApp, eliminating admin and reducing risk through integrated spatial data. Flight files upload seamlessly for instant reporting—delivering precision and efficiency for modern operations.',
    valueProp: 'Streamlined client communication, unified team planning, and integrated reporting unlock efficiency and stronger service delivery',
    features: [
      'Team management, task assignment and monitoring',
      'Client management – onboarding, data storage, communications and reporting',
      'Free Sense Enabler for clients',
      'Mapping tools to support your services and client spatial services',
      'Ordering module with your service catalogue, order receipt and tracking',
      'Email and WhatsApp ordering and client comms',
      'FieldSense for location aware flight data collection, task annotations',
      'Upload flight files for client QA',
      'Submit reporting directly into client account',
      'Support clients with analysis of reports and other data through their operations cycles'
    ]
  },
  {
    id: 'lab',
    title: 'Laboratory',
    role: 'Lab',
    problem: 'Intake admin burdens clients and passive relationships with smaller accounts limit value beyond core services.',
    description: 'Sense strengthens client relationships by delivering seamless onboarding, direct communication, and integrated service ordering - invite them with the free Sense Enabler.\n\nThe FieldSense App enables precise sampling and data management with simplified ordering into your LIMS. Reports flow straight into the client’s system for immediate use — maximizing value where it matters most.',
    valueProp: 'Simplifying intake and aligning reports with client workflows opens stronger, value-driven relationships across all client sizes',
    features: [
      'Client management – onboarding, communications and reporting',
      'Free Sense Enabler for clients providing them with mapping sampling and other tools',
      'Ordering module with your service catalogue, order receipt and tracking',
      'Intelligent orders for repeat selections',
      'Submission of results directly into client Sense Enabler where they can slot them into their workflows for analysis and mapping'
    ]
  }
];

export const PRICING_DATA: PricingTier[] = [
  {
    role: 'Farmers',
    model: ['Enabler Platform', 'Subscription Model', 'High Relationship Value']
  },
  {
    role: 'Ag Advisor',
    model: ['Subscription Access', 'Rel. Value', 'Transaction fees', 'Contact Sense to set up your services catalogue']
  }
];

export const VENN_DATA_LEFT = [
  'Farm mapping',
  'My planning',
  'My team tasks',
  'Service orders',
  'Input & product orders',
  'Weather data'
];

export const VENN_DATA_RIGHT = [
  'My Team',
  'My clients',
  'Service catalogue',
  'Client orders',
  'Team job allocations',
  'In-field services',
  'Job fulfilment',
  'Product delivery'
];

export const VENN_DATA_CENTER = [
  'Field maps',
  'Prompts/reminders',
  'Sampling data',
  'In-field & scouting data',
  'Advice',
  'Reports & recommendations',
  'In-season monitoring',
  'Remote sensing data',
  'Yields & history',
  'Machine files'
];