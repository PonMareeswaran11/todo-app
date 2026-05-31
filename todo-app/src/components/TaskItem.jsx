// src/components/TaskItem.jsx

import { useState } from 'react'

// -----------------------------------------------------------
// TaskItem Component
// One row in the task list: checkbox + text + delete button.
//
// Props:
//   task      {object}   - { id, text, completed, createdAt }
//   dispatch  {function} - sends actions to taskReducer
// -----------------------------------------------------------
function TaskItem({ task, dispatch }) {
    // Track hover state so we can show the delete button
    const [isHovered, setIsHovered] = useState(false)
    const [isDeleteHovered, setIsDeleteHovered] = useState(false)

    return (
        <li
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
                setIsHovered(false)
                setIsDeleteHovered(false)
            }}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                borderRadius: '10px',
                backgroundColor: isHovered
                    ? 'var(--color-surface)'
                    : 'transparent',
                transition: 'background-color 150ms ease',
                cursor: 'default',
                listStyle: 'none',
            }}
        >
            {/* ── Checkbox ── */}
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() =>
                    dispatch({ type: 'TOGGLE_TASK', payload: { id: task.id } })
                }
                aria-label={`Mark "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
                style={{
                    width: '1.1rem',
                    height: '1.1rem',
                    accentColor: 'var(--color-primary)',
                    cursor: 'pointer',
                    flexShrink: 0,
                }}
            />

            {/* ── Task Text ── */}
            <span
                style={{
                    flex: 1,
                    fontSize: '0.9375rem',
                    color: task.completed
                        ? 'var(--color-text-muted)'
                        : 'var(--color-text)',
                    textDecoration: task.completed ? 'line-through' : 'none',
                    textDecorationColor: 'var(--color-text-muted)',
                    transition: 'color 200ms ease, text-decoration 200ms ease',
                    wordBreak: 'break-word',
                    lineHeight: '1.5',
                }}
            >
                {task.text}
            </span>

            {/* ── Delete Button — only visible on hover ── */}
            <button
                onClick={() =>
                    dispatch({ type: 'DELETE_TASK', payload: { id: task.id } })
                }
                aria-label={`Delete task: ${task.text}`}
                onMouseEnter={() => setIsDeleteHovered(true)}
                onMouseLeave={() => setIsDeleteHovered(false)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '1.75rem',
                    height: '1.75rem',
                    borderRadius: '6px',
                    border: 'none',
                    backgroundColor: isDeleteHovered
                        ? 'var(--color-danger)'
                        : 'transparent',
                    color: isDeleteHovered
                        ? '#ffffff'
                        : 'var(--color-text-muted)',
                    cursor: 'pointer',
                    flexShrink: 0,
                    opacity: isHovered ? 1 : 0,
                    transition: 'opacity 150ms ease, background-color 150ms ease, color 150ms ease',
                    pointerEvents: isHovered ? 'auto' : 'none',
                }}
            >
                <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                    <path d="M9 6V4h6v2" />
                </svg>
            </button>
        </li>
    )
}

export default TaskItem