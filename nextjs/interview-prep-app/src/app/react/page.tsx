/* =============================================================================
   REACT CONCEPTS PAGE
   
   CONCEPTS COVERED:
   1. React Batching (v18) — useState output prediction
   2. Render Phase vs Commit Phase
   3. useMemo vs useCallback — when to use and when NOT to
   4. React.memo — how it works internally
   5. Keys in React — why they matter
   6. useRef — beyond DOM access
   7. useLayoutEffect vs useEffect
   8. Managing state that depends on previous state
   9. Preventing re-renders
   10. Error Boundaries
   11. Portals & forwardRef
   12. Virtual DOM vs Real DOM vs Shadow DOM
   13. Class vs Function components
   14. React.createElement vs JSX
   15. HOC, Render Props, Composition
   16. Controlled vs Uncontrolled components
   17. React Fiber
   18. Suspense & React 19 Compiler
   ============================================================================= */

'use client';

import React, { 
  useState, useEffect, useMemo, useCallback, useRef, 
  useLayoutEffect, useReducer, forwardRef, memo, Suspense
} from 'react';

/* =============================================================================
   INTERVIEW Q: What is React Batching?
   
   React 18 introduced AUTOMATIC BATCHING — multiple setState calls in the same
   event handler or async function are batched into a SINGLE re-render.
   
   Before React 18: only batched inside React event handlers
   React 18+: batches EVERYWHERE (event handlers, promises, setTimeout, etc.)
   
   OUTPUT PREDICTION:
   const [c, setC] = useState(0);
   useEffect(() => {
     console.log('hello');
     setC(c + 1);  // c=0, so sets to 1
     setC(c + 1);  // c is STILL 0 (stale closure!), sets to 1
     setC(c + 1);  // c is STILL 0, sets to 1
   });
   // Due to BATCHING: only ONE re-render, c = 1 (not 3!)
   // "hello" prints on every render → infinite loop! (missing deps array)
   
   FIX: Use functional updater: setC(prev => prev + 1)
   ============================================================================= */
