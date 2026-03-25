/* =============================================================================
   SIDEBAR COMPONENT
   
   INTERVIEW CONCEPT: React Component Composition
   This is a "Presentational/Dumb" component — it receives props and renders UI.
   No business logic, no API calls, easily testable and reusable.
   
   INTERVIEW CONCEPT: 'use client' directive (Next.js App Router)
   By default, components in App Router are Server Components.
   We need 'use client' because this component uses:
   - useState (client-side state)
   - usePathname (browser-side routing hook)
   - onClick handlers (client-side interactivity)
   
   Server Components: Zero JS sent to client, direct DB access, no hooks/state
   Client Components: Full interactivity, included in JS bundle
   PATTERN: Keep Client Components as small and leaf-level as possible.
   ============================================================================= */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

/* =============================================================================
   INTERVIEW CONCEPT: next/link vs <a> tag
   - next/link does CLIENT-SIDE navigation (no full page reload)
   - It prefetches linked pages when they enter the viewport
   - <a> tag causes a full page reload (loses React state)
   ============================================================================= */

const sections = [
  { 
    title: 'Learn', 
    items: [
      { href: '/', icon: '🏠', label: 'Home' },
      { href: '/javascript', icon: '⚡', label: 'JavaScript Core' },
      { href: '/react', icon: '⚛️', label: 'React Deep Dive' },
      { href: '/nextjs', icon: '▲', label: 'Next.js Concepts' },
      { href: '/typescript', icon: '🔷', label: 'TypeScript' },
      { href: '/performance', icon: '🚀', label: 'Performance' },
      { href: '/state-management', icon: '🗄️', label: 'State Management' },
    ] 
  },
  { 
    title: 'Practice', 
    items: [
      { href: '/practice', icon: '💻', label: 'Coding Challenges' },
      { href: '/scenarios', icon: '🎯', label: 'Scenario Questions' },
    ] 
  },
  { 
    title: 'Metron Labs', 
    items: [
      { href: '/metron-labs', icon: '🔒', label: 'Metron Labs Prep' },
    ] 
  },
  { 
    title: 'Auth Demo', 
    items: [
      { href: '/login', icon: '🔑', label: 'Login' },
      { href: '/register', icon: '📝', label: 'Register' },
      { href: '/dashboard', icon: '📊', label: 'Dashboard' },
    ] 
  },
];

export default function Sidebar() {
  // INTERVIEW CONCEPT: usePathname — Next.js hook to get current URL path
  // This is a CLIENT-SIDE hook; won't work in Server Components.
  const pathname = usePathname();

  // INTERVIEW CONCEPT: useState for managing local component state
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="mobile-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
      >
        {isOpen ? '✕' : '☰'}
      </button>

      {/* Mobile overlay - closes sidebar when clicking outside */}
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* INTERVIEW CONCEPT: Semantic HTML
          Using <nav> for navigation improves accessibility (a11y).
          Screen readers announce it as a navigation landmark.
          This aligns with SEO best practices. */}
      <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">🎯</div>
          <h1>Interview Prep</h1>
        </div>

        {sections.map((section) => (
          <div key={section.title} className="sidebar-section">
            <div className="sidebar-section-title">{section.title}</div>

            {/* INTERVIEW Q: Why do we use key in React?
                A: Keys help React identify which items have changed, been added,
                   or removed during reconciliation (diffing).
                   Without keys (or with index keys), React may:
                   - Reorder DOM elements incorrectly
                   - Lose component state
                   - Cause visual glitches
                   ALWAYS use stable, unique IDs — never array indexes! */}
            {section.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`sidebar-link ${pathname === item.href ? 'active' : ''}`}
                onClick={() => setIsOpen(false)} // Close mobile sidebar on navigation
              >
                <span className="link-icon">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>
        ))}
      </nav>
    </>
  );
}
