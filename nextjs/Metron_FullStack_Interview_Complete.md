# 🎯 METRON SECURITY — Full Stack Developer
# Complete Interview Q&A Bank (Merged Edition)
### 12 Sections | 200+ Questions | Ideal Answers | Interviewer Tips | Code Examples | Follow-ups
### Stack: TypeScript/JavaScript, React, Node.js, Python/FastAPI, Cloud (Azure/AWS), Docker, CI/CD, Security

---

# Table of Contents
1. [Behavioral & Introduction](#section-1)
2. [JavaScript & TypeScript](#section-2)
3. [Node.js & Backend](#section-3)
4. [React & Frontend](#section-4)
5. [Python (Django & FastAPI)](#section-5)
6. [APIs & Data Pipelines](#section-6)
7. [Databases](#section-7)
8. [Cloud & DevOps](#section-8)
9. [Security Best Practices](#section-9)
10. [System Design](#section-10)
11. [Data Structures & Algorithms](#section-11)
12. [Integrations, Testing & Rapid Fire](#section-12)

---

# SECTION 1 — Behavioral & Introduction

## Q1: Tell me about yourself — your background, what you have built, and why this role at Metron excites you.

**IDEAL ANSWER:**
Structure: Who you are → What you built → Why this role.
*"I am a Full Stack Developer with around 3 years of experience working primarily with TypeScript/Node.js and Python/FastAPI. I have built REST APIs for data ingestion, React dashboards for visualisation, and automation scripts that integrated third-party services via webhooks. I am drawn to Metron because the role combines deep backend integration work with visible user-facing impact — and working with security platforms like Splunk and CrowdStrike is a technically challenging space I want to grow in."*

**INTERVIEWER TIP:** Keep it under 2 minutes. End with excitement about this specific role, not just 'any job'. Rehearse until natural.

**Follow-up 1:** What is the most complex system you have integrated in your career so far?
> Describe: what two systems were connected, what protocol (REST/webhooks/queues), what challenge you hit (auth, schema mismatch, rate limits), and how you solved it.

**Follow-up 2:** Why security specifically — new direction or background?
> If new: *"Security integration is exciting because the stakes are real — an automated incident response can contain a breach in minutes rather than hours. I want to build things that make a direct operational difference."*

## Q2: Tell me about a time you had to quickly learn a new technology under deadline.

**IDEAL ANSWER (STAR):**
*"Our team needed to migrate from REST to event-driven architecture using Kafka in 3 weeks. I had no Kafka experience. I spent 2 days on official docs and a small PoC, identified key concepts (topics, consumer groups, offsets), built the producer first, then the consumer with error handling. We shipped on time and reduced average event processing latency from 3s to 200ms."*

**INTERVIEWER TIP:** This tests learning agility — critical for a role that deals with 250+ different security platforms.

## Q3: Describe a technical disagreement you had with your team. How did you handle it?

**IDEAL ANSWER:**
*"We debated REST vs GraphQL for our new API. I preferred REST for simplicity. I documented both approaches with pros/cons and shared it in a design review. The team chose GraphQL for its flexibility with mobile. I disagreed but fully committed — and later admitted it was the right call for our mobile-heavy use case."*

**INTERVIEWER TIP:** Red flags: always defers OR always fights. Best answer: clear opinion, data-driven, respects team decision.

## Q4: How do you manage multiple features or integrations running in parallel?

**IDEAL ANSWER:**
Mention: task breakdown into subtasks in Jira, sprint planning, daily standups, early communication on blockers, and working on independent parts in parallel (e.g., API contract → backend → frontend as separate Jira tickets that can partially overlap). Show system, not chaos.

## Q5: Tell me about a time you debugged a critical production issue.

**IDEAL ANSWER (STAR):**
**Situation:** Production API returning 503 errors during peak traffic. **Task:** Identify root cause and fix within SLA. **Action:** Checked logs → found connection pool exhaustion. Added connection limits, implemented retry logic with exponential backoff, added circuit breaker. **Result:** Resolved in 2 hours, added monitoring alerts. Wrote post-mortem documenting the fix and preventive measures.

## Q6: Why do you want to work at Metron Security?

**IDEAL ANSWER:**
(1) Excited about security domain — it's meaningful work. (2) 250+ integrations is a massive technical challenge. (3) Developer-first culture where ideas get built. (4) Full-stack role means end-to-end ownership. (5) Growth opportunity in a fast-moving team.

## Q7: Where do you see yourself in 3 years?

**IDEAL ANSWER:**
*"I want to become a senior full-stack developer who owns critical systems end-to-end. I'm excited about deepening my security domain expertise and potentially mentoring junior developers. I'd love to lead the architecture of a major integration framework."*

---

# SECTION 2 — JavaScript & TypeScript

## 2A: JavaScript Core

### Q8: What is the difference between var, let, and const?

**IDEAL ANSWER:**
`var`: function-scoped, hoisted (initialised as `undefined`), can be redeclared. `let`: block-scoped, hoisted but not initialised (**temporal dead zone**), can be reassigned. `const`: block-scoped, must be initialised, cannot be reassigned — but object/array contents can be mutated. Modern JS: use `const` by default, `let` when reassignment needed, **never** `var`.

**INTERVIEWER TIP:** Follow-up trap: 'Is const truly immutable?' — No. `const obj = {}; obj.x = 1` is valid. Only the binding is immutable.

**Follow-up:** What is the temporal dead zone (TDZ)?
> TDZ is the period between when a let/const variable is hoisted and when it is actually initialised by its declaration line. Accessing in TDZ throws `ReferenceError`.

### Q9: Explain closures in JavaScript with a practical use case.

**IDEAL ANSWER:**
A closure is a function that retains access to its outer scope variables even after the outer function has returned. Practical uses: private state (counter factory), memoisation, debounce/throttle, partial application.
```js
function makeCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    value: () => count
  };
}
const c = makeCounter();
c.increment(); c.increment(); c.value(); // 2
```

**Follow-up:** Can closures cause memory leaks?
> Yes. If a closure references a large object in its outer scope, that object is never garbage collected. Prevention: null out heavy references, avoid storing large data inside closures, use `WeakRef`/`WeakMap`.

### Q10: Explain the Event Loop. What is the difference between microtasks and macrotasks?

**IDEAL ANSWER:**
JS is single-threaded. Event loop order: Call Stack (synchronous) → Microtask Queue (`Promise.then`, `queueMicrotask`) → Macrotask Queue (`setTimeout`, `setInterval`, I/O). Microtasks drain completely before the next macrotask runs.
```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
// Output: 1  4  3  2
```

### Q11: What does `[] == ![]` evaluate to and why?

**IDEAL ANSWER:**
`true`. Step by step: `![]` → `false` (any object is truthy). `[] == false` → type coercion: `[] → '' → 0`, `false → 0`. `0 == 0` → `true`.

### Q12: What is `this` in JavaScript? How does it differ in arrow functions?

**IDEAL ANSWER:**
`this` depends on **how** a function is called: global → `window`/`global`, method → the object, `new` → the new instance, `call/apply/bind` → explicit. **Arrow functions** don't have their own `this` — they inherit from the enclosing lexical scope. This is why arrow functions are preferred in React callbacks.

### Q13: What is the difference between `call()`, `apply()`, and `bind()`?

**IDEAL ANSWER:**
All change `this` context. `call(thisArg, arg1, arg2)` invokes immediately with individual args. `apply(thisArg, [args])` invokes immediately with args as array. `bind(thisArg)` **returns a new function** without invoking — useful for event handlers.

### Q14: Explain prototypal inheritance in JavaScript.

**IDEAL ANSWER:**
Every JS object has an internal `[[Prototype]]` link. When you access a property, JS looks up the prototype chain. `Object.create(proto)` creates a new object with `proto` as prototype. ES6 `class` is syntactic sugar over prototypal inheritance.

### Q15: What are Promises? Explain Promise.all() vs Promise.allSettled().

**IDEAL ANSWER:**
Promises represent async operations with states: `pending → fulfilled | rejected`. `Promise.all()` rejects if **any** promise rejects. `Promise.allSettled()` waits for all to complete (no short-circuit). Use `allSettled` when you want results from all operations regardless of individual failures — critical for integration services calling multiple platforms.

### Q16: Explain `async/await`. How does error handling work?

**IDEAL ANSWER:**
`async` functions return a Promise. `await` pauses execution until the Promise resolves. Error handling uses `try/catch`:
```js
async function fetchData() {
  try {
    const res = await fetch('/api/data');
    return await res.json();
  } catch (err) {
    console.error('Failed:', err);
  }
}
```

### Q17: Explain generators and iterators. When would you use them?

**IDEAL ANSWER:**
Generators (`function*`) yield values lazily using `yield`. They implement the iterator protocol (`next()` returns `{ value, done }`). Use cases: infinite sequences, lazy evaluation, custom async flows, paginated API fetching.
```js
function* range(start, end) {
  for (let i = start; i <= end; i++) yield i;
}
```

### Q18: What are WeakMap and WeakSet? How do they differ from Map/Set?

**IDEAL ANSWER:**
WeakMap/WeakSet hold **weak references** — they don't prevent garbage collection. Keys must be objects. No `size`, not iterable. Use case: storing metadata about DOM elements or objects without causing memory leaks.

### Q19: Explain the Proxy and Reflect APIs with a use case.

**IDEAL ANSWER:**
`Proxy` wraps an object and intercepts operations (get, set, delete):
```js
const handler = {
  get(target, prop) { return prop in target ? target[prop] : `${prop} not found`; },
  set(target, prop, value) { if (typeof value !== 'number') throw TypeError('Must be number'); target[prop] = value; return true; }
};
```
Use cases: validation, logging, Vue.js reactivity system.

## 2B: TypeScript

### Q20: What are generics in TypeScript and why are they useful?

**IDEAL ANSWER:**
Generics let you write reusable, type-safe code without losing type information. Better than `any` which kills type safety.
```ts
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}
// ApiResponse<Event[]> or ApiResponse<User> — reusable wrapper

async function fetchApi<T>(url: string): Promise<T> {
  const res = await fetch(url);
  return res.json() as Promise<T>;
}
```

### Q21: Difference between interface and type?

**IDEAL ANSWER:**
Both describe object shapes. `interface` supports **declaration merging** and `extends`. `type` supports **unions** (`string | number`), **intersections** (`A & B`), **mapped types**, **conditional types**. Rule: `interface` for public shapes/APIs, `type` for complex compositions.

### Q22: What is the difference between any, unknown, and never?

**IDEAL ANSWER:**
`any`: disables type checking — avoid. `unknown`: type-safe any — must narrow type before using (`instanceof`/`typeof`). `never`: values that never occur — used for functions that always throw, infinite loops, or exhaustive switch.

### Q23: What is TypeScript type narrowing? Give examples.

**IDEAL ANSWER:**
Narrowing lets TS infer more specific types inside conditionals. Methods: `typeof`, `instanceof`, `in` operator, discriminated unions, custom type guards.
```ts
function process(val: string | number) {
  if (typeof val === 'string') return val.toUpperCase(); // TS: val is string
  return val.toFixed(2); // TS: val is number
}

// Discriminated union:
type Event = { type: 'alert'; severity: string } | { type: 'log'; message: string };
function handle(e: Event) {
  if (e.type === 'alert') { /* severity available */ }
}
```

### Q24: What are decorators in TypeScript?

**IDEAL ANSWER:**
Decorators (`@symbol`) modify classes, methods, properties at definition time. Used in NestJS (`@Controller`, `@Get`, `@Injectable`), Angular (`@Component`), ORMs.
```ts
function Log(target: any, key: string, descriptor: PropertyDescriptor) {
  const orig = descriptor.value;
  descriptor.value = function(...args: any[]) {
    console.log(`Calling ${key}`, args);
    return orig.apply(this, args);
  };
}
class Service { @Log fetchEvents() { ... } }
```

### Q25: What are utility types? Explain Partial, Pick, Omit, Record, Readonly.

**IDEAL ANSWER:**
- `Partial<User>` — all properties optional
- `Pick<User, 'name' | 'email'>` — only selected properties
- `Omit<User, 'password'>` — exclude properties
- `Record<string, number>` — dictionary `{ [key: string]: number }`
- `Readonly<Config>` — all properties read-only

### Q26: What are conditional types and `infer`?

**IDEAL ANSWER:**
```ts
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
type Unwrap<T> = T extends Promise<infer U> ? U : T;
```
`infer` extracts a type from within a conditional check. Used heavily in library typings.

---

# SECTION 3 — Node.js & Backend Development

### Q27: How does Node.js handle concurrent requests if it is single-threaded?

**IDEAL ANSWER:**
Node.js uses non-blocking I/O with the event loop. While JS runs on one thread, I/O operations are delegated to libuv's thread pool or OS async mechanisms. When I/O completes, the callback is queued. This makes Node excellent for **I/O-bound** tasks but unsuitable for **CPU-bound** computation.

**Follow-up:** How do you handle CPU-intensive tasks without blocking the event loop?
> Options: 1) **Worker Threads** — parallel JS threads sharing memory. 2) **Child Processes** — separate Node processes with IPC. 3) Offload to dedicated microservice (Python for ML). 4) Task queues (**BullMQ**) — background workers process jobs.

### Q28: Explain process.nextTick vs setImmediate vs setTimeout(fn, 0).

**IDEAL ANSWER:**
`process.nextTick` runs before any I/O events (end of current operation). Promise microtasks run next. `setImmediate` runs in the check phase after I/O callbacks. `setTimeout(fn, 0)` runs in timers phase with ~1ms delay. Order: `nextTick > Promise > setImmediate ≈ setTimeout(0)`.

**INTERVIEWER TIP:** Misusing `process.nextTick` recursively can starve I/O — classic production bug.

### Q29: How would you design a RESTful API for a security event ingestion system?

**IDEAL ANSWER:**
`POST /api/v1/events` (batch support), `GET /api/v1/events` (pagination, filters by severity/source/date), auth via API keys or JWT, rate limiting per API key, request validation (Zod/Joi), idempotency key header, async processing via message queue, `202 Accepted` with job ID.
```
POST /api/v1/events
Authorization: Bearer <jwt>
Idempotency-Key: evt_crowdstrike_abc123
{
  "source": "crowdstrike",
  "eventType": "threat_detected",
  "severity": "high",
  "payload": { "host": "server-01", "pid": 1234 }
}
```

**Follow-up 1:** How do you implement API versioning?
> URL versioning (`/v1/`, `/v2/`) — most visible. Header versioning — cleaner URLs. Deprecate old versions with Sunset headers.

**Follow-up 2:** How do you rate-limit in a distributed environment?
> Redis-backed using `rate-limiter-flexible`. Algorithms: sliding window (accurate), token bucket (allows bursts). Config per API key with TTL.

### Q30: What is middleware in Express.js?

**IDEAL ANSWER:**
Functions with `(req, res, next)` signature that process requests in a pipeline. Types: application-level (`app.use`), router-level, error-handling (`(err, req, res, next)`), built-in (`express.json()`), third-party (`cors`, `helmet`).

### Q31: Explain the Streams API in Node.js.

**IDEAL ANSWER:**
Streams process data in chunks instead of loading into memory. Types: Readable, Writable, Duplex, Transform. Use cases: large files, HTTP, file uploads, ETL pipelines.
```js
fs.createReadStream('big.csv').pipe(transform).pipe(fs.createWriteStream('out.csv'));
```

### Q32: How do you structure a Node.js project for scalability?

**IDEAL ANSWER:**
Layer-based: **Routes** → **Controllers** (request handling) → **Services** (business logic) → **Repositories** (data access). Separate: `config/`, `middleware/`, `utils/`, `types/`. Use dependency injection. Keep controllers thin, services fat.

### Q33: Explain JWT authentication flow. Access tokens vs refresh tokens.

**IDEAL ANSWER:**
(1) User logs in → server issues **access token** (15min) + **refresh token** (7d, httpOnly cookie). (2) Client sends access token in `Authorization: Bearer <token>`. (3) When expired, client sends refresh token to get a new pair. Refresh tokens stored in DB for revocation.

### Q34: What is connection pooling and why is it critical?

**IDEAL ANSWER:**
Creating a DB connection is expensive (~50-100ms). Connection pooling maintains reusable connections. Config: minConnections, maxConnections, idleTimeout. Tools: pg-pool (PostgreSQL), Mongoose poolSize (MongoDB). Pool exhaustion causes request queuing — monitor utilisation.

### Q35: Design a WebSocket-based real-time notification system.

**IDEAL ANSWER:**
Use `socket.io`. Architecture: (1) Client connects via WebSocket. (2) Server authenticates via token. (3) Map `userId → socketId` in Redis for horizontal scaling. (4) Business events trigger via Redis Pub/Sub. (5) Handle reconnection, heartbeats, acknowledgment.

---

# SECTION 4 — React & Frontend Development

### Q36: Explain the React component lifecycle and hooks equivalents.

**IDEAL ANSWER:**
`componentDidMount` → `useEffect(() => {}, [])`. `componentDidUpdate` → `useEffect(() => {}, [deps])`. `componentWillUnmount` → cleanup in `useEffect`. `shouldComponentUpdate` → `React.memo`. Hooks replaced classes for: simpler composition, reusable logic via custom hooks.

**Follow-up:** What are the rules of hooks?
> Rule 1: Only call at top level — never in loops/conditions. Rule 2: Only from function components or custom hooks. ESLint plugin enforces automatically.

### Q37: What is the difference between useMemo and useCallback?

**IDEAL ANSWER:**
`useMemo`: memoises a computed **VALUE**. `useCallback`: memoises a **FUNCTION REFERENCE** — useful for `React.memo` children. Both are optimisation tools — only use when measurable perf problem exists.
```jsx
const sorted = useMemo(() => [...events].sort((a,b) => b.severity - a.severity), [events]);
const onDismiss = useCallback((id) => { dispatch(dismissAlert(id)); }, [dispatch]);
```

### Q38: How does React reconciliation and Virtual DOM work?

**IDEAL ANSWER:**
React maintains a VDOM (JS object tree). On change, React diffs new vs previous VDOM with O(n) heuristics. Different element type → unmount + remount. Same type → update props. Lists → use `key` prop. Keys must be stable unique IDs — not array indexes.

### Q39: How do you manage global state? Compare Redux, Context API, Zustand.

**IDEAL ANSWER:**
**Context API**: built-in, good for low-frequency updates (auth, theme). Problem: all consumers re-render. **Redux Toolkit**: predictable, devtools, time-travel, RTK Query for server state. **Zustand**: lightweight, minimal boilerplate. For security dashboard: **Redux Toolkit + RTK Query** recommended.

**Follow-up:** Context API performance problem and solutions?
> All consumers re-render on any change. Solutions: split contexts, memoize value with `useMemo`, use `use-context-selector` library, or proper state management for high-frequency updates.

### Q40: How does Redux Toolkit (RTK) Query work?

**IDEAL ANSWER:**
`createApi({ baseQuery, endpoints })` auto-generates hooks. **Tags** enable cache invalidation: queries `providesTags`, mutations `invalidatesTags`. When mutation invalidates a tag, queries auto-refetch. Eliminates manual server-state management.

### Q41: Explain React Server Components.

**IDEAL ANSWER:**
RSCs render on the server and send serialized output (not HTML). They access server resources directly (DB, filesystem). Unlike SSR, RSCs **never ship JS to the client** — zero bundle impact. Client Components handle interactivity. Used in Next.js App Router.

### Q42: How do you optimise a React dashboard showing thousands of security events?

**IDEAL ANSWER:**
1) **Virtualisation** (`react-window`) — render only visible rows (critical for 10K+ events).
2) Server-side pagination and filtering.
3) Debounce filter/search inputs (300ms).
4) `React.memo` for list row components.
5) WebSockets for real-time push.
6) Code splitting with `React.lazy`.
7) Web Workers for heavy processing.
8) Skeleton loading states.

