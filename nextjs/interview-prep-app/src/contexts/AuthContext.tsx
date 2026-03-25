/* =============================================================================
   INTERVIEW CONCEPT: React Context API
   
   Context provides a way to pass data through the component tree without having 
   to pass props down manually at every level (solving "prop drilling").
   
   HOW IT WORKS:
   1. createContext() — creates the context object
   2. Provider — wraps components that need access to the value
   3. useContext() — hook to consume the value
   
   FOLLOW-UP Q: Why not use Context for everything?
   A: Every consumer re-renders when the context value changes.
      For high-frequency updates, use Redux/Zustand instead.
      
   FOLLOW-UP Q: How to optimize Context performance?
   A: 1. Split contexts by concern (AuthContext, ThemeContext)
      2. Memoize value with useMemo
      3. Separate state from dispatch (dispatch never changes)
   ============================================================================= */

'use client';

import { createContext, useContext, useState, useCallback, useMemo, useEffect, ReactNode } from 'react';

// ============================================================================
// INTERVIEW CONCEPT: TypeScript Interfaces
// Interfaces define the shape/contract of objects.
// Use 'interface' for object shapes (supports declaration merging)
// Use 'type' for unions, intersections, and computed types
// ============================================================================
interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'editor' | 'viewer'; // Discriminated union type
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  error: string | null;
}

// ============================================================================
// INTERVIEW Q: What happens if you pass `undefined` as initial value?
// A: If a component uses useContext() outside the provider, it gets undefined.
//    We create a custom hook (useAuth) that throws a helpful error instead.
// ============================================================================
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ============================================================================
// INTERVIEW CONCEPT: Custom Hooks
// A function that starts with "use" and can call other hooks.
// Rules of Hooks:
// 1. Only call at the top level (never in loops, conditions, nested functions)
// 2. Only call from React function components or custom hooks
// ============================================================================
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error(
      // This error pattern is a best practice for Context hooks
      'useAuth must be used within an AuthProvider. ' +
      'Wrap your component tree with <AuthProvider>.'
    );
  }
  return context;
}

// ============================================================================
// INTERVIEW CONCEPT: Provider Pattern
// The Provider component wraps the app and supplies auth state to all children.
// This is a "Smart/Container" component — manages state & logic.
// ============================================================================
export function AuthProvider({ children }: { children: ReactNode }) {
  // INTERVIEW Q: useState with lazy initialization
  // When initial value is expensive, pass a function: useState(() => compute())
  // This function only runs once on mount, not on every render.
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ============================================================================
  // INTERVIEW CONCEPT: useEffect for side effects
  // This effect runs ONCE on mount (empty dependency array [])
  // Like componentDidMount in class components.
  // It checks if the user has a valid session (JWT token in cookie).
  // ============================================================================
  useEffect(() => {
    checkAuth();
  }, []); // Empty deps = runs once on mount

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      }
    } catch {
      // No valid session — user stays null
    } finally {
      setIsLoading(false);
    }
  };

  // ============================================================================
  // INTERVIEW CONCEPT: useCallback
  // Memoizes a FUNCTION REFERENCE so it doesn't get recreated on every render.
  // Why? If we pass `login` as a prop to a React.memo component,
  // a new function reference would break the memoization.
  // 
  // WHEN NOT TO USE: If the function is never passed as a prop or used in deps.
  // The comparison overhead > function creation cost for simple cases.
  // ============================================================================
  const login = useCallback(async (email: string, password: string) => {
    setError(null);
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }

      setUser(data.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
      throw err; // Re-throw so the component can handle it
    } finally {
      setIsLoading(false);
    }
  }, []); // No dependencies — function doesn't depend on any state/props

  const register = useCallback(async (name: string, email: string, password: string) => {
    setError(null);
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      setUser(data.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setUser(null);
    }
  }, []);

  // ============================================================================
  // INTERVIEW CONCEPT: useMemo for context values
  // Without useMemo, a new object is created every render, causing ALL
  // context consumers to re-render even if the actual values haven't changed.
  // 
  // INTERVIEW Q: Why memoize the context value?
  // A: Object reference equality. { a: 1 } !== { a: 1 } in JS.
  //    useMemo ensures the same reference is returned unless deps change.
  // ============================================================================
  const value = useMemo(() => ({
    user,
    isLoading,
    login,
    register,
    logout,
    error,
  }), [user, isLoading, login, register, logout, error]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
