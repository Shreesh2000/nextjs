/* =============================================================================
   STATE MANAGEMENT PAGE
   
   CONCEPTS: Context API, Redux, Redux Saga, useReducer, prop drilling, 
   data flow patterns, Zustand comparison
   ============================================================================= */

'use client';

import { useState, useReducer, createContext, useContext, useMemo, useCallback } from 'react';

/* ============================================================================= 
   MINI REDUX DEMO with useReducer
   ============================================================================= */
type TodoAction =
  | { type: 'ADD'; text: string }
  | { type: 'TOGGLE'; id: number }
  | { type: 'DELETE'; id: number };

interface Todo { id: number; text: string; done: boolean; }

function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: Date.now(), text: action.text, done: false }];
    case 'TOGGLE':
      return state.map(t => t.id === action.id ? { ...t, done: !t.done } : t);
    case 'DELETE':
      return state.filter(t => t.id !== action.id);
    default:
      return state;
  }
}

function UseReducerDemo() {
  const [todos, dispatch] = useReducer(todoReducer, [
    { id: 1, text: 'Learn useReducer', done: true },
    { id: 2, text: 'Understand dispatch', done: false },
  ]);
  const [newTodo, setNewTodo] = useState('');

  const addTodo = () => {
    if (newTodo.trim()) {
      dispatch({ type: 'ADD', text: newTodo });
      setNewTodo('');
    }
  };

  return (
    <div className="concept-card" data-accent="blue">
      <h2>🔄 useReducer — Redux-like State Management</h2>
      <p>
        <code>useReducer</code> is better than <code>useState</code> when state is complex 
        or next state depends on previous state. It uses the <strong>action → reducer → new state</strong> pattern.
      </p>

      <div className="code-block">
        <span className="code-label">useReducer Pattern</span>
        <pre>{`// When to use useReducer over useState:
// 1. Next state depends on previous state
// 2. Complex state with multiple sub-values
// 3. Related state transitions (form wizard)
// 4. You want to pass dispatch (stable ref) instead of callbacks

type Action = { type: 'ADD'; text: string } | { type: 'TOGGLE'; id: number };

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':    return [...state, { id: Date.now(), text: action.text }];
    case 'TOGGLE': return state.map(t => t.id === action.id ? {...t, done: !t.done} : t);
    default: return state;
  }
}

const [state, dispatch] = useReducer(reducer, initialState);
dispatch({ type: 'ADD', text: 'New todo' });`}</pre>
      </div>

      <div className="demo-container">
        <h4>Todo App with useReducer</h4>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <input className="form-input" style={{ flex: 1 }}
            value={newTodo} onChange={e => setNewTodo(e.target.value)}
            placeholder="Add todo..." onKeyDown={e => e.key === 'Enter' && addTodo()} />
          <button className="btn btn-primary btn-sm" onClick={addTodo}>Add</button>
        </div>
        {todos.map(todo => (
          <div key={todo.id} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', padding: '4px 0' }}>
            <input type="checkbox" checked={todo.done}
              onChange={() => dispatch({ type: 'TOGGLE', id: todo.id })} />
            <span style={{ flex: 1, textDecoration: todo.done ? 'line-through' : 'none',
              color: todo.done ? 'var(--text-muted)' : 'var(--text-primary)', fontSize: '0.88rem' }}>
              {todo.text}
            </span>
            <button className="btn btn-sm btn-danger"
              onClick={() => dispatch({ type: 'DELETE', id: todo.id })}>✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReduxDemo() {
  return (
    <div className="concept-card" data-accent="purple">
      <h2>🗄️ Redux & Redux Toolkit</h2>
      <p>
        <strong>Redux</strong> is a predictable state container for JS apps.
        <strong> Redux Toolkit</strong> is the official, recommended way to write Redux logic.
      </p>

      <div className="code-block">
        <span className="code-label">Redux Toolkit</span>
        <pre>{`// 1. CREATE SLICE
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const todoSlice = createSlice({
  name: 'todos',
  initialState: { items: [], loading: false },
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      state.items.push({ id: Date.now(), text: action.payload });
      // ✅ Immer allows "mutation" — produces immutable state!
    },
    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) todo.done = !todo.done;
    },
  },
});

// 2. REDUX DATA FLOW:
// Component → dispatch(action) → Reducer → New State → UI Update
//
//   ┌─ dispatch(addTodo('Buy milk')) ──┐
//   │                                    ▼
//   UI  ◄── useSelector(state) ◄── Store/Reducer
//   │                                    ▲
//   └────── Re-render on change ────────┘

// 3. KEY PRINCIPLES:
// - Single source of truth (one store)
// - State is read-only (only changed via actions)
// - Reducers are pure functions`}</pre>
      </div>

      <h3>Redux vs Context API</h3>
      <table className="comparison-table">
        <thead>
          <tr><th>Feature</th><th>Context API</th><th>Redux Toolkit</th></tr>
        </thead>
        <tbody>
          <tr><td>Complexity</td><td>Simple</td><td>Moderate</td></tr>
          <tr><td>DevTools</td><td>❌</td><td>✅ Time-travel debugging</td></tr>
          <tr><td>Performance</td><td>All consumers re-render</td><td>Fine-grained selectors</td></tr>
          <tr><td>Middleware</td><td>❌</td><td>✅ Thunks, sagas, etc.</td></tr>
          <tr><td>Best for</td><td>Theme, auth, locale</td><td>Complex app state</td></tr>
          <tr><td>Boilerplate</td><td>Minimal</td><td>Moderate (less with RTK)</td></tr>
        </tbody>
      </table>

      <h3>Redux Saga</h3>
      <div className="code-block">
        <pre>{`// Redux Saga: middleware for handling side effects
// Uses generator functions for async flow control

// WHAT IS IT?
// - Intercepts dispatched actions
// - Runs async logic (API calls, timers)
// - Dispatches new actions based on results

import { takeEvery, call, put } from 'redux-saga/effects';

function* fetchUsersSaga() {
  try {
    const users = yield call(api.fetchUsers); // API call
    yield put({ type: 'USERS_LOADED', payload: users }); // dispatch
  } catch (e) {
    yield put({ type: 'USERS_LOAD_FAILED', error: e.message });
  }
}

function* rootSaga() {
  yield takeEvery('FETCH_USERS', fetchUsersSaga);
}

// Redux Saga vs Thunk:
// Saga: Powerful, testable, complex async flows (debounce, race)
// Thunk: Simple, less boilerplate, good for basic async`}</pre>
      </div>
    </div>
  );
}

function PropDrillingDemo() {
  return (
    <div className="concept-card" data-accent="orange">
      <h2>🔨 Prop Drilling & Solutions</h2>
      <p>
        <strong>Prop drilling</strong> is passing props through many intermediate components.
      </p>

      <div className="code-block">
        <pre>{`// ❌ PROP DRILLING: theme passes through 4 levels!
<App theme={theme}>
  <Page theme={theme}>
    <Section theme={theme}>
      <Button theme={theme} />  {/* Finally used here */}
    </Section>
  </Page>
</App>

// SOLUTIONS:

// 1. Context API — skip intermediate levels
const ThemeContext = createContext('light');
<ThemeContext.Provider value={theme}>
  <Page>  {/* no theme prop! */}
    <Section>
      <Button />  {/* uses useContext(ThemeContext) */}
    </Section>
  </Page>
</ThemeContext.Provider>

// 2. Component Composition — pass component, not data
<Page>
  <Section>
    <Button theme={theme} />  {/* rendered directly */}
  </Section>
</Page>

// 3. Redux / Zustand — global state
// 4. URL params — for route-based data
// 5. Custom hooks — encapsulate state access`}</pre>
      </div>
    </div>
  );
}

export default function StateManagementPage() {
  return (
    <div>
      <div className="page-header">
        <span className="page-tag">State Management</span>
        <h1 className="page-title">State Management Patterns</h1>
        <p className="page-subtitle">
          useReducer, Redux Toolkit, Redux Saga, Context API, prop drilling solutions, and data flow patterns.
        </p>
      </div>

      <div className="stagger-children">
        <UseReducerDemo />
        <ReduxDemo />
        <PropDrillingDemo />
      </div>
    </div>
  );
}