**INTERVIEWER TIP:** Virtualisation is the most impactful single technique. Skipping it = likely hasn't dealt with large lists.

### Q43: What is XSS and how do you prevent it in React? What about CSRF?

**IDEAL ANSWER:**
**XSS:** React auto-escapes JSX. Danger: `dangerouslySetInnerHTML`. Prevention: sanitise with DOMPurify, set CSP headers. **CSRF:** tricks authenticated users into unwanted requests. Prevention: CSRF tokens, `SameSite=Strict` cookies, check Origin header. For SPA with JWT in Authorization header — CSRF is less of a concern since cross-origin requests can't set custom headers.

### Q44: Explain code splitting and lazy loading.

**IDEAL ANSWER:**
`React.lazy(() => import('./Component'))` + `<Suspense>` enables route/component-level code splitting. Bundler creates separate chunks that load on demand. Critical for large dashboards to reduce initial bundle size.

### Q45: What are custom hooks? Design a useFetch hook.

**IDEAL ANSWER:**
```tsx
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then(res => res.json()).then(setData)
      .catch(err => { if (err.name !== 'AbortError') setError(err); })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [url]);
  return { data, loading, error };
}
```

### Q46: How do you handle error boundaries?

**IDEAL ANSWER:**
Class components with `static getDerivedStateFromError` and `componentDidCatch`. No hook equivalent. Libraries like `react-error-boundary` provide declarative API. Wrap critical sections to prevent full app crash.

