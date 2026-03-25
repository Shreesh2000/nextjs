# 🎯 Front End Developer — Complete Interview Preparation
### Role: Next.js / React / TypeScript Frontend Developer (2-4 Years)
### 10 Sections | 150+ Questions | Detailed Answers | Code Examples | Follow-ups

---

# Table of Contents
1. [JavaScript Core & ES6+](#section-1)
2. [TypeScript Deep Dive](#section-2)
3. [React.js Fundamentals](#section-3)
4. [React Hooks Mastery](#section-4)
5. [State Management (Redux & Context API)](#section-5)
6. [Next.js Deep Dive](#section-6)
7. [Testing (Jest & React Testing Library)](#section-7)
8. [Performance Optimization](#section-8)
9. [AWS Serverless Basics](#section-9)
10. [Behavioral & Situational](#section-10)

---

# SECTION 1 — JavaScript Core & ES6+

### Q1: What are the differences between var, let, and const?

**Answer:**
| Feature | `var` | `let` | `const` |
|---------|-------|-------|---------|
| Scope | Function | Block | Block |
| Hoisting | Yes (undefined) | Yes (TDZ) | Yes (TDZ) |
| Re-declare | ✅ | ❌ | ❌ |
| Re-assign | ✅ | ✅ | ❌ |

```js
// Classic closure bug with var
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100); // 3, 3, 3
}
// Fixed with let
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100); // 0, 1, 2
}
```
`const` binding is immutable, but object contents **can** be mutated: `const obj = {}; obj.x = 1; // OK`

### Q2: Explain the Event Loop. What is the output of this code?

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
queueMicrotask(() => console.log('D'));
console.log('E');
```

**Answer:** Output: `A, E, C, D, B`

JS is single-threaded. Execution order:
1. **Call stack** (synchronous): `A`, `E`
2. **Microtask queue** (Promises, queueMicrotask): `C`, `D` — drains completely before macrotasks
3. **Macrotask queue** (setTimeout): `B`

### Q3: Explain closures with a real-world use case.

**Answer:**
A closure is a function that remembers variables from its outer lexical scope even after the outer function returns.
```js
function createAuthChecker(allowedRoles) {
  return function(userRole) {
    return allowedRoles.includes(userRole); // remembers allowedRoles
  };
}
const canAccess = createAuthChecker(['admin', 'editor']);
canAccess('admin');  // true
canAccess('viewer'); // false
```
**Real-world uses:** Data privacy (module pattern), React hooks (useState/useEffect closures internally), debounce/throttle, event handlers, memoization, partial application.

**Follow-up:** Can closures cause memory leaks?
> Yes — if a closure holds a reference to a large object that's no longer needed, GC can't collect it. Fix: null out references when done, use `WeakRef`/`WeakMap`.

### Q4: What is prototypal inheritance?

**Answer:**
Every JS object has an internal `[[Prototype]]` link. Property lookups walk up this prototype chain. ES6 `class` is syntactic sugar over prototypes.
```js
const animal = { speak() { return `${this.name} makes a sound`; } };
const dog = Object.create(animal);
dog.name = 'Rex';
dog.speak(); // "Rex makes a sound" — found on prototype
```

### Q5: Explain Promises and async/await.

**Answer:**
Promises represent eventual completion/failure of async operations with states: `pending → fulfilled | rejected`.
```js
// Promise chaining
fetchUser(id)
  .then(user => fetchPosts(user.id))
  .then(posts => renderPosts(posts))
  .catch(err => showError(err));

// async/await (same thing, cleaner)
async function loadUserPosts(id) {
  try {
    const user = await fetchUser(id);
    const posts = await fetchPosts(user.id);
    renderPosts(posts);
  } catch (err) {
    showError(err);
  }
}
```

**Key methods:**
- `Promise.all([p1, p2])` — fails fast if ANY rejects
- `Promise.allSettled([p1, p2])` — waits for all, never short-circuits
- `Promise.race([p1, p2])` — first to settle wins
- `Promise.any([p1, p2])` — first to **fulfill** wins

### Q6: What is `this` in JavaScript?

**Answer:**
`this` depends on **how** a function is called:
| Call type | `this` value |
|-----------|-------------|
| Global | `window` / `globalThis` |
| Method call `obj.fn()` | `obj` |
| `new Fn()` | New instance |
| `call/apply/bind` | Explicit value |
| Arrow function | Inherited from outer scope |

Arrow functions **don't** have their own `this` — critical in React:
```jsx
// ❌ Regular function loses this
<button onClick={function() { this.handleClick(); }}>
// ✅ Arrow function inherits this
<button onClick={() => this.handleClick()}>
```

### Q7: Explain destructuring, spread, rest, and optional chaining.

**Answer:**
```js
// Destructuring
const { name, age = 25, address: { city } } = user;
const [first, , third, ...rest] = [1, 2, 3, 4, 5];

// Spread (copies/merges)
const merged = { ...defaults, ...userSettings };
const newArr = [...oldArr, newItem];

// Rest (collects remaining)
function sum(...nums) { return nums.reduce((a, b) => a + b, 0); }

// Optional chaining + nullish coalescing
const city = user?.address?.city ?? 'Unknown';
```

### Q8: What are Map, Set, WeakMap, and WeakSet?

**Answer:**
| Type | Keys | Iteration | GC behavior |
|------|------|-----------|-------------|
| `Map` | Any type | Yes | Strong refs |
| `Set` | Values only | Yes | Strong refs |
| `WeakMap` | Objects only | No | Weak refs (GC-friendly) |
| `WeakSet` | Objects only | No | Weak refs |

**Use cases:** `Map` for key-value stores with non-string keys. `Set` for unique values. `WeakMap` for private data on objects, caching without memory leaks (e.g., storing metadata about DOM nodes).

### Q9: What is event delegation?

**Answer:**
Instead of adding listeners to every child, add ONE to the parent and use `event.target` to identify the source. Leverages event bubbling.
```js
document.getElementById('list').addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    handleItemClick(e.target.dataset.id);
  }
});
```
**Benefits:** Memory efficient, works with dynamically added elements, fewer event listeners.

### Q10: Implement debounce and throttle.

**Answer:**
```js
// Debounce: fires AFTER delay of inactivity (search input)
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// Throttle: fires AT MOST once per interval (scroll, resize)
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
```

### Q11: What are generators?
```js
function* idGenerator() {
  let id = 1;
  while (true) yield id++;
}
const gen = idGenerator();
gen.next().value; // 1
gen.next().value; // 2
```
Use cases: lazy evaluation, infinite sequences, custom iterators, paginated API fetching.

### Q12: Explain the Proxy API.
```js
const validator = new Proxy({}, {
  set(target, prop, value) {
    if (prop === 'age' && typeof value !== 'number')
      throw TypeError('Age must be a number');
    target[prop] = value;
    return true;
  }
});
validator.age = 25;    // OK
validator.age = 'old'; // TypeError
```
Used internally by Vue 3's reactivity system.

---

# SECTION 2 — TypeScript Deep Dive

### Q13: Why TypeScript? What problems does it solve?

**Answer:**
TypeScript adds **static type checking** at compile time, catching errors before runtime. Benefits: better IDE autocompletion, self-documenting code, safer refactoring, fewer runtime bugs. It compiles to JavaScript — zero runtime overhead.

### Q14: Explain `interface` vs `type`. When to use each?

**Answer:**
```ts
// Interface — declaration merging, extends, OOP
interface User {
  name: string;
  email: string;
}
interface User { age: number; } // merges! User has all 3 fields

// Type — unions, intersections, computed types
type Status = 'active' | 'inactive' | 'pending'; // union (interface can't)
type UserWithRole = User & { role: string };       // intersection
type Nullable<T> = T | null;                       // generic alias
```
**Rule:** `interface` for public object shapes / extensible APIs. `type` for unions, computed types, utility compositions.

### Q15: Explain generics with real-world React examples.

**Answer:**
```ts
// Generic API response wrapper
interface ApiResponse<T> {
  data: T;
  status: number;
  error?: string;
}

// Generic hook
function useLocalStorage<T>(key: string, initial: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initial;
  });
  const setAndStore = (v: T) => {
    setValue(v);
    localStorage.setItem(key, JSON.stringify(v));
  };
  return [value, setAndStore];
}

// Usage — TypeScript infers types
const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');
```

### Q16: What are `any`, `unknown`, and `never`?

**Answer:**
- **`any`**: disables all type checking — avoid it. Use only as escape hatch during migration.
- **`unknown`**: type-safe any — you MUST narrow the type before using.
- **`never`**: represents values that never occur — exhaustive checks, functions that always throw.
```ts
function handleValue(val: unknown) {
  // val.toUpperCase(); ❌ Error — must narrow first
  if (typeof val === 'string') {
    val.toUpperCase(); // ✅ TypeScript knows it's string
  }
}

function assertNever(x: never): never {
  throw new Error(`Unexpected: ${x}`);
}
```

### Q17: Explain utility types.

**Answer:**
```ts
interface User { name: string; email: string; password: string; age: number; }

Partial<User>         // all optional: { name?: string; ... }
Required<User>        // all required
Pick<User, 'name' | 'email'>  // only name & email
Omit<User, 'password'>        // everything except password
Readonly<User>        // all read-only (immutable)
Record<string, number>        // { [key: string]: number }
ReturnType<typeof fn>          // infer function return type
Parameters<typeof fn>          // infer function parameter types
```

### Q18: What are discriminated unions?

**Answer:**
```ts
type ApiState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };

function renderState(state: ApiState<User[]>) {
  switch (state.status) {
    case 'loading': return <Spinner />;
    case 'success': return <UserList users={state.data} />; // TS knows data exists
    case 'error':   return <Error message={state.error} />;  // TS knows error exists
  }
}
```
**Extremely useful** for: API loading states, Redux action types, form step wizards, multi-step workflows.

### Q19: What are conditional types and `infer`?

**Answer:**
```ts
// Extract return type of a function
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

// Unwrap Promise
type Unwrap<T> = T extends Promise<infer U> ? U : T;
type Result = Unwrap<Promise<string>>; // string

// Extract array element type
type ElementOf<T> = T extends (infer E)[] ? E : never;
type Item = ElementOf<string[]>; // string
```

### Q20: Explain `as const`, template literal types, and mapped types.

**Answer:**
```ts
// as const — narrows to literal types
const ROUTES = { HOME: '/', ABOUT: '/about', CONTACT: '/contact' } as const;
type Route = typeof ROUTES[keyof typeof ROUTES]; // '/' | '/about' | '/contact'

// Template literal types
type EventName = `on${Capitalize<'click' | 'focus' | 'blur'>}`;
// 'onClick' | 'onFocus' | 'onBlur'

// Mapped types
type Optional<T> = { [K in keyof T]?: T[K] };
type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };
```

---

# SECTION 3 — React.js Fundamentals

### Q21: What is the Virtual DOM? How does reconciliation work?

**Answer:**
The VDOM is an in-memory JS representation of the real DOM. When state changes:
1. React creates a **new** VDOM tree
2. **Diffs** (reconciles) it against the previous tree using O(n) heuristics
3. Applies only the **minimal** changes to the real DOM

**Key heuristics:**
- Different element type → unmount entire subtree + remount
- Same element type → update only changed props
- Lists → use `key` prop to identify stable elements

**Why keys matter:**
```jsx
// ❌ Index as key — reorders break state
items.map((item, i) => <Item key={i} />)
// ✅ Unique stable ID
items.map(item => <Item key={item.id} />)
```

### Q22: What is JSX? How does it work under the hood?

**Answer:**
JSX compiles to `React.createElement()` (or the new JSX transform in React 17+):
```jsx
// JSX
<Button color="primary" onClick={handleClick}>Save</Button>

// Compiles to (classic)
React.createElement(Button, { color: "primary", onClick: handleClick }, "Save")

// React 17+ automatic JSX transform — no import React needed
import { jsx as _jsx } from 'react/jsx-runtime';
_jsx(Button, { color: "primary", onClick: handleClick, children: "Save" })
```

### Q23: Controlled vs Uncontrolled components.

**Answer:**
| Feature | Controlled | Uncontrolled |
|---------|-----------|-------------|
| Data source | React state | DOM |
| Access | `value` + `onChange` | `ref.current.value` |
| Validation | Real-time | On submit |
| Re-renders | On every keystroke | Only on submit |
| Best for | Most forms, dynamic validation | Simple forms, file inputs |

```jsx
// Controlled
const [email, setEmail] = useState('');
<input value={email} onChange={e => setEmail(e.target.value)} />

// Uncontrolled
const inputRef = useRef<HTMLInputElement>(null);
<input ref={inputRef} defaultValue="" />
const value = inputRef.current?.value; // read on submit
```

### Q24: What are Smart (Container) vs Dumb (Presentational) components?

**Answer:**
| Smart (Container) | Dumb (Presentational) |
|-------------------|----------------------|
| Manages state & logic | Receives props, renders UI |
| Calls APIs, dispatches actions | No side effects |
| Connected to Redux/Context | Easily testable & reusable |
| Fewer, near top of tree | Many, throughout the tree |

```tsx
// Smart — handles data fetching
function UserListContainer() {
  const { data, isLoading } = useGetUsersQuery();
  if (isLoading) return <Spinner />;
  return <UserList users={data} />;
}

// Dumb — pure UI, easy to test
function UserList({ users }: { users: User[] }) {
  return (
    <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>
  );
}
```

### Q25: Explain React's component composition patterns.

**Answer:**
```tsx
// 1. Children prop
function Card({ children }: { children: React.ReactNode }) {
  return <div className="card">{children}</div>;
}

// 2. Render props
function DataFetcher({ url, render }: { url: string; render: (data: any) => JSX.Element }) {
  const data = useFetch(url);
  return render(data);
}
<DataFetcher url="/api/users" render={(data) => <UserList users={data} />} />

// 3. Higher-Order Components (HOC)
function withAuth(Component: React.FC) {
  return function AuthenticatedComponent(props: any) {
    const { user } = useAuth();
    if (!user) return <Redirect to="/login" />;
    return <Component {...props} user={user} />;
  };
}

// 4. Custom hooks (preferred modern pattern)
function useAuth() {
  const [user, setUser] = useState(null);
  // ... auth logic
  return { user, login, logout };
}
```

### Q26: What are Error Boundaries?

**Answer:**
Class components that catch JS errors in their child component tree, log them, and show a fallback UI instead of crashing the entire app.
```tsx
class ErrorBoundary extends React.Component<Props, State> {
  state = { hasError: false };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    logErrorToService(error, info);
  }

  render() {
    if (this.state.hasError) return <ErrorFallback />;
    return this.props.children;
  }
}

// Usage
<ErrorBoundary>
  <Dashboard />
</ErrorBoundary>
```
No hook equivalent — use `react-error-boundary` library for a cleaner API.

### Q27: What is React.Fragment and when do you use it?

**Answer:**
Fragments group children without adding extra DOM nodes:
```jsx
// Long form
<React.Fragment>
  <Header />
  <Main />
</React.Fragment>

// Short syntax
<>
  <Header />
  <Main />
</>

// With key (can't use short syntax)
{items.map(item => (
  <React.Fragment key={item.id}>
    <dt>{item.term}</dt>
    <dd>{item.definition}</dd>
  </React.Fragment>
))}
```

### Q28: What are Portals?

**Answer:**
Render children into a different DOM node, outside the parent hierarchy. Used for: modals, tooltips, toasts that need to escape overflow/z-index contexts.
```jsx
function Modal({ children }: { children: React.ReactNode }) {
  return ReactDOM.createPortal(children, document.getElementById('modal-root')!);
}
```

---

# SECTION 4 — React Hooks Mastery

### Q29: Explain useState with all its patterns.

**Answer:**
```tsx
// Basic
const [count, setCount] = useState(0);

// Functional update (when new state depends on old)
setCount(prev => prev + 1); // ✅ Always use for derived state

// Lazy initialization (expensive initial value)
const [data, setData] = useState(() => expensiveComputation());

// Object state (must spread to avoid losing other fields)
const [form, setForm] = useState({ name: '', email: '' });
setForm(prev => ({ ...prev, name: 'John' })); // ✅
setForm({ name: 'John' }); // ❌ loses email field!
```

### Q30: Explain useEffect — dependency array, cleanup, common mistakes.

**Answer:**
```tsx
// Runs EVERY render (rarely what you want)
useEffect(() => { ... });

// Runs ONCE on mount (like componentDidMount)
useEffect(() => { ... }, []);

// Runs when deps change
useEffect(() => { ... }, [userId, period]);

// Cleanup (like componentWillUnmount)
useEffect(() => {
  const subscription = api.subscribe(userId);
  return () => subscription.unsubscribe(); // cleanup
}, [userId]);

// ❌ Common mistake: object/array in deps
useEffect(() => { ... }, [{ name: 'John' }]); // new ref every render = infinite loop!
// ✅ Fix: use primitive deps or useMemo
useEffect(() => { ... }, [name]); // primitive
```

**Critical rules:**
- Never lie about dependencies (ESLint `exhaustive-deps` rule)
- Don't recreate objects/arrays inline in deps
- Cleanup is called BEFORE the next effect runs AND on unmount

### Q31: useMemo vs useCallback — when to use each?

**Answer:**
```tsx
// useMemo: memoize a computed VALUE
const sortedItems = useMemo(
  () => items.sort((a, b) => a.name.localeCompare(b.name)),
  [items]
);

// useCallback: memoize a FUNCTION REFERENCE
const handleDelete = useCallback(
  (id: string) => dispatch(deleteItem(id)),
  [dispatch]
);
```

**When to use:**
- `useMemo`: expensive calculations, derived data, object/array props to memoized children
- `useCallback`: passing callbacks to `React.memo` wrapped children, stable function refs for deps

**When NOT to use:**
- Simple computations (comparison overhead > computation cost)
- Functions not passed to children or not used as deps
- Premature optimization without measured performance issues

### Q32: Explain useRef — beyond DOM access.

**Answer:**
```tsx
// 1. DOM access
const inputRef = useRef<HTMLInputElement>(null);
inputRef.current?.focus();

// 2. Store mutable value that persists between renders (no re-render on change)
const renderCount = useRef(0);
useEffect(() => { renderCount.current += 1; });

// 3. Store previous value
function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T>();
  useEffect(() => { ref.current = value; });
  return ref.current;
}

// 4. Store timer/interval IDs
const timerRef = useRef<NodeJS.Timeout>();
useEffect(() => {
  timerRef.current = setInterval(poll, 5000);
  return () => clearInterval(timerRef.current);
}, []);

// 5. Track component mount status (avoid setState on unmounted)
const isMounted = useRef(true);
useEffect(() => { return () => { isMounted.current = false; }; }, []);
```

### Q33: What is useReducer? When is it better than useState?

**Answer:**
```tsx
type State = { count: number; step: number; };
type Action = { type: 'INCREMENT' } | { type: 'DECREMENT' } | { type: 'SET_STEP'; payload: number };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'INCREMENT': return { ...state, count: state.count + state.step };
    case 'DECREMENT': return { ...state, count: state.count - state.step };
    case 'SET_STEP':  return { ...state, step: action.payload };
    default: return state;
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0, step: 1 });
dispatch({ type: 'INCREMENT' });
```

**Use over useState when:**
- Next state depends on previous state
- Complex state with multiple sub-values
- Related state transitions (form wizard, multi-step flows)
- You want to pass `dispatch` (stable reference) instead of multiple callbacks

### Q34: Explain useLayoutEffect vs useEffect.

**Answer:**
| | `useEffect` | `useLayoutEffect` |
|---|---|---|
| When | After paint (async) | After DOM mutation, **before paint** (sync) |
| Use for | Data fetching, subscriptions | DOM measurements, layout adjustments |
| Blocking? | No | Yes — blocks painting |

```tsx
// useLayoutEffect: prevent visual flicker
function Tooltip({ targetRef }) {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  useLayoutEffect(() => {
    const rect = targetRef.current.getBoundingClientRect();
    setPosition({ top: rect.bottom, left: rect.left });
  }, [targetRef]);
  return <div style={{ position: 'absolute', ...position }}>Tooltip</div>;
}
```

### Q35: How do you create custom hooks? Give 3 examples.

**Answer:**
```tsx
// 1. useDebounce
function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

