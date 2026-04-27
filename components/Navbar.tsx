'use client'

import { useEffect, useState } from 'react'
import { cycleMotionMode, useMotionMode } from '@/components/MotionModeProvider'

export default function Navbar() {
  const links = ['About', 'Skills', 'Experience', 'Projects', 'Contact']
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') {
      return 'dark'
    }

    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })
  const { mode, setMode } = useMotionMode()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  const toggleMotion = () => {
    setMode(cycleMotionMode(mode))
  }

  return (
    <nav style={{
      borderBottom: '1px solid var(--border)',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: 'var(--nav-bg)',
      backdropFilter: 'blur(20px)',
      zIndex: 100,
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1.2rem 1rem',
      }}>
        <a href="#hero" style={{ color: 'var(--text)', textDecoration: 'none', fontWeight: 800, fontSize: '1.2rem' }}>
          Portfolio<span style={{ color: 'var(--accent)' }}>.</span>
        </a>

        <ul className="desktop-nav" style={{ display: 'flex', gap: '1rem', listStyle: 'none', margin: 0 }}>
          {links.map((item) => (
            <li key={item}>
              <a href={"#" + item.toLowerCase()} style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '0.85rem' }}>
                {item}
              </a>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            onClick={toggleMotion}
            aria-label="Toggle motion intensity"
            suppressHydrationWarning
            style={{
              border: '1px solid var(--border)',
              background: 'var(--panel)',
              color: 'var(--text)',
              borderRadius: '9999px',
              padding: '0.4rem 0.75rem',
              cursor: 'pointer',
              fontFamily: 'monospace',
              fontSize: '0.75rem',
            }}
          >
            {mode.toUpperCase()}
          </button>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            suppressHydrationWarning
            style={{
              border: '1px solid var(--border)',
              background: 'var(--panel)',
              color: 'var(--text)',
              borderRadius: '9999px',
              padding: '0.4rem 0.75rem',
              cursor: 'pointer',
              fontFamily: 'monospace',
              fontSize: '0.75rem',
            }}
          >
            {theme === 'dark' ? '☀ Light' : '🌙 Dark'}
          </button>

          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: 'var(--text)',
              fontSize: '1.5rem',
              cursor: 'pointer',
            }}
          >
            {menuOpen ? 'X' : 'Menu'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="mobile-nav"
          style={{
            borderTop: '1px solid var(--border)',
            padding: '0.75rem 1rem 1rem',
            background: 'var(--panel)',
          }}
        >
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.75rem' }}>
            {links.map((item) => (
              <li key={item}>
                <a
                  href={"#" + item.toLowerCase()}
                  onClick={() => setMenuOpen(false)}
                  style={{ color: 'var(--text)', textDecoration: 'none', fontFamily: 'monospace', fontSize: '0.9rem' }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }

        @media (min-width: 769px) {
          .mobile-nav { display: none !important; }
        }
      `}</style>
    </nav>
  )
}