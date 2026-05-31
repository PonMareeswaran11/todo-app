// src/components/Header.jsx

// -----------------------------------------------------------
// Header Component
// Displays the app title and the dark/light mode toggle.
//
// Props:
//   theme        {string}   - 'light' or 'dark' (current theme)
//   toggleTheme  {function} - call this to flip the theme
// -----------------------------------------------------------
function Header({ theme, toggleTheme }) {
    return (
        <header
            style={{
                backgroundColor: 'var(--color-surface)',
                borderBottom: '1px solid var(--color-border)',
                transition: 'var(--transition-theme)',
            }}
        >
            <div
                style={{
                    maxWidth: '640px',
                    margin: '0 auto',
                    padding: '1rem 1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                {/* ── App Title ── */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                    {/* SVG Logo Mark */}
                    <svg
                        width="28"
                        height="28"
                        viewBox="0 0 28 28"
                        fill="none"
                        aria-hidden="true"
                    >
                        <rect
                            x="2"
                            y="2"
                            width="24"
                            height="24"
                            rx="6"
                            fill="var(--color-primary)"
                        />
                        <path
                            d="M8 14.5L12 18.5L20 10"
                            stroke="white"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>

                    <h1
                        style={{
                            fontSize: '1.2rem',
                            fontWeight: '700',
                            color: 'var(--color-text)',
                            letterSpacing: '-0.02em',
                            transition: 'var(--transition-theme)',
                        }}
                    >
                        My Tasks
                    </h1>
                </div>

                {/* ── Dark / Light Toggle Button ── */}
                <button
                    onClick={toggleTheme}
                    aria-label={
                        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
                    }
                    title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '2.25rem',
                        height: '2.25rem',
                        borderRadius: '50%',
                        border: '1px solid var(--color-border)',
                        backgroundColor: 'var(--color-bg)',
                        color: 'var(--color-text-muted)',
                        cursor: 'pointer',
                        transition: 'var(--transition-theme)',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--color-border)'
                        e.currentTarget.style.color = 'var(--color-text)'
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--color-bg)'
                        e.currentTarget.style.color = 'var(--color-text-muted)'
                    }}
                >
                    {theme === 'dark' ? (
                        /* Sun icon — shown in dark mode to switch to light */
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="12" cy="12" r="5" />
                            <line x1="12" y1="1" x2="12" y2="3" />
                            <line x1="12" y1="21" x2="12" y2="23" />
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                            <line x1="1" y1="12" x2="3" y2="12" />
                            <line x1="21" y1="12" x2="23" y2="12" />
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                        </svg>
                    ) : (
                        /* Moon icon — shown in light mode to switch to dark */
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                    )}
                </button>
            </div>
        </header>
    )
}

export default Header