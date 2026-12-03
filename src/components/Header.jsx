import { useState } from 'react'
import { Link } from '../router'

function currentTheme() {
  const set = document.documentElement.dataset.theme
  if (set) return set
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function ThemeToggle() {
  const [theme, setTheme] = useState(currentTheme)
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      aria-label={`Switch to ${next} mode`}
      onClick={() => {
        document.documentElement.dataset.theme = next
        try { localStorage.setItem('theme', next) } catch { /* private mode */ }
        setTheme(next)
      }}
      className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-surface"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        {theme === 'dark' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
    </button>
  )
}

const navLink = 'font-display text-xl font-bold uppercase tracking-wide text-muted transition-colors hover:text-ink sm:text-2xl'

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-bg/85 backdrop-blur">
      <div className="frame">
        <div className="grid h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 sm:px-8">
          <div className="justify-self-start">
            <Link to="/#contact" className="pill !px-4 !py-2.5 text-sm sm:!px-5">
              Contact <span className="dot" aria-hidden="true" />
            </Link>
          </div>
          <nav aria-label="Main" className="flex items-center gap-3 sm:gap-6">
            <Link to="/projects" className={navLink}>Work</Link>
            <Link
              to="/"
              aria-label="Makafui Ametepeh, home"
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-dashed border-accent p-1"
            >
              <span className="grid h-full w-full place-items-center rounded-full bg-accent font-display text-xl font-extrabold text-on-accent">M</span>
            </Link>
            <Link to="/#about" className={navLink}>About</Link>
          </nav>
          <div className="justify-self-end"><ThemeToggle /></div>
        </div>
        <div className="rule" />
      </div>
    </header>
  )
}
