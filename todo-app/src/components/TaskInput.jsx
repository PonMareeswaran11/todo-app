// src/components/TaskInput.jsx

import { useState } from 'react'

// -----------------------------------------------------------
// TaskInput Component
// The text field where users type and submit new tasks.
//
// Props:
//   dispatch  {function} - sends ADD_TASK action to taskReducer
// -----------------------------------------------------------
function TaskInput({ dispatch }) {
    const [inputValue, setInputValue] = useState('')

    // -------------------------------------------------------
    // handleSubmit
    // Called when Enter is pressed or + button is clicked.
    // Guards against empty / whitespace-only submissions.
    // -------------------------------------------------------
    function handleSubmit() {
        const trimmed = inputValue.trim()
        if (trimmed === '') return
        dispatch({ type: 'ADD_TASK', payload: { text: trimmed } })
        setInputValue('')
    }

    // -------------------------------------------------------
    // handleKeyDown
    // Intercepts the Enter key on the input field.
    // -------------------------------------------------------
    function handleKeyDown(e) {
        if (e.key === 'Enter') {
            handleSubmit()
        }
    }

    return (
        <div
            style={{
                maxWidth: '640px',
                margin: '0 auto',
                padding: '1.25rem 1.25rem 0.5rem 1.25rem',
            }}
        >
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    backgroundColor: 'var(--color-surface)',
                    border: '1.5px solid var(--color-border)',
                    borderRadius: '12px',
                    padding: '0.5rem 0.5rem 0.5rem 1rem',
                    transition: 'var(--transition-theme)',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                }}
                onFocusCapture={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-primary)'
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(1,105,111,0.12)'
                }}
                onBlurCapture={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-border)'
                    e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.06)'
                }}
            >
                {/* ── Pencil Icon ── */}
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-text-muted)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flexShrink: 0 }}
                >
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>

                {/* ── Text Input ── */}
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Add a new task... press Enter to save"
                    aria-label="New task input"
                    style={{
                        flex: 1,
                        border: 'none',
                        outline: 'none',
                        backgroundColor: 'transparent',
                        color: 'var(--color-text)',
                        fontSize: '0.9375rem',
                        lineHeight: '1.5',
                        caretColor: 'var(--color-primary)',
                    }}
                />

                {/* ── Add Button — only visible when input has text ── */}
                {inputValue.trim().length > 0 && (
                    <button
                        onClick={handleSubmit}
                        aria-label="Add task"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '2rem',
                            height: '2rem',
                            borderRadius: '8px',
                            border: 'none',
                            backgroundColor: 'var(--color-primary)',
                            color: '#ffffff',
                            cursor: 'pointer',
                            flexShrink: 0,
                            transition: 'var(--transition-theme)',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'var(--color-primary-hover)'
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'var(--color-primary)'
                        }}
                    >
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                    </button>
                )}
            </div>
        </div>
    )
}

export default TaskInput