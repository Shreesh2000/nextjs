/* =============================================================================
   DASHBOARD PAGE — Protected Route
   
   INTERVIEW CONCEPTS:
   - This page is protected by middleware (see middleware.ts)
   - Unauthenticated users are redirected to /login
   - Demonstrates role-based access control (RBAC)
   - Shows user info from JWT token
   
   INTERVIEW Q: How do you implement protected routes?
   A: 1. Middleware (Next.js) — best, server-side, no flash
      2. HOC / wrapper component (React)
      3. Route guard with useEffect redirect (client-side, has flash)
   ============================================================================= */

'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
    router.refresh();
  };

  if (isLoading) {
    return (
      <div className="auth-page">
        <div style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <span className="page-tag">Protected Route</span>
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">
          This page is protected by Next.js middleware. If you&apos;re seeing this, authentication worked!
        </p>
      </div>

      {/* User Info Card */}
      <div className="concept-card" data-accent="green">
        <h2>👤 Authenticated User</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
          <div>
            <div className="form-label">Name</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{user?.name || 'Unknown'}</div>
          </div>
          <div>
            <div className="form-label">Email</div>
            <div style={{ fontSize: '1.1rem' }}>{user?.email || 'Unknown'}</div>
          </div>
          <div>
            <div className="form-label">Role</div>
            <span className={`role-badge role-${user?.role || 'viewer'}`}>
              {user?.role || 'unknown'}
            </span>
          </div>
          <div>
            <div className="form-label">User ID</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {user?.id || 'N/A'}
            </div>
          </div>
        </div>

        <button className="btn btn-danger" onClick={handleLogout} style={{ marginTop: '1.5rem' }}>
          🚪 Logout
        </button>
      </div>

      {/* How it works */}
      <div className="concept-card" data-accent="blue">
        <h2>🔐 How This Protected Route Works</h2>

        <div className="code-block">
          <span className="code-label">Auth Flow</span>
          <pre>{`// 1. User visits /dashboard
// 2. middleware.ts intercepts the request
// 3. Checks for 'auth-token' cookie
// 4. If NO token → redirect to /login?from=/dashboard
// 5. If token exists → verify JWT signature
// 6. If valid → allow access to dashboard
// 7. If expired/invalid → redirect to /login

// After login, the 'from' param redirects back here!

// ROLE-BASED ACCESS CONTROL:
// Admin: Can access everything
// Editor: Can access dashboard + edit features
// Viewer: Can only view (read-only access)

// Implemented via: 
// - middleware.ts (route-level protection)
// - API routes (action-level protection)
// - Component-level checks: {user.role === 'admin' && <AdminPanel />}`}</pre>
        </div>
      </div>

      {/* Role-based content demo */}
      <div className="concept-card" data-accent="purple">
        <h2>🎭 Role-Based Content</h2>
        <p>Different content renders based on your role:</p>

        <div style={{ marginTop: '1rem' }}>
          {/* Everyone can see this */}
          <div className="note-box info">
            👁️ <strong>Viewer access:</strong> You can view all data. (ALL roles see this)
          </div>

          {/* Editor+ can see this */}
          {user && ['admin', 'editor'].includes(user.role) && (
            <div className="note-box success">
              ✏️ <strong>Editor access:</strong> You can edit data. (Editor and Admin only)
            </div>
          )}

          {/* Admin only */}
          {user?.role === 'admin' && (
            <div className="note-box warning">
              👑 <strong>Admin access:</strong> You can manage users and settings. (Admin only)
            </div>
          )}
        </div>

        <div className="code-block">
          <pre>{`// Role-based rendering pattern:
{user.role === 'admin' && <AdminPanel />}
{['admin', 'editor'].includes(user.role) && <EditButton />}

// ⚠️ Client-side checks are for UX only!
// ALWAYS verify permissions on the SERVER (API routes/middleware)
// Client-side code can be modified by the user!`}</pre>
        </div>
      </div>
    </div>
  );
}
