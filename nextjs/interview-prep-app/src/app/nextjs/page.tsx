/* =============================================================================
   NEXT.JS CONCEPTS PAGE
   
   CONCEPTS COVERED:
   1. Hydration — what it is and how it works
   2. SSR vs CSR vs SSG vs ISR
   3. App Router vs Page Router
   4. Server Components vs Client Components
   5. Middleware, Routing, Dynamic Routes
   6. Data Fetching & Caching
   7. loading.tsx, error.tsx, not-found.tsx
   8. next/image, next/link, next/font
   9. Code Splitting (automatic)
   10. Suspense & Streaming
   ============================================================================= */

'use client';

import { useState } from 'react';

function HydrationDemo() {
  const [step, setStep] = useState(0); // 0: Start, 1: Server HTML, 2: JS Loading, 3: Hydrated

  const nextStep = () => {
    if (step < 3) setStep(s => s + 1);
  };

  const reset = () => setStep(0);

  return (
    <div className="concept-card" data-accent="blue">
      <h2>💧 Hydration — Making Static HTML Interactive</h2>
      <p>
        <strong>Hydration</strong> is the process where the client-side JavaScript 
        takes over server-rendered HTML and attaches event handlers, making it interactive.
      </p>

      <div className="code-block">
        <span className="code-label">Hydration Process</span>
        <pre>{`// 1. Server renders HTML (Static, No JS)
// 2. Browser downloads JS Bundle
// 3. React HYDRATES (Attaches event handlers)`}</pre>
      </div>

      <div className="demo-container">
        <h4>Manual Hydration Walkthrough</h4>
        <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
          <button 
            className="btn btn-primary btn-sm" 
            onClick={nextStep} 
            disabled={step === 3}
          >
            {step === 0 ? '▶ Start Simulation' : '▶ Next Step'}
          </button>
          <button className="btn btn-secondary btn-sm" onClick={reset}>
            ↺ Reset
          </button>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div className={`pipeline-step ${step >= 1 ? 'done' : step === 0 ? '' : ''}`}>
            <span>📄</span> {step >= 1 ? 'HTML Rendered' : 'Server Render'}
          </div>
          <span className="pipeline-arrow">→</span>
          <div className={`pipeline-step ${step >= 2 ? 'done' : step === 1 ? 'active' : ''}`}>
            <span>📦</span> {step >= 2 ? 'JS Downloaded' : 'JS Loading'}
          </div>
          <span className="pipeline-arrow">→</span>
          <div className={`pipeline-step ${step >= 3 ? 'done' : step === 2 ? 'active' : ''}`}>
            <span>💧</span> {step >= 3 ? 'Hydrated' : 'Hydrating'}
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px dashed var(--border-glass)' }}>
          <p style={{ margin: 0, fontSize: '0.85rem' }}>
            <strong>Current State:</strong> {
              step === 0 ? 'Ready to start. Initial request sent.' :
              step === 1 ? 'Server sent HTML. You see content, but buttons wouldn\'t work yet!' :
              step === 2 ? 'Browser finished downloading React bundle. Ready to hydrate.' :
              'Hooray! React has attached events. Page is fully interactive.'
            }
          </p>
        </div>

        {step === 3 && (
          <div className="note-box success">
            ✅ <strong>Success!</strong> Event handlers are now live. 
            Try clicking other interactive elements on the page!
          </div>
        )}
      </div>
    </div>
  );
}