---

# SECTION 5 — Python (Django & FastAPI)

### Q47: Django vs FastAPI — when would you choose each?

**IDEAL ANSWER:**
**Django**: batteries-included (ORM, admin, auth, forms, migrations). Best for: full web apps, rapid prototyping. **FastAPI**: async-first, Pydantic validation, auto-generated Swagger docs, near-Node.js speed. Best for: microservices, REST APIs, high-throughput. For Metron's integration services: **FastAPI wins** — async handling for simultaneous platform API calls.

**Follow-up:** How does FastAPI handle async? Show a real benefit.
```python
@app.get('/security-summary')
async def get_summary():
    splunk, crowdstrike, qradar = await asyncio.gather(
        fetch_splunk_events(),      # 200ms
        fetch_crowdstrike_alerts(), # 150ms
        fetch_qradar_offenses()     # 180ms
    )
    # Total: ~200ms not 530ms
    return normalize_all(splunk, crowdstrike, qradar)
```

### Q48: Explain Python's GIL. How does it affect concurrent programs?

**IDEAL ANSWER:**
GIL prevents multiple threads from executing Python bytecode simultaneously. Impact: threads don't achieve CPU parallelism. But for I/O (network, files), GIL is released — threads still work for I/O concurrency. Solutions: **multiprocessing** for CPU, **asyncio** for I/O (better than threading — no overhead).

