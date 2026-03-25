/* =============================================================================
   JAVASCRIPT CONCEPTS PAGE
   
   This page demonstrates ALL JavaScript interview concepts with interactive demos.
   Each section maps to specific interview questions from the study material.
   
   CONCEPTS COVERED:
   1. Event Loop (macro vs micro task queue)
   2. Memory Management & Garbage Collection
   3. WeakMap & WeakSet
   4. Closures
   5. Hoisting & Temporal Dead Zone
   6. Debouncing & Throttling
   7. Currying
   8. Async/Await vs Promise Chaining
   9. Immutability
   10. Browser Rendering Pipeline
   11. Event Delegation, Bubbling, stopPropagation
   12. Overloading & Overriding
   13. Prototypal Inheritance
   14. Deep Copy vs Shallow Copy
   15. var/let/const & Shadowing
   16. Proxy API
   17. Generators
   ============================================================================= */

'use client';

import { useState, useRef, useEffect, useCallback } from 'react';

/* =============================================================================
   INTERVIEW Q: How does the Event Loop work?
   
   JavaScript is SINGLE-THREADED. It uses an event loop to handle async operations.
   
   Execution order:
   1. CALL STACK (synchronous code) — runs first
   2. MICROTASK QUEUE (Promises, queueMicrotask, MutationObserver) — drains COMPLETELY
   3. MACROTASK QUEUE (setTimeout, setInterval, I/O) — runs ONE, then back to microtasks
   
   FOLLOW-UP Q: Which has more priority — macro or micro?
   A: MICROTASK QUEUE has higher priority. After the call stack empties,
      ALL microtasks run before ANY macrotask. This is why Promise.resolve().then()
      runs before setTimeout(..., 0).
   ============================================================================= */
