// src/App.jsx

import { useReducer, useEffect } from 'react'
import { taskReducer, initialState } from './reducer/taskReducer'
import { useLocalStorage } from './hooks/useLocalStorage'
import Header from './components/Header'
import TaskInput from './components/TaskInput'
import FilterBar from './components/FilterBar'
import TaskList from './components/TaskList'

// -----------------------------------------------------------
// App Component — The Root / Conductor
//
// Responsibilities:
//   1. Manage task state via useReducer
//   2. Sync task state to localStorage via useLocalStorage
//   3. Manage dark/light theme state
//   4. Apply theme to the HTML root element
//   5. Compute filtered task lists and counts
//   6. Pass data and dispatch down to all child components
// -----------------------------------------------------------
function App() {

  // -------------------------------------------------------
  // THEME STATE
  // Read saved theme from localStorage on first load.
  // Defaults to the user's OS preference if nothing saved.
  // -------------------------------------------------------
  const [theme, setTheme] = useLocalStorage(
    'todo-theme',
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  )

  // -------------------------------------------------------
  // Apply theme to <html> element whenever it changes.
  // Our CSS variables in index.css are scoped to
  // [data-theme="dark"] and [data-theme="light"],
  // so setting this attribute triggers the right palette.
  // -------------------------------------------------------
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  // -------------------------------------------------------
  // TASK STATE
  // useLocalStorage gives us the persisted initial value.
  // useReducer gives us the dispatch function.
  //
  // We initialise the reducer with whatever localStorage
  // had saved (or initialState if nothing was saved yet).
  // -------------------------------------------------------
  const [savedState, setSavedState] = useLocalStorage(
    'todo-tasks',
    initialState
  )

  const [state, dispatch] = useReducer(taskReducer, savedState)

  // -------------------------------------------------------
  // Sync reducer state → localStorage on every state change.
  // useEffect runs after every render where state changed.
  // -------------------------------------------------------
  useEffect(() => {
    setSavedState(state)
  }, [state])

  // -------------------------------------------------------
  // DERIVED VALUES
  // Compute filtered list and counts from current state.
  // These are recalculated on every render — fast and simple.
  // -------------------------------------------------------
  const { tasks, filter } = state

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true // 'all'
  })

  const totalCount = tasks.length
  const activeCount = tasks.filter((t) => !t.completed).length
  const completedCount = tasks.filter((t) => t.completed).length

  // -------------------------------------------------------
  // RENDER
  // -------------------------------------------------------
  return (
    <div
      style={{
        minHeight: '100dvh',
        backgroundColor: 'var(--color-bg)',
        transition: 'var(--transition-theme)',
      }}
    >
      {/* ── Top Bar: Title + Theme Toggle ── */}
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* ── Main Content Area ── */}
      <main>
        {/* Task Input Field */}
        <TaskInput dispatch={dispatch} />

        {/* Filter Tabs + Clear Completed */}
        <FilterBar
          filter={filter}
          dispatch={dispatch}
          totalCount={totalCount}
          activeCount={activeCount}
          completedCount={completedCount}
        />

        {/* Task List or Empty State */}
        <TaskList
          tasks={filteredTasks}
          filter={filter}
          dispatch={dispatch}
        />
      </main>

      {/* ── Footer ── */}
      <footer
        style={{
          textAlign: 'center',
          padding: '2rem 1.25rem 1.5rem',
          color: 'var(--color-text-muted)',
          fontSize: '0.75rem',
          transition: 'var(--transition-theme)',
        }}
      >
        {activeCount === 0 && totalCount > 0
          ? '🎉 All tasks complete!'
          : activeCount === 1
            ? '1 task remaining'
            : activeCount > 1
              ? `${activeCount} tasks remaining`
              : 'Add a task to get started'}
      </footer>
    </div>
  )
}

export default App