### Q49: How do you implement JWT authentication in FastAPI?

**IDEAL ANSWER:**
Stack: `python-jose` for JWT, `passlib[bcrypt]` for passwords. Flow: `POST /token` → verify → return access_token (15min) + refresh_token (7d). Protect routes with `Depends(get_current_user)`.
```python
from fastapi.security import OAuth2PasswordBearer
oauth2_scheme = OAuth2PasswordBearer(tokenUrl='token')

async def get_current_user(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
        return await get_user_by_id(payload['sub'])
    except JWTError:
        raise HTTPException(status_code=401)
```

### Q50: What are Pydantic models?

**IDEAL ANSWER:**
Pydantic defines data schemas with type validation:
```python
class User(BaseModel):
    name: str
    email: EmailStr
    age: int = Field(ge=18, le=120)
```
FastAPI uses them for: request body validation, response serialization, OpenAPI schema generation. Invalid data returns `422 Unprocessable Entity` automatically.

### Q51: What are Python decorators?

**IDEAL ANSWER:**
Functions that wrap other functions to extend behavior:
```python
def log_time(func):
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        print(f"{func.__name__} took {time.time()-start:.2f}s")
        return result
    return wrapper

@log_time
def process_data(data): ...
```

### Q52: How do you write tests in Python? Explain pytest fixtures.