// 2. useMediaQuery
function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [query]);
  return matches;
}

// 3. useOnClickOutside
function useOnClickOutside(ref: RefObject<HTMLElement>, handler: () => void) {
  useEffect(() => {
    const listener = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) handler();
    };
    document.addEventListener('mousedown', listener);
    return () => document.removeEventListener('mousedown', listener);
  }, [ref, handler]);
}
```

**Rules of Hooks:**
1. Only call at the **top level** — never inside loops, conditions, or nested functions
2. Only call from **React function components** or **custom hooks**

---

# SECTION 5 — State Management (Redux & Context API)

### Q36: Explain the Context API. When to use it?

**Answer:**
```tsx
// 1. Create context
interface ThemeContextType { theme: 'light' | 'dark'; toggle: () => void; }
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 2. Provider
function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const toggle = useCallback(() => setTheme(t => t === 'light' ? 'dark' : 'light'), []);
  const value = useMemo(() => ({ theme, toggle }), [theme, toggle]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// 3. Custom hook (type-safe consumer)
function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
```

**Good for:** Theme, auth, locale, feature flags — low-frequency updates.
**Bad for:** Frequently changing state — ALL consumers re-render on any change.

### Q37: What is the Context API performance problem? How to solve it?

**Answer:**
When context value changes, **every** consumer re-renders, even if they only use a slice of the value.

**Solutions:**
1. **Split contexts** by concern (AuthContext, ThemeContext, FiltersContext)
2. **Memoize value** with `useMemo` (prevents re-renders from parent)
3. **Separate state from dispatch** (dispatch never changes → consumers using only dispatch don't re-render)
4. Use `use-context-selector` library for fine-grained subscriptions
5. For high-frequency updates, use Redux or Zustand instead

```tsx
// Pattern: Separate state and dispatch contexts
const StateContext = createContext<State>(initialState);
const DispatchContext = createContext<Dispatch<Action>>(() => {});

// Components needing only dispatch won't re-render on state changes
const dispatch = useContext(DispatchContext); // stable reference
```

### Q38: Explain Redux Toolkit. Slices, createAsyncThunk, configureStore.

**Answer:**
```tsx
// 1. Create a slice
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TodoState { items: Todo[]; loading: boolean; }

const todoSlice = createSlice({
  name: 'todos',
  initialState: { items: [], loading: false } as TodoState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      state.items.push({ id: Date.now(), text: action.payload, done: false });
      // ✅ Immer allows "mutation" — produces immutable state under the hood
    },
    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) todo.done = !todo.done;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => { state.loading = true; })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      });
  },
});