function BatchingDemo() {
  const [count, setCount] = useState(0);
  const [renderCount, setRenderCount] = useState(0);
  const renderRef = useRef(0);

  // Track renders
  renderRef.current += 1;

  const batchedUpdate = () => {
    // All 3 are batched into ONE re-render (React 18)
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setRenderCount(prev => prev + 1);
    // Only 1 re-render occurs!
  };

  const staleBatchedUpdate = () => {
    // ⚠️ BUG: These all use the SAME stale value of count!
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    setRenderCount(prev => prev + 1);
    // count only goes up by 1 because all three use the same stale 'count'
  };

  return (
    <div className="concept-card" data-accent="blue">
      <h2>⚡ React Batching (v18) & Output Prediction</h2>
      <p>
        React 18 batches ALL setState calls into a single re-render. But using stale 
        values vs functional updaters gives different results!
      </p>

      <div className="code-block">
        <span className="code-label">Output Prediction Quiz</span>
        <pre>{`const [c, setC] = useState(0);
useEffect(() => {
  console.log('hello');  // Prints on EVERY render
  setC(c + 1);           // c=0 → sets to 1
  setC(c + 1);           // c=0 → sets to 1 (stale closure!)
  setC(c + 1);           // c=0 → sets to 1 (stale closure!)
}); // ⚠️ NO dependency array = runs EVERY render = INFINITE LOOP!

// Answer: "hello" prints infinitely, c stays at 1
// Why? All three use stale 'c' (closure captures 0), batched to one render.
// The missing [] causes useEffect to run after every render → loop!

// ✅ FIX 1: Functional updater
setC(prev => prev + 1);  // prev is always current ✅
setC(prev => prev + 1);  // prev is now current+1 ✅
setC(prev => prev + 1);  // prev is now current+2 ✅
// Result: c goes up by 3!

// ✅ FIX 2: Add dependency array
useEffect(() => { ... }, []); // Run once on mount`}</pre>
      </div>

      <div className="demo-container">
        <h4>See Batching in Action</h4>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <button className="btn btn-primary" onClick={batchedUpdate}>
            ✅ Functional Updater (prev =&gt; prev + 1) x3
          </button>
          <button className="btn btn-danger" onClick={staleBatchedUpdate}>
            ❌ Stale Value (count + 1) x3
          </button>
          <button className="btn btn-secondary" onClick={() => { setCount(0); setRenderCount(0); }}>
            Reset
          </button>
        </div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div className="badge badge-blue">Count: {count}</div>
          <div className="badge badge-purple">Button clicks: {renderCount}</div>
          <div className="render-counter">Renders: {renderRef.current}</div>
        </div>
      </div>

      <div className="followup">
        <div className="followup-q">Follow-up: How to manage state that depends on previous state?</div>
        <div className="followup-a">
          Always use the <strong>functional updater pattern</strong>: <code>setState(prev =&gt; prev + 1)</code>.
          This ensures you get the latest state value, not a stale closure capture.
          This is especially important with batching, timeouts, and debounced handlers.
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Render Phase vs Commit Phase
   
   RENDER PHASE (Pure, no side effects):
   - React calls your component functions
   - Creates new Virtual DOM tree
   - Diffs it against previous tree (reconciliation)
   - Determines what changed
   - CAN BE INTERRUPTED (React Fiber!)
   
   COMMIT PHASE (Side effects allowed):
   - React applies DOM changes
   - Runs useLayoutEffect (BEFORE paint, synchronous)
   - Browser paints
   - Runs useEffect (AFTER paint, asynchronous)
   
   Mounting: useLayoutEffect → paint → useEffect
   Updating: cleanup prev useLayoutEffect → useLayoutEffect → paint → cleanup prev useEffect → useEffect
   Unmounting: cleanup useLayoutEffect → cleanup useEffect
   ============================================================================= */
function RenderCommitDemo() {
  const [phase, setPhase] = useState<string[]>([]);
  const [trigger, setTrigger] = useState(0);

  // These effects demonstrate when each phase runs
  useLayoutEffect(() => {
    setPhase(prev => [...prev, `[${trigger}] 🔵 useLayoutEffect — COMMIT phase (before paint, sync)`]);
    return () => {
      setPhase(prev => [...prev, `[${trigger}] 🔵 useLayoutEffect CLEANUP — runs before next layout effect`]);
    };
  }, [trigger]);

  useEffect(() => {
    setPhase(prev => [...prev, `[${trigger}] 🟢 useEffect — COMMIT phase (after paint, async)`]);
    return () => {
      setPhase(prev => [...prev, `[${trigger}] 🟢 useEffect CLEANUP — runs before next effect AND on unmount`]);
    };
  }, [trigger]);

  return (
    <div className="concept-card" data-accent="purple">
      <h2>🔄 Render Phase vs Commit Phase</h2>
      <p>
        <strong>Render phase:</strong> Pure computation. React calls components, creates VDOM, diffs trees.
        <strong> Commit phase:</strong> DOM updates, then useLayoutEffect, then paint, then useEffect.
      </p>

      <div className="code-block">
        <span className="code-label">Phase Timeline</span>
        <pre>{`// RENDER PHASE (can be interrupted by React Fiber):
//   1. React calls your component function
//   2. Returns JSX → creates new VDOM tree
//   3. Reconciliation: diff old vs new tree
//   4. Identify minimal DOM changes needed

// COMMIT PHASE (cannot be interrupted):
//   5. Apply DOM changes
//   6. Run useLayoutEffect ← BEFORE browser paint (synchronous!)
//   7. Browser PAINTS pixels on screen
//   8. Run useEffect ← AFTER paint (asynchronous)

// KEY INSIGHT:
// useLayoutEffect → for DOM measurements, preventing visual flicker
// useEffect → for data fetching, subscriptions, side effects`}</pre>
      </div>

      <div className="demo-container">
        <h4>Trigger Re-render to See Phase Order</h4>
        <button className="btn btn-primary" onClick={() => setTrigger(t => t + 1)}>
          Trigger Update ({trigger})
        </button>
        <button className="btn btn-secondary" onClick={() => setPhase([])} style={{ marginLeft: '0.5rem' }}>
          Clear Log
        </button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {phase.map((p, i) => (
            <div key={i} className={`log-line ${p.includes('🔵') ? 'info' : 'warn'}`}>
              {p}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: useMemo vs useCallback — when to use and when NOT to
   
   useMemo: Memoizes a COMPUTED VALUE — only recalculates when deps change
   useCallback: Memoizes a FUNCTION REFERENCE — returns same function when deps unchanged
   
   useCallback(fn, deps) is equivalent to useMemo(() => fn, deps)
   
   WHEN TO USE:
   - useMemo: expensive calculations, object/array props to memo components
   - useCallback: callbacks passed to React.memo children, stable refs for deps
   
   WHEN NOT TO USE (important interview question!):
   - Simple computations (comparison overhead > computation cost)
   - Functions not passed to children or not used as deps
   - Premature optimization without measured performance issues
   - The memoization itself has a cost (comparison + memory)
   ============================================================================= */
function UseMemoCallbackDemo() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');
  const renderCount = useRef(0);
  renderCount.current += 1;

  // ❌ WITHOUT useMemo: This recalculates on EVERY render, even if count hasn't changed
  const expensiveResult = (() => {
    let result = 0;
    for (let i = 0; i < count * 1000000; i++) result += i;
    return result;
  })();

  // ✅ WITH useMemo: Only recalculates when count changes
  const memoizedResult = useMemo(() => {
    let result = 0;
    for (let i = 0; i < count * 1000000; i++) result += i;
    return result;
  }, [count]); // Only re-runs when count changes

  // ✅ useCallback: Same function reference when count hasn't changed
  const handleClick = useCallback(() => {
    setCount(prev => prev + 1);
  }, []); // Stable reference — never changes

  return (
    <div className="concept-card" data-accent="green">
      <h2>🧮 useMemo vs useCallback</h2>
      <p>
        <strong>useMemo:</strong> memoizes a computed <em>value</em>.
        <strong> useCallback:</strong> memoizes a function <em>reference</em>.
        Both prevent unnecessary recalculations/re-renders.
      </p>

      <div className="code-block">
        <span className="code-label">When to Use & NOT Use</span>
        <pre>{`// ✅ useMemo: Expensive computation
const sortedList = useMemo(
  () => items.sort((a, b) => a.name.localeCompare(b.name)),
  [items]
);

// ✅ useCallback: Function passed to React.memo child
const handleDelete = useCallback(
  (id) => dispatch(deleteItem(id)),
  [dispatch]
);

// ❌ DON'T USE for simple operations:
const fullName = useMemo(
  () => \`\${first} \${last}\`,  // String concat is cheap!
  [first, last]
);
// The comparison overhead is MORE expensive than the calculation!

// ❌ DON'T USE when function isn't passed as prop:
const localHandler = useCallback(() => {
  setOpen(false); // Only used locally — no need to memoize!
}, []);`}</pre>
      </div>

      <div className="demo-container">
        <h4>Expensive Computation Demo</h4>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
          Type in the input — useMemo prevents recalculation. Without it, typing would be laggy!
        </p>
        <input
          className="form-input"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Type here (no lag because of useMemo)..."
        />
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
          <button className="btn btn-primary btn-sm" onClick={handleClick}>
            Increment Count ({count})
          </button>
          <span className="badge badge-purple">Memoized: {memoizedResult}</span>
          <span className="render-counter">Renders: {renderCount.current}</span>
        </div>
      </div>

      <div className="followup">
        <div className="followup-q">Why should we NOT always use useMemo and useCallback?</div>
        <div className="followup-a">
          1. <strong>Memory cost:</strong> Every memoized value is stored in memory.<br/>
          2. <strong>Comparison overhead:</strong> React must compare deps arrays on every render.<br/>
          3. <strong>Code complexity:</strong> Makes code harder to read and maintain.<br/>
          4. <strong>Premature optimization:</strong> Most renders are fast enough without memoization.
          <br/><br/><strong>Rule:</strong> Profile first, optimize only measured bottlenecks.
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: How does React.memo work internally?
   
   React.memo wraps a component and performs a SHALLOW COMPARISON of props.
   If props haven't changed, it skips re-rendering.
   
   Shallow comparison: compares primitives by value, objects/arrays by reference.
   { name: "John" } === { name: "John" } → FALSE! (different references)
   
   You can pass a custom comparison function as the second argument.
   ============================================================================= */

// Regular component — re-renders when parent re-renders (even if props unchanged)
function RegularChild({ name }: { name: string }) {
  const renders = useRef(0);
  renders.current++;
  return (
    <div style={{ padding: '0.5rem', background: 'rgba(248,113,113,0.1)', borderRadius: '6px', marginBottom: '0.25rem' }}>
      ❌ Regular: {name} <span className="render-counter">Renders: {renders.current}</span>
    </div>
  );
}

// Memoized component — only re-renders when props actually change!
const MemoizedChild = memo(function MemoizedChild({ name }: { name: string }) {
  const renders = useRef(0);
  renders.current++;
  return (
    <div style={{ padding: '0.5rem', background: 'rgba(52,211,153,0.1)', borderRadius: '6px', marginBottom: '0.25rem' }}>
      ✅ Memoized: {name} <span className="render-counter">Renders: {renders.current}</span>
    </div>
  );
});

        <ReactMemoDemo />

        {/* Global State Management */}
        <div className="concept-card" data-accent="purple">
          <h2>🌍 Global State — Context vs Redux vs Zustand</h2>
          <table className="comparison-table">
            <thead>
              <tr><th>Feature</th><th>Context API</th><th>Redux Toolkit</th><th>Zustand</th></tr>
            </thead>
            <tbody>
              <tr><td>Complexity</td><td>Low</td><td>Medium-High</td><td>Low-Medium</td></tr>
              <tr><td>Performance</td><td>⚠️ All consumers re-render</td><td>✅ Selectors prevent re-renders</td><td>✅ High (atomic)</td></tr>
              <tr><td>Boilerplate</td><td>Minimal</td><td>High (Slices, Store, Thunks)</td><td>Very Minimal</td></tr>
              <tr><td>Best For</td><td>Auth, Theme, Static data</td><td>Complex enterprise applications</td><td>Small-medium apps</td></tr>
            </tbody>
          </table>
        </div>

        {/* RTK Query */}
        <div className="concept-card" data-accent="green">
          <h2>📡 RTK Query (Redux Toolkit)</h2>
          <p>Eliminates manual server-state management using automated caching and tag invalidation.</p>
          <div className="code-block">
            <pre>{`export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: '/' }),
  tagTypes: ['Post'],
  endpoints: (build) => ({
    getPosts: build.query({
      query: () => 'posts',
      providesTags: ['Post'], // Caches these results
    }),
    addPost: build.mutation({
      query: (body) => ({ url: 'posts', method: 'POST', body }),
      invalidatesTags: ['Post'], // Auto-refetches getPosts!
    }),
  }),
});`}</pre>
          </div>
        </div>

        {/* React Server Components */}
        <div className="concept-card" data-accent="blue">
          <h2>🖥️ React Server Components (RSC)</h2>
          <p>Render on the server, zero JS shipped for server components. Used in Next.js App Router.</p>
          <div className="code-block">
            <pre>{`// This component runs ONLY on the server
async function ServerComponent() {
  const data = await db.query('...'); // Direct DB access!
  return <div>{data.name}</div>;
}

// 'use client' directive is only for interactive pieces
'use client';
function ClientComponent() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}`}</pre>
          </div>
        </div>

        {/* React Security */}
        <div className="concept-card" data-accent="red">
          <h2>🛡️ React Security (XSS & CSRF)</h2>
          <p>React auto-escapes content, but security requires careful handling of raw HTML and authentication.</p>
          <div className="code-block">
            <pre>{`// XSS Prevention
// React auto-escapes: <div>{userInput}</div> is safe!
// ❌ Dangerous: <div dangerouslySetInnerHTML={{ __html: noisyInput }} />
// ✅ Fix: Sanitize with DOMPurify first

// CSRF Prevention
// 1. SameSite=Strict cookies
// 2. Custom headers (X-Requested-With)
// 3. JWT in Authorization header (SPAs)`}</pre>
          </div>
        </div>

        {/* Custom Hook: useFetch */}
        <div className="concept-card" data-accent="orange">
          <h2>🎣 Custom Hook: useFetch</h2>
          <div className="code-block">
            <pre>{`function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then(res => res.json())
      .then(setData)
      .finally(() => setLoading(false));

    return () => controller.abort(); // Cleanup!
  }, [url]);

  return { data, loading };
}`}</pre>
          </div>
        </div>

/* =============================================================================
   INTERVIEW Q: Keys in React — why and what happens without them
   
   Keys help React identify which items in a list have changed, been added, 
   or removed during RECONCILIATION (diffing).
   
   WITHOUT KEYS or with INDEX KEYS:
   - React can't track individual items
   - State gets mixed up when items reorder
   - Components may remount unnecessarily
   - Forms lose their values
   
   WITH UNIQUE STABLE KEYS:
   - React correctly matches old and new elements
   - State is preserved during reorders
   - Minimal DOM updates
   ============================================================================= */
function KeysDemo() {
  const [items, setItems] = useState([
    { id: 'a', text: 'Apple' },
    { id: 'b', text: 'Banana' },
    { id: 'c', text: 'Cherry' },
  ]);

  const shuffle = () => {
    setItems(prev => [...prev].sort(() => Math.random() - 0.5));
  };

  const addFirst = () => {
    setItems(prev => [
      { id: `item-${Date.now()}`, text: `New Item ${prev.length + 1}` },
      ...prev,
    ]);
  };

  return (
    <div className="concept-card" data-accent="red">
      <h2>🔑 Keys in React — Why They Matter</h2>
      <p>
        Keys help React&apos;s reconciliation algorithm identify which items changed.
        <strong> Without proper keys, state gets muddled during reorders!</strong>
      </p>

      <div className="code-block">
        <span className="code-label">Keys</span>
        <pre>{`// ❌ BAD: Index as key — breaks on reorder
items.map((item, i) => <Item key={i} />)

// ❌ BAD: No key — React uses index by default
items.map(item => <Item />)

// ✅ GOOD: Unique, stable ID
items.map(item => <Item key={item.id} />)

// What happens without proper keys:
// 1. Component state gets mixed up during reorder
// 2. Input values appear in wrong items
// 3. Animations break
// 4. Unnecessary DOM recreation instead of reorder`}</pre>
      </div>

      <div className="demo-container">
        <h4>Shuffle Items — Watch State Behavior</h4>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          <button className="btn btn-primary btn-sm" onClick={shuffle}>🔀 Shuffle</button>
          <button className="btn btn-secondary btn-sm" onClick={addFirst}>➕ Add to Top</button>
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
          Type in the inputs, then shuffle. With stable keys (id), input values follow their items!
        </p>
        {items.map((item) => (
          <div key={item.id} style={{ display: 'flex', gap: '0.5rem', marginBottom: '4px', alignItems: 'center' }}>
            <span className="badge badge-blue" style={{ minWidth: '30px' }}>{item.id}</span>
            <span style={{ fontSize: '0.85rem', width: '80px' }}>{item.text}</span>
            <input
              className="form-input"
              style={{ flex: 1, padding: '4px 8px', fontSize: '0.8rem' }}
              placeholder="Type here, then shuffle..."
              defaultValue=""
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: useRef — beyond DOM access
   ============================================================================= */
function UseRefDemo() {
  const inputRef = useRef<HTMLInputElement>(null);
  const renderCountRef = useRef(0);
  const [, forceRender] = useState(0);

  renderCountRef.current += 1;

  // INTERVIEW CONCEPT: useRef stores mutable values that persist between renders
  // Changing ref.current does NOT trigger a re-render!
  const previousValueRef = useRef('');
  const [value, setValue] = useState('');

  useEffect(() => {
    previousValueRef.current = value;
  }, [value]);

  return (
    <div className="concept-card" data-accent="purple">
      <h2>📌 useRef — Beyond DOM Access</h2>
      <p>
        <code>useRef</code> returns a mutable object whose <code>.current</code> property 
        persists across renders <strong>without causing re-renders</strong> when changed.
      </p>

      <div className="code-block">
        <span className="code-label">useRef Use Cases</span>
        <pre>{`// 1. DOM Access
const inputRef = useRef(null);
inputRef.current?.focus();

// 2. Persist mutable values (no re-render on change!)
const renderCount = useRef(0);
renderCount.current += 1; // Doesn't cause re-render

// 3. Store previous value
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => { ref.current = value; });
  return ref.current; // Returns PREVIOUS value
}

// 4. Timer IDs
const timerRef = useRef();
timerRef.current = setInterval(poll, 5000);
clearInterval(timerRef.current); // In cleanup

// 5. Track mount status
const isMounted = useRef(true);
useEffect(() => () => { isMounted.current = false; }, []);`}</pre>
      </div>

      <div className="demo-container">
        <h4>useRef Demos</h4>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <button className="btn btn-primary btn-sm" onClick={() => inputRef.current?.focus()}>
            Focus Input (DOM ref)
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => forceRender(n => n + 1)}>
            Force Re-render
          </button>
        </div>
        <input ref={inputRef} className="form-input" placeholder="Click 'Focus Input' to focus me"
          value={value} onChange={e => setValue(e.target.value)} />
        <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          <div>Current value: &quot;{value}&quot;</div>
          <div>Previous value: &quot;{previousValueRef.current}&quot;</div>
          <div className="render-counter" style={{ marginTop: '0.25rem' }}>
            Render count (stored in ref): {renderCountRef.current}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: useLayoutEffect vs useEffect
   
   useEffect:    Runs AFTER paint (asynchronous, non-blocking)
   useLayoutEffect: Runs AFTER DOM mutation but BEFORE paint (synchronous, blocking)
   
   useLayoutEffect is for: DOM measurements, preventing visual flicker
   useEffect is for: everything else (data fetching, subscriptions)
   ============================================================================= */
function LayoutEffectDemo() {
  const [showBox, setShowBox] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // useLayoutEffect runs BEFORE paint — prevents flicker
  useLayoutEffect(() => {
    if (boxRef.current) {
      const rect = boxRef.current.getBoundingClientRect();
      setDimensions({ width: Math.round(rect.width), height: Math.round(rect.height) });
    }
  }, [showBox]);

  return (
    <div className="concept-card" data-accent="green">
      <h2>🎨 useLayoutEffect vs useEffect</h2>

      <table className="comparison-table">
        <thead>
          <tr><th>Feature</th><th>useEffect</th><th>useLayoutEffect</th></tr>
        </thead>
        <tbody>
          <tr><td>When</td><td>After paint (async)</td><td>Before paint (sync)</td></tr>
          <tr><td>Blocking</td><td>No</td><td>Yes — blocks painting</td></tr>
          <tr><td>Use for</td><td>Data fetching, subscriptions</td><td>DOM measurements, layout fixes</td></tr>
          <tr><td>Flicker</td><td>Possible (state update after paint)</td><td>No flicker</td></tr>
        </tbody>
      </table>

      <div className="demo-container">
        <h4>useLayoutEffect — Measure DOM Before Paint</h4>
        <button className="btn btn-primary btn-sm" onClick={() => setShowBox(!showBox)}>
          {showBox ? 'Hide' : 'Show'} Box
        </button>
        {showBox && (
          <div
            ref={boxRef}
            style={{
              marginTop: '0.5rem',
              padding: '1rem',
              background: 'var(--gradient-green)',
              borderRadius: '8px',
              color: 'white',
              fontWeight: 600,
            }}
          >
            This box is measured BEFORE paint!
            <br />
            Width: {dimensions.width}px | Height: {dimensions.height}px
          </div>
        )}
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Virtual DOM vs Real DOM vs Shadow DOM
   ============================================================================= */
function VirtualDOMDemo() {
  return (
    <div className="concept-card" data-accent="blue">
      <h2>🌳 Virtual DOM vs Real DOM vs Shadow DOM</h2>

      <table className="comparison-table">
        <thead>
          <tr><th>Feature</th><th>Real DOM</th><th>Virtual DOM</th><th>Shadow DOM</th></tr>
        </thead>
        <tbody>
          <tr><td>What</td><td>Browser&apos;s actual DOM tree</td><td>In-memory JS object (React)</td><td>Encapsulated DOM subtree</td></tr>
          <tr><td>Updates</td><td>Direct, expensive</td><td>Batch, diff, minimal updates</td><td>Scoped to component</td></tr>
          <tr><td>Performance</td><td>Slow for many updates</td><td>Fast (minimal real DOM changes)</td><td>Fast (isolated)</td></tr>
          <tr><td>CSS</td><td>Global</td><td>N/A (uses Real DOM for CSS)</td><td>Scoped CSS (no leaking!)</td></tr>
          <tr><td>Used by</td><td>All browsers</td><td>React, Vue 2</td><td>Web Components, Lit</td></tr>
        </tbody>
      </table>

      <div className="code-block">
        <span className="code-label">How Virtual DOM Works</span>
        <pre>{`// 1. State changes
setState({ count: count + 1 });

// 2. React creates NEW Virtual DOM tree (plain JS objects)
const newVDOM = { type: 'div', props: { children: [
  { type: 'h1', props: { children: 'Count: 1' } }  // Changed!
]}};

// 3. DIFFING (Reconciliation) — O(n) heuristic algorithm
// - Same type? → Update props only
// - Different type? → Unmount + remount entire subtree
// - Lists? → Use KEY to track items

// 4. Only changed parts are applied to Real DOM
// realDiv.children[0].textContent = 'Count: 1';
// (Not rebuilding the entire DOM!)

// REACT FIBER (the reconciliation engine):
// - Makes render phase INTERRUPTIBLE
// - Enables concurrent features (useTransition, Suspense)
// - Prioritizes urgent updates (user input > data fetch)`}</pre>
      </div>

      <div className="followup">
        <div className="followup-q">Follow-up: What is React Fiber?</div>
        <div className="followup-a">
          React Fiber is the reconciliation engine introduced in React 16. It breaks rendering into
          small units of work that can be <strong>paused, resumed, and prioritized</strong>. This enables
          concurrent features like useTransition (mark updates as non-urgent) and Suspense (show fallback
          while loading). Before Fiber, rendering was synchronous and couldn&apos;t be interrupted.
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Error Boundaries
   ============================================================================= */
class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode; fallback?: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  // INTERVIEW: getDerivedStateFromError runs during RENDER phase
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  // INTERVIEW: componentDidCatch runs during COMMIT phase (can do side effects)
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error Boundary caught:', error, errorInfo);
    // In production: send to error tracking service (Sentry, etc.)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="note-box warning">
          <strong>⚠️ Error Boundary caught an error!</strong>
          <br />
          {this.state.error?.message}
          <br />
          <button className="btn btn-sm btn-secondary" style={{ marginTop: '0.5rem' }}
            onClick={() => this.setState({ hasError: false, error: null })}>
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function BuggyComponent() {
  const [shouldError, setShouldError] = useState(false);
  if (shouldError) throw new Error('💥 Component crashed! This error was caught by Error Boundary.');
  return (
    <button className="btn btn-danger btn-sm" onClick={() => setShouldError(true)}>
      💣 Click to Crash (Error Boundary will catch it)
    </button>
  );
}

function ErrorBoundaryDemo() {
  return (
    <div className="concept-card" data-accent="red">
      <h2>🛡️ Error Boundaries</h2>
      <p>
        Class components that catch JavaScript errors in their child component tree.
        <strong> No hook equivalent exists!</strong> Use <code>react-error-boundary</code> library for a cleaner API.
      </p>

      <div className="code-block">
        <span className="code-label">Error Boundary</span>
        <pre>{`class ErrorBoundary extends React.Component {
  state = { hasError: false };

  // RENDER phase — update state to show fallback
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  // COMMIT phase — side effects (logging, error tracking)
  componentDidCatch(error, errorInfo) {
    logErrorToService(error, errorInfo); // Sentry, etc.
  }

  render() {
    if (this.state.hasError) return <FallbackUI />;
    return this.props.children;
  }
}

// Usage: wrap any component tree
<ErrorBoundary>
  <Dashboard />  {/* If Dashboard throws, fallback shows */}
</ErrorBoundary>

// Error boundaries DON'T catch:
// - Event handlers (use try/catch)
// - Async code (Promises, setTimeout)
// - Server-side rendering
// - Errors in the boundary itself`}</pre>
      </div>

      <div className="demo-container">
        <h4>Live Error Boundary Demo</h4>
        <ErrorBoundary>
          <BuggyComponent />
        </ErrorBoundary>
      </div>
    </div>
  );
}

function ReactMemoDemo() {
  const [parentCount, setParentCount] = useState(0);

  return (
    <div className="concept-card" data-accent="orange">
      <h2>🛡️ React.memo — Preventing Unnecessary Re-renders</h2>
      <p>
        <code>React.memo</code> performs a <strong>shallow comparison</strong> of props.
        If props haven&apos;t changed, it skips re-rendering the component.
      </p>

      <div className="demo-container">
        <h4>Compare Regular vs Memoized Child</h4>
        <button className="btn btn-primary" onClick={() => setParentCount(c => c + 1)}>
          Re-render Parent (count: {parentCount})
        </button>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.5rem 0' }}>
          Clicking re-renders the parent. Regular child re-renders too, but memoized child doesn&apos;t!
        </p>
        <RegularChild name="John" />
        <MemoizedChild name="John" />
      </div>

      <div className="code-block">
        <span className="code-label">How It Works</span>
        <pre>{`// Wrap component with React.memo
const UserCard = React.memo(function UserCard({ user }) {
  return <div>{user.name}</div>;
});
// Now UserCard only re-renders if 'user' prop changes (shallow compare)

// ⚠️ Pitfall: Object props break memoization!
// <UserCard user={{ name: "John" }} />  ← new object every render!
// Fix: useMemo the object, or pass primitives

// Custom comparison:
const ExpensiveList = React.memo(MyList, (prevProps, nextProps) => {
  return prevProps.items.length === nextProps.items.length;
  // Return TRUE to SKIP re-render, FALSE to re-render
});`}</pre>
      </div>
    </div>
  );
}

function GlobalStateDemo() {
  return (
    <div className="concept-card" data-accent="purple">
      <h2>🌍 Global State — Context vs Redux vs Zustand</h2>
      <table className="comparison-table">
        <thead>
          <tr><th>Feature</th><th>Context API</th><th>Redux Toolkit</th><th>Zustand</th></tr>
        </thead>
        <tbody>
          <tr><td>Complexity</td><td>Low</td><td>Medium-High</td><td>Low-Medium</td></tr>
          <tr><td>Performance</td><td>⚠️ All consumers re-render</td><td>✅ Selectors prevent re-renders</td><td>✅ High (atomic)</td></tr>
          <tr><td>Boilerplate</td><td>Minimal</td><td>High (Slices, Store, Thunks)</td><td>Very Minimal</td></tr>
          <tr><td>Best For</td><td>Auth, Theme, Static data</td><td>Complex enterprise applications</td><td>Small-medium apps</td></tr>
        </tbody>
      </table>
    </div>
  );
}

function RTKQueryDemo() {
  return (
    <div className="concept-card" data-accent="green">
      <h2>📡 RTK Query (Redux Toolkit)</h2>
      <p>Eliminates manual server-state management using automated caching and tag invalidation.</p>
      <div className="code-block">
        <pre>{`export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: '/' }),
  tagTypes: ['Post'],
  endpoints: (build) => ({
    getPosts: build.query({
      query: () => 'posts',
      providesTags: ['Post'], // Caches these results
    }),
    addPost: build.mutation({
      query: (body) => ({ url: 'posts', method: 'POST', body }),
      invalidatesTags: ['Post'], // Auto-refetches getPosts!
    }),
  }),
});`}</pre>
      </div>
    </div>
  );
}

function RSCDemo() {
  return (
    <div className="concept-card" data-accent="blue">
      <h2>🖥️ React Server Components (RSC)</h2>
      <p>Render on the server, zero JS shipped for server components. Used in Next.js App Router.</p>
      <div className="code-block">
        <pre>{`// This component runs ONLY on the server
async function ServerComponent() {
  const data = await db.query('...'); // Direct DB access!
  return <div>{data.name}</div>;
}

// 'use client' directive is only for interactive pieces
'use client';
function ClientComponent() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}`}</pre>
      </div>
    </div>
  );
}

function ReactSecurityDemo() {
  return (
    <div className="concept-card" data-accent="red">
      <h2>🛡️ React Security (XSS & CSRF)</h2>
      <p>React auto-escapes content, but security requires careful handling of raw HTML and authentication.</p>
      <div className="code-block">
        <pre>{`// XSS Prevention
// React auto-escapes: <div>{userInput}</div> is safe!
// ❌ Dangerous: <div dangerouslySetInnerHTML={{ __html: noisyInput }} />
// ✅ Fix: Sanitize with DOMPurify first

// CSRF Prevention
// 1. SameSite=Strict cookies
// 2. Custom headers (X-Requested-With)
// 3. JWT in Authorization header (SPAs)`}</pre>
      </div>
    </div>
  );
}

function CustomHookDemo() {
  return (
    <div className="concept-card" data-accent="orange">
      <h2>🎣 Custom Hook: useFetch</h2>
      <div className="code-block">
        <pre>{`function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then(res => res.json())
      .then(setData)
      .finally(() => setLoading(false));

    return () => controller.abort(); // Cleanup!
  }, [url]);

  return { data, loading };
}`}</pre>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: forwardRef, Portals, Class vs Function Components,
   React.createElement vs JSX, Controlled vs Uncontrolled, HOCs
   ============================================================================= */
const FancyInput = forwardRef<HTMLInputElement, { label: string }>(
  function FancyInput({ label }, ref) {
    return (
      <div style={{ marginBottom: '0.5rem' }}>
        <label className="form-label">{label}</label>
        <input ref={ref} className="form-input" placeholder="I accept a forwarded ref!" />
      </div>
    );
  }
);

function AdvancedPatternsDemo() {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="concept-card" data-accent="purple">
      <h2>🔧 Advanced React Patterns</h2>

      <h3>forwardRef — Pass ref through components</h3>
      <div className="code-block">
        <pre>{`// forwardRef lets parent access child's DOM element
const FancyInput = forwardRef((props, ref) => (
  <input ref={ref} {...props} />
));

// Parent can now focus the input directly
const parent = () => {
  const ref = useRef();
  return <FancyInput ref={ref} />;
  // ref.current.focus() works!
};`}</pre>
      </div>
      <div className="demo-container">
        <h4>forwardRef Demo</h4>
        <FancyInput ref={inputRef} label="Forwarded Input:" />
        <button className="btn btn-primary btn-sm" onClick={() => inputRef.current?.focus()}>
          Focus via forwardRef
        </button>
      </div>

      <h3>Class vs Function Components</h3>
      <table className="comparison-table">
        <thead>
          <tr><th>Feature</th><th>Class Components</th><th>Function Components</th></tr>
        </thead>
        <tbody>
          <tr><td>State</td><td>this.state + this.setState</td><td>useState hook</td></tr>
          <tr><td>Lifecycle</td><td>componentDidMount, etc.</td><td>useEffect hook</td></tr>
          <tr><td>this keyword</td><td>Required, confusing binding</td><td>Not needed</td></tr>
          <tr><td>Error Boundaries</td><td>✅ Supported</td><td>❌ Not supported (use library)</td></tr>
          <tr><td>Code length</td><td>More verbose</td><td>Concise</td></tr>
          <tr><td>Testing</td><td>More complex</td><td>Easier</td></tr>
          <tr><td>Recommended</td><td>Legacy code only</td><td>✅ All new code</td></tr>
        </tbody>
      </table>

      <h3>React.createElement vs JSX</h3>
      <div className="code-block">
        <pre>{`// JSX (what you write):
<Button color="primary" onClick={fn}>Save</Button>

// React.createElement (what JSX compiles to):
React.createElement(Button, { color: "primary", onClick: fn }, "Save")

// React 17+ automatic JSX transform (no import React needed):
import { jsx } from 'react/jsx-runtime';
jsx(Button, { color: "primary", onClick: fn, children: "Save" })

// They produce the SAME result — JSX is just syntactic sugar!`}</pre>
      </div>

      <h3>Controlled vs Uncontrolled Components</h3>
      <div className="code-block">
        <pre>{`// CONTROLLED: React state drives the input value
const [email, setEmail] = useState('');
<input value={email} onChange={e => setEmail(e.target.value)} />
// ✅ Real-time validation, format-as-you-type, full control

// UNCONTROLLED: DOM manages the value
const ref = useRef();
<input ref={ref} defaultValue="" />
const value = ref.current.value; // Read on submit
// ✅ Simpler, fewer re-renders, good for file inputs`}</pre>
      </div>

      <h3>Higher-Order Components (HOC)</h3>
      <div className="code-block">
        <pre>{`// HOC: Function that takes a component, returns enhanced component
function withAuth(Component) {
  return function AuthenticatedComponent(props) {
    const { user } = useAuth();
    if (!user) return <Redirect to="/login" />;
    return <Component {...props} user={user} />;
  };
}

// Usage
const ProtectedDashboard = withAuth(Dashboard);

// Modern alternative: Custom hooks (preferred)
function Dashboard() {
  const { user } = useAuth();  // Same behavior, simpler!
  if (!user) return <Redirect to="/login" />;
  // ...
}`}</pre>
      </div>

      <h3>React 19 Compiler</h3>
      <div className="note-box info">
        🆕 <strong>React 19 introduces the React Compiler</strong> which automatically handles 
        memoization optimizations. It analyzes your code at compile time and adds useMemo/useCallback 
        where needed — so you don&apos;t have to manually optimize! This replaces the need for manual 
        React.memo, useMemo, and useCallback in most cases.
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: How to pass data between sibling components
   ============================================================================= */
function SiblingDataDemo() {
  // Pattern: Lift state up to common parent
  const [sharedData, setSharedData] = useState('');

  return (
    <div className="concept-card" data-accent="orange">
      <h2>🔄 Passing Data Between Siblings</h2>
      <p>
        Siblings can&apos;t communicate directly. Solutions: lift state up, Context API, Redux, or event bus.
      </p>

      <div className="code-block">
        <pre>{`// 1. Lift State Up (most common)
function Parent() {
  const [data, setData] = useState('');
  return <>
    <SiblingA onUpdate={setData} />  {/* Writes */}
    <SiblingB data={data} />         {/* Reads */}
  </>;
}

// 2. Context API (for distant siblings)
// 3. Redux / Zustand (for complex state)
// 4. URL params (for route-based sharing)
// 5. Custom event emitter (rare, avoid)`}</pre>
      </div>

      <div className="demo-container">
        <h4>Lifted State Demo</h4>
        <div className="grid-2">
          <div style={{ padding: '0.5rem', background: 'rgba(96,165,250,0.1)', borderRadius: '6px' }}>
            <strong style={{ fontSize: '0.8rem' }}>Sibling A (Writer):</strong>
            <input className="form-input" style={{ marginTop: '0.25rem' }}
              value={sharedData} onChange={e => setSharedData(e.target.value)}
              placeholder="Type here..." />
          </div>
          <div style={{ padding: '0.5rem', background: 'rgba(52,211,153,0.1)', borderRadius: '6px' }}>
            <strong style={{ fontSize: '0.8rem' }}>Sibling B (Reader):</strong>
            <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Received: &quot;{sharedData || '(nothing yet)'}&quot;
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   MAIN PAGE COMPONENT
   ============================================================================= */
export default function ReactPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">React &amp; Hooks</span>
        <h1 className="page-title">React Deep Dive</h1>
        <p className="page-subtitle">
          Interactive demos for batching, render phases, memoization, keys, refs,
          Error Boundaries, forwardRef, and advanced patterns.
        </p>
      </div>

      <div className="stagger-children">
        <BatchingDemo />
        <RenderCommitDemo />
        <UseMemoCallbackDemo />
        <ReactMemoDemo />
        <GlobalStateDemo />
        <RTKQueryDemo />
        <RSCDemo />
        <ReactSecurityDemo />
        <CustomHookDemo />
        <KeysDemo />
        <UseRefDemo />
        <LayoutEffectDemo />
        <VirtualDOMDemo />
        <ErrorBoundaryDemo />
        <SiblingDataDemo />
        <AdvancedPatternsDemo />
      </div>
    </div>
  );
}
