/* =============================================================================
   HOME PAGE — Dashboard Overview
   
   INTERVIEW CONCEPT: Server Component (default in Next.js App Router)
   This page is a Server Component — no 'use client' directive.
   It renders on the server and sends static HTML to the client.
   Zero JavaScript is sent for this component!
   
   INTERVIEW Q: What is SSR vs CSR?
   - SSR (Server-Side Rendering): HTML is generated on the server per request
   - CSR (Client-Side Rendering): Browser downloads empty HTML + JS bundle,
     then JavaScript renders the UI. Slower initial load, poor SEO.
   - SSG (Static Site Generation): HTML generated at BUILD TIME, served from CDN
   
   This page is effectively SSG since it has no dynamic data.
   ============================================================================= */

import Link from 'next/link';

const sections = [
  // --- CORE FRONTEND ---
  {
    href: '/javascript',
    icon: '⚡',
    title: 'JavaScript Core',
    desc: 'Event loop, closures, call/apply/bind, prototypes, Proxy API, generators, and ES6+ features.',
    count: '35+ concepts',
  },
  {
    href: '/typescript',
    icon: '🔷',
    title: 'TypeScript',
    desc: 'Generics, type narrowing, utility types, decorators, conditional types, and infer.',
    count: '20+ concepts',
  },
  {
    href: '/react',
    icon: '⚛️',
    title: 'React Deep Dive',
    desc: 'Hooks, RSC, RTK Query, reconciliation, batching, and advanced security patterns.',
    count: '40+ concepts',
  },
  {
    href: '/nextjs',
    icon: '▲',
    title: 'Next.js 14',
    desc: 'App router, SSR/SSG/ISR, middleware, and server-side optimization.',
    count: '15+ concepts',
  },
  
  // --- BACKEND & DATA ---
  {
    href: '/backend',
    icon: '🟢',
    title: 'Node.js Backend',
    desc: 'Architecture, event loop, worker threads, clusters, streams, and middleware.',
    count: '15+ concepts',
  },
  {
    href: '/python',
    icon: '🐍',
    title: 'Python (Django/FastAPI)',
    desc: 'Django vs FastAPI, GIL, asyncio, Pydantic, and backend testing patterns.',
    count: '10+ concepts',
  },
  {
    href: '/databases',
    icon: '🗄️',
    title: 'Databases & Storage',
    desc: 'SQL vs NoSQL, ACID, indexing, normalization, and Redis caching strategies.',
    count: '12+ concepts',
  },
  {
    href: '/api-design',
    icon: '🔌',
    title: 'API Design',
    desc: 'REST vs GraphQL vs gRPC, webhooks, pagination, and data normalization.',
    count: '10+ concepts',
  },

  // --- ARCHITECTURE & SECURITY ---
  {
    href: '/system-design',
    icon: '🧱',
    title: 'System Design',
    desc: 'Real-time dashboards, multi-tenancy, CAP theorem, and scale-out patterns.',
    count: '8+ scenarios',
  },
  {
    href: '/security',
    icon: '🛡️',
    title: 'Security Best Practices',
    desc: 'OWASP Top 10, PoLP, security headers, JWT security, and AuthN vs AuthZ.',
    count: '15+ concepts',
  },
  {
    href: '/devops',
    icon: '♾️',
    title: 'Cloud & DevOps',
    desc: 'CI/CD pipelines, Docker, Kubernetes, Serverless, and secrets management.',
    count: '10+ concepts',
  },
  {
    href: '/performance',
    icon: '🚀',
    title: 'Performance',
    desc: 'Web Vitals, virtualization, dashboard optimization, and code splitting.',
    count: '20+ concepts',
  },

  // --- INTERVIEW & PRACTICE ---
  {
    href: '/behavioral',
    icon: '🤝',
    title: 'Behavioral Skills',
    desc: 'STAR method, leadership, conflict resolution, and soft-skill strategies.',
    count: '10+ questions',
  },
  {
    href: '/dsa',
    icon: '📐',
    title: 'DSA & Algorithms',
    desc: 'Big O, cycle detection, two-sum, flattening, and string algorithms.',
    count: '15+ problems',
  },
  {
    href: '/scenarios',
    icon: '🎯',
    title: 'Scenario Analysis',
    desc: 'Debugging sessions, architectural trade-offs, and output predictions.',
    count: '10+ scenarios',
  },
  {
    href: '/practice',
    icon: '💻',
    title: 'Coding Practice',
    desc: 'Interactive UI challenges, state management hurdles, and CSS puzzles.',
    count: '8+ challenges',
  },
  {
    href: '/metron-labs',
    icon: '🔒',
    title: 'Metron Labs Prep',
    desc: 'Integration coding challenges, API auth patterns, system design, and interview Q&A for Metron Labs Security.',
    count: '20+ questions',
  },
  {
    href: '/login',
    icon: '🔐',
    title: 'Auth System Demo',
    desc: 'Full JWT flow implementation with role-based dashboard access.',
    count: 'Interactive Demo',
  },
];

export default function HomePage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">Interview Preparation</span>
        <h1 className="page-title">Frontend Developer Interview Prep</h1>
        <p className="page-subtitle">
          Interactive demos and deep explanations for 150+ interview questions. 
          Every concept includes working code, follow-up questions, and real-world examples.
        </p>
      </div>

      {/* Demo credentials */}
      <div className="concept-card" data-accent="green" style={{ marginBottom: '2rem' }}>
        <h2>🔑 Auth Demo Credentials</h2>
        <p>Use these to test the JWT authentication system:</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.5rem', marginTop: '0.5rem' }}>
          <div className="badge-blue badge" style={{ padding: '8px 14px' }}>
            <strong>Admin:</strong>&nbsp; admin@demo.com / admin123
          </div>
          <div className="badge-purple badge" style={{ padding: '8px 14px' }}>
            <strong>Editor:</strong>&nbsp; editor@demo.com / editor123
          </div>
          <div className="badge-green badge" style={{ padding: '8px 14px' }}>
            <strong>Viewer:</strong>&nbsp; viewer@demo.com / viewer123
          </div>
        </div>
      </div>

      {/* Section cards grid */}
      <div className="grid-cards stagger-children">
        {sections.map((section) => (
          <Link key={section.href} href={section.href} className="home-card">
            <div className="card-icon">{section.icon}</div>
            <div className="card-title">{section.title}</div>
            <div className="card-desc">{section.desc}</div>
            <div className="card-count">{section.count}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
