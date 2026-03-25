/* =============================================================================
   METRON LABS SECURITY — Full-Stack Interview Preparation
   
   Covers all 3 interview rounds:
   Round 1: Online Coding Test (HackerRank-style)
   Round 2: Integration Task & Code Review
   Round 3: Face-to-Face Technical Interview
   ============================================================================= */

'use client';

import { useState } from 'react';

/* =============================================================================
   ROUND 1 — ONLINE CODING CHALLENGES
   HackerRank-style problems focused on real integration scenarios:
   string parsing, array manipulation, dictionary operations
   ============================================================================= */

function CodingChallenge1() {
  const [output, setOutput] = useState<string[]>([]);

  const run = () => {
    // Parse CSV-style security log and extract unique IPs with alert counts
    const rawLog = `2024-01-15T10:30:00,192.168.1.10,CRITICAL,Brute Force Detected
2024-01-15T10:31:00,10.0.0.5,HIGH,Malware Signature Match
2024-01-15T10:32:00,192.168.1.10,CRITICAL,Port Scan Detected
2024-01-15T10:33:00,172.16.0.1,MEDIUM,Suspicious DNS Query
2024-01-15T10:34:00,10.0.0.5,HIGH,Unauthorized Access Attempt
2024-01-15T10:35:00,192.168.1.10,LOW,Failed Login`;

    const lines = rawLog.trim().split('\n');
    const ipMap = new Map<string, { count: number; severities: Set<string> }>();

    for (const line of lines) {
      const [, ip, severity] = line.split(',');
      if (!ipMap.has(ip)) {
        ipMap.set(ip, { count: 0, severities: new Set() });
      }
      const entry = ipMap.get(ip)!;
      entry.count++;
      entry.severities.add(severity);
    }

    const results: string[] = [];
    results.push('=== Security Log Analysis ===');
    results.push(`Total events: ${lines.length}`);
    results.push(`Unique IPs: ${ipMap.size}`);
    results.push('');

    // Sort by count descending
    const sorted = [...ipMap.entries()].sort((a, b) => b[1].count - a[1].count);
    for (const [ip, data] of sorted) {
      results.push(`🔹 ${ip}: ${data.count} alerts [${[...data.severities].join(', ')}]`);
    }

    results.push('');
    results.push('Time Complexity: O(n) — single pass through log');
    results.push('Space Complexity: O(k) — k = unique IPs');
    setOutput(results);
  };

  return (
    <div className="concept-card" data-accent="blue">
      <h2>🧩 Q1: Parse Security Logs & Count Alerts by IP</h2>
      <p><em>Given a CSV security log, extract unique IPs, count their alerts, and list severities.</em></p>

      <div className="code-block">
        <span className="code-label">Solution — Map + String Parsing</span>
        <pre>{`function analyzeLog(rawLog: string) {
  const lines = rawLog.trim().split('\\n');
  const ipMap = new Map<string, { count: number; severities: Set<string> }>();

  for (const line of lines) {
    const [timestamp, ip, severity, message] = line.split(',');
    if (!ipMap.has(ip)) {
      ipMap.set(ip, { count: 0, severities: new Set() });
    }
    const entry = ipMap.get(ip)!;
    entry.count++;
    entry.severities.add(severity);
  }

  // Sort by alert count descending
  return [...ipMap.entries()]
    .sort((a, b) => b[1].count - a[1].count);
}
// Time: O(n) | Space: O(k) where k = unique IPs`}</pre>
      </div>

      <div className="demo-container">
        <button className="btn btn-primary" onClick={run}>▶ Run Analysis</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {output.map((line, i) => (
            <div key={i} className={`log-line ${line.includes('🔹') ? 'info' : ''}`}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CodingChallenge2() {
  const [output, setOutput] = useState<string[]>([]);

  const run = () => {
    // Deduplicate and merge alerts from multiple sources
    const source1 = [
      { id: 'ALT-001', ip: '10.0.0.5', type: 'malware', severity: 'HIGH', ts: 1705312260 },
      { id: 'ALT-002', ip: '192.168.1.10', type: 'brute_force', severity: 'CRITICAL', ts: 1705312200 },
      { id: 'ALT-003', ip: '172.16.0.1', type: 'dns_anomaly', severity: 'MEDIUM', ts: 1705312380 },
    ];
    const source2 = [
      { id: 'EVT-100', ip: '10.0.0.5', type: 'malware', severity: 'HIGH', ts: 1705312265 },   // duplicate (same IP+type within 60s)
      { id: 'EVT-101', ip: '10.0.0.8', type: 'phishing', severity: 'HIGH', ts: 1705312400 },
      { id: 'EVT-102', ip: '192.168.1.10', type: 'brute_force', severity: 'CRITICAL', ts: 1705312800 }, // NOT dup (>60s gap)
    ];

    const all = [...source1, ...source2].sort((a, b) => a.ts - b.ts);
    const deduped: typeof all = [];
    const seen = new Map<string, number>(); // key -> last timestamp

    for (const alert of all) {
      const key = `${alert.ip}:${alert.type}`;
      const lastTs = seen.get(key);
      if (lastTs !== undefined && alert.ts - lastTs < 60) {
        continue; // duplicate within 60s window
      }
      seen.set(key, alert.ts);
      deduped.push(alert);
    }

    const results: string[] = [];
    results.push('=== Alert Deduplication ===');
    results.push(`Input: ${all.length} alerts from 2 sources`);
    results.push(`Output: ${deduped.length} unique alerts (60-second window)`);
    results.push('');
    for (const a of deduped) {
      results.push(`✅ ${a.id} | ${a.ip} | ${a.type} | ${a.severity}`);
    }
    results.push('');
    results.push(`Removed ${all.length - deduped.length} duplicate(s)`);
    results.push('Strategy: sliding-window dedup using ip:type as composite key');
    setOutput(results);
  };

  return (
    <div className="concept-card" data-accent="green">
      <h2>🧩 Q2: Deduplicate Alerts from Multiple Sources</h2>
      <p><em>Merge alerts from 2 security platforms. Remove duplicates if same IP + type within 60 seconds.</em></p>

      <div className="code-block">
        <span className="code-label">Solution — Sliding Window Dedup</span>
        <pre>{`function deduplicateAlerts(source1, source2, windowSec = 60) {
  const all = [...source1, ...source2].sort((a, b) => a.ts - b.ts);
  const deduped = [];
  const seen = new Map(); // "ip:type" -> lastTimestamp

  for (const alert of all) {
    const key = \`\${alert.ip}:\${alert.type}\`;
    const lastTs = seen.get(key);

    if (lastTs !== undefined && alert.ts - lastTs < windowSec) {
      continue; // Skip duplicate
    }
    seen.set(key, alert.ts);
    deduped.push(alert);
  }
  return deduped;
}
// Time: O(n log n) for sort | Space: O(n)`}</pre>
      </div>

      <div className="demo-container">
        <button className="btn btn-primary" onClick={run}>▶ Run Deduplication</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {output.map((line, i) => (
            <div key={i} className={`log-line ${line.includes('✅') ? 'info' : line.includes('Removed') ? 'warn' : ''}`}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CodingChallenge3() {
  const [output, setOutput] = useState<string[]>([]);

  const run = () => {
    // Group events by severity and compute statistics
    const events = [
      { severity: 'CRITICAL', responseTime: 120, resolved: true },
      { severity: 'HIGH', responseTime: 300, resolved: true },
      { severity: 'CRITICAL', responseTime: 45, resolved: false },
      { severity: 'MEDIUM', responseTime: 900, resolved: true },
      { severity: 'HIGH', responseTime: 600, resolved: false },
      { severity: 'LOW', responseTime: 1800, resolved: true },
      { severity: 'CRITICAL', responseTime: 90, resolved: true },
      { severity: 'HIGH', responseTime: 450, resolved: true },
      { severity: 'MEDIUM', responseTime: 1200, resolved: false },
      { severity: 'LOW', responseTime: 3600, resolved: true },
    ];

    const stats = events.reduce((acc, evt) => {
      if (!acc[evt.severity]) {
        acc[evt.severity] = { count: 0, totalTime: 0, resolved: 0 };
      }
      acc[evt.severity].count++;
      acc[evt.severity].totalTime += evt.responseTime;
      if (evt.resolved) acc[evt.severity].resolved++;
      return acc;
    }, {} as Record<string, { count: number; totalTime: number; resolved: number }>);

    const order = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];
    const results: string[] = [];
    results.push('=== Alert Statistics by Severity ===');
    results.push('');

    for (const sev of order) {
      const s = stats[sev];
      if (!s) continue;
      const avgTime = Math.round(s.totalTime / s.count);
      const resolution = Math.round((s.resolved / s.count) * 100);
      results.push(`🔸 ${sev}`);
      results.push(`   Count: ${s.count} | Avg Response: ${avgTime}s | Resolution Rate: ${resolution}%`);
    }

    results.push('');
    results.push('Key Insight: Use Array.reduce() to aggregate in a single pass — O(n)');
    setOutput(results);
  };

  return (
    <div className="concept-card" data-accent="purple">
      <h2>🧩 Q3: Aggregate Alert Statistics by Severity</h2>
      <p><em>Given a list of security events, compute count, average response time, and resolution rate per severity level.</em></p>

      <div className="code-block">
        <span className="code-label">Solution — Array.reduce()</span>
        <pre>{`function aggregateByServerity(events) {
  const stats = events.reduce((acc, evt) => {
    if (!acc[evt.severity]) {
      acc[evt.severity] = { count: 0, totalTime: 0, resolved: 0 };
    }
    acc[evt.severity].count++;
    acc[evt.severity].totalTime += evt.responseTime;
    if (evt.resolved) acc[evt.severity].resolved++;
    return acc;
  }, {});

  // Compute averages
  for (const [sev, s] of Object.entries(stats)) {
    s.avgTime = Math.round(s.totalTime / s.count);
    s.resolutionRate = Math.round((s.resolved / s.count) * 100);
  }
  return stats;
}
// Time: O(n) | Space: O(k) where k = severity levels`}</pre>
      </div>

      <div className="demo-container">
        <button className="btn btn-primary" onClick={run}>▶ Run Aggregation</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {output.map((line, i) => (
            <div key={i} className={`log-line ${line.includes('🔸') ? 'info' : ''}`}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CodingChallenge4() {
  const [output, setOutput] = useState<string[]>([]);

  const run = () => {
    // Binary search on sorted timestamps to find events in a time range
    const events = Array.from({ length: 20 }, (_, i) => ({
      ts: 1705312200 + i * 120, // Every 2 minutes
      id: `EVT-${String(i + 1).padStart(3, '0')}`,
      type: ['malware', 'brute_force', 'phishing', 'dns_anomaly'][i % 4],
    }));

    function binarySearch(arr: typeof events, targetTs: number, findFirst: boolean): number {
      let lo = 0, hi = arr.length - 1, result = findFirst ? arr.length : -1;
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (findFirst ? arr[mid].ts >= targetTs : arr[mid].ts <= targetTs) {
          result = mid;
          if (findFirst) hi = mid - 1; else lo = mid + 1;
        } else {
          if (findFirst) lo = mid + 1; else hi = mid - 1;
        }
      }
      return result;
    }

    const startTs = 1705312200 + 300;  // 5 min after start
    const endTs = 1705312200 + 1200;   // 20 min after start

    const firstIdx = binarySearch(events, startTs, true);
    const lastIdx = binarySearch(events, endTs, false);
    const rangeEvents = events.slice(firstIdx, lastIdx + 1);

    const results: string[] = [];
    results.push('=== Binary Search on Sorted Timestamps ===');
    results.push(`Total events: ${events.length}`);
    results.push(`Query range: +5min to +20min`);
    results.push(`Found ${rangeEvents.length} events in range (indices ${firstIdx}–${lastIdx})`);
    results.push('');
    for (const e of rangeEvents) {
      results.push(`  📌 ${e.id} | ${e.type} | ts=${e.ts}`);
    }
    results.push('');
    results.push('vs Linear scan: O(n) — Binary search: O(log n)');
    results.push('Critical for searching through millions of time-sorted events!');
    setOutput(results);
  };

  return (
    <div className="concept-card" data-accent="orange">
      <h2>🧩 Q4: Binary Search on Time-Sorted Events</h2>
      <p><em>Given a sorted array of timestamped events, find all events within a given time range efficiently.</em></p>

      <div className="code-block">
        <span className="code-label">Solution — Binary Search</span>
        <pre>{`function findEventsInRange(events, startTs, endTs) {
  // Find first event >= startTs
  const firstIdx = lowerBound(events, startTs);
  // Find last event <= endTs
  const lastIdx = upperBound(events, endTs);
  return events.slice(firstIdx, lastIdx + 1);
}

function lowerBound(arr, target) {
  let lo = 0, hi = arr.length - 1, result = arr.length;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid].ts >= target) { result = mid; hi = mid - 1; }
    else lo = mid + 1;
  }
  return result;
}
// Time: O(log n) | Space: O(1)`}</pre>
      </div>

      <div className="demo-container">
        <button className="btn btn-primary" onClick={run}>▶ Run Binary Search</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {output.map((line, i) => (
            <div key={i} className={`log-line ${line.includes('📌') ? 'info' : ''}`}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CodingChallenge5() {
  const [output, setOutput] = useState<string[]>([]);

  const run = () => {
    // Normalize heterogeneous event schemas into unified format
    const crowdStrikeEvent = {
      DetectId: 'CS-9912',
      ComputerName: 'WORKSTATION-07',
      Severity: 4,           // 1-5 scale
      DetectName: 'Ransomware Activity',
      created_timestamp: '2024-01-15T14:30:00Z',
    };

    const sentinelOneEvent = {
      threat_id: 'S1-4421',
      agent_name: 'server-prod-03',
      confidence_level: 'high',   // low/medium/high/critical
      classification: 'Trojan',
      createdAt: '2024-01-15T14:32:00Z',
    };

    // Adapter pattern — per-platform normalizer
    interface UnifiedAlert {
      id: string;
      source: string;
      host: string;
      severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
      description: string;
      timestamp: string;
    }

    const severityMap: Record<number, UnifiedAlert['severity']> = { 1: 'LOW', 2: 'LOW', 3: 'MEDIUM', 4: 'HIGH', 5: 'CRITICAL' };
    const s1SeverityMap: Record<string, UnifiedAlert['severity']> = { low: 'LOW', medium: 'MEDIUM', high: 'HIGH', critical: 'CRITICAL' };

    const fromCrowdStrike = (e: typeof crowdStrikeEvent): UnifiedAlert => ({
      id: e.DetectId,
      source: 'CrowdStrike',
      host: e.ComputerName,
      severity: severityMap[e.Severity] || 'MEDIUM',
      description: e.DetectName,
      timestamp: e.created_timestamp,
    });

    const fromSentinelOne = (e: typeof sentinelOneEvent): UnifiedAlert => ({
      id: e.threat_id,
      source: 'SentinelOne',
      host: e.agent_name,
      severity: s1SeverityMap[e.confidence_level] || 'MEDIUM',
      description: e.classification,
      timestamp: e.createdAt,
    });

    const unified = [fromCrowdStrike(crowdStrikeEvent), fromSentinelOne(sentinelOneEvent)];

    const results: string[] = [];
    results.push('=== Schema Normalization (Adapter Pattern) ===');
    results.push('');
    results.push('Input: CrowdStrike event (Severity: 1-5 numeric)');
    results.push('Input: SentinelOne event (confidence_level: string)');
    results.push('');
    results.push('Unified output:');
    for (const a of unified) {
      results.push(`  ✅ [${a.source}] ${a.id} | ${a.host} | ${a.severity} | ${a.description}`);
    }
    results.push('');
    results.push('Pattern: One adapter per platform, isolated — issues with one never affect others.');
    results.push('250+ platforms → 250+ adapters, ALL producing the same UnifiedAlert shape.');
    setOutput(results);
  };

  return (
    <div className="concept-card" data-accent="red">
      <h2>🧩 Q5: Normalize Events from Different Platforms</h2>
      <p><em>CrowdStrike uses numeric severity (1-5), SentinelOne uses string levels. Normalize both to a unified schema.</em></p>

      <div className="code-block">
        <span className="code-label">Solution — Adapter Pattern</span>
        <pre>{`interface UnifiedAlert {
  id: string; source: string; host: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  description: string; timestamp: string;
}

// Each platform gets its own adapter function
function fromCrowdStrike(event): UnifiedAlert {
  const severityMap = { 1: 'LOW', 2: 'LOW', 3: 'MEDIUM', 4: 'HIGH', 5: 'CRITICAL' };
  return {
    id: event.DetectId,
    source: 'CrowdStrike',
    host: event.ComputerName,
    severity: severityMap[event.Severity],
    description: event.DetectName,
    timestamp: event.created_timestamp,
  };
}

function fromSentinelOne(event): UnifiedAlert { /* ... */ }
// Each adapter is isolated — one breaking doesn't affect others`}</pre>
      </div>

      <div className="demo-container">
        <button className="btn btn-primary" onClick={run}>▶ Run Normalization</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {output.map((line, i) => (
            <div key={i} className={`log-line ${line.includes('✅') ? 'info' : line.includes('Pattern') ? 'warn' : ''}`}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CodingChallenge6() {
  const [output, setOutput] = useState<string[]>([]);

  const run = () => {
    // Rate limiter using sliding window
    class RateLimiter {
      private timestamps: number[] = [];
      constructor(private maxRequests: number, private windowMs: number) {}

      isAllowed(now: number): boolean {
        // Remove expired timestamps
        this.timestamps = this.timestamps.filter(t => now - t < this.windowMs);
        if (this.timestamps.length < this.maxRequests) {
          this.timestamps.push(now);
          return true;
        }
        return false;
      }
    }

    const limiter = new RateLimiter(3, 1000); // 3 requests per second
    const results: string[] = [];
    results.push('=== Rate Limiter (Sliding Window) ===');
    results.push('Config: max 3 requests per 1000ms');
    results.push('');

    const times = [0, 200, 400, 600, 800, 1100, 1300];
    for (const t of times) {
      const allowed = limiter.isAllowed(t);
      results.push(`  ${allowed ? '✅' : '❌'} t=${t}ms → ${allowed ? 'ALLOWED' : 'RATE LIMITED'}`);
    }

    results.push('');
    results.push('Use case: Protect APIs from abuse, prevent DDoS');
    results.push('In production: Use Redis + Lua for distributed rate limiting');
    setOutput(results);
  };

  return (
    <div className="concept-card" data-accent="pink">
      <h2>🧩 Q6: Implement a Rate Limiter</h2>
      <p><em>Build a sliding-window rate limiter that allows N requests per time window.</em></p>

      <div className="code-block">
        <span className="code-label">Solution — Sliding Window</span>
        <pre>{`class RateLimiter {
  private timestamps: number[] = [];

  constructor(
    private maxRequests: number,
    private windowMs: number
  ) {}

  isAllowed(now: number): boolean {
    // Evict expired timestamps
    this.timestamps = this.timestamps.filter(
      t => now - t < this.windowMs
    );

    if (this.timestamps.length < this.maxRequests) {
      this.timestamps.push(now);
      return true;
    }
    return false; // Rate limited!
  }
}

// Production: Redis ZRANGEBYSCORE + ZADD in Lua script
// for distributed, atomic rate limiting`}</pre>
      </div>

      <div className="demo-container">
        <button className="btn btn-primary" onClick={run}>▶ Run Rate Limiter</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {output.map((line, i) => (
            <div key={i} className={`log-line ${line.includes('✅') ? 'info' : line.includes('❌') ? 'error' : ''}`}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   ROUND 2 — INTEGRATION TASK & CODE REVIEW
   Pull data from Product A → Normalize → Push to Product B
   Authentication patterns, webhook handling, error recovery
   ============================================================================= */

function IntegrationAuth() {
  return (
    <div className="concept-card" data-accent="blue">
      <h2>🔐 Authentication Patterns for API Integration</h2>
      <p>Every integration starts with authentication. Here are the 4 patterns you&apos;ll encounter at Metron:</p>

      <div className="grid-2" style={{ gap: '1rem' }}>
        <div className="note-box info">
          <strong>1. API Key / Secret</strong><br/>
          <code>X-API-Key: sk_live_abc123</code><br/>
          Simplest. Sent in header. Rotate regularly. Never commit to git.
        </div>
        <div className="note-box success">
          <strong>2. Bearer Token (JWT)</strong><br/>
          <code>Authorization: Bearer eyJhbG...</code><br/>
          Stateless. Contains claims inside the token. exp handles expiry.
        </div>
        <div className="note-box warning">
          <strong>3. OAuth 2.0</strong><br/>
          Client ID + Secret → Authorization Server → Access Token<br/>
          Used for 3rd-party access. Supports scopes, refresh tokens.
        </div>
        <div className="note-box info">
          <strong>4. HMAC Signature</strong><br/>
          <code>X-Signature: sha256=...</code><br/>
          Webhook verification. Body is hashed with shared secret.
        </div>
      </div>

      <div className="code-block" style={{ marginTop: '1rem' }}>
        <span className="code-label">Integration Auth Patterns</span>
        <pre>{`// Pattern 1: API Key
const response = await fetch('https://api.crowdstrike.com/detections', {
  headers: { 'X-API-Key': process.env.CROWDSTRIKE_API_KEY }
});

// Pattern 2: OAuth 2.0 (Client Credentials Flow)
async function getOAuthToken(clientId, clientSecret, tokenUrl) {
  const res = await fetch(tokenUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });
  const { access_token, expires_in } = await res.json();
  return { token: access_token, expiresAt: Date.now() + expires_in * 1000 };
}

// Pattern 3: HMAC Webhook Verification
function verifyWebhookSignature(payload, signature, secret) {
  const crypto = require('crypto');
  const expected = 'sha256=' + crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
  return crypto.timingSafeEqual(
    Buffer.from(signature), Buffer.from(expected)
  );
}`}</pre>
      </div>
    </div>
  );
}

function IntegrationPipeline() {
  const [output, setOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const run = () => {
    setOutput([]);
    setIsRunning(true);
    const steps = [
      { delay: 300,  msg: '🔑 Step 1: Authenticate with Product A (CrowdStrike)...', type: 'info' },
      { delay: 600,  msg: '   → POST /oauth2/token → 200 OK → Bearer token received', type: '' },
      { delay: 900,  msg: '📥 Step 2: Pull detections from Product A...', type: 'info' },
      { delay: 1200, msg: '   → GET /detects/queries → Found 5 new detections', type: '' },
      { delay: 1500, msg: '   → GET /detects/entities → Fetched full detection details', type: '' },
      { delay: 1800, msg: '🔄 Step 3: Transform & normalize to unified schema...', type: 'info' },
      { delay: 2100, msg: '   → CrowdStrike severity 4 → mapped to "HIGH"', type: '' },
      { delay: 2400, msg: '   → Field mapping: DetectName → description', type: '' },
      { delay: 2700, msg: '   → Zod validation: ✅ All 5 events pass schema validation', type: '' },
      { delay: 3000, msg: '🔑 Step 4: Authenticate with Product B (Metron SIEM)...', type: 'info' },
      { delay: 3300, msg: '   → Using API Key: X-API-Key: mtk_***', type: '' },
      { delay: 3600, msg: '📤 Step 5: Push normalized events to Product B...', type: 'info' },
      { delay: 3900, msg: '   → POST /api/v1/events/bulk → 201 Created', type: '' },
      { delay: 4200, msg: '   → 5/5 events ingested successfully', type: '' },
      { delay: 4500, msg: '✅ Pipeline complete! 5 events transferred in 4.5s', type: 'result' },
    ];

    const newLogs: string[] = [];
    steps.forEach(step => {
      setTimeout(() => {
        newLogs.push(step.msg);
        setOutput([...newLogs]);
        if (step.type === 'result') setIsRunning(false);
      }, step.delay);
    });
  };

  return (
    <div className="concept-card" data-accent="green">
      <h2>🔗 Integration Pipeline: Product A → Product B</h2>
      <p><em>This is the core of the Round 2 task: Pull from one API, normalize, push to another.</em></p>

      <div className="code-block">
        <span className="code-label">Full Integration Pipeline</span>
        <pre>{`async function runIntegration(configA, configB) {
  // 1. AUTHENTICATE with source
  const tokenA = await getOAuthToken(configA.clientId, configA.secret, configA.tokenUrl);

  // 2. PULL data from Product A
  const rawEvents = await fetchDetections(configA.baseUrl, tokenA);

  // 3. NORMALIZE to unified schema
  const normalized = rawEvents.map(evt => normalize(configA.platform, evt));

  // 4. VALIDATE with Zod schema
  const validated = normalized.filter(evt => {
    const result = UnifiedAlertSchema.safeParse(evt);
    if (!result.success) logger.warn('Validation failed', result.error);
    return result.success;
  });

  // 5. PUSH to Product B (with retry)
  await pushWithRetry(configB.baseUrl, configB.apiKey, validated, {
    maxRetries: 3,
    backoffMs: 1000,
  });

  return { total: rawEvents.length, pushed: validated.length };
}`}</pre>
      </div>

      <div className="demo-container">
        <h4>Watch the Pipeline Execute</h4>
        <button className="btn btn-primary" onClick={run} disabled={isRunning}>
          {isRunning ? 'Running...' : '▶ Run Integration Pipeline'}
        </button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {output.length === 0 && <div className="log-line" style={{ color: '#64748b' }}>Click Run to simulate the integration...</div>}
          {output.map((line, i) => (
            <div key={i} className={`log-line ${
              line.includes('✅') ? 'info' : 
              line.includes('Step') ? 'warn' : ''
            }`}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function IntegrationErrorHandling() {
  const [output, setOutput] = useState<string[]>([]);

  const run = () => {
    // Simulate retry with exponential backoff
    const results: string[] = [];
    results.push('=== Retry with Exponential Backoff ===');
    results.push('');

    const maxRetries = 4;
    const baseDelay = 1000;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      const delay = baseDelay * Math.pow(2, attempt - 1);
      const jitter = Math.floor(Math.random() * 500);
      const totalDelay = delay + jitter;
      const success = attempt === 3; // Simulate success on 3rd try

      if (success) {
        results.push(`  ✅ Attempt ${attempt}: SUCCESS after ${totalDelay}ms wait`);
        break;
      } else {
        results.push(`  ❌ Attempt ${attempt}: FAILED (HTTP 503) → wait ${totalDelay}ms`);
      }
    }

    results.push('');
    results.push('=== Dead Letter Queue (DLQ) ===');
    results.push('');
    results.push('When all retries exhausted:');
    results.push('  1. Push failed event to DLQ (Redis/SQS/RabbitMQ)');
    results.push('  2. Alert ops team via webhook/Slack');
    results.push('  3. DLQ worker retries periodically');
    results.push('  4. Manual review dashboard for persistent failures');
    results.push('');
    results.push('=== Circuit Breaker Pattern ===');
    results.push('');
    results.push('  CLOSED → errors < threshold? Keep calling API');
    results.push('  OPEN   → errors > threshold? Stop calling, fail fast');
    results.push('  HALF   → after cooldown, try one request to test');
    setOutput(results);
  };

  return (
    <div className="concept-card" data-accent="orange">
      <h2>🔁 Error Handling: Retry, DLQ & Circuit Breaker</h2>
      <p><em>Critical for integration reliability — what happens when the target API is down?</em></p>

      <div className="code-block">
        <span className="code-label">Retry with Exponential Backoff</span>
        <pre>{`async function pushWithRetry(url, apiKey, events, config) {
  const { maxRetries = 3, backoffMs = 1000 } = config;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': apiKey,
        },
        body: JSON.stringify({ events }),
      });

      if (res.ok) return await res.json();
      if (res.status >= 500) throw new Error(\`Server error: \${res.status}\`);
      if (res.status === 429) {
        const retryAfter = res.headers.get('Retry-After');
        await sleep(parseInt(retryAfter || '5') * 1000);
        continue;
      }
      throw new Error(\`Client error: \${res.status}\`); // Don't retry 4xx
    } catch (err) {
      if (attempt === maxRetries) {
        await sendToDeadLetterQueue(events, err);
        throw err;
      }
      const delay = backoffMs * 2 ** (attempt - 1) + Math.random() * 500;
      await sleep(delay);
    }
  }
}`}</pre>
      </div>

      <div className="demo-container">
        <button className="btn btn-primary" onClick={run}>▶ Simulate Retry Logic</button>
        <div className="output-log" style={{ marginTop: '1rem' }}>
          {output.map((line, i) => (
            <div key={i} className={`log-line ${
              line.includes('✅') ? 'info' : 
              line.includes('❌') ? 'error' :
              line.includes('===') ? 'warn' : ''
            }`}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function IntegrationWebhook() {
  return (
    <div className="concept-card" data-accent="purple">
      <h2>🪝 Webhook Receiver with Queue-Based Processing</h2>
      <p><em>Accept incoming events at high volume (10k/min) without blocking or losing data.</em></p>

      <div className="code-block">
        <span className="code-label">Webhook Endpoint + Queue Architecture</span>
        <pre>{`// Express webhook receiver (lightweight — don't process here!)
app.post('/webhooks/:platform', async (req, res) => {
  // 1. VALIDATE signature (prevent spoofing)
  const isValid = verifySignature(
    JSON.stringify(req.body),
    req.headers['x-signature'],
    process.env[\`\${req.params.platform}_WEBHOOK_SECRET\`]
  );
  if (!isValid) return res.status(401).json({ error: 'Invalid signature' });

  // 2. IMMEDIATELY queue the raw event (don't process on this thread!)
  await queue.push({
    platform: req.params.platform,
    payload: req.body,
    receivedAt: Date.now(),
  });

  // 3. Return 200 FAST — webhook sender has timeout limits
  res.status(200).json({ received: true });
});

// WORKER PROCESS (separate from web server)
queue.process(async (job) => {
  const { platform, payload } = job.data;
  
  // 4. Normalize using platform-specific adapter
  const adapter = adapters[platform]; // e.g., adapters.crowdstrike
  const normalized = adapter.normalize(payload);
  
  // 5. Validate
  const result = UnifiedAlertSchema.safeParse(normalized);
  if (!result.success) {
    logger.warn('Validation failed', { platform, errors: result.error });
    return; // Don't crash worker
  }
  
  // 6. Store in database
  await db.alerts.insert(result.data);
  
  // 7. Fan out (if needed): notify dashboards, trigger automations
  await pubsub.publish('new-alert', result.data);
});`}</pre>
      </div>

      <div className="note-box info">
        <strong>Why Queue-Based?</strong> The webhook endpoint just validates + queues. Processing happens in a separate worker.
        This means: <strong>fast responses</strong> (webhook senders have timeouts), <strong>no data loss</strong> (queue persists),
        and <strong>scalability</strong> (add more workers independently).
      </div>
    </div>
  );
}

/* =============================================================================
   ROUND 3 — FACE-TO-FACE TECHNICAL INTERVIEW
   System design, approach explanation, logic extension questions
   ============================================================================= */

function SystemDesignQ1() {
  return (
    <div className="concept-card" data-accent="blue">
      <h2>🧱 Design: Alert Ingestion System (10k events/min)</h2>
      <p><em>&quot;Design a system that can ingest alerts from 250+ security platforms at 10k events/min.&quot;</em></p>

      <div className="code-block">
        <span className="code-label">Architecture</span>
        <pre>{`                   ┌──────────────┐
  Platforms ──────►│  API Gateway  │  (rate limiting, auth, routing)
  (250+ sources)   │  / Webhooks   │
                   └──────┬───────┘
                          │
                   ┌──────▼───────┐
                   │  Message      │  (Kafka / RabbitMQ / Redis Streams)
                   │  Queue        │  Buffer for burst handling
                   └──────┬───────┘
                          │
              ┌───────────┼───────────┐
         ┌────▼───┐  ┌────▼───┐  ┌────▼───┐
         │Worker 1│  │Worker 2│  │Worker N│  (Auto-scale)
         └────┬───┘  └────┬───┘  └────┬───┘
              │           │           │
         Normalize → Validate → Enrich
              │           │           │
              └───────────┼───────────┘
                          │
                   ┌──────▼───────┐
                   │  Database     │  (TimescaleDB / Elasticsearch)
                   │  + Cache      │  (Redis for recent alerts)
                   └──────┬───────┘
                          │
                   ┌──────▼───────┐
                   │  Real-time    │  (WebSocket → Dashboard)
                   │  Fanout       │  (Slack / PagerDuty alerts)
                   └──────────────┘`}</pre>
      </div>

      <div className="followup">
        <div className="followup-q">Key design decisions to mention:</div>
        <div className="followup-a">
          <strong>1. Why queue?</strong> Decouples ingestion from processing. Handles bursts without dropping events.<br/>
          <strong>2. Why adapters?</strong> Each platform has different schemas. Adapter pattern isolates transformations.<br/>
          <strong>3. Why workers?</strong> Horizontally scalable. Add more workers during peak load.<br/>
          <strong>4. Why DLQ?</strong> Failed events go to Dead Letter Queue for manual review, not lost forever.<br/>
          <strong>5. Why cache?</strong> Dashboard needs recent alerts fast. Redis TTL for last 24h of data.
        </div>
      </div>
    </div>
  );
}

function SystemDesignQ2() {
  return (
    <div className="concept-card" data-accent="green">
      <h2>🔌 How Would You Add a New Platform Connector?</h2>
      <p><em>&quot;We just signed a deal with Palo Alto. Walk me through adding their integration.&quot;</em></p>

      <div className="code-block">
        <span className="code-label">New Connector Checklist</span>
        <pre>{`// Step 1: Read API docs → understand auth, endpoints, schemas
// Step 2: Create adapter in /adapters/palo-alto.ts

interface PlatformAdapter {
  name: string;
  authenticate(): Promise<AuthToken>;
  fetchEvents(since: Date): Promise<RawEvent[]>;
  normalize(raw: RawEvent): UnifiedAlert;
  healthCheck(): Promise<boolean>;
}

// Step 3: Implement the adapter
export class PaloAltoAdapter implements PlatformAdapter {
  name = 'palo-alto';

  async authenticate() {
    // Palo Alto uses API Key + HMAC
    return { token: this.apiKey, type: 'api-key' };
  }

  async fetchEvents(since: Date) {
    const res = await fetch(\`\${this.baseUrl}/incidents?createdAfter=\${since.toISOString()}\`, {
      headers: { 'X-PAN-KEY': this.apiKey },
    });
    return res.json();
  }

  normalize(raw: PaloAltoEvent): UnifiedAlert {
    return {
      id: raw.inc_id,
      source: 'palo-alto',
      host: raw.hostname,
      severity: this.mapSeverity(raw.severity),  // Platform-specific mapping
      description: raw.description,
      timestamp: raw.create_time,
    };
  }
}

// Step 4: Register in adapter registry
adapterRegistry.register('palo-alto', new PaloAltoAdapter(config));

// Step 5: Write tests (unit + integration)
// Step 6: Test in sandbox with sample data
// Step 7: Deploy behind feature flag
// Step 8: Monitor error rates for 48h before full rollout`}</pre>
      </div>

      <div className="note-box success">
        💡 <strong>Key points to emphasize:</strong> Each adapter is <strong>isolated</strong> — if Palo Alto&apos;s API changes,
        only their adapter breaks. The rest of the 250+ integrations are unaffected. This is the power of the
        <strong> Adapter Pattern + Strategy Pattern</strong>.
      </div>
    </div>
  );
}

function TechnicalQA() {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setRevealed(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const questions = [
    {
      id: 'q1',
      q: 'How do you handle authentication failures in integrations?',
      a: `1. Detect: Check for 401/403 responses after API calls.
2. Retry with fresh token: Token might be expired → re-authenticate, get new token, retry.
3. If re-auth fails: Mark connector as "auth_failed", alert ops team.
4. Don't block other integrations: One connector failing shouldn't stop the pipeline.
5. Cooldown: Don't hammer the auth endpoint — exponential backoff.
6. Monitoring: Dashboard showing connector health status per platform.`,
    },
    {
      id: 'q2',
      q: 'How would you ensure data consistency when pushing to Product B?',
      a: `1. Idempotency: Use Idempotency-Key header. If same event is pushed twice, Product B deduplicates.
2. Transaction-like behavior: Push batch → verify count → if mismatch, retry failed items.
3. Checksums: SHA256 hash of event payload to detect corruption.
4. Ordering: Use timestamps + sequence numbers for ordered processing.
5. Acknowledgment: Only mark events as "synced" AFTER receiving 200 from Product B.
6. Reconciliation job: Periodic job compares source and destination counts.`,
    },
    {
      id: 'q3',
      q: 'How do you handle rate limiting from third-party APIs?',
      a: `1. Respect rate limits: Read X-RateLimit-Remaining and X-RateLimit-Reset headers.
2. Preemptive throttling: Track request count, slow down BEFORE hitting the limit.
3. Retry-After header: If 429 received, wait exactly the specified duration.
4. Queue-based: Queue API calls and process at a controlled rate (token bucket).
5. Batch APIs: If available, use bulk endpoints to reduce request count.
6. Cache: Cache responses to avoid redundant API calls.`,
    },
    {
      id: 'q4',
      q: 'Explain your approach to the integration assignment you submitted.',
      a: `STRUCTURE YOUR ANSWER:
1. Requirements: "I needed to pull data from Product A and push to Product B."
2. Architecture: "I chose [queue-based / direct] approach because..."
3. Auth: "Product A used OAuth, Product B used API Key. I implemented both."
4. Data flow: "Fetch → Normalize (adapter pattern) → Validate (Zod) → Push"
5. Error handling: "Retry with backoff for 5xx, DLQ for persistent failures."
6. Testing: "Unit tests for adapters, integration test with mock API."
7. Trade-offs: "I chose X over Y because of [time/complexity/reliability]."`,
    },
    {
      id: 'q5',
      q: 'How would you scale this integration to handle 100x the current load?',
      a: `1. Horizontal scaling: Add more worker instances behind a load balancer.
2. Message queue: Kafka partitions for parallel processing (partition by platform/tenant).
3. Database: Read replicas for dashboards, write-optimized primary for ingestion.
4. Caching: Redis for dedup checks, recent query results, connector configs.
5. Batch processing: Aggregate events and push in bulk instead of one-by-one.
6. Connection pooling: Reuse HTTP connections to target APIs.
7. Async I/O: Use event-driven architecture (Node.js event loop / Python asyncio).
8. Monitoring: Auto-scale based on queue depth metrics.`,
    },
    {
      id: 'q6',
      q: 'How do you monitor and alert on integration failures?',
      a: `1. Health checks: Each connector has a /health endpoint — check every 60s.
2. Metrics: Track per-connector: events/sec, error rate, latency, queue depth.
3. Alerting tiers:
   - WARNING: Error rate > 5% → Slack notification
   - CRITICAL: Connector down > 5min → PagerDuty page
   - FATAL: Queue depth growing unbounded → Auto-scale + page on-call
4. Dashboard: Real-time view of all 250+ connectors with status indicators.
5. Log aggregation: Structured logs (JSON) → ELK/Datadog for searchability.
6. SLAs: Define expected uptime per connector (e.g., 99.5%).`,
    },
    {
      id: 'q7',
      q: 'What security best practices do you follow when building integrations?',
      a: `1. Secrets: NEVER hardcode. Use env vars / Vault / AWS Secrets Manager.
2. TLS: All API calls over HTTPS. Verify certificates.
3. Least privilege: Each connector only has permissions it needs.
4. Input validation: Validate ALL incoming data with schemas (Zod/Pydantic).
5. Audit logging: Log who accessed what, when. Immutable audit trail.
6. Token rotation: Auto-rotate API keys and tokens on a schedule.
7. CORS: Strict origin whitelisting on webhook endpoints.
8. Rate limiting: Protect your own endpoints from abuse.
9. Dependency scanning: npm audit / Snyk for vulnerability detection.
10. Error messages: Never expose internal details in API responses.`,
    },
    {
      id: 'q8',
      q: 'How would you design a multi-tenant connector system?',
      a: `1. Tenant isolation: Each tenant has their own credentials, configs, and data.
2. Config per tenant: Store in DB — { tenantId, platform, apiKey, webhookUrl, settings }.
3. Queue isolation: Either separate queues per tenant or tenant-tagged messages.
4. Rate limiting: Per-tenant limits to prevent one tenant from starving others.
5. Data segregation: Tenant ID in every record. Query always filters by tenant.
6. Noisy neighbor: Monitor per-tenant resource usage, apply fair queuing.
7. Onboarding: Self-service API to add new tenants: POST /tenants/{id}/connectors
8. Billing: Track events processed per tenant for usage-based pricing.`,
    },
  ];

  return (
    <div className="concept-card" data-accent="red">
      <h2>❓ Round 3: Technical Q&A (Click to Reveal Answers)</h2>
      <p><em>These are the types of questions asked in the face-to-face round. Practice explaining each one aloud.</em></p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {questions.map((q) => (
          <div key={q.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
            <button
              className="btn btn-sm"
              onClick={() => toggle(q.id)}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '0.75rem',
                background: revealed[q.id] ? 'rgba(96, 165, 250, 0.1)' : 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: 600,
              }}
            >
              {revealed[q.id] ? '▼' : '▶'} {q.q}
            </button>
            {revealed[q.id] && (
              <div className="note-box info" style={{ margin: '0 0.75rem 0.75rem', whiteSpace: 'pre-line', fontSize: '0.85rem' }}>
                {q.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function InterviewTips() {
  return (
    <div className="concept-card" data-accent="green">
      <h2>💡 Metron Labs — Key Things to Remember</h2>

      <div className="grid-2" style={{ gap: '1rem' }}>
        <div className="note-box info">
          <strong>🏗️ Architecture Keywords</strong><br/>
          Adapter Pattern, Event-Driven, Queue-Based, Microservices,
          DLQ (Dead Letter Queue), Circuit Breaker, Idempotency,
          Horizontal Scaling, Fan-out/Fan-in
        </div>
        <div className="note-box success">
          <strong>🛠️ Tech Stack to Mention</strong><br/>
          TypeScript/Node.js, Python/FastAPI, React/Next.js,
          Kafka/Redis/RabbitMQ, Docker/K8s, AWS (Lambda, SQS, S3),
          Jest/Cypress, Zod/Pydantic, PostgreSQL/Elasticsearch
        </div>
        <div className="note-box warning">
          <strong>🎯 What They Value</strong><br/>
          • Logic and problem-solving approach<br/>
          • Clean code and error handling<br/>
          • Understanding of integration patterns<br/>
          • Security-first mindset<br/>
          • Ability to explain trade-offs
        </div>
        <div className="note-box info">
          <strong>⚡ Quick Wins to Impress</strong><br/>
          • Mention working with 250+ platforms<br/>
          • Talk about adapter pattern unprompted<br/>
          • Discuss DLQ before they ask about failures<br/>
          • Mention Zod for runtime validation<br/>
          • Bring up multi-tenancy considerations
        </div>
      </div>

      <div className="followup" style={{ marginTop: '1rem' }}>
        <div className="followup-q">Remember the 3 rounds:</div>
        <div className="followup-a">
          <strong>Round 1 (Coding):</strong> Focus on clean logic, proper data structures (Map, Set), and O(n) thinking.<br/>
          <strong>Round 2 (Integration):</strong> Show you understand auth flows, error handling, and data normalization.<br/>
          <strong>Round 3 (Face-to-Face):</strong> Explain your approach clearly. Think aloud. Discuss trade-offs. Ask clarifying questions.
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   MAIN PAGE COMPONENT
   ============================================================================= */
export default function MetronLabsPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">Metron Labs Security — Full-Stack Interview</span>
        <h1 className="page-title">Metron Labs Interview Preparation</h1>
        <p className="page-subtitle">
          Complete preparation for all 3 rounds: online coding test, integration task,
          and face-to-face technical interview. Focused on real integration and security scenarios.
        </p>
      </div>

      {/* Round 1 */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: 'var(--accent-blue)', marginBottom: '1rem', fontSize: '1.4rem' }}>
          📝 Round 1 — Online Coding Test
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
          HackerRank-style problems. Focus: string parsing, array/map operations, sorting/searching.
          These are integration-flavored — not generic DSA.
        </p>
        <div className="stagger-children">
          <CodingChallenge1 />
          <CodingChallenge2 />
          <CodingChallenge3 />
          <CodingChallenge4 />
          <CodingChallenge5 />
          <CodingChallenge6 />
        </div>
      </div>

      {/* Round 2 */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: 'var(--accent-green)', marginBottom: '1rem', fontSize: '1.4rem' }}>
          🔗 Round 2 — Integration Task & Code Review
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
          Build an API integration: pull data from Product A, normalize, push to Product B.
          Authentication, error handling, and code quality are evaluated.
        </p>
        <div className="stagger-children">
          <IntegrationAuth />
          <IntegrationPipeline />
          <IntegrationErrorHandling />
          <IntegrationWebhook />
        </div>
      </div>

      {/* Round 3 */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: 'var(--accent-red)', marginBottom: '1rem', fontSize: '1.4rem' }}>
          🎤 Round 3 — Face-to-Face Technical Interview
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
          System design, approach explanation, and &quot;how would you add X?&quot; questions.
          Practice explaining these aloud — clarity matters.
        </p>
        <div className="stagger-children">
          <SystemDesignQ1 />
          <SystemDesignQ2 />
          <TechnicalQA />
          <InterviewTips />
        </div>
      </div>
    </div>
  );
}
