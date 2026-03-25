/* =============================================================================
   REGISTER PAGE
   ============================================================================= */

'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsSubmitting(true);
    try {
      await register(name, email, password);
      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-form animate-fadeIn">
        <h2>Create Account</h2>
        <p className="auth-subtitle">Join to explore all demo features</p>

        {error && (
          <div className="note-box warning" style={{ marginBottom: '1rem' }}>⚠️ {error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="name">Full Name</label>
            <input id="name" className="form-input" type="text"
              value={name} onChange={e => setName(e.target.value)}
              placeholder="John Doe" required />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email</label>
            <input id="email" className="form-input" type="email"
              value={email} onChange={e => setEmail(e.target.value)}
              placeholder="john@example.com" required autoComplete="email" />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <input id="password" className="form-input" type="password"
              value={password} onChange={e => setPassword(e.target.value)}
              placeholder="Min 6 characters" required autoComplete="new-password" />
          </div>

          <button className="btn btn-primary" type="submit" disabled={isSubmitting}
            style={{ width: '100%', padding: '12px', fontSize: '0.95rem', marginTop: '0.5rem' }}>
            {isSubmitting ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <Link href="/login" style={{ color: 'var(--accent-blue)' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