**IDEAL ANSWER:**
`pytest` is the standard. Fixtures: reusable setup/teardown with `@pytest.fixture`. Scope: function, class, module, session. Shared in `conftest.py`. For FastAPI: use `TestClient` (sync) or `httpx.AsyncClient` (async).
```python
@pytest.fixture
def mock_crowdstrike(mocker):
    return mocker.patch('app.services.crowdstrike.fetch',
        return_value={'detections': [], 'total': 0})

def test_events_api(client, mock_crowdstrike):
    res = client.get('/api/events?source=crowdstrike')
    assert res.status_code == 200
    mock_crowdstrike.assert_called_once()
```

---

# SECTION 6 — APIs & Data Pipelines

### Q53: Compare REST, GraphQL, and gRPC. When would you use each?

**IDEAL ANSWER:**
**REST**: resource-based, HTTP verbs, widely supported. Best for: external integrations (security platforms use REST). **GraphQL**: client-specified data, single endpoint, reduces over/under-fetching. Best for: complex dashboards, mobile. **gRPC**: binary Protobuf, strongly typed, bi-directional streaming. Best for: internal microservice communication. **Metron recommendation**: REST for external; gRPC for internal; GraphQL for analytics dashboard.

### Q54: How would you build a secure webhook receiver for CrowdStrike or Splunk?

**IDEAL ANSWER:**
1) **Verify signature** — HMAC-SHA256 with shared secret. 2) Respond 200 within 5 seconds. 3) Queue for async processing. 4) Idempotency via event_id in Redis. 5) Dead-letter queue for failures. 6) Log raw payloads before transformation.
```python
@app.post('/webhooks/crowdstrike')
async def receive_event(request: Request, bg: BackgroundTasks):
    body = await request.body()
    sig = request.headers.get('X-CS-Signature')
    expected = hmac.new(SECRET, body, sha256).hexdigest()
    if not hmac.compare_digest(sig, expected):
        raise HTTPException(403)
    bg.add_task(process_event, json.loads(body))
    return {'status': 'accepted'}
```

**INTERVIEWER TIP:** Signature verification is mandatory. Use `hmac.compare_digest` to prevent timing attacks.

### Q55: How do you handle pagination for large security event datasets?

**IDEAL ANSWER:**
Avoid `OFFSET` at scale — scans rows. Use **cursor-based (keyset)** pagination: use last seen `(id, timestamp)` as cursor. Efficient even for millions.
```
GET /api/events?limit=50&after_ts=2024-01-15T10:00:00Z&after_id=evt_abc
Response: { "events": [...], "nextCursor": "eyJ...", "hasMore": true }
```

### Q56: How would you use a message queue? Kafka vs SQS?

**IDEAL ANSWER:**
Queue sits between ingestion and processing. Benefits: decoupling, buffering spikes, fan-out, replay. **Kafka**: high-throughput streaming with replay, complex routing. **SQS**: simpler task queues, serverless (Lambda triggers), managed.

**Follow-up:** What is at-least-once vs exactly-once delivery?
> **At-least-once**: retries on failure, possible duplicates. **Exactly-once**: expensive distributed transactions. Best practice: at-least-once + consumer-side **idempotency** (check event_id in Redis before persisting).

### Q57: How do you handle API error responses consistently?

**IDEAL ANSWER:**
```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Email is invalid", "details": [{ "field": "email", "message": "must be valid" }] } }
```
Map to HTTP status codes. Use middleware for consistent formatting. Log with correlation IDs.

---

# SECTION 7 — Databases

### Q58: When would you choose SQL vs NoSQL for a security data platform?

**IDEAL ANSWER:**
**SQL (PostgreSQL)**: structured data, complex queries, ACID, relationships, audit logs, metadata. **NoSQL**: MongoDB for flexible event schemas; Elasticsearch for full-text search and real-time log queries; Redis for caching/pub-sub; TimescaleDB for time-series. **Metron**: PostgreSQL (metadata) + Elasticsearch (events) + Redis (caching).

**INTERVIEWER TIP:** Security data often uses hot/cold storage: Elasticsearch for recent 30 days, S3 for historical archival.

### Q59: Explain database indexing — when to use it and when to avoid it.

**IDEAL ANSWER:**
Indexes use B-tree/hash to speed reads at cost of slower writes and storage. Use on: frequently filtered columns, JOIN keys, ORDER BY. Avoid on: small tables, very frequently updated columns, low-selectivity fields. For security events: index `timestamp`, `severity`, `source_platform`, `event_type`. Never index raw JSON payload.

### Q60: What are database transactions? Explain ACID.

**IDEAL ANSWER:**
**A**tomicity: all or nothing. **C**onsistency: valid state before/after. **I**solation: concurrent transactions don't interfere. **D**urability: committed data survives crashes. Isolation levels: Read Uncommitted → Read Committed → Repeatable Read → Serializable.

### Q61: What is an ORM? Pros and cons?

**IDEAL ANSWER:**
ORM maps DB tables to objects (Sequelize, Prisma, SQLAlchemy, TypeORM). **Pros**: faster development, type safety, migrations. **Cons**: N+1 queries, complex queries harder, performance overhead. Use ORMs for CRUD, raw SQL for complex analytics.

### Q62: What is Redis? Common use cases?

