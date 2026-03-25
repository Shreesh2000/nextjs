/* =============================================================================
   PERFORMANCE & TOOLING PAGE
   
   CONCEPTS COVERED:
   1. Core Web Vitals (LCP, FID/INP, CLS)
   2. How to prevent CLS (Layout Shifts)
   3. Lazy Loading & Code Splitting
   4. Webpack & Babel
   5. Virtualization
   6. Production debugging without logs
   7. Measuring web app performance
   8. Browser cache management
   9. Bundle analysis
   10. Micro frontend
   ============================================================================= */

'use client';

import { useState, useEffect, useRef, lazy, Suspense } from 'react';

function CoreWebVitalsDemo() {
  return (
    <div className="concept-card" data-accent="green">
      <h2>📊 Core Web Vitals & Performance Measurement</h2>
      <p>
        Google uses these metrics to evaluate user experience. They affect SEO ranking!
      </p>

      <table className="comparison-table">
        <thead>
          <tr><th>Metric</th><th>Measures</th><th>Good</th><th>How to Improve</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>LCP</strong></td>
            <td>Largest Contentful Paint</td>
            <td>&lt; 2.5s</td>
            <td>Preload hero image, SSR, CDN, optimize fonts</td>
          </tr>
          <tr>
            <td><strong>FID/INP</strong></td>
            <td>Interaction to Next Paint</td>
            <td>&lt; 100ms</td>
            <td>Code split, defer non-critical JS</td>
          </tr>
          <tr>
            <td><strong>CLS</strong></td>
            <td>Cumulative Layout Shift</td>
            <td>&lt; 0.1</td>
            <td>Set dimensions, font-display: swap</td>
          </tr>
        </tbody>
      </table>

      <h3>How to Measure Performance</h3>
      <div className="code-block">
        <pre>{`// 1. Chrome DevTools → Performance tab
//    Record → interact → analyze flame chart

// 2. Lighthouse (built into Chrome DevTools)
//    Audits: Performance, SEO, Accessibility, Best Practices

// 3. React DevTools → Profiler tab
//    Records component render times
//    Shows which components re-rendered and why

// 4. Web Vitals API
import { onLCP, onFID, onCLS } from 'web-vitals';
onLCP(console.log);  // Reports LCP to your analytics
onCLS(console.log);  // Reports CLS

// 5. Next.js built-in: next/bundle-analyzer
// Shows exactly what's in your JS bundles

// 6. Performance API (browser)
performance.mark('start');
// ... code ...
performance.mark('end');
performance.measure('operation', 'start', 'end');`}</pre>
      </div>
    </div>
  );
}

