'use client'

import { useEffect, useState } from 'react'

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const fadeStyle = (delay: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
  })

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '8rem 3rem 4rem',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Glow blobs in background */}
      <div style={{
        position: 'absolute', top: '-100px', right: '-100px',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, var(--hero-glow-1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '50px', left: '-80px',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, var(--hero-glow-2) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Content */}
      <p style={{ color: 'var(--accent)', fontFamily: 'monospace', fontSize: '0.85rem', marginBottom: '1rem', letterSpacing: '0.15em', ...fadeStyle(0.1) }}>
        Marketing Specialist · Bengaluru, IN
      </p>
      <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 4rem)', fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.04em', marginBottom: '1.5rem', ...fadeStyle(0.2) }}>
        Hi, I am<br />
        <span style={{ color: 'var(--accent)' }}>Rajshree</span>
      </h1>
      <p style={{ color: 'var(--muted)', fontFamily: 'monospace', fontSize: '1rem', maxWidth: '500px', lineHeight: 1.7, marginBottom: '2.5rem', ...fadeStyle(0.35) }}>
        Passionate about creativity, idea generation and building brands that connect with people.
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', ...fadeStyle(0.5) }}>
        <a href="#experience" style={{
          backgroundColor: 'var(--accent)', color: '#fff',
          padding: '0.8rem 1.8rem', borderRadius: '4px',
          textDecoration: 'none', fontSize: '0.85rem', fontFamily: 'monospace'
        }}>
          View Experience →
        </a>
        <a href="#contact" style={{
          border: '1px solid var(--border)', color: 'var(--text)',
          padding: '0.8rem 1.8rem', borderRadius: '4px',
          textDecoration: 'none', fontSize: '0.85rem', fontFamily: 'monospace'
        }}>
          Get in Touch
        </a>
      </div>

      {/* Scroll hint */}
      <div style={{ position: 'absolute', bottom: '2rem', left: '0', right: '0', margin: '0 auto', textAlign: 'center' as const, }}>
        <div style={{
          width: '1px', height: '60px',
          background: 'linear-gradient(to bottom, var(--accent), transparent)',
          margin: '0 auto',
        }} />
        <p style={{ color: 'var(--muted)', fontFamily: 'monospace', fontSize: '0.7rem', textAlign: 'center', marginTop: '0.5rem', letterSpacing: '0.1em' }}>
          SCROLL
        </p>
      </div>

    </section>
  )
}