// 2. Async thunk
const fetchTodos = createAsyncThunk('todos/fetch', async () => {
  const res = await fetch('/api/todos');
  return res.json();
});

// 3. Configure store
const store = configureStore({
  reducer: { todos: todoSlice.reducer, users: userSlice.reducer },
});

// 4. Type-safe hooks
type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;
const useAppSelector = useSelector.withTypes<RootState>();
const useAppDispatch = useDispatch.withTypes<AppDispatch>();
```

### Q39: Redux data flow explained.

**Answer:**
1. **Component** dispatches an **action**: `dispatch(addTodo('Buy milk'))`
2. **Store** passes action to the **reducer**
3. **Reducer** creates new state based on action type
4. **Store** updates, notifies **subscribers** (connected components)
5. **Components** re-render with new state via `useSelector`

**Key principles:** Single source of truth → state is read-only → changes via pure reducer functions.

### Q40: Redux vs Context API — when to choose each?

**Answer:**
| | Context API | Redux Toolkit |
|---|---|---|
| Complexity | Simple | Moderate |
| DevTools | ❌ | ✅ Time-travel debugging |
| Performance | Re-renders all consumers | Fine-grained selectors |
| Server state | Manual | RTK Query built-in |
| Middleware | ❌ | ✅ (thunks, sagas, etc.) |
| Best for | Theme, auth, locale | Complex app state, server data |

### Q41: What are Redux selectors? Why use `createSelector`?

**Answer:**
```tsx
import { createSelector } from '@reduxjs/toolkit';

