export interface ServiceItem {
  num: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  kind: string;
  category: 'Construction' | '3D Concepts' | 'Civil Works' | 'Electro-Mechanical';
  title: string;
  image: string;
}

export const COMPANY_INFO = {
  name: 'Pesher Creations',
  legalName: 'Pesher Creations',
  tagline: 'Anchoring possibility',
  domain: 'https://peshercreations.com',
  phones: ['+256 701 045 450', '+256 770 504 359'],
  primaryPhone: '+256 701 045 450',
  whatsappNumber: '256701045450',
  whatsappDisplay: '+256 701 045 450',
  email: 'peshercreations@gmail.com',
  location: 'Kampala, Uganda',
  socials: {
    tiktok: {
      name: 'TikTok',
      handle: '@pesher.creations',
      url: 'https://www.tiktok.com/@pesher.creations?_r=1&_t=ZS-9BmGdZslIm4',
    },
    instagram: {
      name: 'Instagram',
      handle: '@pesher_uganda',
      url: 'https://www.instagram.com/pesher_uganda?gwpx=b3NwM2Jqc2RpaGNj',
    },
  },
};

export const PILLARS = [
  {
    num: '01',
    title: 'Local expertise',
    body: 'We know Ugandan soil, weather and regulations, ensuring smoother project execution.',
  },
  {
    num: '02',
    title: 'Transparent & affordable',
    body: 'Clear quotations, honest pricing and no hidden costs throughout your project.',
  },
  {
    num: '03',
    title: 'Skilled & safe workforce',
    body: 'Engineers and artisans trained in modern construction techniques and strict safety protocols.',
  },
];

export const AUDIENCES = [
  'Families building homes',
  'Property developers',
  'Businesses & offices',
  'Industry & warehouses',
  'Institutions',
  'Roads & public works',
];

export const SERVICES: ServiceItem[] = [
  {
    num: '01',
    slug: 'design',
    title: 'Architectural Designs & 3D Concepts',
    tagline: 'See your building before we build it.',
    description:
      'We turn your ideas into practical, buildable designs. Drawings and 3D visuals show exactly how your home, commercial space or institution will look.',
    image: '/images/pesher-design2.jpg',
    items: [
      'Floor plans, elevations and sections',
      'Realistic 3D exterior and interior renders',
      'Concept design and layout planning',
      'Drawings prepared for approvals',
      'Designs matched to your plot and budget',
    ],
  },
  {
    num: '02',
    slug: 'construction',
    title: 'Building Construction',
    tagline: 'Built to last, delivered on time.',
    description:
      'From family homes to commercial and industrial buildings, we manage construction from foundation to finishing under strict quality control.',
    image: '/images/pesher-roof.jpg',
    items: [
      'Residential homes and apartments',
      'Commercial buildings and offices',
      'Industrial buildings and warehouses',
      'Renovations and extensions',
      'Full project supervision and quality checks',
    ],
  },
  {
    num: '03',
    slug: 'power',
    title: 'Power & Electro-Mechanical',
    tagline: 'Reliable power, comfortable spaces.',
    description:
      'Electrical, cooling and security systems installed to standard, so your building runs safely from day one.',
    image: '/images/pesher-solar.jpg',
    items: [
      'Power systems and electrical panels',
      'Air conditioning installation',
      'Solar and standby power, UPS',
      'CCTV and security systems',
      'Maintenance and repair',
    ],
  },
  {
    num: '04',
    slug: 'civil',
    title: 'Civil Works & Drainage',
    tagline: 'Infrastructure that holds the ground.',
    description:
      'Roads, side drains, retaining walls and box culverts built by experienced crews working to precise alignment.',
    image: '/images/pesher-drain.jpg',
    items: [
      'Roads, drainage and earthworks',
      'Stone-pitched side drains',
      'Stone masonry retaining walls',
      'Reinforced box culverts',
    ],
  },
  {
    num: '05',
    slug: 'survey',
    title: 'Land Surveying',
    tagline: 'Know your ground.',
    description:
      'Accurate site mapping so every project starts on solid, well-understood land.',
    image: '/images/pesher-culvert.jpg',
    items: ['Site mapping', 'Boundary determination', 'Topographical surveys'],
  },
  {
    num: '06',
    slug: 'consult',
    title: 'Consultancy',
    tagline: 'Plan with confidence.',
    description:
      'Technical advice that turns an idea into a realistic plan with a clear budget.',
    image: '/images/pesher-design3.jpg',
    items: ['Technical advice', 'Feasibility studies', 'Project planning', 'Cost estimation'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mukono-residential',
    kind: 'Ongoing · Construction',
    category: 'Construction',
    title: 'Storied Residential, Mukono',
    image: '/images/pesher-design4.jpg',
  },
  {
    id: 'kakiri-bungalow',
    kind: 'Ongoing · Construction',
    category: 'Construction',
    title: 'Bungalow Project, Kakiri, Wakiso',
    image: '/images/pesher-bungalow.jpg',
  },
  {
    id: 'residential-apartment-3d',
    kind: '3D concept · 100 × 200 ft plot',
    category: '3D Concepts',
    title: 'Residential Apartment',
    image: '/images/pesher-design1.jpg',
  },
  {
    id: 'twin-block-apartments',
    kind: '3D concept · Block A & Block B',
    category: '3D Concepts',
    title: 'Twin-Block Gated Apartments',
    image: '/images/pesher-apartments-gate.jpg',
  },
  {
    id: 'completed-storey-home',
    kind: 'Completed · Turnkey Build',
    category: 'Construction',
    title: 'Contemporary Two-Storey Residence',
    image: '/images/pesher-storey-completed.jpg',
  },
  {
    id: 'five-bedroom-house',
    kind: '3D concept & floor plans · 50 × 100 ft',
    category: '3D Concepts',
    title: '5-Bedroom Residential House',
    image: '/images/pesher-design2.jpg',
  },
  {
    id: 'box-culvert',
    kind: 'Civil works',
    category: 'Civil Works',
    title: 'Box Culvert & Drainage Works',
    image: '/images/pesher-culvert.jpg',
  },
  {
    id: 'side-drains-retaining',
    kind: 'Civil works',
    category: 'Civil Works',
    title: 'Side Drains & Retaining Walls',
    image: '/images/pesher-drain.jpg',
  },
  {
    id: 'foundation-rebar-works',
    kind: 'Substructure · Site Works',
    category: 'Construction',
    title: 'Foundation Excavation & Steel Rebar',
    image: '/images/pesher-foundation-crew.jpg',
  },
  {
    id: 'site-supervision',
    kind: 'Quality & Safety · Field Operations',
    category: 'Construction',
    title: 'On-Site Engineering Supervision',
    image: '/images/pesher-engineer-vest.jpg',
  },
  {
    id: 'cassette-ac',
    kind: 'Electro-mechanical',
    category: 'Electro-Mechanical',
    title: 'Cassette Air-Conditioning',
    image: '/images/pesher-ac.jpg',
  },
  {
    id: 'timber-roof-truss',
    kind: 'Building construction',
    category: 'Construction',
    title: 'Timber Roof Truss Installation',
    image: '/images/pesher-roof.jpg',
  },
];
