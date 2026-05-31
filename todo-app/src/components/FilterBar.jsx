// src/components/FilterBar.jsx

// -----------------------------------------------------------
// FilterBar Component
// Renders the All / Active / Completed filter tabs.
// Also shows a "Clear Completed" button when applicable.
//
// Props:
//   filter        {string}   - current active filter
//   dispatch      {function} - sends actions to taskReducer
//   totalCount    {number}   - total number of tasks
//   activeCount   {number}   - tasks not yet completed
//   completedCount {number}  - tasks marked as done
// -----------------------------------------------------------
function FilterBar({ filter, dispatch, totalCount, activeCount, completedCount }) {

    // The three filter options with their display labels
    const filters = [
        { key: 'all', label: 'All', count: totalCount },
        { key: 'active', label: 'Active', count: activeCount },
        { key: 'completed', label: 'Completed', count: completedCount },
    ]

    return (
        <div
            style={{
                maxWidth: '640px',
                margin: '0 auto',
                padding: '0 1.25rem',
            }}
        >
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    paddingTop: '0.75rem',
                    paddingBottom: '0.25rem',
                }}
            >
                {/* ── Filter Tabs ── */}
                <div style={{ display: 'flex', gap: '0.25rem' }}>
                    {filters.map(({ key, label, count }) => {
                        const isActive = filter === key
                        return (
                            <button
                                key={key}
                                onClick={() =>
                                    dispatch({ type: 'SET_FILTER', payload: { filter: key } })
                                }
                                aria-pressed={isActive}
                                aria-label={`Show ${label} tasks`}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.35rem',
                                    padding: '0.3rem 0.75rem',
                                    borderRadius: '999px',
                                    border: isActive
                                        ? '1.5px solid var(--color-primary)'
                                        : '1.5px solid transparent',
                                    backgroundColor: isActive
                                        ? 'var(--color-primary)'
                                        : 'transparent',
                                    color: isActive ? '#ffffff' : 'var(--color-filter-text)',
                                    fontSize: '0.825rem',
                                    fontWeight: isActive ? '600' : '400',
                                    cursor: 'pointer',
                                    transition: 'var(--transition-theme)',
                                    whiteSpace: 'nowrap',
                                }}
                                onMouseEnter={(e) => {
                                    if (!isActive) {
                                        e.currentTarget.style.backgroundColor = 'var(--color-border)'
                                        e.currentTarget.style.color = 'var(--color-text)'
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (!isActive) {
                                        e.currentTarget.style.backgroundColor = 'transparent'
                                        e.currentTarget.style.color = 'var(--color-filter-text)'
                                    }
                                }}
                            >
                                {label}
                                {/* Count badge */}
                                <span
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        minWidth: '1.1rem',
                                        height: '1.1rem',
                                        padding: '0 0.25rem',
                                        borderRadius: '999px',
                                        fontSize: '0.7rem',
                                        fontWeight: '700',
                                        backgroundColor: isActive
                                            ? 'rgba(255,255,255,0.25)'
                                            : 'var(--color-border)',
                                        color: isActive ? '#ffffff' : 'var(--color-text-muted)',
                                    }}
                                >
                                    {count}
                                </span>
                            </button>
                        )
                    })}
                </div>

                {/* ── Clear Completed Button — only visible when completedCount > 0 ── */}
                {completedCount > 0 && (
                    <button
                        onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}
                        aria-label="Clear all completed tasks"
                        style={{
                            padding: '0.3rem 0.75rem',
                            borderRadius: '999px',
                            border: '1.5px solid var(--color-border)',
                            backgroundColor: 'transparent',
                            color: 'var(--color-text-muted)',
                            fontSize: '0.775rem',
                            fontWeight: '400',
                            cursor: 'pointer',
                            transition: 'var(--transition-theme)',
                            whiteSpace: 'nowrap',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'var(--color-danger)'
                            e.currentTarget.style.color = 'var(--color-danger)'
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--color-border)'
                            e.currentTarget.style.color = 'var(--color-text-muted)'
                        }}
                    >
                        Clear done
                    </button>
                )}
            </div>

            {/* ── Thin divider line below filters ── */}
            <div
                style={{
                    height: '1px',
                    backgroundColor: 'var(--color-border)',
                    marginTop: '0.5rem',
                    transition: 'var(--transition-theme)',
                }}
            />
        </div>
    )
}

export default FilterBar