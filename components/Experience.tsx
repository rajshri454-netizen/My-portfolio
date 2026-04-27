'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import MotionSection from '@/components/MotionSection'
import { useMotionMode } from '@/components/MotionModeProvider'

export default function Experience() {
  const { mode } = useMotionMode()
  const timelineRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 80%', 'end 20%'] })
  const timelineScale = useSpring(scrollYProgress, {
    stiffness: mode === 'high' ? 150 : 120,
    damping: mode === 'high' ? 24 : 28,
    mass: 0.25,
  })

  const jobs = [
    {
      date: 'Sep 2023 — Jan 2024',
      company: 'Happyness.me',
      role: 'Market Research Intern',
      desc: 'Analyzed competitive landscape and spearheaded targeted content strategies to enhance Happyness.me’s positioning and drive stronger market visibility',
      tags: ['SEMrush', 'Google Analytics', 'Canva'],
    },
    {
      date: 'Jan 2024 — Feb 2024',
      company: 'Virgo Communication',
      role: 'Marketing Intern',
      desc: 'Drove client acquisition strategies and optimized social media presence through data-driven content and targeted campaigns.',
      tags: ['Notion', 'Meta Ads Manager', 'Instagram'],
    },
    {
      date: 'May 2025 — Aug 2025',
      company: 'Trumarx',
      role: 'Business Development Executive',
      desc: 'Drove cross-functional support across sales, lead generation, and digital marketing while managing social media, assisting operations, and representing the company at industry events and BNI meetings.',
      tags: ['Google sheets', 'Campaigns', 'Analytics'],
    },
    {
      date: 'Feb 2026 — Present',
      company: 'Delivery Centric',
      role: 'Digital Marketing Associate',
      desc: 'Driving brand engagement by managing social media channels, crafting content, and executing targeted email marketing campaigns.',
      tags: ['SEO', 'Content', 'Growth'],
    },
  ]

  return (
    <MotionSection delay={0.12}>
      <section id="experience" style={{ padding: '6rem 3rem', maxWidth: '1100px', margin: '0 auto', position: 'relative' }}>
        <p style={{ color: 'var(--accent)', fontFamily: 'monospace', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          03 — Experience
        </p>
        <h2 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '3rem' }}>
          Where I&apos;ve Worked
        </h2>

        <div ref={timelineRef} style={{ position: 'relative' }}>
          <motion.div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '0.4rem',
              top: '0.5rem',
              bottom: '0.5rem',
              width: '2px',
              background: 'linear-gradient(180deg, rgba(124,106,247,0.95), rgba(59,199,255,0.45), rgba(124,106,247,0.95))',
              boxShadow: '0 0 18px rgba(124,106,247,0.55)',
              transformOrigin: 'top',
              scaleY: timelineScale,
            }}
            animate={{ opacity: [0.62, 1, 0.62] }}
            transition={{ duration: mode === 'high' ? 2.2 : mode === 'medium' ? 2.8 : 3.4, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div style={{ marginLeft: '2rem' }}>
            {jobs.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: mode === 'high' ? 0.62 : mode === 'medium' ? 0.52 : 0.44, ease: 'easeOut', delay: index * (mode === 'high' ? 0.1 : 0.08) }}
                style={{
                  position: 'relative',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                  gap: '2rem',
                  padding: '2.5rem 0',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-1.88rem',
                    top: '2.8rem',
                    width: '10px',
                    height: '10px',
                    borderRadius: '9999px',
                    background: 'var(--accent)',
                    boxShadow: '0 0 12px rgba(124,106,247,0.7)',
                  }}
                />
                <div>
                  <span style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--muted)', display: 'block', marginBottom: '0.4rem' }}>
                    {job.date}
                  </span>
                  <span style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: 'var(--accent)' }}>
                    {job.company}
                  </span>
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                    {job.role}
                  </h3>
                  <p style={{ color: 'var(--muted)', fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '1rem' }}>
                    {job.desc}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {job.tags.map((tag) => (
                      <span key={tag} style={{
                        background: 'var(--tag-bg)',
                        border: '1px solid var(--tag-border)',
                        color: 'var(--accent)',
                        fontFamily: 'monospace',
                        fontSize: '0.7rem',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '3px',
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </MotionSection>
  )
}