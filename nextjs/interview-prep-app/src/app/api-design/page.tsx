'use client';

export default function ApiDesignPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">REST, GraphQL & gRPC</span>
        <h1 className="page-title">API Design & Pipelines</h1>
        <p className="page-subtitle">
          Building resilient, scalable, and high-performance API architectures and data pipelines.
        </p>
      </div>

      <div className="stagger-children">
        {/* API Protocols Comparison */}
        <div className="concept-card" data-accent="blue">
          <h2>⚖️ API Protocols: REST vs GraphQL vs gRPC (Q53)</h2>
          <table className="comparison-table">
            <thead>
              <tr><th>Feature</th><th>REST</th><th>GraphQL</th><th>gRPC</th></tr>
            </thead>
            <tbody>
              <tr><td>Format</td><td>JSON/XML</td><td>JSON</td><td>Protobuf (Binary)</td></tr>
              <tr><td>Data Fetching</td><td>Over/Under-fetching issues</td><td>Exact data needed</td><td>Streaming, low latency</td></tr>
              <tr><td>Efficiency</td><td>Moderate</td><td>Flexible but complex</td><td>✅ High (Binary)</td></tr>
              <tr><td>Best For</td><td>Public APIs, Simple web apps</td><td>Complex data graphs, SPAs</td><td>Microservices, IoT, Mobile</td></tr>
            </tbody>
          </table>
        </div>

        {/* Pagination Strategies */}
        <div className="concept-card" data-accent="green">
          <h2>📖 Pagination Strategies (Q54)</h2>
          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="note-box info">
              <strong>Offset Pagination</strong><br/>
              <code>?limit=20&offset=100</code><br/>
              Pros: Simple. Cons: Slows down at depth, inconsistent if data changes.
            </div>
            <div className="note-box success">
              <strong>Cursor Pagination</strong><br/>
              <code>?limit=20&after_id=xyz</code><br/>
              Pros: Efficient, stable for live feeds. Cons: No "go to page 5".
            </div>
          </div>
        </div>

        {/* Webhooks & Ingestion */}
        <div className="concept-card" data-accent="purple">
          <h2>🪝 Webhooks & Ingestion Systems (Q55, Q94)</h2>
          <p>Designing a system to handle 10k events/min from various security platforms.</p>
          <div className="note-box info">
            <strong>The Workflow:</strong>
            <ol style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li><strong>Receiver:</strong> Lightweight endpoint to accept POST + validation (secret/signature).</li>
              <li><strong>Queue:</strong> Push raw event to Redis/RabbitMQ/Kafka immediately (don't process on thread!).</li>
              <li><strong>Worker:</strong> Normalization, enrichment, and storage.</li>
              <li><strong>Retry:</strong> Dead Letter Queues (DLQ) for failed events.</li>
            </ol>
          </div>
        </div>

        {/* Idempotency */}
        <div className="concept-card" data-accent="orange">
          <h2>🔁 Idempotency (Q101)</h2>
          <p>Ensuring that making the same request multiple times has the same effect as making it once.</p>
          <div className="note-box warning">
            <strong>Implementation:</strong> Use an <code>Idempotency-Key</code> header. Store results in Redis and return the same response for repeated keys.
          </div>
        </div>

        {/* Normalizing Data */}
        <div className="concept-card" data-accent="red">
          <h2>💾 Data Normalization (Q95)</h2>
          <p>Challenges with 250+ platforms: different field names, timestaps, and severity scales.</p>
          <div className="followup">
            <div className="followup-a">
              <strong>Solution:</strong> Unified <code>EventSchema</code> + per-platform <strong>Adapters</strong>. 
              Each adapter is isolated; issues with one never affect others. Use schema validation (Pydantic/Zod) at the output.
            </div>
          </div>
        </div>

        {/* Rapid Fire API */}
        <div className="concept-card" data-accent="blue">
          <h2>⚡ API Design Q&A</h2>
          <ul className="list-disc" style={{ marginLeft: '1.5rem' }}>
            <li><strong>Q56: What is a retry-after header?</strong> Tells the client how long to wait before retrying (rate limiting).</li>
            <li><strong>Q57: Heartbeat/Ping?</strong> Checking if a connection/service is alive.</li>
            <li><strong>Q93: How to integrate a new platform?</strong> API docs → Sandbox → Schema mapping → Isolated Adapter → Tests.</li>
            <li><strong>Q118: CORS preflight?</strong> Browser sends <code>OPTIONS</code> before a cross-origin request to check permissions.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
