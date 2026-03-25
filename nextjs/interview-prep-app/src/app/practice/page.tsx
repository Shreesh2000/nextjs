/* =============================================================================
   PRACTICE PAGE — Interactive Coding Challenges
   
   CHALLENGES:
   1. Timer with Pause/Resume/Reset
   2. Progress Bar (animates to screen width)
   3. Search Filter with debouncing
   4. Login Form with validation
   5. CSS Diagonal Boxes
   6. Data Fetching from API
   ============================================================================= */

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/* =============================================================================
   CHALLENGE 1: Timer with Pause/Resume/Reset
   
   INTERVIEW CONCEPTS DEMONSTRATED:
   - useRef for timer ID (persists without re-render)
   - useEffect cleanup for clearing intervals
   - setInterval vs setTimeout
   - Functional setState (prev => prev + 1)
   ============================================================================= */
function TimerChallenge() {
  const [time, setTime] = useState(0); // Time in centiseconds
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      // setInterval fires callback repeatedly at the specified interval
      intervalRef.current = setInterval(() => {
        // INTERVIEW CONCEPT: Functional updater
        // Must use prev => prev + 1, NOT time + 1
        // Because 'time' would be stale (closure captures initial value)
        setTime(prev => prev + 1);
      }, 10); // Every 10ms = centisecond precision
    }

    // CLEANUP: Clear interval on unmount or when isRunning changes
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]); // Re-run when play/pause changes

  const formatTime = (cs: number) => {
    const minutes = Math.floor(cs / 6000);
    const seconds = Math.floor((cs % 6000) / 100);
    const centiseconds = cs % 100;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
  };

  return (
    <div className="concept-card" data-accent="blue">
      <h2>⏱️ Challenge: Timer with Pause/Resume</h2>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
        Demonstrates: useRef for interval ID, useEffect cleanup, functional setState
      </p>

      <div className="timer-display">{formatTime(time)}</div>

      <div className="timer-controls">
        <button className="btn btn-primary" onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? '⏸ Pause' : '▶ Start'}
        </button>
        <button className="btn btn-danger" onClick={() => { setIsRunning(false); setTime(0); }}>
          ⏹ Reset
        </button>
        <button className="btn btn-secondary" onClick={() => setTime(prev => prev)}>
          🔖 Lap: {formatTime(time)}
        </button>
      </div>
    </div>
  );
}

/* =============================================================================
   CHALLENGE 2: Progress Bar (animates to full width)
   
   INTERVIEW CONCEPTS:
   - CSS animations with JS control
   - setInterval for progress updates
   - Conditional rendering
   ============================================================================= */
function ProgressBarChallenge() {
  const [progress, setProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startProgress = () => {
    setProgress(0);
    setIsAnimating(true);
  };

  useEffect(() => {
    if (isAnimating) {
      intervalRef.current = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(intervalRef.current!);
            setIsAnimating(false);
            return 100;
          }
          return prev + 1;
        });
      }, 30); // ~3 seconds to complete
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isAnimating]);

  return (
    <div className="concept-card" data-accent="green">
      <h2>📊 Challenge: Progress Bar</h2>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
        Demonstrates: CSS width animation, setInterval, conditional styling
      </p>

      <div className="progress-bar-container">
        <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
      </div>
      <div style={{ textAlign: 'center', margin: '0.5rem 0', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--accent-blue)' }}>
        {progress}%
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
        <button className="btn btn-primary btn-sm" onClick={startProgress} disabled={isAnimating}>
          {progress === 100 ? '↻ Restart' : '▶ Start'}
        </button>
        <button className="btn btn-secondary btn-sm" onClick={() => { setIsAnimating(false); setProgress(0); }}>
          Reset
        </button>
      </div>
    </div>
  );
}

/* =============================================================================
   CHALLENGE 3: Search Filter with Debouncing
   
   INTERVIEW CONCEPTS:
   - Custom useDebounce hook
   - Array.filter for search
   - Controlled input
   ============================================================================= */
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer); // Cleanup prevents memory leaks!
  }, [value, delay]);

  return debouncedValue;
}

function SearchFilterChallenge() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);
  const [searchCount, setSearchCount] = useState(0);

  const items = [
    { id: 1, name: 'React', category: 'Library' },
    { id: 2, name: 'Next.js', category: 'Framework' },
    { id: 3, name: 'TypeScript', category: 'Language' },
    { id: 4, name: 'JavaScript', category: 'Language' },
    { id: 5, name: 'Redux', category: 'State Management' },
    { id: 6, name: 'Vue.js', category: 'Framework' },
    { id: 7, name: 'Angular', category: 'Framework' },
    { id: 8, name: 'Node.js', category: 'Runtime' },
    { id: 9, name: 'GraphQL', category: 'Query Language' },
    { id: 10, name: 'Webpack', category: 'Bundler' },
    { id: 11, name: 'Babel', category: 'Transpiler' },
    { id: 12, name: 'Jest', category: 'Testing' },
  ];

  useEffect(() => {
    if (debouncedSearch) setSearchCount(prev => prev + 1);
  }, [debouncedSearch]);

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    item.category.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <div className="concept-card" data-accent="purple">
      <h2>🔍 Challenge: Search Filter (Debounced)</h2>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
        Demonstrates: custom useDebounce hook, Array.filter, controlled inputs
      </p>

      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search technologies..."
        />
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', margin: '0.5rem 0', fontSize: '0.75rem' }}>
        <span className="badge badge-blue">{filteredItems.length} results</span>
        <span className="badge badge-green">Search API calls: {searchCount}</span>
      </div>

      <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
        {filteredItems.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-glass)', fontSize: '0.85rem' }}>
            <span>{item.name}</span>
            <span className="badge badge-purple">{item.category}</span>
          </div>
        ))}
        {filteredItems.length === 0 && (
          <div style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            No results found
          </div>
        )}
      </div>
    </div>
  );
}

