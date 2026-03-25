/* =============================================================================
   NEXT.JS MIDDLEWARE
   
   INTERVIEW CONCEPT: Middleware
   - Runs BEFORE every request, at the Edge (CDN-level)
   - Perfect for: auth guards, redirects, A/B testing, geolocation
   - This file MUST be at the root of src/ directory
   
   INTERVIEW Q: How to prevent login page from being accessible after login?
   A: Use middleware to check auth state BEFORE the page renders.
      If user has a valid JWT and tries to access /login, redirect to /dashboard.
      This is MORE secure than client-side redirects (no flash of login page).
   
   INTERVIEW CONCEPT: Protected Routes & Role-Based Routes
   - Protected routes: require authentication to access
   - Role-based routes: require specific role (admin, editor, viewer)
   - Middleware is the best place to implement both patterns
   ============================================================================= */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'super-secret-key-change-in-production'
);

// Routes that require authentication
const protectedRoutes = ['/dashboard'];

// Routes that should NOT be accessible when logged in
const authRoutes = ['/login', '/register'];

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value;
  const pathname = request.nextUrl.pathname;

  let isAuthenticated = false;

  // Verify JWT if it exists
  if (token) {
    try {
      await jwtVerify(token, JWT_SECRET);
      isAuthenticated = true;
    } catch {
      // Token is invalid or expired — treat as unauthenticated
      isAuthenticated = false;
    }
  }

  // ============================================================================
  // INTERVIEW SCENARIO: Prevent login page access after authentication
  // If user is logged in and tries to access /login or /register,
  // redirect them to /dashboard instead.
  // ============================================================================
  if (isAuthenticated && authRoutes.some(route => pathname.startsWith(route))) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // ============================================================================
  // INTERVIEW CONCEPT: Protected Routes
  // If user is NOT logged in and tries to access a protected route,
  // redirect to /login with a "from" parameter so we can redirect back after login.
  // ============================================================================
  if (!isAuthenticated && protectedRoutes.some(route => pathname.startsWith(route))) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// ============================================================================
// INTERVIEW CONCEPT: Middleware Matcher
// Only run middleware on specific routes (performance optimization).
// Without a matcher, middleware runs on EVERY request (including _next/static).
// ============================================================================
export const config = {
  matcher: ['/dashboard/:path*', '/login', '/register'],
};
