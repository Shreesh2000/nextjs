'use client';

export default function SystemDesignPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">Scalability & Architecture</span>
        <h1 className="page-title">System Design</h1>
        <p className="page-subtitle">
          Designing large-scale, resilient, and high-performance systems for real-time data processing.
        </p>
      </div>

      <div className="stagger-children">
        {/* Real-time Dashboard Design */}
        <div className="concept-card" data-accent="blue">
          <h2>📊 Design: Real-time Security Dashboard (Q79)</h2>
          <p>How would you design a dashboard that displays 1M+ logs/day from 100+ sources?</p>
          <div className="note-box info">
            <strong>The Architecture:</strong>
            <ol style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li><strong>Ingestion:</strong> Webhooks/Syslog → Kafka/RabbitMQ.</li>
              <li><strong>Processing:</strong> Normalize with Workers, store in Time-series DB (Elasticsearch/InfluxDB).</li>
              <li><strong>Caching:</strong> Redis for frequent metrics (last 24h).</li>
              <li><strong>Delivery:</strong> WebSockets for live updates, REST/GraphQL for historical.</li>
              <li><strong>Frontend:</strong> Virtual lists (windowing) + Throttled state updates.</li>
            </ol>
          </div>
        </div>

        {/* Multi-tenancy */}
        <div className="concept-card" data-accent="purple">
          <h2>🏢 Multi-Tenancy (Q80)</h2>
          <p>Supporting multiple customers (tenants) in a single application while ensuring data isolation.</p>
          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="note-box info">
              <strong>Database-per-tenant</strong><br/>
              Strongest isolation. Harder to manage migrations and scale connections.
            </div>
            <div className="note-box success">
              <strong>Shared Database (Tenant ID)</strong><br/>
              Easiest to scale/migrate. Requires robust row-level security (RLS).
            </div>
          </div>
        </div>

        {/* Scalability: Vertical vs Horizontal */}
        <div className="concept-card" data-accent="green">
          <h2>📈 Scalability (Q81)</h2>
          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="note-box info">
              <strong>Vertical (Scaling UP)</strong><br/>
              Add more CPU/RAM to a single server. Limited by hardware ceiling.
            </div>
            <div className="note-box success">
              <strong>Horizontal (Scaling OUT)</strong><br/>
              Add more servers to the pool. Standard for modern cloud apps.
            </div>
          </div>
        </div>

        {/* CAP Theorem */}
        <div className="concept-card" data-accent="orange">
          <h2>⚖️ CAP Theorem (Q82)</h2>
          <p>A distributed system can only provide two of the following three guarantees:</p>
          <div className="grid-3" style={{ gap: '0.5rem', marginTop: '1rem' }}>
            <div className="note-box info"><strong>C: Consistency</strong> (Read = most recent write)</div>
            <div className="note-box info"><strong>A: Availability</strong> (Every request gets a response)</div>
            <div className="note-box info"><strong>P: Partition Tolerance</strong> (Systm works despite net failures)</div>
          </div>
          <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
            In distributed systems, <strong>P is mandatory</strong>. Decisions are made between CP or AP.
          </p>
        </div>

        {/* API Gateway & Microservices */}
        <div className="concept-card" data-accent="blue">
          <h2>⚡ System Design Q&A (Metron Favourites)</h2>
          <ul className="list-disc" style={{ marginLeft: '1.5rem' }}>
            <li><strong>Q83: Role of an API Gateway?</strong> Authentication, Rate limiting, Request routing, and Response aggregation.</li>
            <li><strong>Q84: What is a Circuit Breaker?</strong> Prevents cascading failures by stopping calls to a failing service. Allows it time to recover.</li>
            <li><strong>Q114: Load Balancer vs Reverse Proxy?</strong> LB distributes traffic across servers; Reverse Proxy forwards requests and can handle SSL/Caching.</li>
            <li><strong>Q117: What is a Race Condition?</strong> Multiple processes competing for the same resource, leading to unpredictable results. Fixed via locks/mutexes.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
