export type ProjectLink = { label: string; url: string };

export type Project = {
  id: string;
  title: string;
  kind: string;
  description: string;
  tech: Tech[];
  links: ProjectLink[];
  image: string;
  /** Phone capture, shown beside the main one. */
  phone?: string;
  /** Which part of the capture stays visible in a narrow frame. */
  focus?: string;
};

/** Rows of the stack grid, top to bottom, grouped the way the work splits. */
export const techGroups = [
  { name: 'Web', items: ['TypeScript', 'React', 'Vite', 'Tailwind', 'Motion', 'React Router', 'TanStack Query', 'Leaflet', 'HTML', 'CSS'] },
  { name: 'Mobile', items: ['Expo', 'React Native', 'Zustand'] },
  { name: 'Server and data', items: ['Node.js', 'Express', 'Bun', 'Firebase', 'Supabase', 'Cloudinary', 'Docker'] },
  { name: 'AI and automation', items: ['Claude API', 'n8n', 'Playwright', 'Redis', 'Python'] },
] as const;

export type Tech = (typeof techGroups)[number]['items'][number];

/** In the resume, but not the main tool of a project shown on this page. */
export const alsoUsed = ['JavaScript', 'Next.js', 'Socket.io', 'PostGIS', 'SQL', 'NoSQL', 'Git'];

/** The job I have now. */
export const current: Project[] = [
  {
    id: 'dmhandlers',
    title: 'DMHandlers',
    kind: 'AI assistant for salon messages',
    description:
      'An AI assistant that answers a salon\'s Instagram, Facebook and WhatsApp messages and books appointments into the booking system the salon already uses. I am the lead developer: I build and run the web app, the iPhone app, the backend and the AI agent.',
    tech: ['TypeScript', 'React', 'Vite', 'TanStack Query', 'Expo', 'React Native', 'Zustand', 'Node.js', 'Supabase', 'Docker', 'Claude API', 'n8n', 'Playwright', 'Redis', 'Python'],
    links: [
      { label: 'Open the site', url: 'https://dmhandlers.com' },
      { label: 'App Store', url: 'https://apps.apple.com/ie/app/dmhandlers/id6836824396' },
      { label: 'Try the demo', url: 'https://dmhandlers.com/demo' },
    ],
    // The demo dashboard: a made-up salon, no real customers.
    image: '/work/dmhandlers.webp',
    phone: '/work/dmhandlers-phone.webp',
  },
  {
    id: 'callhandlers',
    title: 'CallHandlers',
    kind: 'AI receptionist for salon calls',
    description:
      'An AI receptionist that picks up when the salon can\'t and books the caller in. I work alongside the team to improve the public website and the client portal.',
    tech: ['TypeScript', 'React', 'Vite', 'Tailwind', 'React Router', 'TanStack Query', 'Supabase', 'Playwright'],
    links: [{ label: 'Open the site', url: 'https://www.callhandlers.io' }],
    // The client portal's own preview: a made-up salon, no real callers.
    image: '/work/callhandlers.webp',
    phone: '/work/callhandlers-phone.webp',
  },
];

/** What I do in this job, and what I do it with. */
export const duties = [
  { name: 'Web apps', tools: 'React, TypeScript, Vite, Tailwind CSS, TanStack Query, Zustand' },
  { name: 'iPhone app', tools: 'React Native, Expo, Expo Router, Reanimated, EAS Build, TestFlight' },
  { name: 'Backend', tools: 'Supabase (Postgres, Auth, Realtime, Edge Functions on Deno), SQL, Node.js' },
  { name: 'AI agent', tools: 'Claude API, prompt design, tool calling, automated reply tests' },
  { name: 'Automation', tools: 'n8n, Playwright, Redis, Python' },
  { name: 'Integrations', tools: 'Instagram, Facebook and WhatsApp, Whop payments, and booking systems such as Fresha, Phorest and Treatwell' },
  { name: 'Hosting', tools: 'Docker, Railway, Vercel, GitHub' },
  { name: 'Videos', tools: 'Playwright screen capture, FFmpeg' },
];

export const products: Project[] = [
  {
    id: 'likharrio',
    title: 'Likharrio',
    kind: 'Artist community',
    description:
      'A community for Cordilleran artists and the people who follow their work. Artists showcase, sell and post events; fans browse, save and message. My capstone, built in a team of three with me as the full-stack developer.',
    tech: ['Expo', 'React Native', 'TypeScript', 'Zustand', 'TanStack Query', 'Firebase', 'Cloudinary'],
    links: [
      { label: 'Open the app', url: 'https://likharrio-82864.web.app' },
      { label: 'Admin site', url: 'https://likharrio-82864-admin.web.app' },
      { label: 'Code', url: 'https://github.com/Amb0441/Likharrio-' },
    ],
    image: '/work/likharrio.webp',
    phone: '/work/likharrio-phone.webp',
  },
  {
    id: 'pulse-market',
    title: 'Pulse Market',
    kind: 'Neighbourhood marketplace',
    description:
      'A marketplace for the Philippines that starts from a pin. You see what is for sale nearby, message the seller in the app and pick it up. No shipping, no bidding.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind', 'TanStack Query', 'Leaflet', 'Node.js', 'Express', 'Bun', 'Supabase', 'Cloudinary'],
    links: [
      { label: 'Open the site', url: 'https://pulse-market-eh1.pages.dev/' },
      { label: 'Code', url: 'https://github.com/Amb0441/Pulse-Market' },
    ],
    image: '/work/pulse-market.webp',
    phone: '/work/pulse-market-phone.webp',
  },
  {
    id: 'safeclinic',
    title: 'SafeClinic',
    kind: 'Clinic directory and CRM',
    description:
      'A directory that helps people find legally registered aesthetic clinics, with a CRM behind it for intake, scheduling and clinical records. Built during my internship at Moneytrees.',
    tech: ['React', 'Vite', 'Expo', 'Firebase'],
    // Both public addresses (safe-clinic-8a49e-app and -web) returned 404 on 22 December 2026.
    // Add them back here when the hosting is live again.
    links: [],
    image: '/work/safeclinic.webp',
  },
];

