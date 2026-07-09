/**
 * HEBRA — content model.
 * All copy authored for the brand: confident, minimal, editorial.
 */

export const SITE = {
  name: 'HEBRA',
  tagline: 'Design · Experience · Impact',
  description:
    'HEBRA is a premium digital creative studio crafting timeless experiences that blend design, technology, and storytelling.',
  email: 'hello@hebra.studio',
  whatsapp: '+20 123 456 7890',
  whatsappHref: 'https://wa.me/201234567890',
  location: 'Cairo · Working Worldwide',
  url: 'https://hebra.studio',
};

export const NAV = [
  { label: 'Studio', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export const PRINCIPLES = [
  { title: 'Precision', line: 'In every detail' },
  { title: 'Harmony', line: 'In every element' },
  { title: 'Excellence', line: 'In every result' },
  { title: 'Innovation', line: 'In every solution' },
];

export const STATS = [
  { value: 8, suffix: '+', label: 'Years of craft' },
  { value: 250, suffix: '+', label: 'Projects shipped' },
  { value: 180, suffix: '+', label: 'Partners worldwide' },
  { value: 98, suffix: '%', label: 'Client satisfaction' },
];

export type Service = {
  index: string;
  title: string;
  copy: string;
  tags: string[];
};

export const SERVICES: Service[] = [
  {
    index: '01',
    title: 'Website Design',
    copy: 'Bespoke digital flagships engineered to make a brand feel inevitable within five seconds.',
    tags: ['Art Direction', 'UI Systems', 'Motion'],
  },
  {
    index: '02',
    title: 'Landing Pages',
    copy: 'High-intent pages built around a single decision — designed to convert attention into revenue.',
    tags: ['Conversion', 'Copy', 'A/B Ready'],
  },
  {
    index: '03',
    title: 'E-Commerce',
    copy: 'Storefronts that feel like showrooms — fast, tactile, and built to sell without friction.',
    tags: ['Shopify', 'Headless', 'Checkout'],
  },
  {
    index: '04',
    title: 'Web Applications',
    copy: 'Complex products distilled into interfaces that feel effortless under real-world load.',
    tags: ['SaaS', 'Dashboards', 'Design Systems'],
  },
  {
    index: '05',
    title: 'AI & Automation',
    copy: 'Intelligent assistants and workflows that quietly remove hours of manual work from a business.',
    tags: ['Chatbots', 'Agents', 'Integrations'],
  },
  {
    index: '06',
    title: 'Brand & Identity',
    copy: 'Visual systems with a spine — logos, type, and rules that hold up across every surface.',
    tags: ['Identity', 'Guidelines', 'Naming'],
  },
  {
    index: '07',
    title: 'Motion Design',
    copy: 'Cinematic interaction and interface motion that gives a product weight, rhythm, and life.',
    tags: ['GSAP', 'WebGL', 'Micro-interactions'],
  },
  {
    index: '08',
    title: 'Performance & SEO',
    copy: 'Sub-second loads and technical SEO baked into the foundation — not bolted on afterwards.',
    tags: ['Core Web Vitals', 'Schema', 'Speed'],
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  accent: string; // subtle tonal accent for the card
};

export const PROJECTS: Project[] = [
  {
    slug: 'aurelis-clinic',
    title: 'Aurelis',
    category: 'Dental Clinic',
    year: '2025',
    summary:
      'A luxury dental brand reimagined as a calm, cinematic booking experience. Trust, built in seconds.',
    accent: '#2A2A2A',
  },
  {
    slug: 'noir-atelier',
    title: 'Noir Atelier',
    category: 'Fine Dining',
    year: '2025',
    summary:
      'A restaurant site that plates the menu like a gallery — reservations tripled within a quarter.',
    accent: '#232323',
  },
  {
    slug: 'monolith-estates',
    title: 'Monolith',
    category: 'Luxury Real Estate',
    year: '2024',
    summary:
      'Immersive property tours with weightless scroll and living light. Premium made tangible.',
    accent: '#1f1f1f',
  },
  {
    slug: 'vector-labs',
    title: 'Vector Labs',
    category: 'AI Startup',
    year: '2025',
    summary:
      'A technical product wrapped in restraint — a SaaS platform that finally looks as smart as it is.',
    accent: '#262626',
  },
  {
    slug: 'lex-veritas',
    title: 'Lex Veritas',
    category: 'Law Firm',
    year: '2024',
    summary:
      'Authority without noise. A minimal, trustworthy presence for a firm that lets results speak.',
    accent: '#202020',
  },
  {
    slug: 'forma-studio',
    title: 'Forma',
    category: 'Architecture',
    year: '2025',
    summary:
      'Space translated to screen — an architecture portfolio that moves like a walkthrough.',
    accent: '#242424',
  },
];

export const INDUSTRIES = [
  'Healthcare',
  'Hospitality',
  'Real Estate',
  'Law & Finance',
  'Fitness',
  'Fashion',
  'Technology',
  'Logistics',
  'Beauty',
  'Architecture',
];

export type Step = { no: string; title: string; copy: string };

export const PROCESS: Step[] = [
  { no: '01', title: 'Discovery', copy: 'We map the business, the audience, and the single truth the brand must communicate.' },
  { no: '02', title: 'Strategy', copy: 'Positioning, structure, and the story arc that will carry a visitor to a decision.' },
  { no: '03', title: 'Creative Direction', copy: 'The mood, the type, the light — the emotional signature the whole product inherits.' },
  { no: '04', title: 'Design', copy: 'Pixel-precise interfaces built inside a system, so every screen feels part of one mind.' },
  { no: '05', title: 'Build & Motion', copy: 'Production engineering with cinematic motion, tuned to 60fps on every device.' },
  { no: '06', title: 'Launch & Care', copy: 'A calm launch, then ongoing optimisation — because the best work is never truly finished.' },
];

export type Testimonial = { quote: string; name: string; role: string };

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'HEBRA didn’t design us a website. They handed us a reputation. Within days, prospects treated us like the category leader.',
    name: 'Selim Farouk',
    role: 'Founder, Aurelis',
  },
  {
    quote:
      'The most disciplined creative team we’ve worked with. Every decision had a reason. Nothing was decoration.',
    name: 'Dana Reyes',
    role: 'CMO, Vector Labs',
  },
  {
    quote:
      'People now book a table because of the website. That sentence still feels strange to say — and it’s entirely true.',
    name: 'Marco Alvi',
    role: 'Owner, Noir Atelier',
  },
  {
    quote:
      'Fast, quiet, and obsessive about detail. HEBRA operates like a luxury house, not an agency.',
    name: 'Hana Cole',
    role: 'Director, Monolith Estates',
  },
];

export type Plan = {
  name: string;
  price: string;
  cadence: string;
  summary: string;
  features: string[];
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    name: 'Starter',
    price: '$3.5k',
    cadence: 'from',
    summary: 'A focused, high-conversion presence for a single, sharp objective.',
    features: [
      'Landing or single-page site',
      'Custom art direction',
      'Core motion & interactions',
      'Performance & SEO foundation',
      '2 weeks · 1 revision round',
    ],
  },
  {
    name: 'Professional',
    price: '$9k',
    cadence: 'from',
    summary: 'A complete digital flagship for brands ready to lead their category.',
    features: [
      'Multi-section marketing site',
      'Bespoke design system',
      '3D / WebGL signature moment',
      'CMS & analytics integration',
      '4–6 weeks · unlimited rounds',
      '30 days post-launch care',
    ],
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    cadence: '',
    summary: 'Product platforms, ongoing partnership, and dedicated creative direction.',
    features: [
      'Web apps & SaaS platforms',
      'AI & automation systems',
      'Multi-market rollout',
      'Dedicated design & dev team',
      'Quarterly optimisation',
      'Priority SLA support',
    ],
  },
];

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: 'What kind of businesses do you work with?',
    a: 'Ambitious ones. We partner with startups and established brands across healthcare, hospitality, real estate, law, technology, and luxury — anyone who understands that their digital presence is their first impression.',
  },
  {
    q: 'How long does a project take?',
    a: 'A focused landing page takes around two weeks. A full flagship site typically runs four to six. Product platforms are scoped individually. We move fast without ever rushing the details.',
  },
  {
    q: 'Do you handle copy, branding, and content?',
    a: 'Yes. Strategy, copywriting, art direction, and identity are part of how we work — not add-ons. A website only performs when the words, the visuals, and the motion speak with one voice.',
  },
  {
    q: 'What happens after launch?',
    a: 'Every engagement includes a care window, and most partners stay on for ongoing optimisation. We monitor performance, refine conversion, and keep the experience ahead of the competition.',
  },
  {
    q: 'Can you rebuild an existing website?',
    a: 'Often that’s exactly the brief. We transform dated or underperforming sites into experiences that finally match the quality of the business behind them.',
  },
];
