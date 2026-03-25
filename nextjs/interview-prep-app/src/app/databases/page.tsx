'use client';

export default function DatabasesPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">SQL, NoSQL & Redis</span>
        <h1 className="page-title">Databases & Storage</h1>
        <p className="page-subtitle">
          Building efficient data storage solutions with a focus on performance, consistency, and scale.
        </p>
      </div>

      <div className="stagger-children">
        {/* SQL vs NoSQL */}
        <div className="concept-card" data-accent="green">
          <h2>🆚 SQL vs NoSQL (Q58)</h2>
          <table className="comparison-table">
            <thead>
              <tr><th>Feature</th><th>SQL (PostgreSQL/MySQL)</th><th>NoSQL (MongoDB/Redis)</th></tr>
            </thead>
            <tbody>
              <tr><td>Schema</td><td>Structured (Pre-defined)</td><td>Unstructured (Dynamic)</td></tr>
              <tr><td>Relationships</td><td>Complex JOINS</td><td>Nested Documents</td></tr>
              <tr><td>Scaling</td><td>Vertical (more CPU/RAM)</td><td>Horizontal (more servers)</td></tr>
              <tr><td>Consistency</td><td>Strong Consistency (ACID)</td><td>Eventual Consistency (BASE)</td></tr>
            </tbody>
          </table>
        </div>

        {/* Indexing */}
        <div className="concept-card" data-accent="blue">
          <h2>🔍 Database Indexing (Q59)</h2>
          <p>How do indexes speed up queries? They work like a book index (B-Tree/Hash).</p>
          <div className="note-box warning">
            <strong>The Trade-off:</strong> Faster Reads, Slower Writes (since the index must be updated).
          </div>
          <p>
            Avoid "Querying on unindexed fields" in high-traffic tables. Use <code>EXPLAIN ANALYZE</code> to find slow queries.
          </p>
        </div>

        {/* ACID Properties */}
        <div className="concept-card" data-accent="red">
          <h2>⚖️ ACID Properties (Q60)</h2>
          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="note-box info">
              <strong>A: Atomicity</strong><br/>
              All or nothing. No partial transactions.
            </div>
            <div className="note-box info">
              <strong>C: Consistency</strong><br/>
              Data must follow all schema rules.
            </div>
            <div className="note-box info">
              <strong>I: Isolation</strong><br/>
              Transactions don't interfere with each other.
            </div>
            <div className="note-box success">
              <strong>D: Durability</strong><br/>
              Saved data stays saved (even on crash).
            </div>
          </div>
        </div>

        {/* Redis & Caching */}
        <div className="concept-card" data-accent="orange">
          <h2>⚡ Redis & Caching (Q61)</h2>
          <p>In-memory data store for fast reads and shared state.</p>
          <div className="note-box info">
            <strong>Use Cases:</strong> Session storage, Rate limiting, Leaderboards, DB results caching.
          </div>
          <div className="followup">
            <div className="followup-a">
              Explain that Redis is <strong>Single-threaded</strong>, which simplifies concurrency management 
              and ensures atomic operations without complex locks.
            </div>
          </div>
        </div>

        {/* Normalization vs Denormalization */}
        <div className="concept-card" data-accent="purple">
          <h2>📉 Normalization vs Denormalization (Q62)</h2>
          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="note-box info">
              <strong>Normalization</strong><br/>
              Reduce data redundancy (e.g., 3NF). Better for writes and data integrity.
            </div>
            <div className="note-box success">
              <strong>Denormalization</strong><br/>
              Add redundancy for faster reads (JOINS are expensive!). Better for read-heavy dashboards.
            </div>
          </div>
        </div>

        {/* Database Migration */}
        <div className="concept-card" data-accent="blue">
          <h2>⚡ Database Q&A</h2>
          <ul className="list-disc" style={{ marginLeft: '1.5rem' }}>
            <li><strong>Q63: How to migrate database with zero downtime?</strong> Blue-green deployment, backward-compatible schema changes (add column first, wait, then deprecate old).</li>
            <li><strong>Q119: What is eventual consistency?</strong> Found in distributed systems where data converges to a consistent state over time.</li>
            <li><strong>Q120: Microservices DB trade-off?</strong> Database-per-service ensures isolation but makes cross-service joins and transactions complex.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
