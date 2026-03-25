'use client';

export default function PythonPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">Django & FastAPI</span>
        <h1 className="page-title">Python for Backends</h1>
        <p className="page-subtitle">
          Mastering modern Python backend development, including asynchronous programming and data validation.
        </p>
      </div>

      <div className="stagger-children">
        {/* Django vs FastAPI */}
        <div className="concept-card" data-accent="green">
          <h2>🆚 Django vs FastAPI (Q47)</h2>
          <table className="comparison-table">
            <thead>
              <tr><th>Feature</th><th>Django</th><th>FastAPI</th></tr>
            </thead>
            <tbody>
              <tr><td>Architecture</td><td>Monolithic (Batteries included)</td><td>Micro-framework (Modular)</td></tr>
              <tr><td>Performance</td><td>Moderate (Synchronous)</td><td>High (Asynchronous/uvicorn)</td></tr>
              <tr><td>ORM</td><td>Django ORM (Built-in)</td><td>SQLAlchemy / Tortoise (External)</td></tr>
              <tr><td>Best For</td><td>Rapid dev, complex admin panels</td><td>High-performance APIs, microservices</td></tr>
            </tbody>
          </table>
        </div>

        {/* Global Interpreter Lock (GIL) */}
        <div className="concept-card" data-accent="blue">
          <h2>🔒 Global Interpreter Lock (GIL) (Q48)</h2>
          <p>The GIL is a mutex that protects access to Python objects, preventing multiple threads from executing Python bytecodes at once.</p>
          <div className="note-box warning">
            <strong>Impact:</strong> Python is not truly multi-threaded for CPU-bound tasks in a single process.
          </div>
          <div className="followup">
            <div className="followup-a">
              To bypass the GIL, use the <code>multiprocessing</code> module to spawn separate processes, 
              each with its own GIL. For I/O tasks, <code>asyncio</code> is the standard!
            </div>
          </div>
        </div>

        {/* Pydantic & Data Validation */}
        <div className="concept-card" data-accent="purple">
          <h2>🛡️ Pydantic & Data Validation (Q49)</h2>
          <p>Pydantic uses Python type hints for runtime data validation and serialization.</p>
          <div className="code-block">
            <pre>{`from pydantic import BaseModel, EmailStr, Field

class User(BaseModel):
    id: int
    name: str = Field(..., min_length=2)
    email: EmailStr

# Automatic validation and clear error messages!
user = User(id=1, name="John", email="john@example.com")
print(user.model_dump_json())`}</pre>
          </div>
        </div>

        {/* Asyncio in Python */}
        <div className="concept-card" data-accent="orange">
          <h2>⚙️ Asyncio (Q50)</h2>
          <div className="code-block">
            <pre>{`import asyncio

async def fetch_data():
    await asyncio.sleep(1) # Non-blocking sleep
    return {"data": "success"}

async def main():
    # Run multiple tasks concurrently!
    results = await asyncio.gather(fetch_data(), fetch_data())
    print(results)

asyncio.run(main())`}</pre>
          </div>
        </div>

        {/* Rapid Fire Python */}
        <div className="concept-card" data-accent="red">
          <h2>⚡ Python Q&A (Metron Favourites)</h2>
          <ul className="list-disc" style={{ marginLeft: '1.5rem' }}>
            <li><strong>Q51: List vs Tuple?</strong> List is mutable (changeable). Tuple is immutable (fixed).</li>
            <li><strong>Q52: Pytest vs Unittest?</strong> Pytest is more concise, supports fixtures, and is the industry standard.</li>
            <li><strong>Q53: What is a decorator?</strong> A function that takes another function and extends its behavior without explicitly modifying it.</li>
            <li><strong>Q54: Dictionary vs Set?</strong> both use hash tables, but Dict stores key-value pairs, while Set stores unique keys only.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
