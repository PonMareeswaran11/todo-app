// src/components/TaskList.jsx

import TaskItem from './TaskItem'

// -----------------------------------------------------------
// TaskList Component
// Loops over the filtered tasks array and renders TaskItems.
// Handles the empty state when no tasks match the filter.
//
// Props:
//   tasks     {array}    - filtered array of task objects
//   filter    {string}   - current filter: 'all','active','completed'
//   dispatch  {function} - passed down to each TaskItem
// -----------------------------------------------------------
function TaskList({ tasks, filter, dispatch }) {

    // -------------------------------------------------------
    // Empty state messages — contextual to the active filter
    // -------------------------------------------------------
    const emptyMessages = {
        all: {
            icon: (
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none"
                    stroke="var(--color-border)" strokeWidth="1.5"
                    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
            ),
            title: 'No tasks yet',
            subtitle: 'Type something above and press Enter to add your first task.',
        },
        active: {
            icon: (
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none"
                    stroke="var(--color-border)" strokeWidth="1.5"
                    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9 12l2 2 4-4" />
                </svg>
            ),
            title: 'All caught up!',
            subtitle: 'You have no active tasks. Great work!',
        },
        completed: {
            icon: (
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none"
                    stroke="var(--color-border)" strokeWidth="1.5"
                    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
            ),
            title: 'Nothing completed yet',
            subtitle: 'Complete a task by clicking the checkbox next to it.',
        },
    }

    const empty = emptyMessages[filter] || emptyMessages.all

    return (
        <div
            style={{
                maxWidth: '640px',
                margin: '0 auto',
                padding: '0.5rem 0.75rem',
                minHeight: '200px',
            }}
        >
            {tasks.length === 0 ? (
                // ── Empty State ──
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '3rem 1.5rem',
                        gap: '0.75rem',
                        textAlign: 'center',
                    }}
                    role="status"
                    aria-live="polite"
                >
                    {empty.icon}
                    <p
                        style={{
                            fontSize: '0.9375rem',
                            fontWeight: '600',
                            color: 'var(--color-text-muted)',
                            marginTop: '0.25rem',
                        }}
                    >
                        {empty.title}
                    </p>
                    <p
                        style={{
                            fontSize: '0.8125rem',
                            color: 'var(--color-text-faint, var(--color-text-muted))',
                            maxWidth: '28ch',
                            lineHeight: '1.5',
                        }}
                    >
                        {empty.subtitle}
                    </p>
                </div>
            ) : (
                // ── Task List ──
                <ul
                    style={{ listStyle: 'none', padding: 0, margin: 0 }}
                    aria-label="Task list"
                    role="list"
                >
                    {tasks.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            dispatch={dispatch}
                        />
                    ))}
                </ul>
            )}
        </div>
    )
}

export default TaskList