**IDEAL ANSWER:**
In-memory key-value store. Use cases: **caching** (API responses, sessions), **rate limiting** (sliding window), **pub/sub** (real-time events), **queues** (BullMQ/Celery), **leaderboards** (sorted sets), **distributed locks**. Data structures: strings, lists, sets, sorted sets, hashes, streams.

### Q63: Explain database normalization (1NF through 3NF).

**IDEAL ANSWER:**
**1NF**: atomic values, no repeating groups. **2NF**: 1NF + no partial dependencies. **3NF**: 2NF + no transitive dependencies. Denormalize strategically for read performance.

---

# SECTION 8 — Cloud & DevOps

### Q64: Which cloud platform would you recommend for Metron and why?

**IDEAL ANSWER:**
**AWS**: widest services (SQS, Lambda, ECS, API Gateway, Secrets Manager, GuardDuty), most security platform clients are on AWS, mature IAM. **GCP**: best for ML/analytics (BigQuery). **Azure**: Microsoft ecosystem (Sentinel, Defender, AD). Recommendation: AWS-first with multi-cloud adapters.

### Q65: Walk me through your ideal CI/CD pipeline.

**IDEAL ANSWER:**
1) PR triggers. 2) Lint + TS compile + static analysis. 3) Unit tests (Jest/PyTest) with coverage. 4) Docker build. 5) **SAST security scan** (Snyk, Semgrep). 6) Dependency vulnerability check. 7) Push to registry (ECR). 8) Deploy to staging. 9) Integration tests. 10) E2E tests (Cypress). 11) Manual approval. 12) Blue/green deploy to production. 13) Smoke tests. 14) Auto-rollback if health checks fail.

**INTERVIEWER TIP:** Security scanning in CI/CD is specifically relevant for Metron.

### Q66: Docker containers vs VMs. What is a multi-stage build?

**IDEAL ANSWER:**
VMs: full OS, GBs, slow. Containers: share kernel, MBs, instant, isolated. Multi-stage: build stage compiles with dev deps; production stage copies only output → smaller attack surface, faster pulls.
```dockerfile
FROM node:18 AS builder
WORKDIR /app
COPY package*.json .
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS production  # 150MB vs 1GB
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

### Q67: What is Kubernetes? Explain Pods, Deployments, Services.

**IDEAL ANSWER:**
K8s orchestrates containers. **Pod**: smallest unit (1+ containers). **Deployment**: manages replicas, rolling updates, rollbacks. **Service**: stable network endpoint (ClusterIP, LoadBalancer, NodePort). Zero-downtime: `maxSurge=1, maxUnavailable=0`, readinessProbe, preStop hook, PodDisruptionBudget.

### Q68: What is serverless computing? Pros and cons?

**IDEAL ANSWER:**
Run code without managing servers (Lambda, Azure Functions). **Pros**: zero ops, auto-scaling, pay-per-execution. **Cons**: cold starts (100ms-2s), time limits (15min), vendor lock-in, stateless.

### Q69: Explain horizontal vs vertical scaling.

**IDEAL ANSWER:**
**Vertical**: more CPU/RAM to one machine (limited). **Horizontal**: more machines behind load balancer (near-infinite). Requires: stateless services, shared sessions (Redis), DB replication. Cloud auto-scaling handles this automatically.

### Q70: How do you manage secrets in production?

**IDEAL ANSWER:**
Never hardcode. Use **Azure Key Vault**, **AWS Secrets Manager**, or **HashiCorp Vault**. Dev: `.env` files (gitignored). CI/CD: pipeline secrets, OIDC for cloud auth. Scan git history with `trufflehog`/`gitleaks`. Separate secrets per environment.

---

# SECTION 9 — Security Best Practices
> ⚠️ **Critical section for Metron Security — expect deep questions!**

### Q71: What is the OWASP Top 10? Name 5 and how to prevent them.

**IDEAL ANSWER:**
1) **Broken Access Control** — RBAC/ABAC, never trust client checks. 2) **Cryptographic Failures** — TLS everywhere, bcrypt/argon2 for passwords. 3) **Injection** — parameterised queries, ORMs, Zod/Pydantic validation. 4) **Security Misconfiguration** — Helmet.js, disable debug in prod. 5) **Vulnerable Components** — npm audit, Snyk in CI/CD. Bonus: **SSRF** — validate/allowlist URLs for outbound requests (critical for integration services).

**INTERVIEWER TIP:** SSRF is specifically critical for Metron — integration services make outbound API calls. Unvalidated target URLs → attacker probes internal services.

### Q72: How do you securely store API keys for Splunk, CrowdStrike, ServiceNow integrations?

**IDEAL ANSWER:**
Never hardcode or commit. Use **AWS Secrets Manager** or **HashiCorp Vault** — retrieve at runtime. Environment variables injected at deployment (not baked into Docker). K8s Secrets + external-secrets-operator. Rotate keys regularly. Never log API keys — use masking. Audit access logs.

### Q73: What is the principle of least privilege?

**IDEAL ANSWER:**
Every component has only minimum permissions required. Apply to: DB users (specific tables only), IAM (specific resources), API keys (read-only where possible), K8s pods (dedicated service accounts), network (defined ports only), OS (non-root in containers).

### Q74: How do you handle secrets in CI/CD pipelines?

**IDEAL ANSWER:**
Store in CI platform vault (GitHub Actions Secrets, GitLab CI Variables). Use OIDC for cloud auth (no long-lived keys). Mask in logs. Rotate regularly. Scan git history with truffleHog/gitleaks. Separate per environment.

### Q75: What is SQL Injection? How do you prevent it?

**IDEAL ANSWER:**
Malicious SQL in user input: `' OR 1=1 --`. Prevention: **parameterised queries** (never string concatenation), ORM, input validation, least-privilege DB accounts.
```js
// BAD: `SELECT * FROM users WHERE id = '${userId}'`
// GOOD:
db.query('SELECT * FROM users WHERE id = $1', [userId]);
```

### Q76: How do you securely store passwords?