export const websites: Project[] = [
  {
    id: 'northline',
    title: 'NorthLine',
    kind: 'Cairns real estate',
    description:
      'An agency site for buying, selling, leasing and property management, with listings, appraisals and a named contact on every file. Sample data and branding, not a real agency.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind'],
    links: [
      { label: 'Open the site', url: 'https://amb0441.github.io/NorthLine/' },
      { label: 'Code', url: 'https://github.com/Amb0441/NorthLine' },
    ],
    image: '/work/northline.webp',
    focus: '78% 50%',
  },
  {
    id: 'marlowe',
    title: 'Marlowe',
    kind: 'Brow atelier',
    description:
      'A studio site for a brow atelier in Subiaco, Perth: services, gallery, products, booking and aftercare in an editorial layout.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Motion'],
    links: [
      { label: 'Open the site', url: 'https://amb0441.github.io/Marlowe-Brow-Atelier/' },
      { label: 'Code', url: 'https://github.com/Amb0441/Marlowe-Brow-Atelier' },
    ],
    image: '/work/marlowe.webp',
    focus: '22% 50%',
  },
  {
    id: 'jordan-1',
    title: 'Banned 1985',
    kind: 'Air Jordan 1 archive',
    description:
      'An interactive case study of the 1985 "Banned" Air Jordan 1: its history, its marketing and what it changed. Written in plain HTML and CSS.',
    tech: ['HTML', 'CSS'],
    links: [
      { label: 'Open the site', url: 'https://banned-aj-1-1985.vercel.app' },
      { label: 'Code', url: 'https://github.com/Amb0441/BANNED-AJ1-1985' },
    ],
    image: '/work/jordan-1.webp',
    focus: '74% 50%',
  },
  {
    id: 'zahra',
    title: 'Zahra',
    kind: 'Lebanese restaurant',
    description:
      'A site for a Lebanese kitchen and shisha lounge in Surry Hills, with a menu, reservations, a waitlist, banquet enquiries and online ordering.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Motion'],
    links: [
      { label: 'Open the site', url: 'https://amb0441.github.io/Zahra-Lebanese-restaurant/' },
      { label: 'Code', url: 'https://github.com/Amb0441/Zahra-Lebanese-restaurant' },
    ],
    image: '/work/zahra.webp',
    focus: '70% 50%',
  },
  {
    id: 'peakstone',
    title: 'Peakstone',
    kind: 'Real estate',
    description:
      'A mock agency with sample listings, auctions, inquiries and contact flows. The names, reviews and branding are fictional.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Motion'],
    links: [
      { label: 'Open the site', url: 'https://amb0441.github.io/PeakStone/' },
      { label: 'Code', url: 'https://github.com/Amb0441/PeakStone' },
    ],
    image: '/work/peakstone.webp',
    focus: '62% 50%',
  },
  {
    id: 'vela-atelier',
    title: 'Vela Atelier',
    kind: 'Kitchen and bathroom shop',
    description:
      'A fictional storefront with catalogues, product pages, a cart, consult booking, a planning studio and scripted support chat. Nothing is for sale.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Motion'],
    links: [
      { label: 'Open the site', url: 'https://amb0441.github.io/Vela-Atelier---Kitchen-Bathroom-Fixtures/' },
      { label: 'Code', url: 'https://github.com/Amb0441/Vela-Atelier---Kitchen-Bathroom-Fixtures' },
    ],
    image: '/work/vela-atelier.webp',
    focus: '44% 50%',
  },
  {
    id: 'north-reef',
    title: 'North Reef',
    kind: 'Property search',
    description:
      'A mock property site with search, team and office pages, appraisals, calculators, a maintenance portal and an on-site assistant. Sample data only.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind', 'React Router', 'Motion'],
    links: [
      { label: 'Open the site', url: 'https://amb0441.github.io/North-Reef/' },
      { label: 'Code', url: 'https://github.com/Amb0441/North-Reef' },
    ],
    image: '/work/north-reef.webp',
    focus: '84% 50%',
  },
];

export const allProjects = [...current, ...products, ...websites];

export const profile = {
  email: 'aanthonyb.dev@gmail.com',
  github: 'https://github.com/Amb0441',
  linkedin: 'https://www.linkedin.com/in/anthony-ballestra-108272307',
};