// Basic selector
const selectTodos = (state: RootState) => state.todos.items;

// Memoized selector — only recalculates when input changes
const selectCompletedTodos = createSelector(
  [selectTodos],
  (todos) => todos.filter(t => t.done) // expensive filter runs only when todos changes
);

// Usage
const completed = useAppSelector(selectCompletedTodos);
```
`createSelector` prevents unnecessary re-renders and recalculations.

---

# SECTION 6 — Next.js Deep Dive

### Q42: What is Next.js? Why use it over plain React?

**Answer:**
Next.js is a React framework providing: **SSR**, **SSG**, **ISR**, file-based routing, API routes, image optimization, middleware, and built-in performance optimizations.

| Feature | Plain React (CRA/Vite) | Next.js |
|---------|----------------------|---------|
| Rendering | Client-side only | SSR + SSG + CSR + ISR |
| SEO | Poor (empty HTML) | Excellent (pre-rendered) |
| Routing | react-router (manual) | File-based (automatic) |
| API routes | Separate backend needed | Built-in `/api/*` |
| Code splitting | Manual | Automatic per page |
| Image optimization | Manual | Built-in `next/image` |

### Q43: Explain all rendering strategies in Next.js.

**Answer:**

**1. SSR — Server-Side Rendering** (per request)
```tsx
// App Router
async function UserPage({ params }: { params: { id: string } }) {
  const user = await fetch(`/api/users/${params.id}`, { cache: 'no-store' });
  return <Profile user={user} />;
}

// Pages Router
export async function getServerSideProps(context) {
  const user = await fetchUser(context.params.id);
  return { props: { user } };
}
```
**Use when:** Data changes frequently, personalized content, needs request-time info (cookies, headers).

**2. SSG — Static Site Generation** (at build time)
```tsx
// Pages Router
export async function getStaticProps() {
  const posts = await fetchPosts();
  return { props: { posts } };
}
export async function getStaticPaths() {
  const posts = await fetchPosts();
  return {
    paths: posts.map(p => ({ params: { id: p.id } })),
    fallback: 'blocking',
  };
}
```
**Use when:** Content rarely changes, marketing pages, blog posts.

**3. ISR — Incremental Static Regeneration**
```tsx
export async function getStaticProps() {
  return { props: { data }, revalidate: 60 }; // regenerate every 60 seconds
}
```
**Use when:** Want SSG performance but content updates periodically.

**4. CSR — Client-Side Rendering**
```tsx
'use client'; // App Router
function Dashboard() {
  const { data } = useSWR('/api/stats', fetcher);
  return <Chart data={data} />;
}
```
**Use when:** Private dashboards, highly interactive UIs, SEO not needed.

### Q44: Explain the App Router vs Pages Router.

**Answer:**
| Feature | Pages Router | App Router (Next.js 13+) |
|---------|-------------|--------------------------|
| Directory | `pages/` | `app/` |
| Components | All client by default | Server Components by default |
| Data fetching | `getServerSideProps` / `getStaticProps` | `async` component + `fetch()` |
| Layouts | Manual `_app.tsx` | Nested `layout.tsx` (preserved on navigation) |
| Loading states | Manual | `loading.tsx` (automatic Suspense) |
| Error handling | `_error.tsx` | `error.tsx` per route segment |
| Streaming | ❌ | ✅ React Suspense streaming |

### Q45: What are Server Components vs Client Components?

**Answer:**
| | Server Components | Client Components |
|---|---|---|
| Render | Server only | Server + Client (hydration) |
| Bundle size | Zero JS sent to client | Included in bundle |
| Access to | DB, filesystem, secrets | Browser APIs, state, hooks |
| Interactivity | ❌ No state/effects/events | ✅ Full interactivity |
| Directive | Default (no directive) | `'use client'` at top |

```tsx
// Server Component (default) — fetches data on server, zero client JS
async function ProductList() {
  const products = await db.products.findMany(); // Direct DB access!
  return <ul>{products.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}

// Client Component — interactive
'use client';
function AddToCart({ productId }: { productId: string }) {
  const [added, setAdded] = useState(false);
  return <button onClick={() => { addToCart(productId); setAdded(true); }}>
    {added ? '✓ Added' : 'Add to Cart'}
  </button>;
}
```

**Pattern:** Use Server Components for data fetching + static UI, Client Components for interactivity. Keep Client Components as **small and leaf-level** as possible.

### Q46: Explain Next.js routing — dynamic routes, route groups, parallel routes.

**Answer:**
```
app/
├── page.tsx              → /
├── about/page.tsx        → /about
├── blog/
│   ├── page.tsx          → /blog
│   └── [slug]/page.tsx   → /blog/my-post (dynamic)
├── shop/
│   └── [...slug]/page.tsx → /shop/a/b/c (catch-all)
├── (marketing)/          → route group (no URL segment, shared layout)
│   ├── layout.tsx
│   └── pricing/page.tsx  → /pricing
├── @modal/               → parallel route (named slot)
│   └── login/page.tsx
└── api/
    └── users/route.ts    → /api/users (API route)
```

### Q47: What is Next.js Middleware?

**Answer:**
Runs **before** every request, at the Edge. Use for: auth guards, redirects, A/B testing, geolocation, header manipulation.
```ts
// middleware.ts (root of project)
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token');
  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/settings/:path*'],
};
```

### Q48: Explain `next/image` optimization.

**Answer:**
```tsx
import Image from 'next/image';

<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority          // preload above-the-fold images
  placeholder="blur" // show blurred preview while loading
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```
Benefits: automatic WebP/AVIF conversion, responsive sizes, lazy loading by default, prevents CLS (Cumulative Layout Shift), serves from CDN.

### Q49: What are Next.js API Routes (Route Handlers)?

**Answer:**
```ts
// app/api/users/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const users = await db.users.findMany();
  return NextResponse.json(users);
}

export async function POST(request: Request) {
  const body = await request.json();
  const user = await db.users.create({ data: body });
  return NextResponse.json(user, { status: 201 });
}
```
**Use for:** Backend functionality without separate server. Serverless functions in production (Vercel, AWS Lambda).

### Q50: How do you handle data fetching and caching in Next.js App Router?

**Answer:**
```tsx
// Cached (SSG-like) — default behavior
const data = await fetch('https://api.example.com/data');

// Revalidate every 60s (ISR-like)
const data = await fetch('https://api.example.com/data', { next: { revalidate: 60 } });

// No cache (SSR-like)
const data = await fetch('https://api.example.com/data', { cache: 'no-store' });

// On-demand revalidation (via API route)
import { revalidateTag, revalidatePath } from 'next/cache';
revalidateTag('products');  // revalidate all fetches tagged 'products'
revalidatePath('/products'); // revalidate a specific path
```

### Q51: What are loading.tsx, error.tsx, and not-found.tsx?

**Answer:**
```
app/
├── loading.tsx    → automatic Suspense boundary (shown while page loads)
├── error.tsx      → error boundary for the route segment ('use client' required)
├── not-found.tsx  → shown when notFound() is called or route doesn't exist
└── layout.tsx     → shared layout (preserved across navigations — no re-mount!)
```

```tsx
// error.tsx — MUST be client component
'use client';
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```

---

# SECTION 7 — Testing (Jest & React Testing Library)

### Q52: What is the testing pyramid?

**Answer:**
```
     /  E2E  \        (fewest — Cypress/Playwright)
    /----------\
   / Integration \    (some — component + API tests)
  /----------------\
 /    Unit Tests    \  (most — Jest + RTL)
/--------------------\
```
Ratio: **70% unit, 20% integration, 10% E2E.**

### Q53: Explain Jest fundamentals — describe, it, expect, matchers.

**Answer:**
```ts
describe('calculateTotal', () => {
  it('sums items correctly', () => {
    expect(calculateTotal([{ price: 10 }, { price: 20 }])).toBe(30);
  });

  it('returns 0 for empty array', () => {
    expect(calculateTotal([])).toBe(0);
  });

  it('handles discount', () => {
    expect(calculateTotal([{ price: 100 }], 0.1)).toBeCloseTo(90);
  });
});

// Common matchers
expect(value).toBe(exact);
expect(value).toEqual(deepEqual);
expect(array).toContain(item);
expect(obj).toHaveProperty('key', 'value');
expect(fn).toThrow();
expect(fn).toHaveBeenCalledWith(arg);
expect(fn).toHaveBeenCalledTimes(2);
```

### Q54: Explain mocks, spies, and stubs in Jest.

**Answer:**
```ts
// Mock function
const mockFn = jest.fn();
mockFn('hello');
expect(mockFn).toHaveBeenCalledWith('hello');

// Mock with return value (stub)
const fetchUser = jest.fn().mockResolvedValue({ name: 'John' });

// Spy — watch real function without replacing
const spy = jest.spyOn(console, 'log');
doSomething();
expect(spy).toHaveBeenCalled();
spy.mockRestore();

// Mock module
jest.mock('../api/userService', () => ({
  fetchUsers: jest.fn().mockResolvedValue([{ id: 1, name: 'John' }]),
}));

// Mock timer
jest.useFakeTimers();
setTimeout(callback, 1000);
jest.advanceTimersByTime(1000);
expect(callback).toHaveBeenCalled();
```

### Q55: How do you test React components with React Testing Library?

**Answer:**
```tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// Basic render + query
test('renders greeting', () => {
  render(<Greeting name="John" />);
  expect(screen.getByText('Hello, John!')).toBeInTheDocument();
});

// User interaction
test('submits form', async () => {
  const onSubmit = jest.fn();
  render(<LoginForm onSubmit={onSubmit} />);

  await userEvent.type(screen.getByLabelText('Email'), 'john@test.com');
  await userEvent.type(screen.getByLabelText('Password'), 'secret123');
  await userEvent.click(screen.getByRole('button', { name: /sign in/i }));

  expect(onSubmit).toHaveBeenCalledWith({
    email: 'john@test.com',
    password: 'secret123',
  });
});

// Async testing (API calls)
test('loads user data', async () => {
  render(<UserProfile userId="1" />);

  expect(screen.getByText('Loading...')).toBeInTheDocument();
  await waitFor(() => {
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });
});
```

### Q56: What queries should you use and in what order?

**Answer:**
Priority order (accessibility first):
1. **`getByRole`** — `getByRole('button', { name: /submit/i })` — most preferred
2. **`getByLabelText`** — form inputs
3. **`getByPlaceholderText`** — fallback for inputs
4. **`getByText`** — text content
5. **`getByDisplayValue`** — current input value
6. **`getByAltText`** — images
7. **`getByTitle`** — title attribute
8. **`getByTestId`** — last resort, data-testid attribute

**Variants:**
- `getBy` — throws if not found (sync, single)
- `queryBy` — returns null if not found (assert absence)
- `findBy` — async, waits for element to appear
- `getAllBy/queryAllBy/findAllBy` — multiple elements

### Q57: How do you test components that use Context or Redux?

**Answer:**
```tsx
// Custom render with providers
function renderWithProviders(ui: React.ReactElement, options?: any) {
  const store = configureStore({ reducer: rootReducer, preloadedState: options?.preloadedState });
  return render(
    <Provider store={store}>
      <ThemeProvider>{ui}</ThemeProvider>
    </Provider>
  );
}

// Usage
test('shows user name from store', () => {
  renderWithProviders(<UserProfile />, {
    preloadedState: { user: { name: 'John', loggedIn: true } },
  });
  expect(screen.getByText('John')).toBeInTheDocument();
});
```

### Q58: How do you test async operations and API calls?

**Answer:**
```tsx
// Mock the API module
jest.mock('../services/api');
import { fetchUsers } from '../services/api';
const mockFetchUsers = fetchUsers as jest.MockedFunction<typeof fetchUsers>;

test('displays users after loading', async () => {
  mockFetchUsers.mockResolvedValue([{ id: 1, name: 'John' }]);

  render(<UserList />);
  expect(screen.getByText('Loading...')).toBeInTheDocument();

  await waitFor(() => {
    expect(screen.getByText('John')).toBeInTheDocument();
  });
  expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
});

// Test error state
test('shows error on API failure', async () => {
  mockFetchUsers.mockRejectedValue(new Error('Network error'));

  render(<UserList />);
  await waitFor(() => {
    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
  });
});
```

### Q59: What makes good vs bad tests?

**Answer:**

**✅ Good tests:**
- Test behavior, not implementation details
- Resemble how users interact (click buttons, type text)
- Use accessible queries (getByRole, getByLabelText)
- Test edge cases and error states
- Survive refactoring

**❌ Bad tests:**
- Test internal state or methods
- Query by class names or internal IDs
- Test that specific hooks were called
- Snapshot-heavy without behavior checks
- Tightly coupled to component structure

---

# SECTION 8 — Performance Optimization

### Q60: How do you optimize a slow React app?

**Answer:**
1. **Profile first** — React DevTools Profiler to find bottleneck
2. **React.memo** — prevent re-renders for pure components
3. **useMemo/useCallback** — memoize expensive computations and callbacks
4. **Code splitting** — `React.lazy` + `Suspense` for route-level splitting
5. **Virtualization** — `react-window`/`react-virtuoso` for long lists
6. **Debounce** rapid updates (search inputs, filter changes)
7. **Avoid** creating new objects/arrays/functions in JSX props
8. **Keys** — stable unique IDs, never array indexes
9. **Image optimization** — `next/image`, lazy loading, WebP
10. **Bundle analysis** — `@next/bundle-analyzer`

### Q61: What is React.memo?

**Answer:**
```tsx
// Wraps component — skips re-render if props haven't changed (shallow compare)
const UserCard = React.memo(function UserCard({ user }: { user: User }) {
  return <div>{user.name}</div>;
});

// Custom comparison
const ExpensiveList = React.memo(
  function ExpensiveList({ items }: { items: Item[] }) { ... },
  (prevProps, nextProps) => prevProps.items.length === nextProps.items.length
);
```

### Q62: What are Core Web Vitals and how do you improve them?

**Answer:**
| Metric | What it measures | Good threshold | Optimization |
|--------|-----------------|----------------|-------------|
| **LCP** | Largest Contentful Paint | < 2.5s | Preload hero image, SSR, CDN, optimize fonts |
| **FID/INP** | First Input Delay / Interaction to Next Paint | < 100ms | Code split, defer non-critical JS, Web Workers |
| **CLS** | Cumulative Layout Shift | < 0.1 | Set image dimensions, font-display: swap, avoid dynamic content above fold |

### Q63: Explain Next.js performance features.

**Answer:**
- **Automatic code splitting** — per page/route
- **Image optimization** — `next/image` (WebP, lazy, responsive)
- **Font optimization** — `next/font` (self-hosted, no CLS)
- **Script optimization** — `next/script` (strategy: beforeInteractive, afterInteractive, lazyOnload)
- **Link prefetching** — `next/link` prefetches linked pages on viewport intersection
- **Edge runtime** — middleware runs at CDN edge
- **React Server Components** — zero client JS for server components

---

# SECTION 9 — AWS Serverless Basics

### Q64: What is serverless computing?

**Answer:**
Run code without managing servers. AWS provisions, scales, and bills per execution.
**Pros:** Zero ops, auto-scaling, pay-per-use. **Cons:** Cold starts, 15min timeout, vendor lock-in, stateless.

### Q65: What is AWS Lambda?

**Answer:**
Event-driven compute service. Triggers: API Gateway, S3, SQS, EventBridge, CloudWatch.
```ts
// Lambda handler
export async function handler(event: APIGatewayEvent): Promise<APIGatewayProxyResult> {
  const body = JSON.parse(event.body || '{}');
  const result = await processData(body);
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(result),
  };
}
```

### Q66: Explain API Gateway.

**Answer:**
Managed API frontend for Lambda/services. Features: routing, auth (Cognito, API keys), rate limiting, request validation, CORS, caching. Types: **REST API** (full features) vs **HTTP API** (simpler, cheaper, faster).

### Q67: What is SQS (Simple Queue Service)?

**Answer:**
Fully managed message queue. Decouples producers from consumers. Types: **Standard** (at-least-once, best-effort ordering) vs **FIFO** (exactly-once, strict ordering). Use for: async processing, workload buffering, microservice communication.

### Q68: What is CloudFormation / CDK?

**Answer:**
**CloudFormation**: Infrastructure as Code using JSON/YAML templates. **CDK** (Cloud Development Kit): Write infrastructure in TypeScript/Python — compiles to CloudFormation. CDK is preferred for developers — type-safe, reusable constructs, familiar language.

### Q69: What are Step Functions?

**Answer:**
Visual workflow orchestration service. Coordinate multiple Lambda functions/services into complex workflows. Use for: order processing, ETL pipelines, human approval flows. Supports retry, error handling, parallel execution, wait states.

---

# SECTION 10 — Behavioral & Situational

### Q70: Tell me about yourself.

**Answer:** Structure: Who → What you built → Why this role.
*"I'm a front-end developer with 3 years of experience building React and Next.js applications with TypeScript. I've built component libraries, implemented state management with Redux, and written comprehensive test suites with Jest and React Testing Library. I'm excited about this role because it combines modern Next.js development with cloud-native deployment — and I want to grow my skills in serverless architecture."*

### Q71: Tell me about a time you dealt with ambiguity.

**Answer (STAR):**
*"We received a requirement to 'improve the dashboard performance' with no specific metrics. I proposed: (1) define performance budget (LCP < 2s), (2) profile with React DevTools and Lighthouse, (3) identify top 3 bottlenecks. Found: unnecessary re-renders in a 5000-row table, unoptimized images, and missing code splitting. After fixes, LCP dropped from 4.2s to 1.8s. I documented the approach as a runbook for future performance work."*

### Q72: Describe a time you had to deliver under a tight deadline.

**Answer:** Use STAR. Show: prioritization (MVP first), communication (daily updates, early flag of risks), pragmatic decisions (skip nice-to-haves), result (shipped on time with quality).

### Q73: How do you stay current with frontend technologies?

**Answer:** Follow Next.js blog, React RFC discussions, Vercel/Guillermo Rauch on Twitter, Frontend Masters courses, build side projects to test new features. Recently explored React Server Components and the new `use` hook.

### Q74: What questions would you ask at the end of the interview?

**Recommended:**
- "What does a typical sprint look like for the team?"
- "How do you handle tech debt alongside feature development?"
- "What's the deployment pipeline look like — CI/CD, staging, production?"
- "What's the ratio of new feature work vs maintenance/bugs?"
- "How does the team approach code reviews and knowledge sharing?"

---

# 🔥 Rapid-Fire Round

| # | Question | One-liner Answer |
|---|----------|-----------------|
| 75 | What is hydration? | Client takes over server-rendered HTML, attaches event handlers |
| 76 | What is tree shaking? | Dead code elimination by bundlers (relies on ES modules) |
| 77 | What is code splitting? | Loading JS chunks on demand instead of one large bundle |
| 78 | What is lazy loading? | Defer loading resources until needed (images, components) |
| 79 | What is a pure component? | Same props → same render (no side effects) |
| 80 | What is prop drilling? | Passing props through many levels — solve with Context/Redux |
| 81 | What is SSR vs CSR vs SSG? | Server-rendered / Client-rendered / Static Site Generated |
| 82 | Difference between `Link` and `<a>` in Next.js? | `Link` does client-side navigation (no full page reload) |
| 83 | What is SWR? | Data fetching hook with stale-while-revalidate caching strategy |
| 84 | What is Suspense? | Show fallback while waiting for async data/code to load |
| 85 | What is a Higher-Order Component? | Function that takes a component and returns enhanced component |
| 86 | What is a render prop? | Component prop that is a function returning React elements |
| 87 | What is JSX? | Syntax extension — compiles to `React.createElement()` calls |
| 88 | What is React Fiber? | React's reconciliation engine — enables concurrent features |
| 89 | What is useId? | Generate unique IDs for accessibility (SSR-safe) |
| 90 | What is useTransition? | Mark state updates as non-urgent — keep UI responsive |
| 91 | What is the `key` prop for? | Identifies elements in lists for efficient reconciliation |
| 92 | Controlled vs uncontrolled? | React state vs DOM manages the input value |
| 93 | What is CSS-in-JS? | Write CSS in JavaScript (styled-components, Emotion) |
| 94 | What is a design system? | Reusable components + tokens + guidelines for consistent UI |
| 95 | What is accessibility (a11y)? | Making apps usable for people with disabilities (screen readers, keyboard nav) |

---

# 📝 Interview Strategy Tips

1. **Always think aloud** — interviewers score your reasoning process
2. **Ask clarifying questions** before coding — shows maturity
3. **Mention trade-offs** — "I chose X over Y because..."
4. **Show testing awareness** — mention "I would test this by..."
5. **Reference your projects** — concrete examples beat theory
6. **Be honest about unknowns** — "I haven't used AWS Step Functions directly, but I'd approach it by..."
7. **Connect every answer** to the JD — Next.js, TypeScript, testing, smart components
8. **Practice live coding** — do 2-3 React component exercises (filtered list, todo app, form validation)

---

*Good luck with your interview! 🚀*