**IDEAL ANSWER:**
**Never** plaintext. Use **bcrypt** (or Argon2) with cost factor ≥ 10:
```js
const hash = await bcrypt.hash(password, 12);
const match = await bcrypt.compare(input, hash);
```
bcrypt auto-handles salting. Never use MD5/SHA for passwords.

### Q77: What security headers should every web app set?

**IDEAL ANSWER:**
Use `helmet` in Express:
- `Content-Security-Policy` — restrict script/style sources
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY` — prevent clickjacking
- `Strict-Transport-Security` — force HTTPS
- `Referrer-Policy: strict-origin-when-cross-origin`

### Q78: What are CORS headers? How to configure securely?

**IDEAL ANSWER:**
CORS controls which domains can call your API. **Never** use `*` with credentials. Whitelist specific origins. In Express: `cors({ origin: ['https://app.metron.com'], credentials: true })`.

---

# SECTION 10 — System Design

### Q79: Design a real-time security alert dashboard for a SOC team receiving events from 5 platforms.

**IDEAL ANSWER:**
Layers: Ingestion (webhook receivers + polling per platform) → **Kafka** (per-platform topics) → Normaliser Service (unified EventSchema) → Enrichment Service (threat intel, asset context) → **Elasticsearch** (real-time search) + **PostgreSQL** (metadata) → **WebSocket Server** (push to frontend) → **React Dashboard** (virtualised list, severity filters, RTK Query).

Key decisions: deduplication fingerprint (hash source_ip + event_type + 5min window), Redis for fingerprint cache with TTL.

**Follow-up:** How would you deduplicate alerts arriving from multiple platforms?
> Create fingerprint: `hash(source_ip + event_type + destination + time_bucket)`. Store in Redis with TTL. Before persisting, check if exists. If yes: increment count on existing event.

### Q80: Design a rate-limited multi-tenant API for a security integration hub.

**IDEAL ANSWER:**
Multi-tenancy: `tenant_id` on all tables + row-level security in PostgreSQL. Separate Kafka topics per tenant. Rate limiting: per-tenant per-endpoint in Redis (token bucket). Auth: API keys scoped to tenant + permission scopes. Monitoring: per-tenant metrics, usage-based billing.

### Q81: How do you ensure high availability and fault tolerance for an integration service?

**IDEAL ANSWER:**
Multiple AZs with load balancing. **Circuit breaker** pattern (stops hammering down platform, returns cached data). Retry with **exponential backoff + jitter**. Dead-letter queues. Graceful degradation. DB read replicas. Canary deployments. Alert on error rate anomalies. Regular chaos engineering.

**INTERVIEWER TIP:** Circuit breaker is THE key pattern for integration services.

### Q82: Design a system integrating 250+ security platforms.

**IDEAL ANSWER:**
- **Integration Layer**: Plugin/adapter pattern — each platform implements `connect()`, `fetchAlerts()`, `respond()`.
- **Message Bus**: Kafka for event streaming.
- **Normalization**: Common schema (STIX/TAXII format).
- **Orchestration Engine**: Workflow engine for automated responses.
- **Storage**: Time-series DB for events, PostgreSQL for metadata.
- **API Gateway**: Auth, rate limiting, routing.
- **Monitoring**: ELK/Datadog for observability.

### Q83: Design a multi-tenant SaaS platform.

**IDEAL ANSWER:**
DB strategies: (1) Separate DBs (strongest isolation). (2) Shared DB, separate schemas. (3) Shared tables with `tenant_id` (most efficient). Use Row-Level Security (RLS) in PostgreSQL. Global middleware injects `tenant_id` from auth token.

### Q84: Explain CAP theorem.

**IDEAL ANSWER:**
Distributed systems can only guarantee 2 of 3: **Consistency**, **Availability**, **Partition tolerance**. Since partitions are inevitable, choice is **CP** (strong consistency, may reject — MongoDB, HBase) vs **AP** (always available, eventually consistent — Cassandra, DynamoDB).

---

# SECTION 11 — Data Structures & Algorithms

### Q85: What is Big O notation?

**IDEAL ANSWER:**
Describes worst-case growth. O(1): constant (hash lookup). O(log n): halving (binary search). O(n): linear. O(n log n): efficient sorts. O(n²): nested loops.

### Q86: Implement debounce.
```js
function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
```

### Q87: Implement throttle.
```js
function throttle(fn, limit) {
  let lastCall = 0;
  return function(...args) {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}
```

### Q88: Two Sum — find indices adding up to target.
```js
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
} // O(n) time, O(n) space
```

### Q89: Flatten a deeply nested array.
```js
function flatten(arr) {
  return arr.reduce((acc, val) =>
    acc.concat(Array.isArray(val) ? flatten(val) : val), []);
}
// Built-in: arr.flat(Infinity)
```

### Q90: First non-repeating character.
```js
function firstNonRepeating(str) {
  const freq = {};
  for (const c of str) freq[c] = (freq[c] || 0) + 1;
  for (const c of str) if (freq[c] === 1) return c;
  return null;
}
```

### Q91: Reverse a string without built-in methods.
```js
function reverse(str) {
  let result = '';
  for (let i = str.length - 1; i >= 0; i--) result += str[i];
  return result;
}
```

### Q92: Detect cycle in a linked list.
> **Floyd's Tortoise and Hare**: slow moves 1 step, fast moves 2 steps. If they meet → cycle. O(n) time, O(1) space.

---

# SECTION 12 — Integrations, Testing & Rapid Fire

## 12A: Security Platform Integrations

### Q93: How would you approach integrating with a new security platform?

**IDEAL ANSWER:**
1) Read API docs completely (auth, rate limits, pagination, webhooks). 2) Get sandbox — explore with Postman. 3) Identify needed data objects. 4) Design schema mapping → unified EventSchema. 5) Build isolated platform adapter — never bleed specifics into shared code. 6) Handle quirks (QRadar epoch timestamps, Splunk different pagination). 7) Mock for unit tests. 8) Integration tests with sandbox. 9) Platform-specific monitoring.

**INTERVIEWER TIP:** Isolation is key: each adapter is its own module. Issues with one never affect others.

### Q94: How would you automate incident response using ServiceNow + CrowdStrike?

**IDEAL ANSWER:**
CrowdStrike detects threat → webhook → normalise → create ServiceNow incident with enriched context → **auto-trigger containment** for Critical, **require approval** for High → update ticket with status → notify SOC → auto-close when resolved. All actions logged. **Human-in-the-loop for destructive actions**.

### Q95: What challenges with normalising data from 250+ platforms?

**IDEAL ANSWER:**
1) Field name diversity (CrowdStrike 'severity_name', QRadar 'severity', Splunk 'alert_severity'). 2) Timestamp formats (ISO, epoch ms vs s, RFC 2822). 3) Severity scale mismatch (Critical/High/Medium vs 0-10). 4) Optional fields. 5) Volume differences (1M/day vs 100/day). Solution: unified EventSchema, per-platform transformers, schema validation at output.

## 12B: Testing

### Q96: What is the testing pyramid?

**IDEAL ANSWER:**
**Unit** (many, fast) → **Integration** (fewer, test interactions) → **E2E** (fewest, slow, full flows). Ratio: 70% / 20% / 10%.

### Q97: How do you test a React component?
```tsx
import { render, screen, fireEvent } from '@testing-library/react';
test('increments on click', () => {
  render(<Counter />);
  fireEvent.click(screen.getByRole('button', { name: /increment/i }));
  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});
