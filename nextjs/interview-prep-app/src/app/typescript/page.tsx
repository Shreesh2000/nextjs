/* =============================================================================
   TYPESCRIPT CONCEPTS PAGE
   ============================================================================= */

'use client';

import { useState } from 'react';

export default function TypeScriptPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">TypeScript</span>
        <h1 className="page-title">TypeScript Deep Dive</h1>
        <p className="page-subtitle">
          Generics, utility types, discriminated unions, conditional types, and how browsers read TypeScript.
        </p>
      </div>

      <div className="stagger-children">
        {/* How browser reads TypeScript */}
        <div className="concept-card" data-accent="blue">
          <h2>🔷 How Does the Browser Read TypeScript?</h2>
          <p>
            <strong>It doesn&apos;t!</strong> TypeScript is transpiled to JavaScript at build time.
            The browser only receives JavaScript. All type annotations are completely stripped.
          </p>
          <div className="code-block">
            <span className="code-label">Transpilation</span>
            <pre>{`// TYPESCRIPT (what you write):
interface User {
  name: string;
  age: number;
}
function greet(user: User): string {
  return \`Hello \${user.name}\`;
}

// JAVASCRIPT (what browser receives):
// --- All types are REMOVED ---
function greet(user) {
  return \`Hello \${user.name}\`;
}

// WHO transpiles?
// 1. tsc (TypeScript compiler) — official
// 2. Babel with @babel/preset-typescript — strips types only
// 3. esbuild — ultra-fast bundler (used by Vite)
// 4. SWC — Rust-based compiler (used by Next.js)

// Zero runtime overhead — types exist ONLY during development!
// Benefits: compile-time error catching, IDE autocompletion, 
// self-documenting code, safer refactoring`}</pre>
          </div>
        </div>

        {/* Generics */}
        <div className="concept-card" data-accent="purple">
          <h2>🧬 Generics</h2>
          <p>
            Generics allow you to write reusable code that works with multiple types
            while maintaining type safety.
          </p>
          <div className="code-block">
            <pre>{`// Generic API response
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

// Usage — TypeScript infers types!
const [theme, setTheme] = useLocalStorage<'light'|'dark'>('theme', 'light');
setTheme('red'); // ❌ Error: 'red' is not assignable`}</pre>
          </div>
        </div>

        {/* Interface vs Type */}
        <div className="concept-card" data-accent="green">
          <h2>📋 Interface vs Type</h2>
          <table className="comparison-table">
            <thead>
              <tr><th>Feature</th><th>interface</th><th>type</th></tr>
            </thead>
            <tbody>
              <tr><td>Declaration merging</td><td>✅ Yes</td><td>❌ No</td></tr>
              <tr><td>Unions</td><td>❌ No</td><td>✅ type A = B | C</td></tr>
              <tr><td>Intersections</td><td>extends</td><td>&amp; operator</td></tr>
              <tr><td>Computed types</td><td>❌ Limited</td><td>✅ Full support</td></tr>
              <tr><td>Object shapes</td><td>✅ Preferred</td><td>✅ Works too</td></tr>
              <tr><td>Best for</td><td>Public APIs, extensible</td><td>Unions, computed types</td></tr>
            </tbody>
          </table>
        </div>

        {/* Utility Types */}
        <div className="concept-card" data-accent="orange">
          <h2>🛠️ Utility Types</h2>
          <div className="code-block">
            <pre>{`interface User {
  name: string;
  email: string;
  password: string;
  age: number;
}

Partial<User>                    // All fields optional
Required<User>                   // All fields required
Pick<User, 'name' | 'email'>    // Only name & email
Omit<User, 'password'>          // Everything except password
Readonly<User>                   // All fields read-only
Record<string, number>           // { [key: string]: number }
ReturnType<typeof fn>            // Infer function return type
Parameters<typeof fn>            // Infer function parameters
Exclude<'a'|'b'|'c', 'a'>      // 'b' | 'c'
Extract<'a'|'b'|'c', 'a'|'b'>  // 'a' | 'b'
NonNullable<string | null>       // string`}</pre>
          </div>
        </div>

        {/* TypeScript Narrowing (Advanced) */}
        <div className="concept-card" data-accent="blue">
          <h2>🔍 Advanced Type Narrowing</h2>
          <p>Moving beyond <code>typeof</code> — using <code>in</code>, <code>instanceof</code>, and custom Type Guards.</p>
          <div className="code-block">
            <pre>{`// 1. 'in' operator
type Admin = { privileges: string[] };
type Employee = { startDate: Date };
function printInfo(staff: Admin | Employee) {
  if ('privileges' in staff) {
    console.log(staff.privileges); // TS knows it's Admin
  }
}

// 2. Custom Type Guard
function isAdmin(staff: Admin | Employee): staff is Admin {
  return (staff as Admin).privileges !== undefined;
}

// 3. instanceof
class Manager { manage() {} }
function handle(person: Manager | Employee) {
  if (person instanceof Manager) {
    person.manage(); // ✅ Works
  }
}`}</pre>
          </div>
        </div>

        {/* Decorators */}
        <div className="concept-card" data-accent="purple">
          <h2>🎀 Decorators</h2>
          <p>Modify classes and methods at definition time. Core of NestJS and Angular.</p>
          <div className="code-block">
            <pre>{`// Example: Log Method Decorator
function Log(target: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = function(...args: any[]) {
    console.log(\`Calling \${key} with:\`, args);
    return original.apply(this, args);
  };
}

class AuthService {
  @Log
  login(user: string) { /* ... */ }
}`}</pre>
          </div>
        </div>

        {/* Conditional Types & infer */}
        <div className="concept-card" data-accent="orange">
          <h2>⛓️ Conditional Types & infer</h2>
          <p>Create types that depend on other types. <code>infer</code> lets you extract types from inside other types.</p>
          <div className="code-block">
            <pre>{`// T extends U ? X : Y
type IsString<T> = T extends string ? true : false;
type A = IsString<"hello">; // true
type B = IsString<42>;      // false

// Extracting return type with 'infer'
type GetReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

function greet() { return "Hello!"; }
type Greeting = GetReturnType<typeof greet>; // string`}</pre>
          </div>
        </div>

        {/* any vs unknown vs never */}
        <div className="concept-card" data-accent="pink">
          <h2>🔀 any vs unknown vs never</h2>
          <table className="comparison-table">
            <thead>
              <tr><th>Type</th><th>What</th><th>Use When</th></tr>
            </thead>
            <tbody>
              <tr><td><code>any</code></td><td>Disables ALL type checking</td><td>AVOID it. Last resort for migration</td></tr>
              <tr><td><code>unknown</code></td><td>Type-safe any — must narrow before use</td><td>Parsing external data, catch blocks</td></tr>
              <tr><td><code>never</code></td><td>Values that never occur</td><td>Exhaustive checks, functions that always throw</td></tr>
            </tbody>
          </table>
          <div className="code-block">
            <pre>{`function process(val: unknown) {
  // val.toUpperCase(); ❌ Error — must narrow first!
  if (typeof val === 'string') {
    val.toUpperCase(); // ✅ TS knows it's string now
  }
}

// Type guard function
function isUser(obj: unknown): obj is User {
  return typeof obj === 'object' && obj !== null && 'name' in obj;
}
if (isUser(data)) {
  console.log(data.name); // ✅ TS knows it's User
}`}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