function RenderingStrategiesDemo() {
  const [log, setLog] = useState<string[]>([]);

  const simulate = (type: string) => {
    setLog([]);
    const steps = {
      SSR: [
        '🔍 Request received by server...',
        '📡 Fetching fresh data from DB (no-cache)...',
        '📄 Rendering HTML with fresh data...',
        '🚀 Sending full HTML to browser (Fast Paint)...',
        '💧 Browser hydrates: Page interactive.'
      ],
      SSG: [
        '📦 Request received by CDN...',
        '⚡ Serving PRE-RENDERED HTML (from Build Time)...',
        '🚀 Instant delivery to browser...',
        '💧 Browser hydrates: Page interactive.'
      ],
      ISR: [
        '📦 Request received...',
        '⚡ Serving cached HTML...',
        '🔄 Background: Revalidating (fetching fresh data)...',
        '💾 Update cache for NEXT user...',
        '💧 Browser hydrates: Page interactive.'
      ],
      CSR: [
        '📄 Server sends basic HTML shell...',
        '📦 Browser downloads JS bundle...',
        '🔄 Client-side fetch starting...',
        '📡 Fetching data from API...',
        '✨ React renders data into the DOM...',
        '✅ Interactive.'
      ]
    }[type] || [];

    steps.forEach((s, i) => {
      setTimeout(() => {
        setLog(prev => [...prev, s]);
      }, i * 400);
    });
  };

  return (
    <div className="concept-card" data-accent="green">
      <h2>🎯 SSR vs CSR vs SSG vs ISR</h2>

      <table className="comparison-table">
        <thead>
          <tr><th>Strategy</th><th>Action</th><th>Speed</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>SSR</strong> (Server-Side)</td>
            <td><button className="btn btn-sm btn-primary" onClick={() => simulate('SSR')}>Run SSR</button></td>
            <td>Fast Paint</td>
          </tr>
          <tr>
            <td><strong>CSR</strong> (Client-Side)</td>
            <td><button className="btn btn-sm btn-primary" onClick={() => simulate('CSR')}>Run CSR</button></td>
            <td>Slow Start</td>
          </tr>
          <tr>
            <td><strong>SSG</strong> (Static Gen)</td>
            <td><button className="btn btn-sm btn-primary" onClick={() => simulate('SSG')}>Run SSG</button></td>
            <td>Fastest</td>
          </tr>
          <tr>
            <td><strong>ISR</strong> (Incremental)</td>
            <td><button className="btn btn-sm btn-primary" onClick={() => simulate('ISR')}>Run ISR</button></td>
            <td>Fast + Fresh</td>
          </tr>
        </tbody>
      </table>

      {log.length > 0 && (
        <div className="output-log">
          {log.map((line, i) => (
            <div key={i} className="log-line">{line}</div>
          ))}
        </div>
      )}

      <div className="code-block">
        <span className="code-label">Next.js Data Fetching</span>
        <pre>{`// SSR: Fetch on every request
const res = await fetch(url, { cache: 'no-store' });

// SSG: Fetch at build time
const res = await fetch(url, { cache: 'force-cache' });

// ISR: Revalidate every 60s
const res = await fetch(url, { next: { revalidate: 60 } });`}</pre>
      </div>
    </div>
  );
}

function AppVsPageRouterDemo() {
  return (
    <div className="concept-card" data-accent="purple">
      <h2>📁 App Router vs Page Router</h2>

      <table className="comparison-table">
        <thead>
          <tr><th>Feature</th><th>Pages Router</th><th>App Router (Next.js 13+)</th></tr>
        </thead>
        <tbody>
          <tr><td>Directory</td><td><code>pages/</code></td><td><code>app/</code></td></tr>
          <tr><td>Components</td><td>All client by default</td><td>Server Components by default</td></tr>
          <tr><td>Data fetching</td><td>getServerSideProps / getStaticProps</td><td>async component + fetch()</td></tr>
          <tr><td>Layouts</td><td>Manual _app.tsx</td><td>Nested layout.tsx (persists!)</td></tr>
          <tr><td>Loading states</td><td>Manual</td><td>loading.tsx (auto Suspense)</td></tr>
          <tr><td>Error handling</td><td>_error.tsx</td><td>error.tsx per route segment</td></tr>
          <tr><td>Streaming</td><td>❌</td><td>✅ React Suspense streaming</td></tr>
          <tr><td>Server Actions</td><td>❌</td><td>✅ 'use server'</td></tr>
        </tbody>
      </table>

      <div className="code-block">
        <span className="code-label">File Structure</span>
        <pre>{`app/
├── page.tsx              → /
├── layout.tsx            → Wraps ALL pages (persists!)
├── loading.tsx           → Auto Suspense boundary
├── error.tsx             → Error boundary ('use client')
├── not-found.tsx         → 404 page
├── about/page.tsx        → /about
├── blog/
│   ├── page.tsx          → /blog
│   └── [slug]/page.tsx   → /blog/my-post (dynamic)
├── shop/
│   └── [...slug]/page.tsx → /shop/a/b/c (catch-all)
├── (marketing)/          → route group (no URL segment)
│   ├── layout.tsx
│   └── pricing/page.tsx  → /pricing
└── api/
    └── users/route.ts    → /api/users (Route Handler)`}</pre>
      </div>
    </div>
  );
}

