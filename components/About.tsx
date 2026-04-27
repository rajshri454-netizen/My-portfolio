'use client'

import MotionSection from '@/components/MotionSection'
import { AboutStatCards3D } from './MetricOrbs'

export default function About() {
  return (
    <MotionSection delay={0.05}>
      <section id="about" style={{
        padding: '6rem 3rem',
        maxWidth: '1100px',
        margin: '0 auto',
      }}>
        <p style={{ color: 'var(--accent)', fontFamily: 'monospace', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          01 — About
        </p>
        <h2 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '3rem' }}>
          Who I Am
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
          <div>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontFamily: 'monospace', fontSize: '0.95rem', marginBottom: '1rem' }}>
              I&apos;m a <span style={{ color: 'var(--text)' }}>Digital Marketer </span> focused on building data-driven campaigns that improve visibility, engagement, and growth.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontFamily: 'monospace', fontSize: '0.95rem', marginBottom: '1rem' }}>
              I work across SEO, paid campaigns, analytics, and workflow automation, and enjoy turning audience insights into practical strategy and measurable outcomes.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontFamily: 'monospace', fontSize: '0.95rem' }}>
              Currently exploring <span style={{ color: 'var(--text)' }}>AI</span> in <span style={{ color: 'var(--text)' }}>marketing</span> and <span style={{ color: 'var(--text)' }}> building my personal brand </span>.
            </p>
          </div>
          <AboutStatCards3D />
        </div>
      </section>
    </MotionSection>
  )
}