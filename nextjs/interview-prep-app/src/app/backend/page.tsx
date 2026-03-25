'use client';

export default function BackendPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">Node.js & Infrastructure</span>
        <h1 className="page-title">Backend & Node.js</h1>
        <p className="page-subtitle">
          Deep dive into Node.js architecture, asynchronous patterns, and backend system design.
        </p>
      </div>

      <div className="stagger-children">
        {/* Node.js Architecture */}
        <div className="concept-card" data-accent="green">
          <h2>🏗️ Node.js Architecture (Q27)</h2>
          <p>How does Node.js handle thousands of concurrent connections with a single thread?</p>
          <div className="note-box info">
            <strong>The Secret:</strong> Non-blocking I/O + Libuv (Event Loop).
          </div>
          <div className="followup">
            <div className="followup-a">
              Explain that while JavaScript is single-threaded, <strong>Libuv</strong> provides a thread pool 
              for heavy tasks like File I/O, DNS, and Crypto. I/O operations are delegated to the OS, 
              and Node.js just waits for the callback.
            </div>
          </div>
        </div>

        {/* Worker Threads vs Clusters */}
        <div className="concept-card" data-accent="blue">
          <h2>🏘️ Clusters vs Worker Threads (Q28)</h2>
          <table className="comparison-table">
            <thead>
              <tr><th>Feature</th><th>Cluster Module</th><th>Worker Threads</th></tr>
            </thead>
            <tbody>
              <tr><td>Process</td><td>Multiple processes (fork)</td><td>One process, multiple threads</td></tr>
              <tr><td>Memory</td><td>Isolated (Each has own memory)</td><td>Shared memory! (SharedArrayBuffer)</td></tr>
              <tr><td>Use Case</td><td>HTTP Load balancing (multi-core)</td><td>CPU-intensive tasks (image processing)</td></tr>
              <tr><td>Communication</td><td>IPC (Inter-Process Comm)</td><td>MessagePort / Shared memory</td></tr>
            </tbody>
          </table>
        </div>

        {/* Middleware */}
        <div className="concept-card" data-accent="purple">
          <h2>🥪 Express Middleware (Q29)</h2>
          <p>Middleware are functions that have access to the <code>req</code>, <code>res</code>, and <code>next</code> objects.</p>
          <div className="code-block">
            <pre>{`// Simple Logger Middleware
app.use((req, res, next) => {
  console.log(\`\${req.method} \${req.url}\`);
  next(); // Pass control to the next middleware
});

// Error-handling middleware (4 arguments!)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});`}</pre>
          </div>
        </div>

        {/* Node.js Streams */}
        <div className="concept-card" data-accent="orange">
          <h2>🌊 Node.js Streams (Q30)</h2>
          <p>Crucial for handling large data without consuming massive RAM.</p>
          <div className="note-box success">
            <strong>Key Benefit:</strong> Read/write data piece by piece (chunks).
          </div>
          <div className="code-block">
            <pre>{`const fs = require('fs');
const readableStream = fs.createReadStream('large_file.json');
const writableStream = fs.createWriteStream('copy.json');

// Pipe: connecting the streams
readableStream.pipe(writableStream);

// Handling events
readableStream.on('data', chunk => console.log('Chunk received:', chunk.length));
readableStream.on('end', () => console.log('Finished reading file.'));`}</pre>
          </div>
        </div>

        {/* Rapid Fire Backend */}
        <div className="concept-card" data-accent="red">
          <h2>⚡ Backend Q&A (Metron Favourites)</h2>
          <ul className="list-disc" style={{ marginLeft: '1.5rem' }}>
            <li><strong>Q31: What is 'callback hell'?</strong> Deeply nested callbacks. Fixed with Promises and async/await.</li>
            <li><strong>Q32: NPM vs NPX?</strong> npm installs/manages packages. npx executes packages (runs them once without installing globally).</li>
            <li><strong>Q33: Process.nextTick() vs setImmediate()?</strong> nextTick() runs at the end of the current phase. setImmediate() runs in the Check phase of the event loop.</li>
            <li><strong>Q34: How to handle large JSON in Node?</strong> Use <code>JSONStream</code> or similar libraries to parse chunk by chunk.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