function CLSPreventionDemo() {
  const [showImage, setShowImage] = useState(false);

  return (
    <div className="concept-card" data-accent="red">
      <h2>📐 Preventing Layout Shifts (CLS)</h2>
      <p>
        CLS measures how much the page layout jumps around. Each shift is penalized!
      </p>

      <div className="code-block">
        <span className="code-label">CLS Prevention</span>
        <pre>{`// ❌ BAD: No dimensions → content shifts when image loads
<img src="/photo.jpg" />

// ✅ GOOD: Set width/height → browser reserves space
<img src="/photo.jpg" width={800} height={600} />

// ✅ BEST: Next.js Image auto-prevents CLS
<Image src="/photo.jpg" width={800} height={600} alt="..." />

// Other CLS fixes:
// 1. font-display: swap → prevents invisible text flash
// 2. Set min-height on dynamic containers
// 3. Don't inject content above existing content
// 4. Use transform animations instead of top/left
// 5. Reserve space for ads/embeds with aspect-ratio
// 6. Avoid dynamic content above the fold`}</pre>
      </div>

      <div className="demo-container">
        <h4>CLS Demo: With vs Without Dimensions</h4>
        <button className="btn btn-primary btn-sm" onClick={() => setShowImage(!showImage)}>
          {showImage ? 'Hide' : 'Show'} Dynamic Content
        </button>
        
        <div style={{ marginTop: '1rem' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>This paragraph is below the dynamic content area.</p>

          {showImage && (
            <div style={{ 
              width: '100%', height: '150px', 
              background: 'var(--gradient-blue)', 
              borderRadius: '8px', display: 'flex', 
              alignItems: 'center', justifyContent: 'center',
              color: 'white', fontWeight: 600, marginBottom: '0.5rem'
            }}>
              ⚠️ This pushed content down — CLS violation!
            </div>
          )}

          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            ↑ If content above moves, this shifts down = bad CLS!
          </p>
          
          {/* ✅ FIX: Reserve space */}
          <div style={{ 
            width: '100%', minHeight: '80px',
            background: 'rgba(52,211,153,0.1)', border: '1px dashed var(--accent-green)',
            borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.8rem', color: 'var(--accent-green)'
          }}>
            ✅ Reserved space with min-height — no CLS!
          </div>
        </div>
      </div>
    </div>
  );
}

function LazyLoadingDemo() {
  const [showHeavy, setShowHeavy] = useState(false);

  return (
    <div className="concept-card" data-accent="purple">
      <h2>🦥 Lazy Loading & Code Splitting</h2>
      <p>
        <strong>Code Splitting:</strong> Breaking the JS bundle into smaller chunks loaded on demand.
        <strong> Lazy Loading:</strong> Deferring the loading of resources until they&apos;re needed.
      </p>

      <div className="code-block">
        <span className="code-label">React.lazy + Suspense</span>
        <pre>{`// CODE SPLITTING with React.lazy
// This component's code is only downloaded when needed!
const HeavyChart = lazy(() => import('./HeavyChart'));

function Dashboard() {
  return (
    <Suspense fallback={<Spinner />}>
      <HeavyChart />  {/* Downloaded only when rendered */}
    </Suspense>
  );
}

// NEXT.JS: Automatic code splitting per page!
// Each page is a separate chunk — no manual config needed

// Dynamic imports in Next.js:
import dynamic from 'next/dynamic';
const DynamicComponent = dynamic(() => import('../HeavyComponent'), {
  loading: () => <Spinner />,
  ssr: false, // Skip SSR for client-only components
});

// WHERE LAZY LOADING IS BENEFICIAL:
// 1. Route-level: Each page loads its own bundle
// 2. Component-level: Heavy components (charts, editors, maps)
// 3. Library-level: import('lodash/debounce') not import lodash
// 4. Image-level: loading="lazy" or next/image
// 5. Below-the-fold content`}</pre>
      </div>

      <div className="demo-container">
        <h4>Lazy Loading Demo</h4>
        <button className="btn btn-primary btn-sm" onClick={() => setShowHeavy(!showHeavy)}>
          {showHeavy ? 'Unload' : 'Load'} Heavy Component
        </button>
        {showHeavy && (
          <Suspense fallback={
            <div style={{ padding: '1rem', color: 'var(--accent-blue)', fontSize: '0.85rem' }}>
              ⏳ Loading heavy component...
            </div>
          }>
            <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(167,139,250,0.1)', borderRadius: '8px' }}>
              ✅ Heavy component loaded! In a real app, this chunk would be fetched separately.
            </div>
          </Suspense>
        )}
      </div>
    </div>
  );
}

function WebpackBabelDemo() {
  return (
    <div className="concept-card" data-accent="orange">
      <h2>📦 Webpack & Babel</h2>

      <h3>What is Webpack?</h3>
      <p>A module bundler that processes and optimizes JavaScript, CSS, images, and other assets.</p>
      <div className="code-block">
        <pre>{`// Webpack benefits:
// 1. MODULE BUNDLING: Combines many files into optimized bundles
// 2. CODE SPLITTING: Splits bundle into smaller chunks
// 3. TREE SHAKING: Removes unused/dead code (via ES modules)
// 4. LOADERS: Process non-JS files (CSS, images, TypeScript)
// 5. PLUGINS: HTML generation, minification, env variables
// 6. HOT MODULE REPLACEMENT (HMR): Update code without full reload
// 7. ASSET OPTIMIZATION: Minify JS/CSS, optimize images

// Next.js uses Webpack under the hood (or Turbopack in newer versions)
// You rarely configure it directly — Next.js handles it!

// Tree shaking requires ES modules:
import { debounce } from 'lodash-es'; // ✅ Tree-shakeable
const _ = require('lodash');           // ❌ Entire library included

// BUNDLING process:
// Entry → Dependency Graph → Loaders → Plugins → Output
//   ↓          ↓                ↓         ↓         ↓
// index.js → Find imports → Transform → Optimize → bundle.js`}</pre>
      </div>

      <h3>What is Babel?</h3>
      <div className="code-block">
        <pre>{`// Babel is a JavaScript TRANSPILER/COMPILER
// It transforms modern JS into older JS for browser compatibility

// Input (modern):
const greet = (name) => \`Hello \${name}\`;
const { x, ...rest } = obj;

// Output (ES5 compatible):
var greet = function(name) { return "Hello " + name; };
var x = obj.x; var rest = _objectWithoutProperties(obj, ["x"]);

// Babel also:
// - Transpiles JSX → React.createElement()
// - Transpiles TypeScript → JavaScript
// - Applies polyfills for missing browser APIs
// - Handles decorators, class properties, etc.

// INTERVIEW Q: How does the browser read TypeScript?
// A: It DOESN'T! TypeScript is transpiled to JavaScript at build time.
//    Babel or tsc (TypeScript compiler) removes all types.
//    Zero runtime overhead — types exist only during development.`}</pre>
      </div>
    </div>
  );
}

function VirtualizationDemo() {
  const [itemCount] = useState(10000);
  const [showAll, setShowAll] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Simple custom virtualization
  const [visibleRange, setVisibleRange] = useState({ start: 0, end: 20 });

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    const itemHeight = 32;
    const containerHeight = 300;
    const start = Math.floor(scrollTop / itemHeight);
    const end = Math.min(start + Math.ceil(containerHeight / itemHeight) + 2, itemCount);
    setVisibleRange({ start, end });
  };

  return (
    <div className="concept-card" data-accent="blue">
      <h2>📜 Virtualization — Rendering 10,000 Items</h2>
      <p>
        Virtualization only renders items <strong>visible in the viewport</strong>. 
        Instead of 10,000 DOM nodes, only ~15 are in the DOM at any time!
      </p>

      <div className="code-block">
        <pre>{`// Without virtualization: 10,000 items → 10,000 DOM nodes → SLOW!
// With virtualization: Only ~15 visible items rendered

// Libraries: react-window, react-virtuoso, tanstack-virtual

import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={400}
  itemCount={10000}
  itemSize={35}
  width="100%"
>
  {({ index, style }) => (
    <div style={style}>Row {index}</div>
  )}
</FixedSizeList>

// HOW IT WORKS:
// 1. Container has fixed height with overflow: scroll
// 2. Inner div has total calculated height (for scrollbar)
// 3. Only renders items within the viewport + buffer
// 4. On scroll, recalculates which items to show
// 5. Uses absolute positioning for visible items`}</pre>
      </div>

      <div className="demo-container">
        <h4>Virtualized List ({itemCount.toLocaleString()} items, only ~15 rendered)</h4>
        <div
          onScroll={handleScroll}
          style={{
            height: '300px',
            overflowY: 'auto',
            position: 'relative',
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '8px',
          }}
        >
          {/* Total height placeholder for scrollbar */}
          <div style={{ height: `${itemCount * 32}px`, position: 'relative' }}>
            {Array.from({ length: visibleRange.end - visibleRange.start }, (_, i) => {
              const index = visibleRange.start + i;
              return (
                <div
                  key={index}
                  style={{
                    position: 'absolute',
                    top: `${index * 32}px`,
                    left: 0,
                    right: 0,
                    height: '32px',
                    padding: '4px 12px',
                    fontSize: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    borderBottom: '1px solid var(--border-glass)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span className="badge badge-blue" style={{ marginRight: '0.5rem' }}>
                    #{index + 1}
                  </span>
                  Item {index + 1} of {itemCount.toLocaleString()}
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
          DOM nodes rendered: {visibleRange.end - visibleRange.start} out of {itemCount.toLocaleString()}
        </div>
      </div>
    </div>
  );
}

function ProductionDebugDemo() {
  return (
    <div className="concept-card" data-accent="red">
      <h2>🔍 Production Debugging Without Logs</h2>

      <div className="code-block">
        <pre>{`// 1. SOURCE MAPS — Map minified code to original source
// Enable in next.config.js: productionBrowserSourceMaps: true
// Use Chrome DevTools Sources tab to debug original code

// 2. ERROR TRACKING (Sentry, LogRocket, Bugsnag)
// Captures errors with full stack traces, user session replay
// Shows: which component threw, user actions before crash

// 3. CHROME DEVTOOLS PERFORMANCE TAB
// Record → interact → analyze flame chart
// Find: long tasks, blocked main thread, memory issues

// 4. REACT DEVTOOLS PROFILER
// Record renders, see timing, find unnecessary re-renders
// Shows "Why did this render?" information

// 5. NETWORK TAB
// Check: failed API calls, slow responses, large payloads
// Filter by XHR/Fetch, check timing waterfall

// 6. MEMORY TAB
// Take heap snapshots before/after to find memory leaks
// Allocation timeline shows when memory is allocated

// 7. LIGHTHOUSE
// Automated audits: Performance, SEO, Accessibility
// Shows specific issues with fix recommendations

// 8. CONSOLE OVERRIDES
// Add breakpoints on exceptions (Pause on caught/uncaught)
// Use conditional breakpoints for specific scenarios

// 9. PERFORMANCE OBSERVER
new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    // Report slow interactions to analytics
    if (entry.duration > 100) sendToAnalytics(entry);
  }
}).observe({ type: 'event', buffered: true });`}</pre>
      </div>
    </div>
  );
}

function CacheManagementDemo() {
  return (
    <div className="concept-card" data-accent="orange">
      <h2>💾 Browser Cache & Storage</h2>

      <table className="comparison-table">
        <thead>
          <tr><th>Feature</th><th>localStorage</th><th>sessionStorage</th><th>Cookies</th><th>IndexedDB</th></tr>
        </thead>
        <tbody>
          <tr><td>Size</td><td>5-10 MB</td><td>5-10 MB</td><td>4 KB</td><td>Large (browser limit)</td></tr>
          <tr><td>Persistence</td><td>Until cleared</td><td>Until tab closes</td><td>Expiry date</td><td>Until cleared</td></tr>
          <tr><td>Sent to server</td><td>❌</td><td>❌</td><td>✅ Every request</td><td>❌</td></tr>
          <tr><td>Access</td><td>Same origin</td><td>Same tab + origin</td><td>Domain/path</td><td>Same origin</td></tr>
          <tr><td>API</td><td>Sync (blocks)</td><td>Sync (blocks)</td><td>document.cookie</td><td>Async (non-blocking)</td></tr>
        </tbody>
      </table>

      <div className="code-block">
        <span className="code-label">Cache Management</span>
        <pre>{`// INTERVIEW Q: If browser cache becomes full, how to prevent app crash?

// 1. QUOTA CHECK before writing
const estimate = await navigator.storage.estimate();
const percentUsed = (estimate.usage / estimate.quota) * 100;
if (percentUsed > 80) cleanupOldData();

// 2. TRY/CATCH around storage operations
try {
  localStorage.setItem('key', value);
} catch (e) {
  if (e instanceof DOMException && e.name === 'QuotaExceededError') {
    // Storage is full! Clean up old items
    cleanupOldEntries();
    localStorage.setItem('key', value); // Retry
  }
}

// 3. LRU (Least Recently Used) cache eviction
// Track access timestamps, remove oldest entries first

// 4. SERVICE WORKER cache management
// Use Cache API with versioning + cleanup old caches
caches.keys().then(names => {
  names.filter(n => n !== CURRENT_CACHE).forEach(n => caches.delete(n));
});

// 5. Use IndexedDB for large data (async, doesn't block UI)
// 6. Compress data before storing (pako, lz-string)
// 7. Set TTL on cached items, auto-expire stale data`}</pre>
      </div>
    </div>
  );
}

function MicroFrontendDemo() {
  return (
    <div className="concept-card" data-accent="purple">
      <h2>🧩 Micro Frontend Architecture</h2>
      <p>
        Breaking a monolithic frontend into smaller, independently deployable apps.
        Each team owns a feature/section end-to-end.
      </p>

      <div className="code-block">
        <pre>{`// Monolithic: One large app, one repo, one deploy
// Micro Frontend: Multiple small apps, independent teams/repos

// IMPLEMENTATION APPROACHES:
// 1. Module Federation (Webpack 5)
//    - Share code between independently deployed apps
//    - Runtime integration, shared dependencies

// 2. iframes (simple but limited)
//    - Complete isolation
//    - Poor communication between frames

// 3. Web Components (Custom Elements)
//    - Framework-agnostic
//    - Shadow DOM for style isolation

// 4. Route-based composition
//    - Different apps serve different routes
//    - Nginx/CDN routes to correct app

// PROS:
// ✅ Independent deployments
// ✅ Technology diversity (React team + Angular team)
// ✅ Smaller codebases per team
// ✅ Parallel development

// CONS:
// ❌ Complexity (orchestration, shared state)
// ❌ Performance overhead (multiple frameworks loaded)
// ❌ Inconsistent UX between micro-apps
// ❌ Cross-app communication is hard`}</pre>
      </div>
    </div>
  );
}

export default function PerformancePage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">Performance & Tooling</span>
        <h1 className="page-title">Performance Optimization</h1>
        <p className="page-subtitle">
          Core Web Vitals, CLS prevention, lazy loading, Webpack, Babel, virtualization,
          caching, production debugging, and micro frontends.
        </p>
      </div>

      <div className="stagger-children">
        <CoreWebVitalsDemo />
        <CLSPreventionDemo />
        <LazyLoadingDemo />
        <WebpackBabelDemo />
        <VirtualizationDemo />
        <ProductionDebugDemo />
        <CacheManagementDemo />
        <MicroFrontendDemo />
      </div>
    </div>
  );
}
