/* =============================================================================
   API ROUTE: POST /api/auth/login
   
   INTERVIEW CONCEPT: Next.js Route Handlers (App Router)
   - File: app/api/[...]/route.ts
   - Export named functions: GET, POST, PUT, DELETE, PATCH
   - These run on the server — can access DB, secrets, etc.
   - In production, they deploy as serverless functions
   
   INTERVIEW CONCEPT: REST API Design
   - POST for creating resources / authentication
   - Returns appropriate HTTP status codes
   - Returns JSON responses
   ============================================================================= */

import { NextResponse } from 'next/server';
import { findUserByEmail, validatePassword, signToken } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    // INTERVIEW CONCEPT: Request parsing
    // request.json() returns a Promise — must be awaited
    const { email, password } = await request.json();

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Find user
    const user = findUserByEmail(email);
    if (!user) {
      // SECURITY: Don't reveal whether email exists or not
      // This prevents user enumeration attacks
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Validate password against bcrypt hash
    if (!validatePassword(password, user.password)) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Create JWT token
    const token = await signToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    // ============================================================================
    // INTERVIEW CONCEPT: HttpOnly Cookies
    // Why httpOnly? Prevents JavaScript from accessing the cookie (XSS protection)
    // Why secure? Only sends cookie over HTTPS
    // Why sameSite: 'lax'? Prevents CSRF attacks
    // Why path: '/'? Cookie is sent with all requests
    // 
    // INTERVIEW Q: Why not store JWT in localStorage?
    // A: localStorage is accessible via document.cookie / JS
    //    Any XSS attack can steal the token
    //    httpOnly cookies are invisible to JavaScript
    // ============================================================================
    const response = NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });

    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 hours
      path: '/',
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
