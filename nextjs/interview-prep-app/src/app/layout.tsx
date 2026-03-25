/* =============================================================================
   ROOT LAYOUT — Next.js App Router
   
   INTERVIEW CONCEPT: Nested Layouts (App Router feature)
   - layout.tsx wraps ALL pages in its directory and subdirectories
   - It persists across navigations (doesn't unmount/remount)
   - Great for shared UI: sidebar, header, footer
   - Each route segment can have its own layout.tsx
   
   INTERVIEW CONCEPT: SEO Best Practices
   - Title tags: descriptive, unique per page
   - Meta descriptions: compelling summaries
   - Heading structure: single <h1> per page
   - Semantic HTML: proper elements for content
   
   INTERVIEW CONCEPT: Server Component (default in App Router)
   This layout is a Server Component — it renders on the server.
   But we import AuthProvider (Client Component) — that's fine!
   Server Components can render Client Components as children.
   ============================================================================= */

import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import { AuthProvider } from '@/contexts/AuthContext';

// INTERVIEW CONCEPT: Next.js Metadata API
// This generates <title>, <meta> tags for SEO
export const metadata: Metadata = {
  title: 'Frontend Interview Prep — JS, React, Next.js',
  description:
    'Interactive demos covering 100+ frontend interview topics: JavaScript, React, Next.js, TypeScript, performance optimization, authentication, and more.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* INTERVIEW CONCEPT: next/font
          Next.js optimizes fonts: self-hosts them, no CLS, privacy. */}
      <body>
        {/* AuthProvider wraps entire app — all pages can access auth state */}
        <AuthProvider>
          <div className="app-layout">
            <Sidebar />
            <main className="main-content">
              {children}
            </main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