function ServerClientComponentsDemo() {
  const [log, setLog] = useState<string[]>([]);

  const runServer = () => {
    setLog([
      '🖥️ RENDERING ON SERVER...',
      '📡 Accessing Database directly...',
      '🔐 Using process.env.API_SECRET (Safe!)...',
      '📦 Generating pure HTML...',
      '🚀 Sending 0KB JavaScript to browser for this component!',
      '✅ Done.'
    ]);
  };

  const runClient = () => {
    setLog([
      '🌐 RENDERING ON CLIENT (Hydration)...',
      '📦 Downloading JS bundle...',
      '🎣 useClientHooks() initialized...',
      '🖱️ Attaching event listeners (onClick)...',
      '✨ Interactive state management active.',
      '⚠️ Note: Window/Document APIs now accessible.'
    ]);
  };

  return (
    <div className="concept-card" data-accent="orange">
      <h2>🖥️ Server Components vs Client Components</h2>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <button className="btn btn-primary btn-sm" onClick={runServer}>Run Server logic</button>
        <button className="btn btn-secondary btn-sm" onClick={runClient}>Run Client logic</button>
      </div>

      {log.length > 0 && (
        <div className="output-log">
          {log.map((line, i) => (
            <div key={i} className="log-line">{line}</div>
          ))}
        </div>
      )}

      <table className="comparison-table">
        <thead>
          <tr><th>Feature</th><th>Server Components</th><th>Client Components</th></tr>
        </thead>
        <tbody>
          <tr><td>Render</td><td>Server only</td><td>Server + Client (hydration)</td></tr>
          <tr><td>JS Bundle</td><td>Zero JS</td><td>Part of bundle</td></tr>
          <tr><td>Directive</td><td>Default</td><td><code>'use client'</code></td></tr>
        </tbody>
      </table>

      <div className="code-block">
        <span className="code-label">Component Pattern</span>
        <pre>{`// Server Component
async function DataList() {
  const data = await db.query(); // Direct DB access
  return <ul>{data.map(d => <li>{d.name}</li>)}</ul>;
}

// Client Component
'use client';
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`}</pre>
      </div>
    </div>
  );
}

function MiddlewareRoutingDemo() {
  const [log, setLog] = useState<string[]>([]);

  const simulateRedirect = (path: string) => {
    setLog([`🔍 Middleware intercepting request to: ${path}`]);
    setTimeout(() => {
      const hasToken = path.includes('dashboard') ? false : true; // Simulate no token for dashboard
      if (!hasToken && path.startsWith('/dashboard')) {
        setLog(prev => [...prev, '❌ No auth-token found in cookies.', '↪️ Redirecting to /login...']);
      } else {
        setLog(prev => [...prev, '✅ Token valid / Public route.', '🚀 Allowing request to proceed.']);
      }
    }, 800);
  };

  return (
    <div className="concept-card" data-accent="pink">
      <h2>🔒 Middleware & Protected Routing</h2>
      <p>
        Next.js middleware runs BEFORE every request at the Edge. Perfect for auth guards,
        redirects, and A/B testing.
      </p>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <button className="btn btn-primary btn-sm" onClick={() => simulateRedirect('/dashboard')}>Try /dashboard</button>
        <button className="btn btn-secondary btn-sm" onClick={() => simulateRedirect('/about')}>Try /about</button>
      </div>

      {log.length > 0 && (
        <div className="output-log">
          {log.map((line, i) => (
            <div key={i} className="log-line">{line}</div>
          ))}
        </div>
      )}

      <div className="code-block">
        <span className="code-label">middleware.ts (root)</span>
        <pre>{`export async function middleware(request) {
  const token = request.cookies.get('auth-token');
  const { pathname } = request.nextUrl;

  if (!token && pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
}`}</pre>
      </div>
    </div>
  );
}

function NextFeaturesDemo() {
  return (
    <div className="concept-card" data-accent="blue">
      <h2>⚡ Next.js Performance Features</h2>

      <div className="code-block">
        <span className="code-label">Built-in Optimizations</span>
        <pre>{`// next/image — Automatic image optimization
import Image from 'next/image';
<Image
  src="/hero.jpg"
  width={1200} height={600}
  priority // Preload
  placeholder="blur"
/>

// next/link — Client-side navigation + prefetching
import Link from 'next/link';
<Link href="/about">About</Link>

// next/font — Self-hosted fonts, zero CLS
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'] });

// next/script — Optimized script loading
<Script src="analytics.js" strategy="afterInteractive" />`}</pre>
      </div>
    </div>
  );
}

export default function NextjsPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">Next.js</span>
        <h1 className="page-title">Next.js Deep Dive</h1>
        <p className="page-subtitle">
          Hydration, rendering strategies, App Router, Server Components, middleware, 
          routing, and built-in performance features.
        </p>
      </div>

      <div className="stagger-children">
        <HydrationDemo />
        <RenderingStrategiesDemo />
        <AppVsPageRouterDemo />
        <ServerClientComponentsDemo />
        <MiddlewareRoutingDemo />
        <NextFeaturesDemo />
      </div>
    </div>
  );
}
