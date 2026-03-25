/* =============================================================================
   SCENARIOS PAGE — Scenario-Based Interview Questions
   ============================================================================= */

'use client';

import { useState } from 'react';

export default function ScenariosPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">Scenario Questions</span>
        <h1 className="page-title">Scenario-Based Questions</h1>
        <p className="page-subtitle">
          Real-world problems you&apos;ll face in interviews. Each includes a structured approach
          and the tools/techniques you should mention.
        </p>
      </div>

      <div className="stagger-children">
        {/* Scenario 1 */}
        <div className="concept-card" data-accent="red">
          <h2>🐌 Scenario: Your React App Suddenly Becomes Slow</h2>
          <p><em>&quot;After adding new features, your React app becomes slow. How do you find and fix the issue?&quot;</em></p>

          <h3>Step-by-Step Approach:</h3>
          <div className="code-block">
            <pre>{`// 1. PROFILE FIRST — Don't guess!
// Chrome DevTools → Performance Tab → Record
// Look for: long tasks (red triangles), large paint/layout operations

// 2. React DevTools → Profiler Tab
// Record → interact → see which components rendered + why
// "Why did this render?" shows: state change, props change, parent

// 3. Common causes & fixes:

// A. Unnecessary re-renders
// Fix: React.memo, useMemo, useCallback
const MemoizedList = React.memo(List); // Skip re-render if props same

// B. Large lists without virtualization
// Fix: react-window or react-virtuoso
<FixedSizeList height={400} itemCount={10000} itemSize={35}>
  {Row}
</FixedSizeList>

// C. Inline functions/objects in JSX
// ❌ <Component style={{ color: 'red' }} />  // New object every render!
// ✅ const style = useMemo(() => ({ color: 'red' }), []);

// D. Missing code splitting
// Fix: React.lazy + Suspense for heavy components

// E. Expensive computations in render
// Fix: useMemo for computed values

// F. Too many event listeners
// Fix: event delegation, debounce/throttle`}</pre>
          </div>
        </div>

        {/* Scenario 2 */}
        <div className="concept-card" data-accent="blue">
          <h2>🔐 Scenario: Prevent Login Page Access After Authentication</h2>
          <p><em>&quot;How do you prevent the login page from being accessible after the user is logged in?&quot;</em></p>

          <div className="code-block">
            <pre>{`// BEST APPROACH: Next.js Middleware (server-side, no flash)

// middleware.ts
export async function middleware(request) {
  const token = request.cookies.get('auth-token');
  
  // User is logged in but trying to access /login
  if (token && request.nextUrl.pathname === '/login') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  
  // User is NOT logged in but trying to access /dashboard
  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
}

// WHY middleware over client-side redirect?
// ✅ No flash of login page (redirect happens BEFORE render)
// ✅ Works even with JavaScript disabled
// ✅ More secure (server-side check)

// Alternative: Client-side (React) approach
function LoginPage() {
  const { user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (user) router.replace('/dashboard');
  }, [user]);
  // ⚠️ This shows login page briefly before redirect!
}

// 👉 THIS APP USES MIDDLEWARE! Try it: log in, then visit /login`}</pre>
          </div>

          <div className="note-box info">
            💡 <strong>Try it yourself!</strong> This app has middleware-based auth.
            Log in at <a href="/login" style={{ color: 'var(--accent-blue)' }}>/login</a>, then 
            try accessing <code>/login</code> again — you&apos;ll be redirected to <code>/dashboard</code>.
          </div>
        </div>

        {/* Scenario 3 */}
        <div className="concept-card" data-accent="purple">
          <h2>📦 Scenario: Browser Cache Becomes Full</h2>
          <p><em>&quot;If the browser cache becomes full, how would you prevent your app from crashing?&quot;</em></p>

          <div className="code-block">
            <pre>{`// 1. ALWAYS wrap storage operations in try/catch
try {
  localStorage.setItem('key', JSON.stringify(data));
} catch (e) {
  if (e.name === 'QuotaExceededError') {
    // Implement LRU eviction
    removeOldestEntries();
    localStorage.setItem('key', JSON.stringify(data));
  }
}

// 2. Check storage quota BEFORE writing
const estimate = await navigator.storage.estimate();
const percentUsed = (estimate.usage / estimate.quota) * 100;

// 3. Implement TTL (Time To Live) on cached items
function setWithTTL(key, value, ttlMinutes) {
  const item = { value, expiry: Date.now() + ttlMinutes * 60000 };
  localStorage.setItem(key, JSON.stringify(item));
}

// 4. Use IndexedDB for large data (async, won't block UI)
// 5. Compress data before storing (lz-string library)
// 6. Service Worker cache versioning + cleanup
// 7. Graceful degradation — app works without cache`}</pre>
          </div>
        </div>

        {/* Scenario 4 */}
        <div className="concept-card" data-accent="orange">
          <h2>🔍 Scenario: Debug Production Issues Without Logs</h2>
          <p><em>&quot;How do you debug a production issue without writing logs?&quot;</em></p>

          <div className="code-block">
            <pre>{`// 1. ERROR TRACKING SERVICE (Sentry, LogRocket, Bugsnag)
//    - Automatic error capture with stack traces
//    - Session replay (see exactly what user did)
//    - Source maps map minified code to original

// 2. CHROME DEVTOOLS (remote debugging)
//    Performance Tab → record → analyze flame chart
//    Network Tab → check failed requests, timing
//    Memory Tab → heap snapshots for leak detection

// 3. REACT DEVTOOLS (browser extension)
//    Profiler → record renders → find bottlenecks
//    Components → inspect state/props in production

// 4. PERFORMANCE OBSERVER API
new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    if (entry.duration > 200) {
      sendToAnalytics({ type: 'slow-interaction', entry });
    }
  }
}).observe({ type: 'event', buffered: true });

// 5. USER REPRODUCTION STEPS
//    - Ask for browser, OS, screen size
//    - Check if reproducible on specific devices
//    - Check network conditions (slow 3G?)

// 6. FEATURE FLAGS
//    - Rollback specific features without full deploy
//    - A/B test fixes on subset of users`}</pre>
          </div>
        </div>

        {/* Scenario 5 */}
        <div className="concept-card" data-accent="green">
          <h2>🔄 Scenario: Prevent Multiple Re-renders</h2>
          <p><em>&quot;How can you stop a React component from re-rendering multiple times?&quot;</em></p>

          <div className="code-block">
            <pre>{`// 1. React.memo — Skip re-render if props unchanged
const ExpensiveComponent = React.memo(function EC({ data }) {
  return <div>{/* expensive render */}</div>;
});

// 2. useMemo — Stabilize object/array props
const memoizedData = useMemo(() => computeData(input), [input]);
<ExpensiveComponent data={memoizedData} />;

// 3. useCallback — Stabilize function props
const handleClick = useCallback(() => {
  setCount(c => c + 1);
}, []); // Same function reference across renders

// 4. Avoid inline objects/functions in JSX
// ❌ <Comp style={{ color: 'red' }} />  // New obj every render
// ✅ const style = { color: 'red' };     // Outside component

// 5. Split state — only re-render what changed
// ❌ const [state, setState] = useState({ name: '', age: 0 });
// ✅ const [name, setName] = useState('');
// ✅ const [age, setAge] = useState(0);

// 6. Use keys wisely — stable IDs, not indexes
// 7. Move state closer to where it's used
// 8. React Compiler (v19) — auto-memoizes!`}</pre>
          </div>
        </div>

        {/* Scenario 6: Output prediction */}
        <div className="concept-card" data-accent="pink">
          <h2>🧩 Scenario: Predict the Output</h2>

          <div className="code-block">
            <pre>{`const [c, setC] = useState(0);
useEffect(() => {
  console.log('hello');
  setC(c + 1);
  setC(c + 1);
  setC(c + 1);
});

// ANSWER:
// 1. Component mounts → useEffect runs
// 2. "hello" is logged
// 3. All three setC(c + 1) use the SAME stale 'c' value (0)
//    setC(0 + 1) → queue: set to 1
//    setC(0 + 1) → queue: set to 1 (same stale value!)
//    setC(0 + 1) → queue: set to 1 (same stale value!)
// 4. React 18 BATCHES all three → c = 1 (not 3!)
// 5. State changed → re-render → useEffect runs AGAIN
// 6. "hello" logged again → setC(1+1) → c = 2
// 7. INFINITE LOOP! 🔄
//    Because useEffect has NO dependency array []
//    It runs after EVERY render, and it always changes state

// FIX 1: Add dependency array
useEffect(() => { ... }, []); // Only run once

// FIX 2: Use functional updater
setC(prev => prev + 1); // Gets latest value, not stale closure`}</pre>
          </div>
        </div>

        {/* Scenario 7: Security */}
        <div className="concept-card" data-accent="red">
          <h2>🛡️ Scenario: Security in React Applications</h2>
          <p><em>&quot;In how many ways can you achieve security in React?&quot;</em></p>

          <div className="code-block">
            <pre>{`// 1. AUTHENTICATION
//    - JWT tokens in httpOnly cookies (not localStorage!)
//    - OAuth 2.0 for third-party login (Google, GitHub)
//    - Session-based auth with server-side validation

// 2. AUTHORIZATION
//    - Role-Based Access Control (RBAC): admin, editor, viewer
//    - Attribute-Based Access Control (ABAC)
//    - Route-level guards (middleware in Next.js)

// 3. XSS PREVENTION
//    - React auto-escapes JSX content (dangerouslySetInnerHTML is opt-in)
//    - Content Security Policy (CSP) headers
//    - Sanitize user input (DOMPurify library)

// 4. CSRF PROTECTION
//    - SameSite cookies (lax/strict)
//    - CSRF tokens for form submissions

// 5. HTTPS / SSL
//    - Encrypt data in transit
//    - Certificate pinning for mobile apps

// 6. INPUT VALIDATION
//    - Client-side (UX) + Server-side (security)
//    - Zod / Yup for schema validation

// 7. SECURE STORAGE
//    - httpOnly cookies (JS can't read)
//    - Secure + SameSite flags
//    - NEVER store secrets in localStorage

// 8. DEPENDENCY SECURITY
//    - npm audit regularly
//    - Dependabot / Snyk for vulnerability scanning

// 9. ERROR HANDLING
//    - Don't expose stack traces in production
//    - Generic error messages to users

// 10. CORS CONFIGURATION
//     - Whitelist specific origins
//     - Don't use * in production`}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