/* =============================================================================
   CHALLENGE 4: Login Form with Validation
   
   INTERVIEW CONCEPTS:
   - Controlled form inputs
   - Real-time validation
   - Form submission handling
   - Error state management
   ============================================================================= */
function LoginFormChallenge() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (field: string, value: string) => {
    const newErrors = { ...errors };

    if (field === 'email') {
      if (!value) newErrors.email = 'Email is required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) newErrors.email = 'Invalid email format';
      else delete newErrors.email;
    }

    if (field === 'password') {
      if (!value) newErrors.password = 'Password is required';
      else if (value.length < 6) newErrors.password = 'Min 6 characters';
      else if (!/[A-Z]/.test(value)) newErrors.password = 'Must contain uppercase';
      else if (!/[0-9]/.test(value)) newErrors.password = 'Must contain a number';
      else delete newErrors.password;
    }

    setErrors(newErrors);
  };

  const handleChange = (field: 'email' | 'password', value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    validate(field, value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    validate('email', form.email);
    validate('password', form.password);
    if (!errors.email && !errors.password && form.email && form.password) {
      setSubmitted(true);
    }
  };

  return (
    <div className="concept-card" data-accent="orange">
      <h2>📝 Challenge: Login Form with Validation</h2>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
        Demonstrates: controlled inputs, real-time validation, form handling, error states
      </p>

      {submitted ? (
        <div className="note-box success">
          ✅ Login successful! Email: {form.email}
          <br/>
          <button className="btn btn-sm btn-secondary" style={{ marginTop: '0.5rem' }}
            onClick={() => { setSubmitted(false); setForm({ email: '', password: '' }); }}>
            Reset
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" value={form.email}
              onChange={e => handleChange('email', e.target.value)}
              placeholder="your@email.com"
              style={errors.email ? { borderColor: 'var(--accent-red)' } : {}} />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" value={form.password}
              onChange={e => handleChange('password', e.target.value)}
              placeholder="Min 6 chars, 1 uppercase, 1 number"
              style={errors.password ? { borderColor: 'var(--accent-red)' } : {}} />
            {errors.password && <div className="form-error">{errors.password}</div>}
          </div>
          <button className="btn btn-primary" type="submit" style={{ width: '100%' }}>Sign In</button>
        </form>
      )}
    </div>
  );
}

/* =============================================================================
   CHALLENGE 5: CSS Diagonal Boxes
   
   INTERVIEW CONCEPT: CSS Positioning
   - position: relative → establishes positioning context
   - position: absolute → positioned relative to nearest positioned ancestor
   - Using top/left/right/bottom + transform for centering
   ============================================================================= */
function DiagonalBoxesChallenge() {
  return (
    <div className="concept-card" data-accent="pink">
      <h2>🟦 Challenge: 3 Diagonal Boxes (CSS)</h2>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
        Demonstrates: CSS positioning (relative + absolute), transform: translate
      </p>

      <div className="code-block">
        <pre>{`/* Parent: position: relative (creates positioning context) */
.parent { position: relative; width: 300px; height: 300px; }

/* Children: position: absolute */
.box:nth-child(1) { top: 20px; left: 20px; }           /* Top-left */
.box:nth-child(2) { top: 50%; left: 50%;
                     transform: translate(-50%, -50%); } /* Center */
.box:nth-child(3) { bottom: 20px; right: 20px; }        /* Bottom-right */`}</pre>
      </div>

      <div className="demo-container">
        <h4>Result</h4>
        <div className="diagonal-parent">
          <div className="diagonal-box">1</div>
          <div className="diagonal-box">2</div>
          <div className="diagonal-box">3</div>
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   CHALLENGE 6: Data Fetching from API
   ============================================================================= */
function DataFetchChallenge() {
  const [users, setUsers] = useState<Array<{id: number; name: string; email: string}>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setUsers(data.slice(0, 5));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="concept-card" data-accent="red">
      <h2>🌐 Challenge: Data Fetching from API</h2>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
        Demonstrates: async/await, error handling, loading states, try/catch/finally
      </p>

      <button className="btn btn-primary btn-sm" onClick={fetchUsers} disabled={loading}>
        {loading ? 'Loading...' : '📡 Fetch Users'}
      </button>

      {error && <div className="note-box warning" style={{ marginTop: '0.5rem' }}>❌ {error}</div>}

      {users.length > 0 && (
        <div style={{ marginTop: '0.5rem' }}>
          {users.map(user => (
            <div key={user.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-glass)', fontSize: '0.85rem' }}>
              <span>{user.name}</span>
              <span style={{ color: 'var(--text-muted)' }}>{user.email}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PracticePage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">Coding Challenges</span>
        <h1 className="page-title">Practice: Interview Challenges</h1>
        <p className="page-subtitle">
          Timer, progress bar, search filter, login form validation,
          CSS positioning, and API data fetching — all with detailed comments.
        </p>
      </div>

      <div className="stagger-children">
        <TimerChallenge />
        <ProgressBarChallenge />
        <SearchFilterChallenge />
        <LoginFormChallenge />
        <DiagonalBoxesChallenge />
        <DataFetchChallenge />
      </div>
    </div>
  );
}