function EventLoopDemo() {
  const [logs, setLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const runDemo = () => {
    setLogs([]);
    setIsRunning(true);
    const newLogs: string[] = [];

    // Simulate event loop execution step by step
    const steps = [
      { delay: 300, msg: '1️⃣ [CALL STACK] console.log("A") → Output: A', type: 'sync' },
      { delay: 600, msg: '2️⃣ [CALL STACK] setTimeout(cb, 0) → Sent to MACROTASK QUEUE', type: 'schedule' },
      { delay: 900, msg: '3️⃣ [CALL STACK] Promise.resolve().then(cb) → Sent to MICROTASK QUEUE', type: 'schedule' },
      { delay: 1200, msg: '4️⃣ [CALL STACK] queueMicrotask(cb) → Sent to MICROTASK QUEUE', type: 'schedule' },
      { delay: 1500, msg: '5️⃣ [CALL STACK] console.log("E") → Output: E', type: 'sync' },
      { delay: 1800, msg: '── Call stack empty. Draining MICROTASK queue ──', type: 'phase' },
      { delay: 2100, msg: '6️⃣ [MICROTASK] Promise callback → Output: C', type: 'micro' },
      { delay: 2400, msg: '7️⃣ [MICROTASK] queueMicrotask callback → Output: D', type: 'micro' },
      { delay: 2700, msg: '── Microtask queue empty. Running MACROTASK ──', type: 'phase' },
      { delay: 3000, msg: '8️⃣ [MACROTASK] setTimeout callback → Output: B', type: 'macro' },
      { delay: 3300, msg: '✅ Final output: A, E, C, D, B', type: 'result' },
    ];

    steps.forEach(step => {
      setTimeout(() => {
        newLogs.push(step.msg);
        setLogs([...newLogs]);
        if (step.type === 'result') setIsRunning(false);
      }, step.delay);
    });
  };

  return (
    <div className="concept-card" data-accent="blue">
      <h2>⚡ Event Loop — Micro vs Macro Task Queue</h2>
      <p>
        JavaScript is single-threaded. The event loop manages async operations via queues.
        <strong> Microtasks ALWAYS run before macrotasks.</strong>
      </p>

      <div className="code-block">
        <span className="code-label">JavaScript</span>
        <pre>{`console.log('A');                              // 1. Call Stack
setTimeout(() => console.log('B'), 0);         // 2. → Macrotask Queue
Promise.resolve().then(() => console.log('C')); // 3. → Microtask Queue  
queueMicrotask(() => console.log('D'));         // 4. → Microtask Queue
console.log('E');                              // 5. Call Stack

// Output: A, E, C, D, B
// Why? Call Stack first, then ALL Microtasks, then Macrotask`}</pre>
      </div>

      <div className="demo-container">
        <h4>Interactive Demo — Watch the Event Loop Execute</h4>
        <button className="btn btn-primary" onClick={runDemo} disabled={isRunning}>
          {isRunning ? 'Running...' : '▶ Run Event Loop'}
        </button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {logs.length === 0 && <div className="log-line" style={{ color: '#64748b' }}>Click Run to visualize...</div>}
          {logs.map((log, i) => (
            <div key={i} className={`log-line ${
              log.includes('MICROTASK') ? 'info' : 
              log.includes('MACROTASK') ? 'warn' : 
              log.includes('Final') ? 'info' : ''
            }`}>{log}</div>
          ))}
        </div>
      </div>

      <div className="followup">
        <div className="followup-q">Follow-up: Promise or setTimeout — which runs first and why?</div>
        <div className="followup-a">
          Promise runs first! Promise.then() goes to the microtask queue, which has HIGHER priority than 
          the macrotask queue (setTimeout). After the call stack is empty, the engine drains ALL microtasks 
          before processing even ONE macrotask.
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: How does JavaScript manage memory internally?
   
   JS uses automatic memory management with a Garbage Collector (GC).
   
   Memory lifecycle:
   1. ALLOCATE — when you create variables, objects, functions
   2. USE — read/write the memory
   3. RELEASE — GC reclaims memory when no longer reachable
   
   GC Algorithm: Mark-and-Sweep
   - Start from "roots" (global object, call stack variables)
   - Mark all objects reachable from roots
   - Sweep (free) all unmarked objects
   
   FOLLOW-UP Q: Can closures cause memory leaks?
   A: Yes! If a closure holds a reference to a large object, GC can't collect it.
      Fix: null out references, use WeakRef/WeakMap.
   ============================================================================= */
function MemoryGCDemo() {
  const [gcLog, setGcLog] = useState<string[]>([]);

  const simulateGC = () => {
    const steps = [
      '📦 Allocating: let user = { name: "John", data: new Array(1000000) }',
      '📦 Allocating: let cache = new Map()',
      '🔗 cache.set(user, "metadata") → user has 2 references',
      '❌ user = null → 1 reference removed (variable)',
      '⚠️ cache still holds reference → user NOT garbage collected!',
      '❌ cache.delete(user) → last reference removed',
      '🧹 GC: Mark phase — scanning from roots...',
      '🧹 GC: user object is UNREACHABLE — marking for sweep',
      '✅ GC: Sweep phase — memory freed!',
      '',
      '💡 Fix: Use WeakMap instead of Map!',
      '📦 let weakCache = new WeakMap()',
      '🔗 weakCache.set(user, "metadata") → WEAK reference',
      '❌ user = null → WeakMap auto-releases! GC can collect.',
    ];

    setGcLog([]);
    steps.forEach((step, i) => {
      setTimeout(() => {
        setGcLog(prev => [...prev, step]);
      }, i * 400);
    });
  };

  return (
    <div className="concept-card" data-accent="green">
      <h2>🧠 Memory Management & Garbage Collection</h2>
      <p>
        JavaScript uses <strong>automatic memory management</strong> with a <strong>Mark-and-Sweep</strong> garbage collector.
        The GC periodically scans from &quot;roots&quot; (global object, call stack), marks reachable objects, and frees unreachable ones.
      </p>

      <div className="code-block">
        <span className="code-label">Memory Lifecycle</span>
        <pre>{`// 1. ALLOCATE — creating objects uses heap memory
let largeArray = new Array(1_000_000).fill('data');

// 2. USE — reading/writing
console.log(largeArray.length);

// 3. RELEASE — GC reclaims when unreachable
largeArray = null; // No more references → GC can free the memory

// ⚠️ Common leak: closures holding references
function createLeak() {
  const hugeData = new Array(1_000_000);
  return function() {
    // This closure keeps hugeData alive forever!
    return hugeData.length;
  };
}
// Fix: null out when done, or use WeakRef`}</pre>
      </div>

      <div className="demo-container">
        <h4>Simulate Garbage Collection</h4>
        <button className="btn btn-primary" onClick={simulateGC}>▶ Run GC Simulation</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {gcLog.map((line, i) => (
            <div key={i} className={`log-line ${
              line.includes('✅') ? 'info' : 
              line.includes('⚠️') ? 'warn' : 
              line.includes('💡') ? 'info' : ''
            }`}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: What is WeakMap and WeakSet?
   
   WeakMap: Keys are objects only, held via WEAK references.
     - GC can collect keys even if they're in the WeakMap
     - Not iterable (no .forEach, no .size)
     - Use case: private data, caching, storing metadata about objects
   
   WeakSet: Values are objects only, held via weak references.
     - Use case: tracking which objects have been processed
   
   Regular Map/Set: Strong references prevent GC from collecting entries.
   ============================================================================= */
function WeakMapSetDemo() {
  const [output, setOutput] = useState<string[]>([]);

  const runDemo = () => {
    const lines: string[] = [];

    // Demonstrate the difference
    lines.push('=== Map (Strong References) ===');
    const map = new Map();
    let objA = { name: 'Object A' };
    map.set(objA, 'metadata for A');
    lines.push(`Map size: ${map.size}`);
    lines.push('objA = null → but Map still holds the reference!');
    lines.push(`Map size after nulling: ${map.size} (object NOT garbage collected)`);

    lines.push('');
    lines.push('=== WeakMap (Weak References) ===');
    lines.push('WeakMap keys are weakly held → GC can collect them');
    lines.push('WeakMap is NOT iterable → no .size, .forEach, .keys()');
    lines.push('Use case: storing private data, caching DOM metadata');

    lines.push('');
    lines.push('=== Comparison Table ===');
    lines.push('Map   → Any key type   | Iterable | Strong refs | GC-blocked');
    lines.push('Set   → Values only    | Iterable | Strong refs | GC-blocked');
    lines.push('WeakMap → Object keys  | NOT iter | Weak refs   | GC-friendly');
    lines.push('WeakSet → Object vals  | NOT iter | Weak refs   | GC-friendly');

    setOutput(lines);
  };

  return (
    <div className="concept-card" data-accent="purple">
      <h2>🗺️ WeakMap & WeakSet</h2>
      <p>
        WeakMap/WeakSet hold <strong>weak references</strong> to objects — the GC can 
        collect them even while they&apos;re in the collection. Perfect for caching without memory leaks.
      </p>

      <div className="code-block">
        <span className="code-label">WeakMap Example</span>
        <pre>{`// Caching DOM metadata without memory leaks
const elementMetadata = new WeakMap();

function trackElement(element) {
  elementMetadata.set(element, {
    clickCount: 0,
    lastInteraction: Date.now()
  });
}

// When element is removed from DOM and no other references exist,
// GC automatically cleans up the WeakMap entry!
// With regular Map, you'd need to manually .delete() to avoid leaks.

// WeakSet: tracking processed objects
const processed = new WeakSet();
function processOnce(obj) {
  if (processed.has(obj)) return; // Already processed
  processed.add(obj);
  // ... process obj
}`}</pre>
      </div>

      <div className="demo-container">
        <h4>Map vs WeakMap Comparison</h4>
        <button className="btn btn-primary" onClick={runDemo}>▶ Compare</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {output.map((line, i) => (
            <div key={i} className="log-line">{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: What is Currying?
   
   Currying transforms a function with multiple arguments into a sequence
   of functions, each taking a single argument.
   
   f(a, b, c) → f(a)(b)(c)
   
   Benefits:
   - Partial application (pre-fill some arguments)
   - Function composition
   - Creating reusable utility functions
   ============================================================================= */
function CurryingDemo() {
  const [result, setResult] = useState<string>('');

  const demo = () => {
    // Regular function
    const add = (a: number, b: number, c: number) => a + b + c;

    // Curried version
    const curriedAdd = (a: number) => (b: number) => (c: number) => a + b + c;

    const results: string[] = [];
    results.push(`Regular: add(1, 2, 3) = ${add(1, 2, 3)}`);
    results.push(`Curried: curriedAdd(1)(2)(3) = ${curriedAdd(1)(2)(3)}`);

    // Partial application
    const addFive = curriedAdd(5);
    const addFiveAndTen = addFive(10);
    results.push(`Partial: addFive = curriedAdd(5)`);
    results.push(`Partial: addFiveAndTen = addFive(10)`);
    results.push(`Result: addFiveAndTen(3) = ${addFiveAndTen(3)}`);

    // Real-world: creating specialized loggers
    results.push('');
    results.push('Real-world: Specialized loggers');
    const createLogger = (level: string) => (module: string) => (msg: string) =>
      `[${level}] [${module}] ${msg}`;
    const errorLog = createLogger('ERROR');
    const authError = errorLog('Auth');
    results.push(`authError("Invalid token") → ${authError('Invalid token')}`);

    setResult(results.join('\n'));
  };

  return (
    <div className="concept-card" data-accent="orange">
      <h2>🍛 Currying</h2>
      <p>
        Currying transforms <code>f(a, b, c)</code> into <code>f(a)(b)(c)</code>.
        Each function takes one argument and returns the next function.
      </p>

      <div className="code-block">
        <span className="code-label">Currying</span>
        <pre>{`// Transform multi-arg function into chain of single-arg functions
const multiply = (a) => (b) => a * b;
const double = multiply(2);  // Partial application!
const triple = multiply(3);
double(5);  // 10
triple(5);  // 15

// Real-world: API URL builder
const apiUrl = (baseUrl) => (version) => (endpoint) =>
  \`\${baseUrl}/api/\${version}/\${endpoint}\`;
const myApi = apiUrl('https://app.com')('v2');
myApi('users');    // https://app.com/api/v2/users
myApi('products'); // https://app.com/api/v2/products`}</pre>
      </div>

      <div className="demo-container">
        <h4>Try Currying</h4>
        <button className="btn btn-primary" onClick={demo}>▶ Run Demo</button>
        {result && (
          <div className="output-log" style={{ marginTop: '1rem' }}>
            <pre style={{ color: 'inherit', background: 'none', border: 'none', padding: 0 }}>{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Debounce & Throttle with Real-World Issues
   
   Debounce: Fires AFTER a delay of inactivity (search input)
   Throttle: Fires AT MOST once per interval (scroll, resize)
   
   COMMON ISSUES WITH DEBOUNCING:
   1. Missing cleanup → event fires after component unmount (memory leak)
   2. Stale closures → debounced function captures old state
   3. No cancellation → user navigates away but API call still fires
   Fix: Always clear timers in useEffect cleanup!
   ============================================================================= */
function DebounceThrottleDemo() {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');
  const [searchCount, setSearchCount] = useState(0);
  const [debouncedCount, setDebouncedCount] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // INTERVIEW CONCEPT: Custom debounce with proper cleanup
  // This prevents the "missing cleanup" and "memory leak" issues
  useEffect(() => {
    // Clear previous timer (prevents stacking)
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // Set new timer
    timerRef.current = setTimeout(() => {
      setDebouncedTerm(searchTerm);
      if (searchTerm) setDebouncedCount(prev => prev + 1);
    }, 500);

    // CLEANUP: runs before next effect AND on unmount
    // This is the KEY to preventing memory leaks!
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [searchTerm]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setSearchCount(prev => prev + 1);
  };

  return (
    <div className="concept-card" data-accent="pink">
      <h2>⏱️ Debouncing & Throttling</h2>
      <p>
        <strong>Debounce:</strong> Waits for inactivity before firing (search).
        <strong> Throttle:</strong> Fires at most once per interval (scroll).
      </p>

      <div className="code-block">
        <span className="code-label">Implementation</span>
        <pre>{`// Debounce: fires AFTER 500ms of inactivity
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);  // Cancel previous timer
    timer = setTimeout(() => fn(...args), delay);
  };
}

// Throttle: fires at most once per 200ms
function throttle(fn, limit) {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      fn(...args);
    }
  };
}

// ⚠️ Common issues with debouncing:
// 1. Missing cleanup → timer fires after unmount (memory leak)
// 2. Stale closure → captures old state values
// 3. No cancellation → API call fires after navigation
// ✅ Fix: Clear timer in useEffect cleanup function!`}</pre>
      </div>

      <div className="demo-container">
        <h4>Live Debounce Demo (500ms delay)</h4>
        <input
          className="form-input"
          type="text"
          placeholder="Type to search (debounced)..."
          value={searchTerm}
          onChange={handleChange}
        />
        <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div className="badge badge-red">Keystrokes: {searchCount}</div>
          <div className="badge badge-green">API calls (debounced): {debouncedCount}</div>
        </div>
        {debouncedTerm && (
          <div style={{ marginTop: '0.5rem', color: 'var(--accent-green)', fontSize: '0.85rem' }}>
            🔍 Searching for: &quot;{debouncedTerm}&quot;
          </div>
        )}
      </div>

      <div className="followup">
        <div className="followup-q">Follow-up: What are common real-world issues while debouncing?</div>
        <div className="followup-a">
          1. <strong>Missing cleanup:</strong> Timer fires after component unmount → setState on unmounted component.
          Fix: Clear timer in useEffect cleanup. <br/>
          2. <strong>Memory leak:</strong> Closure holds reference to old component instance.
          Fix: Use useRef for the timer. <br/>
          3. <strong>Stale state:</strong> The debounced function captures the old value from the closure.
          Fix: Use functional setState (prev =&gt; ...) or useRef.
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Hoisting & Variable Shadowing
   
   HOISTING: JavaScript moves declarations to the top of their scope.
   - var: hoisted and initialized to 'undefined'
   - let/const: hoisted but NOT initialized (Temporal Dead Zone)
   - function declarations: fully hoisted (can use before declaration)
   - function expressions (const fn = () => {}): NOT hoisted
   
   SHADOWING: Inner scope variable with same name "shadows" outer one.
   ============================================================================= */
function HoistingShadowingDemo() {
  const [output, setOutput] = useState<string[]>([]);

  const runDemo = () => {
    const lines: string[] = [];

    lines.push('=== VAR HOISTING ===');
    lines.push('console.log(x) → undefined (hoisted, initialized to undefined)');
    lines.push('var x = 5;');
    lines.push('console.log(x) → 5');

    lines.push('');
    lines.push('=== LET/CONST HOISTING (Temporal Dead Zone) ===');
    lines.push('console.log(y) → ❌ ReferenceError! (TDZ)');
    lines.push('let y = 10;');
    lines.push('// let IS hoisted, but NOT initialized until declaration line');
    lines.push('// The zone between scope start and declaration = TDZ');

    lines.push('');
    lines.push('=== FUNCTION HOISTING ===');
    lines.push('greet() → "Hello!" ✅ (function declarations are fully hoisted)');
    lines.push('function greet() { return "Hello!" }');
    lines.push('');
    lines.push('sayHi() → ❌ TypeError! (function expression NOT hoisted)');
    lines.push('const sayHi = () => "Hi!"');

    lines.push('');
    lines.push('=== VARIABLE SHADOWING ===');
    lines.push('let name = "outer";');
    lines.push('{ let name = "inner"; console.log(name) } → "inner" (shadowed)');
    lines.push('console.log(name) → "outer" (original unchanged)');
    lines.push('// Inner scope creates a NEW variable, doesn\'t modify outer');

    setOutput(lines);
  };

  return (
    <div className="concept-card" data-accent="red">
      <h2>📤 Hoisting & Shadowing</h2>
      <p>
        <strong>Hoisting:</strong> Declarations are moved to the top of their scope during compilation.
        <strong> Shadowing:</strong> An inner variable with the same name hides the outer one.
      </p>

      <div className="code-block">
        <span className="code-label">Hoisting Examples</span>
        <pre>{`// var is hoisted and initialized to undefined
console.log(a); // undefined
var a = 5;

// let/const are hoisted but stay in TDZ (Temporal Dead Zone)
console.log(b); // ❌ ReferenceError
let b = 10;

// Function declarations are FULLY hoisted
greet(); // ✅ "Hello!"
function greet() { return "Hello!" }

// Function expressions are NOT hoisted  
sayHi(); // ❌ TypeError: sayHi is not a function
const sayHi = () => "Hi!";

// Shadowing
let x = "outer";
{
  let x = "inner"; // Creates NEW variable, shadows outer
  console.log(x);  // "inner"
}
console.log(x);    // "outer" (unchanged)`}</pre>
      </div>

      <div className="demo-container">
        <h4>Step-by-Step Explanation</h4>
        <button className="btn btn-primary" onClick={runDemo}>▶ Show Behavior</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {output.map((line, i) => (
            <div key={i} className={`log-line ${line.includes('❌') ? 'error' : line.includes('✅') ? 'info' : ''}`}>
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Event Bubbling & stopPropagation
   
   When an event occurs on an element:
   1. CAPTURING phase: event travels DOWN from window → target
   2. TARGET phase: event reaches the target element
   3. BUBBLING phase: event travels UP from target → window
   
   event.stopPropagation() — prevents event from bubbling up
   event.stopImmediatePropagation() — stops bubbling + other handlers on same element
   event.preventDefault() — prevents default browser action (NOT the same as stop!)
   
   EVENT DELEGATION: Add ONE listener to parent, use target to identify source.
   Benefits: memory efficient, works with dynamically added elements.
   ============================================================================= */
function EventBubblingDemo() {
  const [clickLog, setClickLog] = useState<string[]>([]);
  const [stopPropagation, setStopPropagation] = useState(false);

  const handleClick = (element: string, e: React.MouseEvent) => {
    if (stopPropagation) {
      e.stopPropagation();
    }
    setClickLog(prev => [...prev, `${element} clicked [${stopPropagation ? 'propagation stopped' : 'bubbling up...'}]`]);
  };

  return (
    <div className="concept-card" data-accent="orange">
      <h2>🫧 Event Bubbling & stopPropagation</h2>
      <p>
        Events bubble UP from child to parent. <code>stopPropagation()</code> prevents this.
        <strong> Event delegation</strong> leverages bubbling by listening on the parent.
      </p>

      <div className="code-block">
        <span className="code-label">Event Phases</span>
        <pre>{`// Event flow:
// 1. CAPTURING: window → document → body → grandparent → parent → child
// 2. TARGET: the clicked element
// 3. BUBBLING: child → parent → grandparent → body → document → window

// Without stopPropagation: clicking child triggers ALL parent handlers
// With stopPropagation: only the clicked element's handler runs

// Event Delegation (recommended pattern):
document.getElementById('list').addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    handleItemClick(e.target.dataset.id); // Uses bubbling!
  }
});
// Benefits: 1 listener vs N listeners, works with dynamic elements`}</pre>
      </div>

      <div className="demo-container">
        <h4>Click to See Bubbling</h4>
        <label style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.85rem', alignItems: 'center' }}>
          <input
            type="checkbox"
            checked={stopPropagation}
            onChange={(e) => setStopPropagation(e.target.checked)}
          />
          Enable stopPropagation()
        </label>

        {/* Nested elements to demonstrate bubbling */}
        <div
          onClick={(e) => handleClick('🟦 Grandparent (outer)', e)}
          style={{ padding: '20px', background: 'rgba(96, 165, 250, 0.1)', borderRadius: '8px', cursor: 'pointer', border: '1px solid rgba(96,165,250,0.3)' }}
        >
          Grandparent
          <div
            onClick={(e) => handleClick('🟪 Parent (middle)', e)}
            style={{ padding: '20px', margin: '10px', background: 'rgba(167, 139, 250, 0.1)', borderRadius: '8px', cursor: 'pointer', border: '1px solid rgba(167,139,250,0.3)' }}
          >
            Parent
            <div
              onClick={(e) => handleClick('🟩 Child (inner)', e)}
              style={{ padding: '20px', margin: '10px', background: 'rgba(52, 211, 153, 0.1)', borderRadius: '8px', cursor: 'pointer', border: '1px solid rgba(52,211,153,0.3)', textAlign: 'center' }}
            >
              Child — Click Me!
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Click log:</span>
          <button className="btn btn-sm btn-secondary" onClick={() => setClickLog([])}>Clear</button>
        </div>
        <div className="output-log">
          {clickLog.map((log, i) => (
            <div key={i} className="log-line">{log}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Deep Copy vs Shallow Copy
   
   SHALLOW COPY: Copies only the top-level properties. Nested objects
   are still shared references!
   Methods: Object.assign(), spread {...obj}, Array.from(), [...arr]
   
   DEEP COPY: Creates a completely independent copy, including nested objects.
   Methods: structuredClone() (modern), JSON.parse(JSON.stringify()) (lossy),
   recursive function, lodash.cloneDeep()
   
   INTERVIEW Q: What is Immutability and why is it important?
   A: Not modifying existing data, creating new copies instead.
      Important because React uses reference equality (===) to detect changes.
      If you mutate an object, React doesn't see the change → no re-render!
   ============================================================================= */
function DeepShallowCopyDemo() {
  const [output, setOutput] = useState<string[]>([]);

  const runDemo = () => {
    const original = { name: 'John', address: { city: 'NYC', zip: '10001' }, hobbies: ['coding', 'reading'] };

    // Shallow copy
    const shallow = { ...original };
    shallow.name = 'Jane'; // Independent (primitive)
    shallow.address.city = 'LA'; // ⚠️ SHARED reference! Modifies original too!

    // Deep copy
    const deep = structuredClone(original);
    deep.address.city = 'Chicago'; // Independent! Original unaffected.

    const lines = [
      'original = { name: "John", address: { city: "NYC" } }',
      '',
      '=== SHALLOW COPY (spread operator) ===',
      'const shallow = { ...original }',
      'shallow.name = "Jane" → ✅ Independent (primitive copied by value)',
      `shallow.address.city = "LA" → ⚠️ SHARED! original.address.city is now "${original.address.city}"!`,
      '',
      '=== DEEP COPY (structuredClone) ===',
      'const deep = structuredClone(original)',
      'deep.address.city = "Chicago" → ✅ Independent! Original unchanged.',
      '',
      '=== Why Immutability matters in React ===',
      'React uses === (reference equality) to detect changes.',
      'Mutation: obj.name = "Jane" → same reference → React MISSES the change!',
      'Immutable: setObj({...obj, name: "Jane"}) → NEW reference → React re-renders!',
    ];

    setOutput(lines);
  };

  return (
    <div className="concept-card" data-accent="blue">
      <h2>📋 Deep Copy vs Shallow Copy & Immutability</h2>
      <p>
        Shallow copy shares nested references. Deep copy creates fully independent clones.
        <strong> Immutability</strong> is critical in React because it uses reference equality for change detection.
      </p>

      <div className="code-block">
        <span className="code-label">Copy Techniques</span>
        <pre>{`// SHALLOW COPY — nested objects are shared!
const shallow1 = { ...original };        // Spread
const shallow2 = Object.assign({}, original);  // Object.assign
const shallow3 = [...originalArray];     // Array spread

// DEEP COPY — completely independent
const deep1 = structuredClone(original);   // ✅ Modern, best option
const deep2 = JSON.parse(JSON.stringify(original)); // ⚠️ Loses functions, dates, undefined

// React pattern: immutable updates
setState(prev => ({
  ...prev,                    // Copy top-level
  address: {
    ...prev.address,          // Copy nested
    city: 'New city'          // Update specific field
  }
}));`}</pre>
      </div>

      <div className="demo-container">
        <h4>Compare Copy Behaviors</h4>
        <button className="btn btn-primary" onClick={runDemo}>▶ Run Comparison</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {output.map((line, i) => (
            <div key={i} className={`log-line ${
              line.includes('⚠️') ? 'warn' : line.includes('✅') ? 'info' : ''
            }`}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Overloading and Overriding in JavaScript
   
   OVERLOADING (JS doesn't natively support it):
   JS doesn't have method overloading like Java/C#.
   If you define two functions with the same name, the second replaces the first.
   Workaround: check arguments count/types inside the function.
   
   OVERRIDING:
   A child class redefines a method inherited from the parent class.
   Uses prototypal inheritance under the hood.
   ============================================================================= */
function OverloadingOverridingDemo() {
  return (
    <div className="concept-card" data-accent="purple">
      <h2>🔄 Overloading & Overriding in JavaScript</h2>
      <p>
        <strong>Overloading:</strong> same function name, different parameters. JS doesn&apos;t natively support it!
        <strong> Overriding:</strong> child class redefines parent&apos;s method (works via prototypes).
      </p>

      <div className="code-block">
        <span className="code-label">Overloading (Workaround)</span>
        <pre>{`// JS does NOT support native overloading
// If you define the same function name twice, the second REPLACES the first!

// Workaround: Check arguments
function greet(name, greeting) {
  if (greeting) return \`\${greeting}, \${name}!\`;
  return \`Hello, \${name}!\`;
}
greet('John');           // "Hello, John!"
greet('John', 'Hey');    // "Hey, John!"

// TypeScript overloading (compile-time only):
// function add(a: number, b: number): number;
// function add(a: string, b: string): string;
// function add(a: any, b: any) { return a + b; }`}</pre>
      </div>

      <div className="code-block">
        <span className="code-label">Overriding</span>
        <pre>{`// Child class OVERRIDES parent's method
class Animal {
  speak() { return 'Some sound'; }
}

class Dog extends Animal {
  speak() { return 'Woof!'; }  // Overrides Animal.speak()
}

class Cat extends Animal {
  speak() { return 'Meow!'; }  // Overrides Animal.speak()
}

new Dog().speak(); // "Woof!" (Dog's version)
new Cat().speak(); // "Meow!" (Cat's version)

// Under the hood: prototype chain lookup
// dog.speak() → Dog.prototype.speak (found! Use this)
// If not found → Animal.prototype.speak (fallback)`}</pre>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Browser Rendering Pipeline
   
   What happens when the browser receives HTML:
   1. HTML → DOM Tree (Document Object Model)
   2. CSS → CSSOM Tree (CSS Object Model)
   3. DOM + CSSOM → Render Tree (only visible elements)
   4. Layout (Reflow) — calculates exact position & size
   5. Paint — fills in pixels (color, text, images)
   6. Composite — layers are composited on GPU
   
   CRITICAL INSIGHT: Minimize Layout/Reflow! 
   Reading .offsetHeight then writing .style.height causes "forced reflow"
   ============================================================================= */
function BrowserPipelineDemo() {
  const [activeStep, setActiveStep] = useState(-1);

  const steps = [
    { label: 'HTML Parsing', desc: 'Browser parses HTML into a DOM tree (Document Object Model)', icon: '📄' },
    { label: 'CSS Parsing', desc: 'CSS is parsed into a CSSOM tree (CSS Object Model)', icon: '🎨' },
    { label: 'Render Tree', desc: 'DOM + CSSOM combined. display:none elements excluded.', icon: '🌲' },
    { label: 'Layout', desc: 'Calculates exact position & size of every element. Also called "Reflow".', icon: '📐' },
    { label: 'Paint', desc: 'Fills in pixels: colors, text, shadows, borders.', icon: '🖌️' },
    { label: 'Composite', desc: 'Layers are sent to GPU for compositing. Final pixels on screen!', icon: '🖥️' },
  ];

  const animate = () => {
    setActiveStep(-1);
    steps.forEach((_, i) => {
      setTimeout(() => setActiveStep(i), (i + 1) * 600);
    });
  };

  return (
    <div className="concept-card" data-accent="green">
      <h2>🌐 Browser Rendering Pipeline</h2>
      <p>
        When the browser receives HTML, it goes through a multi-step pipeline
        to convert code into pixels on screen. Understanding this helps optimize performance.
      </p>

      <div className="demo-container">
        <h4>Rendering Pipeline Steps</h4>
        <button className="btn btn-primary" onClick={animate} style={{ marginBottom: '1rem' }}>
          ▶ Animate Pipeline
        </button>

        <div className="pipeline" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          {steps.map((step, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {i > 0 && <div style={{ marginLeft: '1rem', color: 'var(--text-muted)' }}>↓</div>}
              <div className={`pipeline-step ${i <= activeStep ? (i === activeStep ? 'active' : 'done') : ''}`}
                style={{ flex: 1 }}>
                <span>{step.icon}</span>
                <div>
                  <div style={{ fontWeight: 700 }}>{step.label}</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 400, color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {step.desc}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="note-box warning">
        ⚠️ <strong>Avoid forced reflow!</strong> Reading layout properties (offsetHeight) then immediately 
        writing styles (style.height) forces the browser to recalculate layout synchronously. 
        Batch reads and writes separately.
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Async/Await vs Promise Chaining
   ============================================================================= */
function AsyncAwaitDemo() {
  const [promiseLog, setPromiseLog] = useState<string[]>([]);
  const [asyncLog, setAsyncLog] = useState<string[]>([]);

  const runPromiseChain = () => {
    setPromiseLog(['Starting promise chain...']);
    const addLog = (msg: string) => setPromiseLog(prev => [...prev, msg]);

    // Simulate API calls with Promise chaining
    new Promise<string>((resolve) => {
      setTimeout(() => resolve('User: John'), 500);
    })
      .then(user => {
        addLog(`1. Fetched ${user}`);
        return new Promise<string>((resolve) => {
          setTimeout(() => resolve('Posts: 5'), 500);
        });
      })
      .then(posts => {
        addLog(`2. Fetched ${posts}`);
        return new Promise<string>((resolve) => {
          setTimeout(() => resolve('Comments: 23'), 500);
        });
      })
      .then(comments => {
        addLog(`3. Fetched ${comments}`);
        addLog('✅ All done!');
      })
      .catch(err => addLog(`❌ Error: ${err}`));
  };

  const runAsyncAwait = async () => {
    setAsyncLog(['Starting async/await...']);
    const addLog = (msg: string) => setAsyncLog(prev => [...prev, msg]);

    try {
      // Same operations but with async/await — much cleaner!
      const user = await new Promise<string>(resolve =>
        setTimeout(() => resolve('User: John'), 500)
      );
      addLog(`1. Fetched ${user}`);

      const posts = await new Promise<string>(resolve =>
        setTimeout(() => resolve('Posts: 5'), 500)
      );
      addLog(`2. Fetched ${posts}`);

      const comments = await new Promise<string>(resolve =>
        setTimeout(() => resolve('Comments: 23'), 500)
      );
      addLog(`3. Fetched ${comments}`);
      addLog('✅ All done!');
    } catch (err) {
      addLog(`❌ Error: ${err}`);
    }
  };

  return (
    <div className="concept-card" data-accent="blue">
      <h2>⏳ Async/Await vs Promise Chaining</h2>
      <p>
        Both handle async operations. <code>async/await</code> is syntactic sugar over Promises
        that makes async code look synchronous and easier to read.
      </p>

      <div className="code-block">
        <span className="code-label">Comparison</span>
        <pre>{`// Promise Chaining — older pattern, nested .then()
fetchUser(id)
  .then(user => fetchPosts(user.id))
  .then(posts => renderPosts(posts))
  .catch(err => handleError(err));

// Async/Await — same thing, cleaner syntax
async function loadData(id) {
  try {
    const user = await fetchUser(id);
    const posts = await fetchPosts(user.id);
    renderPosts(posts);
  } catch (err) { handleError(err); }
}

// Key difference: error handling
// Promises: .catch() at the end
// Async/await: try/catch block (familiar to all programmers)

// Parallel execution (NOT sequential!)
const [users, posts] = await Promise.all([
  fetchUsers(),
  fetchPosts()
]);`}</pre>
      </div>

      <div className="demo-container">
        <h4>Side-by-Side Execution</h4>
        <div className="grid-2">
          <div>
            <button className="btn btn-primary btn-sm" onClick={runPromiseChain}>
              ▶ Promise Chain
            </button>
            <div className="output-log" style={{ marginTop: '0.5rem' }}>
              {promiseLog.map((l, i) => <div key={i} className="log-line">{l}</div>)}
            </div>
          </div>
          <div>
            <button className="btn btn-primary btn-sm" onClick={runAsyncAwait}>
              ▶ Async/Await
            </button>
            <div className="output-log" style={{ marginTop: '0.5rem' }}>
              {asyncLog.map((l, i) => <div key={i} className="log-line">{l}</div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Closures
   ============================================================================= */
function ClosureDemo() {
  const [output, setOutput] = useState('');

  const runDemo = () => {
    // INTERVIEW CONCEPT: Closure
    // A function that "remembers" variables from its outer scope
    // even after the outer function has returned!

    function createCounter() {
      let count = 0; // Private variable — only accessible via returned functions
      return {
        increment: () => ++count,
        decrement: () => --count,
        getCount: () => count,
      };
    }

    const counter = createCounter();
    const results: string[] = [];

    results.push('const counter = createCounter()');
    results.push(`counter.increment() → ${counter.increment()}`);
    results.push(`counter.increment() → ${counter.increment()}`);
    results.push(`counter.increment() → ${counter.increment()}`);
    results.push(`counter.decrement() → ${counter.decrement()}`);
    results.push(`counter.getCount() → ${counter.getCount()}`);
    results.push('');
    results.push('// "count" variable is PRIVATE — only accessible via closure');
    results.push('// This is the Module Pattern: data privacy via closures');

    // Classic closure bug
    results.push('');
    results.push('=== Classic Closure Bug ===');
    results.push('for (var i = 0; i < 3; i++) {');
    results.push('  setTimeout(() => console.log(i), 100);');
    results.push('} // Prints: 3, 3, 3 (var is function-scoped!)');
    results.push('');
    results.push('// Fix: Use let (block-scoped)');
    results.push('for (let i = 0; i < 3; i++) {');
    results.push('  setTimeout(() => console.log(i), 100);');
    results.push('} // Prints: 0, 1, 2 ✅');

    setOutput(results.join('\n'));
  };

  return (
    <div className="concept-card" data-accent="purple">
      <h2>🔒 Closures</h2>
      <p>
        A closure is a function that <strong>remembers variables from its outer lexical scope</strong> 
        even after the outer function returns. Used for data privacy, memoization, and partial application.
      </p>
      <div className="demo-container">
        <h4>Counter with Private State (Module Pattern)</h4>
        <button className="btn btn-primary" onClick={runDemo}>▶ Run Demo</button>
        {output && (
          <div className="output-log" style={{ marginTop: '1rem' }}>
            <pre style={{ color: 'inherit', background: 'none', border: 'none', padding: 0 }}>{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
/* =============================================================================
   INTERVIEW Q: What is 'this' and how do arrow functions differ?
   ============================================================================= */
function ThisArrowDemo() {
  const [log, setLog] = useState<string[]>([]);

  const runDemo = () => {
    const lines: string[] = [];
    
    // Regular function 'this'
    const obj = {
      name: 'Regular Object',
      regular() { return this.name; },
      arrow: () => {
        // @ts-ignore
        return this?.name || 'undefined (lexical scope)';
      }
    };

    lines.push(`obj.regular() -> "${obj.regular()}"`);
    lines.push(`obj.arrow() -> "${obj.arrow()}"`);
    lines.push('');
    lines.push('// Arrow functions inherit "this" from the enclosing scope.');
    lines.push('// They do NOT have their own "this" binding.');
    
    setLog(lines);
  };

  return (
    <div className="concept-card" data-accent="blue">
      <h2>🎯 The 'this' Keyword & Arrow Functions</h2>
      <p>
        <code>this</code> depends on <strong>how</strong> a function is called. 
        <strong> Arrow functions</strong> don&apos;t have their own <code>this</code> — they inherit from the lexical scope.
      </p>
      <div className="demo-container">
        <button className="btn btn-primary" onClick={runDemo}>▶ Run Comparison</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {log.map((line, i) => <div key={i} className="log-line">{line}</div>)}
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: call(), apply(), and bind()
   ============================================================================= */
function CallApplyBindDemo() {
  const [result, setResult] = useState('');

  const runDemo = () => {
    const person = { name: 'John' };
    function greet(this: { name: string }, greeting: string, punctuation: string) {
      return `${greeting}, ${this.name}${punctuation}`;
    }

    const lines = [
      `call: greet.call(person, 'Hello', '!') -> "${greet.call(person, 'Hello', '!')}"`,
      `apply: greet.apply(person, ['Hi', '?']) -> "${greet.apply(person, ['Hi', '?'])}"`,
      `bind: const bound = greet.bind(person); bound('Hey', '.') -> "${greet.bind(person)('Hey', '.')}"`,
    ];
    setResult(lines.join('\n'));
  };

  return (
    <div className="concept-card" data-accent="orange">
      <h2>📞 call, apply, and bind</h2>
      <p>All three change the <code>this</code> context. <code>call/apply</code> invoke immediately, <code>bind</code> returns a new function.</p>
      <div className="demo-container">
        <button className="btn btn-primary" onClick={runDemo}>▶ Test Contexts</button>
        {result && <pre className="output-log" style={{ marginTop: '1rem' }}>{result}</pre>}
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Prototypal Inheritance
   ============================================================================= */
function ProtoInheritanceDemo() {
  const [log, setLog] = useState<string[]>([]);

  const runDemo = () => {
    const animal = { eats: true };
    const rabbit = Object.create(animal);
    rabbit.jumps = true;

    setLog([
      `rabbit.jumps -> ${rabbit.jumps}`,
      `rabbit.eats -> ${rabbit.eats} (inherited from animal)`,
      `Object.getPrototypeOf(rabbit) === animal -> ${Object.getPrototypeOf(rabbit) === animal}`,
    ]);
  };

  return (
    <div className="concept-card" data-accent="green">
      <h2>🐕 Prototypal Inheritance</h2>
      <p>Every object has an internal link to another object called its <strong>prototype</strong>. Property lookup travels up this chain.</p>
      <div className="demo-container">
        <button className="btn btn-primary" onClick={runDemo}>▶ Inspect Chain</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {log.map((line, i) => <div key={i} className="log-line">{line}</div>)}
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Generators
   ============================================================================= */
function GeneratorsDemo() {
  const [values, setValues] = useState<number[]>([]);

  function* numberGenerator() {
    yield 1;
    yield 2;
    yield 3;
  }

  const runDemo = () => {
    const gen = numberGenerator();
    setValues([gen.next().value as number, gen.next().value as number, gen.next().value as number]);
  };

  return (
    <div className="concept-card" data-accent="purple">
      <h2>⚙️ Generators</h2>
      <p>Generators can pause and resume execution using the <code>yield</code> keyword.</p>
      <div className="demo-container">
        <button className="btn btn-primary" onClick={runDemo}>▶ Run Generator</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {values.map((v, i) => <div key={i} className="log-line">Yielded: {v}</div>)}
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Proxy API
   ============================================================================= */
function ProxyDemo() {
  const [log, setLog] = useState<string[]>([]);

  const runDemo = () => {
    const target = { message: 'hello' } as Record<string, string>;
    const handler: ProxyHandler<Record<string, string>> = {
      get(obj, prop: string) {
        return prop in obj ? obj[prop].toUpperCase() : 'Property not found';
      }
    };
    const proxy = new Proxy(target, handler);

    setLog([
      `proxy.message -> "${proxy.message}"`,
      `proxy.nonExistent -> "${proxy.nonExistent}"`,
    ]);
  };

  return (
    <div className="concept-card" data-accent="pink">
      <h2>🕵️ Proxy API</h2>
      <p>Proxies allow you to intercept and customize operations on objects (get, set, etc.).</p>
      <div className="demo-container">
        <button className="btn btn-primary" onClick={runDemo}>▶ Intercept Get</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {log.map((line, i) => <div key={i} className="log-line">{line}</div>)}
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: Type Coercion Trivia: [] == ![]
   ============================================================================= */
function CoercionTrivia() {
  return (
    <div className="concept-card" data-accent="red">
      <h2>❓ JS Coercion Trivia: [] == ![]</h2>
      <p>Why does <code>[] == ![]</code> evaluate to <code>true</code>?</p>
      <div className="note-box info">
        <strong>The Step-by-Step:</strong>
        <ol style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
          <li><code>![]</code> is <code>false</code> (objects are truthy).</li>
          <li><code>[] == false</code> uses type coercion.</li>
          <li><code>false</code> is coerced to <code>0</code>.</li>
          <li><code>[]</code> is coerced to <code>""</code> then <code>0</code>.</li>
          <li><code>0 == 0</code> is <code>true</code>!</li>
        </ol>
      </div>
    </div>
  );
}

/* =============================================================================
   INTERVIEW Q: DSA Snippets (Metron Favorites)
   ============================================================================= */
function DSASnippets() {
  return (
    <div className="concept-card" data-accent="blue">
      <h2>算法 Data Structures & Algorithms (Metron Top Picks)</h2>
      <p>Common coding challenges asked in Metron interviews.</p>
      
      <div className="code-block">
        <span className="code-label">Two Sum (O(n))</span>
        <pre>{`function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
}`}</pre>
      </div>

      <div className="code-block">
        <span className="code-label">Flatten Array</span>
        <pre>{`function flatten(arr) {
  return arr.reduce((acc, val) => 
    acc.concat(Array.isArray(val) ? flatten(val) : val), []);
}
// Native: arr.flat(Infinity)`}</pre>
      </div>
    </div>
  );
}

/* =============================================================================
   MAIN PAGE COMPONENT
   ============================================================================= */
export default function JavaScriptPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">JavaScript Core & ES6+</span>
        <h1 className="page-title">JavaScript Interview Concepts</h1>
        <p className="page-subtitle">
          Interactive demos covering event loop, memory management, closures, hoisting,
          debouncing, currying, and more — with follow-up questions and real-world examples.
        </p>
      </div>

      <div className="stagger-children">
        <EventLoopDemo />
        <MemoryGCDemo />
        <WeakMapSetDemo />
        <ThisArrowDemo />
        <CallApplyBindDemo />
        <ClosureDemo />
        <HoistingShadowingDemo />
        <ProtoInheritanceDemo />
        <GeneratorsDemo />
        <ProxyDemo />
        <CoercionTrivia />
        <DebounceThrottleDemo />
        <CurryingDemo />
        <AsyncAwaitDemo />
        <DeepShallowCopyDemo />
        <EventBubblingDemo />
        <OverloadingOverridingDemo />
        <BrowserPipelineDemo />
        <DSASnippets />
      </div>
    </div>
  );
}
