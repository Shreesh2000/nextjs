'use client';

export default function SecurityPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">OWASP & Best Practices</span>
        <h1 className="page-title">Security Best Practices</h1>
        <p className="page-subtitle">
          Building secure-by-default applications with a focus on threat mitigation and data protection.
        </p>
      </div>

      <div className="stagger-children">
        {/* OWASP Top 10 */}
        <div className="concept-card" data-accent="red">
          <h2>🛡️ OWASP Top 10 (Q71)</h2>
          <p>The standard awareness document for developers and web application security.</p>
          <div className="note-box warning">
            <strong>Key Vulnerabilities:</strong>
            <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li><strong>Injection (SQL, NoSQL, OS):</strong> Untrusted data sent to an interpreter.</li>
              <li><strong>Broken Access Control:</strong> Users acting outside of their intended permissions.</li>
              <li><strong>Cryptographic Failures:</strong> Sensitive data exposure (unencrypted/weak algorithms).</li>
              <li><strong>Insecure Design:</strong> Missing security controls during architectural phases.</li>
            </ul>
          </div>
        </div>

        {/* Least Privilege */}
        <div className="concept-card" data-accent="orange">
          <h2>🔑 Principle of Least Privilege (PoLP) (Q72)</h2>
          <p>Users and systems should only have the minimum permissions necessary to perform their tasks.</p>
          <div className="note-box success">
            <strong>Implementation:</strong> Role-Based Access Control (RBAC), Temporary elevated privileges (PAM), and granular API permissions.
          </div>
        </div>

        {/* Security Headers */}
        <div className="concept-card" data-accent="blue">
          <h2>📜 Essential Security Headers (Q73)</h2>
          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="note-box info">
              <strong>Content-Security-Policy (CSP)</strong><br/>
              Restricts which resources (JS, CSS, Images) can load. Prevents XSS.
            </div>
            <div className="note-box info">
              <strong>Strict-Transport-Security (HSTS)</strong><br/>
              Forces HTTPS connections only. Prevents MITM!
            </div>
            <div className="note-box info">
              <strong>X-Content-Type-Options: nosniff</strong><br/>
              Prevents browser from guessing the MIME type.
            </div>
            <div className="note-box info">
              <strong>X-Frame-Options: DENY</strong><br/>
              Prevents clickjacking by blocking iframe embedding.
            </div>
          </div>
        </div>

        {/* JWT Security */}
        <div className="concept-card" data-accent="purple">
          <h2>🎫 JWT Security Best Practices (Q74)</h2>
          <div className="note-box info">
            <strong>Checklist:</strong>
            <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li>Store in <code>HttpOnly</code>, <code>Secure</code> cookies (not localStorage!).</li>
              <li>Use short-lived access tokens + refresh tokens.</li>
              <li>Always verify the signature (using a strong secret).</li>
              <li>Don't put sensitive data (passwords, SSNs) inside the payload.</li>
            </ul>
          </div>
        </div>

        {/* AuthN vs AuthZ */}
        <div className="concept-card" data-accent="green">
          <h2>⚖️ Authentication vs Authorization (Q100)</h2>
          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="note-box info">
              <strong>AuthN (Authentication)</strong><br/>
              Who are you? (Login, Password, MFA, JWT). Status 401.
            </div>
            <div className="note-box success">
              <strong>AuthZ (Authorization)</strong><br/>
              What can you do? (Roles, Permissions). Status 403.
            </div>
          </div>
        </div>

        {/* Rapid Fire Security */}
        <div className="concept-card" data-accent="red">
          <h2>⚡ Security Q&A (Metron Favourites)</h2>
          <ul className="list-disc" style={{ marginLeft: '1.5rem' }}>
            <li><strong>Q75: What is Salt and Hashing?</strong> Hashing is a one-way transformation; Salting adds random data before hashing to prevent rainbow table attacks.</li>
            <li><strong>Q76: Rate Limiting?</strong> Preventing brute-force attacks and DoS by limiting the number of requests per user/IP.</li>
            <li><strong>Q77: What is CSRF?</strong> Cross-Site Request Forgery—victim is tricked into performing actions unknowingly. Fixed by CSRF tokens or SameSite cookies.</li>
            <li><strong>Q113: What is HTTPS/TLS?</strong> Encrypted communication between client and server via certificates, ensuring data integrity and confidentiality.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
