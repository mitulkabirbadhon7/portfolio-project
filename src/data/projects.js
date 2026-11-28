/**
 * Projects segment data synced from mitulkabirbadhon.me.
 * Add, remove, or edit projects and categories here.
 */
export const PROJECT_CATEGORIES = ['All', 'Web Apps', 'Systems', 'UI/UX'];

export const PROJECT_LIST = [
  {
    id: 'chocobliss-coffee-roastery',
    title: 'Chocobliss Coffee Roastery',
    category: 'Web Apps',
    year: '2026',
    summary:
      'Chocobliss Coffee Roastery is a luxury, artisanal digital storefront and operations platform for a specialty coffee roaster and handcrafted chocolate atelier based in Banani, Dhaka. Built with Next.js 14 and Supabase, it combines an immersive scroll-scrubbed hero experience, direct-trade single-origin catalogs, counter pickup ordering, and a role-based back-office atelier management console.',
    highlights: [
      'Built an immersive scroll-scrubbed hero experience and direct-trade single-origin product catalogs.',
      'Implemented counter pickup ordering and a role-based back-office atelier management console with Supabase Row Level Security (RLS).',
      'Protected endpoints with Upstash Redis rate limiting, Cloudflare Turnstile, Zod validation, and Sentry monitoring.',
    ],
    technologies: ['Next.js 14', 'React 18', 'TypeScript', 'Supabase', 'Upstash Redis', 'Zod'],
    liveUrl: 'https://coffe-shop-chi-orcin.vercel.app/',
    sourceUrl: 'https://github.com/mitulkabirbadhon7/coffeShop',
    featured: true,
  },
  {
    id: 'chocobliss-by-tasnim',
    title: 'Chocobliss by Tasnim',
    category: 'UI/UX',
    year: '2026',
    summary:
      'A premium, artisanal chocolate e-commerce platform featuring a luxury design, a custom 90-frame scroll-linked canvas animation on the homepage, secure user accounts with loyalty points, and a highly protected admin CMS for managing products, orders, and site content.',
    highlights: [
      'Engineered a custom 90-frame scroll-linked HTML Canvas animation driven by requestAnimationFrame.',
      'Built secure user accounts with loyalty points and an admin CMS for products, orders, and site content.',
      'Backed by NeonDB (PostgreSQL), Prisma ORM, Supabase Auth, Redux Toolkit, and Upstash Redis.',
    ],
    technologies: ['Next.js 14', 'TypeScript', 'HTML Canvas', 'NeonDB', 'Prisma ORM', 'Redux Toolkit'],
    liveUrl: 'https://chochobliss-tasnim.vercel.app/',
    sourceUrl: 'https://github.com/mitulkabirbadhon7/Chochobliss_Tasnim',
    featured: true,
  },
  {
    id: 'clearcut-ai',
    title: 'Clearcut-ai',
    category: 'Systems',
    year: '2026',
    summary:
      'ClearCut AI is a browser-based AI background removal tool that creates high-resolution transparent PNG cutouts in one click. Designed for e-commerce sellers, photographers, graphic designers, and developers, it offers a free tier with daily credits, paid plans via bKash, and a public REST API for integration into other apps.',
    highlights: [
      'Delivered one-click high-resolution transparent PNG background removal directly in the browser.',
      'Integrated a free tier with daily credits, paid plans via bKash, and a public REST API for third-party integrations.',
      'Built complete product pages covering How It Works, Features, Pricing, Developer API, and FAQ.',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Vite', 'Node.js', 'Python', 'REST API'],
    liveUrl: 'https://clearcutai-one.vercel.app/',
    sourceUrl: 'https://github.com/mitulkabirbadhon7/ClearCut-Ai',
    featured: false,
  },
  {
    id: 'unimart-multivendor-ecommerce',
    title: 'UniMart Multivendor Ecommerce',
    category: 'Web Apps',
    year: '2026',
    summary:
      'Full-stack multivendor e-commerce web application built with React + Vite, Redux Toolkit, React Hook Form, Zod, and Axios on the frontend. The backend uses Node.js + Express with a feature/module architecture, PostgreSQL 15+, Redis 7+, and JWT auth (access token + HTTP-only refresh cookie) exposing a versioned REST/JSON API under /api/v1.',
    highlights: [
      'Architected a modular Node.js + Express backend exposing a versioned REST/JSON API under /api/v1.',
      'Implemented JWT authentication with HTTP-only refresh cookies, PostgreSQL 15+, and Redis 7+.',
      'Built a type-safe frontend with React, Vite, Redux Toolkit, React Hook Form, Zod, and Axios.',
    ],
    technologies: ['React', 'TypeScript', 'PostgreSQL', 'Node.js', 'Express', 'Redis', 'Zod'],
    liveUrl: 'https://multi-vendor-udv6.vercel.app/',
    sourceUrl: '',
    featured: false,
  },
];
