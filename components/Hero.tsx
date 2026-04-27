'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useMotionMode } from '@/components/MotionModeProvider'
import MetricOrbs from './MetricOrbs'

function MagneticButton({ href, primary, mode, shouldReduceMotion, children }: { href: string; primary?: boolean; mode: 'subtle' | 'medium' | 'high'; shouldReduceMotion: boolean; children: React.ReactNode }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 280, damping: 22 })
  const springY = useSpring(y, { stiffness: 280, damping: 22 })
  const pullStrength = shouldReduceMotion ? 0 : mode === 'high' ? 0.18 : mode === 'medium' ? 0.12 : 0.08

  return (
    <motion.a
      href={href}
      onMouseMove={(event) => {
        if (shouldReduceMotion) {
          return
        }

        const rect = event.currentTarget.getBoundingClientRect()
        const offsetX = event.clientX - (rect.left + rect.width / 2)
        const offsetY = event.clientY - (rect.top + rect.height / 2)
        x.set(offsetX * pullStrength)
        y.set(offsetY * pullStrength)
      }}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
      whileHover={{ scale: mode === 'high' ? 1.05 : mode === 'medium' ? 1.03 : 1.015 }}
      transition={{ type: 'spring', stiffness: 230, damping: 20 }}
      style={{
        x: springX,
        y: springY,
        backgroundColor: primary ? 'var(--accent)' : 'transparent',
        color: primary ? '#fff' : 'var(--text)',
        border: primary ? '1px solid transparent' : '1px solid var(--border)',
        padding: '0.8rem 1.8rem',
        borderRadius: '4px',
        textDecoration: 'none',
        fontSize: '0.85rem',
        fontFamily: 'monospace',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </motion.a>
  )
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const reduceMotion = !!shouldReduceMotion
  const { mode } = useMotionMode()
  const [typedRole, setTypedRole] = useState('')
  const fullRole = 'Marketing Specialist'

  useEffect(() => {
    if (reduceMotion) {
      return
    }

    const typingDelay = mode === 'high' ? 45 : mode === 'medium' ? 70 : 95
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setTypedRole(fullRole.slice(0, index))
      if (index >= fullRole.length) {
        window.clearInterval(timer)
      }
    }, typingDelay)

    return () => window.clearInterval(timer)
  }, [fullRole, mode, reduceMotion])

  const stagger = {
    subtle: 0.18,
    medium: 0.14,
    high: 0.1,
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: stagger[mode],
        delayChildren: 0.08,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 24, z: -100 },
    show: { opacity: 1, y: 0, z: 0, transition: { duration: mode === 'high' ? 0.78 : mode === 'medium' ? 0.7 : 0.6, ease: 'easeOut' as const } },
  }

  return (
    <motion.section
      id="hero"
      variants={container}
      initial={reduceMotion ? undefined : 'hidden'}
      animate={reduceMotion ? undefined : 'show'}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '8rem 3rem 4rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <MetricOrbs />

      <div style={{
        position: 'absolute', top: '-100px', right: '-100px',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, var(--hero-glow-1) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 1,
      }} />
      <div style={{
        position: 'absolute', bottom: '50px', left: '-80px',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, var(--hero-glow-2) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 1,
      }} />

      <div style={{ position: 'relative', zIndex: 2 }}>
        <motion.p variants={item} style={{ color: 'var(--accent)', fontFamily: 'monospace', fontSize: '0.85rem', marginBottom: '1rem', letterSpacing: '0.15em', transformPerspective: 900, minHeight: '1.3rem' }}>
          {reduceMotion ? fullRole : typedRole}<span style={{ opacity: 0.7 }}>|</span> · Bengaluru, IN
        </motion.p>
        <motion.h1 variants={item} style={{ fontSize: 'clamp(1.8rem, 4vw, 4rem)', fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.04em', marginBottom: '1.5rem', transformPerspective: 900 }}>
          Hi, I am<br />
          <span style={{ color: 'var(--accent)' }}>Rajshree</span>
        </motion.h1>
        <motion.p variants={item} style={{ color: 'var(--muted)', fontFamily: 'monospace', fontSize: '1rem', maxWidth: '500px', lineHeight: 1.7, marginBottom: '2.5rem', transformPerspective: 900 }}>
          Passionate about creativity, idea generation and building brands that connect with people.
        </motion.p>
        <motion.div variants={item} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', transformPerspective: 900 }}>
          <MagneticButton href="#experience" primary mode={mode} shouldReduceMotion={reduceMotion}>
            View Experience →
          </MagneticButton>
          <MagneticButton href="#contact" mode={mode} shouldReduceMotion={reduceMotion}>
            Get in Touch
          </MagneticButton>
        </motion.div>
      </div>

      <div style={{ position: 'absolute', bottom: '2rem', left: '0', right: '0', margin: '0 auto', textAlign: 'center' as const, zIndex: 2 }}>
        <div style={{
          width: '1px', height: '60px',
          background: 'linear-gradient(to bottom, var(--accent), transparent)',
          margin: '0 auto',
        }} />
        <p style={{ color: 'var(--muted)', fontFamily: 'monospace', fontSize: '0.7rem', textAlign: 'center', marginTop: '0.5rem', letterSpacing: '0.1em' }}>
          SCROLL
        </p>
      </div>
    </motion.section>
  )
}
