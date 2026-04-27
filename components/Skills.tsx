'use client'

import MotionSection from '@/components/MotionSection'
import ThreeDTilt from '@/components/ThreeDTilt'
import { motion } from 'framer-motion'
import { useMotionMode } from '@/components/MotionModeProvider'
import { SkillCubesBackground } from './MetricOrbs'

export default function Skills() {
  const { mode } = useMotionMode()

  const skills = [
    { category: 'Digital Marketing', items: ['SEO', 'PPC', 'Social Media', 'Content Strategy', 'Analytics'] },
    { category: 'Tools', items: ['SemRush', 'Google Analytics', 'Hubspot', 'Canva', 'Screaming Frog'] },
    { category: 'Platforms', items: ['Google Ads', 'Meta Ads', 'Linkedin Ads', '', 'YouTube'] },
    { category: 'Soft Skills', items: ['Communication', 'Presentation', 'Lead Generation'] },
  ]

  return (
    <MotionSection delay={0.1}>
      <section id="skills" style={{ padding: '6rem 3rem', maxWidth: '1100px', margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
        <SkillCubesBackground />

        <div style={{ position: 'relative', zIndex: 2 }}>
        <p style={{ color: 'var(--accent)', fontFamily: 'monospace', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          02 — Skills
        </p>
        <h2 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '3rem' }}>
          Marketing Stack
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {skills.map((group, groupIndex) => (
            <ThreeDTilt key={group.category} maxTilt={mode === 'high' ? 8 : mode === 'medium' ? 7 : 5}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: mode === 'high' ? 0.55 : mode === 'medium' ? 0.45 : 0.38, delay: groupIndex * (mode === 'high' ? 0.1 : 0.08) }}
                style={{
                  background: 'var(--panel)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  padding: '1.5rem',
                }}
              >
                <p style={{ color: 'var(--accent)', fontFamily: 'monospace', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '1rem' }}>
                  {group.category}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {group.items.filter(Boolean).map((item, itemIndex) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.6, y: 10 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ type: 'spring', stiffness: mode === 'high' ? 320 : 280, damping: mode === 'high' ? 12 : 14, delay: itemIndex * (mode === 'high' ? 0.055 : 0.045) }}
                      style={{
                        background: 'var(--panel-2)',
                        border: '1px solid var(--border)',
                        color: 'var(--text)',
                        fontFamily: 'monospace',
                        fontSize: '0.75rem',
                        padding: '0.3rem 0.7rem',
                        borderRadius: '3px',
                        display: 'inline-block',
                      }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </ThreeDTilt>
          ))}
        </div>
        </div>
      </section>
    </MotionSection>
  )
}