```
Test **behavior**, not implementation. Query by role/text, not class/id.

### Q98: What are mocks, stubs, and spies?

**IDEAL ANSWER:**
**Mock**: fake implementation recording calls. **Stub**: returns predefined data. **Spy**: wraps real function, records without changing behavior. In Jest: `jest.fn()`, `jest.fn().mockReturnValue(42)`, `jest.spyOn(obj, 'method')`.

### Q99: Cypress vs Selenium?

**IDEAL ANSWER:**
**Cypress**: runs inside browser (same event loop) — faster, more reliable, auto-waits. **Selenium**: runs outside via WebDriver — multi-browser but flakier. Use **Playwright** as modern alternative with multi-browser support.

## 12C: Rapid Fire

| # | Question | Answer |
|---|----------|--------|
| 100 | Authentication vs Authorisation? | AuthN = WHO (login, JWT). AuthZ = WHAT (roles, permissions). 403 ≠ 401 |
| 101 | What is idempotency? | Same request = same result. GET/PUT/DELETE idempotent. POST is not |
| 102 | What is a closure? | Function + its lexical scope |
| 103 | What is hoisting? | Declarations moved to top of scope |
| 104 | Spread operator? | `...` copies/merges arrays/objects |
| 105 | Optional chaining? | `obj?.prop?.sub` — returns `undefined` if null |
| 106 | Nullish coalescing? | `??` — returns right side only if left is null/undefined |
| 107 | map vs filter vs reduce? | Transform, filter, accumulate |
| 108 | useLayoutEffect? | Like useEffect but fires synchronously after DOM mutations |
| 109 | Tree shaking? | Dead code elimination by bundlers |
| 110 | SSR vs CSR vs SSG? | Server-side / Client-side / Static Site Generation |
| 111 | Reverse proxy? | Server forwarding requests (Nginx, Caddy) |
| 112 | What is DNS? | Resolves domains to IPs |
| 113 | What is HTTPS/TLS? | Encrypted HTTP via TLS certificates |
| 114 | Load balancer? | Distributes traffic across servers |
| 115 | Memory leak? | Unreleased memory growing over time |
| 116 | Garbage collection? | Auto cleanup (mark-and-sweep in V8) |
| 117 | Race condition? | Multiple processes competing for same resource |
| 118 | CORS preflight? | Browser sends OPTIONS before cross-origin requests |
| 119 | Eventual consistency? | Data converges to consistent state over time |
| 120 | Microservices trade-offs? | Independent scaling vs distributed complexity |

---

## 🔥 Highest-Probability Questions for This Role

1. How would you normalise security events from 5 different platforms into a unified schema?
2. Design a webhook ingestion system handling 10,000 events/min
3. How do you make concurrent API calls to multiple platforms? (`asyncio.gather` / `Promise.all`)
4. Build a rate-limited Express or FastAPI endpoint (live coding)
5. Walk me through your CI/CD pipeline setup
6. How do you securely store and rotate API keys for integrations?
7. Build a React component with a live-updating filtered event list (live coding)
8. How would you handle a platform going down? Circuit breaker pattern
9. What questions do you ask before starting a new integration project?

---

## 💡 Interview Do's and Don'ts

### ✅ DO
- Think out loud — walk through reasoning step by step
- Ask clarifying questions before jumping to solutions
- Always mention trade-offs: *"I chose X over Y because..."*
- Use real examples even if the project was small
- Admit what you don't know — show how you'd find out
- Connect answers to the Metron JD: security, integrations, data pipelines
- Ask thoughtful questions: *"How do you handle rate limits across 250 platforms?"*

### ❌ DON'T
- Memorise verbatim — sounds robotic, falls apart on follow-ups
- Say "I don't know" without adding "but I would approach it by..."
- Skip edge cases, error handling, or security in design questions
- Use buzzwords without being able to explain them
- Over-engineer simple problems in live coding
- Stay silent — thinking out loud scores better than silent pondering

---

## 💰 Salary Insight (Pune/Bangalore 2024-25)

For 1-3 years Full Stack Developer: Market range approximately **₹8-18 LPA** depending on depth of TypeScript, Python, cloud, and integration experience. When asked: *"Based on my skills in TypeScript, Python, FastAPI, and cloud deployments, and the complexity of this role, I am targeting ₹X-Y LPA. I am open to discussing the full package."* Always give a range, not a single number. Anchor slightly above your target.

---

*Good luck with your interview at Metron Security! 🚀*
