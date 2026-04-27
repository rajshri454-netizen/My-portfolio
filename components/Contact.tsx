'use client'

import { motion } from 'framer-motion'
import MotionSection from '@/components/MotionSection'
import { useMotionMode } from '@/components/MotionModeProvider'

export default function Contact() {
  const { mode } = useMotionMode()

  const socials = [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/raj-shree' },
    { label: 'Twitter', href: 'https://twitter.com/' },
  ]

  return (
    <MotionSection delay={0.2}>
      <section id="contact" style={{
        padding: '6rem 3rem',
        maxWidth: '1100px',
        margin: '0 auto',
        textAlign: 'center',
      }}>
        <p style={{ color: 'var(--accent)', fontFamily: 'monospace', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          05 — Contact
        </p>
        <h2 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '1rem' }}>
          Let&apos;s Work Together
        </h2>
        <p style={{ color: 'var(--muted)', fontFamily: 'monospace', fontSize: '0.9rem', marginBottom: '2rem' }}>
          Have a project in mind or just want to say hi?
        </p>
        <motion.a
          href="mailto:rajshree4547@email.com"
          style={{
            fontSize: '2rem',
            fontWeight: 800,
            color: 'var(--accent)',
            textDecoration: 'none',
            letterSpacing: '-0.03em',
            display: 'inline-block',
          }}
          animate={{ textShadow: ['0 0 0 rgba(124,106,247,0)', '0 0 18px rgba(124,106,247,0.7)', '0 0 0 rgba(124,106,247,0)'] }}
          transition={{ duration: mode === 'high' ? 2 : mode === 'medium' ? 2.3 : 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          rajshree4547@email.com
        </motion.a>
        <motion.div
          style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '2.5rem' }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: mode === 'high' ? 0.09 : mode === 'medium' ? 0.12 : 0.16 } },
          }}
        >
          {socials.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              variants={{
                hidden: { opacity: 0, y: 18, scale: 0.88 },
                show: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { type: 'spring', stiffness: 240, damping: 14 },
                },
              }}
              style={{
                fontFamily: 'monospace',
                fontSize: '0.78rem',
                color: 'var(--muted)',
                textDecoration: 'none',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              {link.label}
            </motion.a>
          ))}
        </motion.div>
      </section>
    </MotionSection>
  )
}