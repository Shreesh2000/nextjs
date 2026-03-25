/* =============================================================================
   LOGIN PAGE
   
   INTERVIEW CONCEPTS:
   - Controlled form inputs with validation
   - JWT authentication flow
   - Protected route redirect (from query param)
   - Error handling with user-friendly messages
   - 'use client' — interactive component needs client-side JS
   
   INTERVIEW Q: How to prevent login page access after login?
   A: Middleware redirects authenticated users to /dashboard (see middleware.ts)
   ============================================================================= */

'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Get redirect URL from query params (set by middleware)
  const from = searchParams.get('from') || '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await login(email, password);
      // Redirect to the page they were trying to access
      router.push(from);
      router.refresh(); // Refresh to update middleware checks
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-form animate-fadeIn">
        <h2>Welcome Back</h2>
        <p className="auth-subtitle">Sign in to access protected routes</p>

        {error && (
          <div className="note-box warning" style={{ marginBottom: '1rem' }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email</label>
            <input
              id="email"
              className="form-input"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@demo.com"
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <input
              id="password"
              className="form-input"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="admin123"
              required
              autoComplete="current-password"
            />
          </div>

          <button
            className="btn btn-primary"
            type="submit"
            disabled={isSubmitting}
            style={{ width: '100%', padding: '12px', fontSize: '0.95rem', marginTop: '0.5rem' }}
          >
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Don&apos;t have an account?{' '}
          <Link href="/register" style={{ color: 'var(--accent-blue)' }}>Register</Link>
        </p>

        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(52,211,153,0.05)', borderRadius: '8px', border: '1px solid rgba(52,211,153,0.15)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', fontWeight: 600, marginBottom: '0.5rem' }}>
            Demo Credentials:
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            <div>👑 Admin: admin@demo.com / admin123</div>
            <div>✏️ Editor: editor@demo.com / editor123</div>
            <div>👁️ Viewer: viewer@demo.com / viewer123</div>
          </div>
        </div>
      </div>
    </div>
  );
}
