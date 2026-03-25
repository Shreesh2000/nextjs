'use client';

export default function DsaPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">Algorithms & Logic</span>
        <h1 className="page-title">Data Structures & Algorithms</h1>
        <p className="page-subtitle">
          Essential problem-solving techniques and data structures for full-stack engineering interviews.
        </p>
      </div>

      <div className="stagger-children">
        {/* Big O Complexity */}
        <div className="concept-card" data-accent="blue">
          <h2>📊 Big O Complexity (Q85)</h2>
          <p>Analyzing the performance of algorithms as input size <code>n</code> grows.</p>
          <table className="comparison-table">
            <thead>
              <tr><th>Complexity</th><th>Name</th><th>Example</th></tr>
            </thead>
            <tbody>
              <tr><td>O(1)</td><td>Constant</td><td>Accessing array index</td></tr>
              <tr><td>O(log n)</td><td>Logarithmic</td><td>Binary search</td></tr>
              <tr><td>O(n)</td><td>Linear</td><td>Looping through array</td></tr>
              <tr><td>O(n log n)</td><td>Log-linear</td><td>Merge sort/Quick sort</td></tr>
              <tr><td>O(n²)</td><td>Quadratic</td><td>Nested loops</td></tr>
            </tbody>
          </table>
        </div>

        {/* Floyd's Cycle Detection */}
        <div className="concept-card" data-accent="purple">
          <h2>🐢 Floyd&apos;s Tortoise and Hare (Q92)</h2>
          <p>Detecting a cycle in a linked list using two pointers moving at different speeds.</p>
          <div className="note-box info">
            <strong>The Logic:</strong>
            <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li><strong>Slow:</strong> moves 1 step at a time.</li>
              <li><strong>Fast:</strong> moves 2 steps at a time.</li>
              <li>If they meet → <strong>Cycle detected!</strong></li>
            </ul>
          </div>
          <p style={{ marginTop: '1rem' }}>Complexity: <strong>O(n) time, O(1) space</strong>.</p>
        </div>

        {/* Two Sum (O(n)) */}
        <div className="concept-card" data-accent="green">
          <h2>🎯 Two Sum (Q88)</h2>
          <p>Find indices of two numbers that add up to a specific target.</p>
          <div className="code-block">
            <pre>{`function twoSum(nums, target) {
  const map = new Map(); // Store: Value -> Index
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
}
// O(n) time, O(n) space`}</pre>
          </div>
        </div>

        {/* Flatten Array */}
        <div className="concept-card" data-accent="orange">
          <h2>📦 Flatten Deeply Nested Array (Q89)</h2>
          <div className="code-block">
            <pre>{`function flatten(arr) {
  return arr.reduce((acc, val) => 
    acc.concat(Array.isArray(val) ? flatten(val) : val), []);
}
// Native (ES2019): arr.flat(Infinity)`}</pre>
          </div>
        </div>

        {/* First Non-Repeating Char */}
        <div className="concept-card" data-accent="red">
          <h2>🔤 First Non-Repeating Character (Q90)</h2>
          <div className="code-block">
            <pre>{`function firstNonRepeating(str) {
  const freq = {};
  for (const c of str) freq[c] = (freq[c] || 0) + 1;
  for (const c of str) if (freq[c] === 1) return c;
  return null;
}
// O(n) time / O(unique_chars) space`}</pre>
          </div>
        </div>

        {/* Reverse String */}
        <div className="concept-card" data-accent="blue">
          <h2>🔄 Reverse String (No built-in methods) (Q91)</h2>
          <div className="code-block">
            <pre>{`function reverse(str) {
  let result = '';
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}
// O(n) time / O(n) space (strings are immutable in JS)`}</pre>
          </div>
        </div>

        {/* Sorting Complexity */}
        <div className="concept-card" data-accent="purple">
          <h2>⚡ Sorting Complexity (Q87)</h2>
          <ul className="list-disc" style={{ marginLeft: '1.5rem' }}>
            <li><strong>Merge Sort:</strong> O(n log n) stable, O(n) space.</li>
            <li><strong>Quick Sort:</strong> O(n log n) average, O(n²) worst, O(log n) space.</li>
            <li><strong>Heap Sort:</strong> O(n log n), O(1) space.</li>
            <li><strong>Bubble Sort:</strong> O(n²) — avoid in production!</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
