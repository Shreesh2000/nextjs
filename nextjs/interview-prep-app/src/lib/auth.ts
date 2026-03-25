/* =============================================================================
   AUTH LIBRARY — JWT Token Management
   
   INTERVIEW CONCEPT: JWT (JSON Web Token)
   
   JWT is a compact, URL-safe token format used for authentication.
   Structure: HEADER.PAYLOAD.SIGNATURE (3 parts, base64-encoded)
   
   - Header: { alg: "HS256", typ: "JWT" }
   - Payload: { userId: "123", exp: 1234567890, iat: ... }
   - Signature: HMACSHA256(header + "." + payload, secret)
   
   INTERVIEW Q: Where to store JWT?
   A: httpOnly cookies (secure, not accessible from JS, prevents XSS)
      NOT in localStorage (vulnerable to XSS attacks!)
      
   INTERVIEW Q: What is OAuth 2.0?
   A: Authorization framework that allows third-party apps to obtain 
      limited access to user accounts. Flow:
      1. User clicks "Login with Google"
      2. Redirected to Google's auth server
      3. User authorizes, gets redirected back with an authorization code
      4. Server exchanges code for access token + ID token
      5. Server creates session/JWT for the user
   
   INTERVIEW CONCEPT: SSL/TLS
   - SSL (Secure Sockets Layer) / TLS (Transport Layer Security)
   - Encrypts data in transit between client and server
   - HTTPS = HTTP + SSL/TLS
   - Without it, JWTs and passwords can be intercepted (man-in-the-middle)
   - In production, ALWAYS use HTTPS with httpOnly + secure cookies
   ============================================================================= */

import { SignJWT, jwtVerify } from 'jose';
import { hashSync, compareSync } from 'bcryptjs';

// ============================================================================
// INTERVIEW CONCEPT: Environment Variables
// In Next.js, environment variables prefixed with NEXT_PUBLIC_ are 
// exposed to the client. Without prefix, they're server-only (safer).
// JWT_SECRET should NEVER be exposed to the client!
// ============================================================================
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'super-secret-key-change-in-production'
);

// ============================================================================
// INTERVIEW CONCEPT: TypeScript interfaces for type safety
// "How does the browser read TypeScript?"
// A: It doesn't! TypeScript is transpiled to JavaScript at build time.
//    The browser only receives JavaScript. TypeScript provides:
//    - Compile-time type checking (catches errors before runtime)
//    - Better IDE autocompletion
//    - Self-documenting code
//    - Zero runtime overhead (types are stripped away)
// ============================================================================
export interface StoredUser {
  id: string;
  email: string;
  name: string;
  password: string; // bcrypt hash
  role: 'admin' | 'editor' | 'viewer';
}

export interface JWTPayload {
  userId: string;
  email: string;
  name: string;
  role: string;
}

// ============================================================================
// In-memory user store (for demo purposes)
// In production, you'd use a database (PostgreSQL, MongoDB, etc.)
// ============================================================================
const users: StoredUser[] = [
  {
    id: '1',
    email: 'admin@demo.com',
    // Password: "admin123" — pre-hashed with bcrypt
    password: hashSync('admin123', 10),
    name: 'Admin User',
    role: 'admin',
  },
  {
    id: '2',
    email: 'editor@demo.com',
    password: hashSync('editor123', 10),
    name: 'Editor User',
    role: 'editor',
  },
  {
    id: '3',
    email: 'viewer@demo.com',
    password: hashSync('viewer123', 10),
    name: 'Viewer User',
    role: 'viewer',
  },
];

// ============================================================================
// JWT SIGNING — Creates a token for the user
// 
// INTERVIEW Q: What is the difference between signing and encrypting?
// A: Signing = verifies the token wasn't tampered with (integrity)
//    Encrypting = hides the payload from readers (confidentiality)
//    JWTs are signed but NOT encrypted — anyone can read the payload!
// ============================================================================
export async function signToken(payload: JWTPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('24h') // Token expires in 24 hours
    .setIssuedAt() // Sets the "iat" (issued at) timestamp
    .sign(JWT_SECRET);
}

// ============================================================================
// JWT VERIFICATION — Validates and decodes a token
// 
// INTERVIEW Q: What happens when a JWT expires?
// A: jwtVerify will throw an error. The client should:
//    1. Catch the 401 response
//    2. Redirect to login OR use a refresh token to get a new access token
// ============================================================================
export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as JWTPayload;
  } catch {
    return null; // Token is invalid or expired
  }
}

// ============================================================================
// USER OPERATIONS
// 
// INTERVIEW CONCEPT: Password Hashing with bcrypt
// - NEVER store plain text passwords
// - bcrypt adds a random "salt" to prevent rainbow table attacks
// - The cost factor (10) determines how many rounds of hashing
// - compareSync safely compares password with hash (timing-safe)
// ============================================================================
export function findUserByEmail(email: string): StoredUser | undefined {
  return users.find(u => u.email === email);
}

export function createUser(name: string, email: string, password: string): StoredUser {
  const newUser: StoredUser = {
    id: String(users.length + 1),
    email,
    name,
    password: hashSync(password, 10), // Hash with salt rounds = 10
    role: 'viewer', // Default role
  };
  users.push(newUser);
  return newUser;
}

export function validatePassword(inputPassword: string, hashedPassword: string): boolean {
  // compareSync is timing-safe — prevents timing attacks
  return compareSync(inputPassword, hashedPassword);
}

// ============================================================================
// INTERVIEW CONCEPT: Role-Based Access Control (RBAC)
// Different users have different permissions based on their role.
// This is implemented via middleware + API route checks.
// 
// INTERVIEW Q: How many ways can you achieve security in React?
// A: 1. Authentication (JWT, OAuth, session-based)
//    2. Authorization (RBAC, ABAC)
//    3. HTTPS/SSL for data in transit
//    4. Input sanitization (XSS prevention)
//    5. CSRF tokens
//    6. Content Security Policy (CSP) headers
//    7. HttpOnly + Secure cookies
//    8. Rate limiting
//    9. CORS configuration
// ============================================================================
export function checkRole(userRole: string, requiredRole: string): boolean {
  const hierarchy: Record<string, number> = {
    admin: 3,
    editor: 2,
    viewer: 1,
  };
  return (hierarchy[userRole] || 0) >= (hierarchy[requiredRole] || 0);
}
