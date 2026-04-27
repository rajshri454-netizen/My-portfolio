'use client'

import MotionSection from '@/components/MotionSection'
import ThreeDTilt from '@/components/ThreeDTilt'
import { motion } from 'framer-motion'
import { useMotionMode } from '@/components/MotionModeProvider'

export default function Projects() {
  const { mode } = useMotionMode()

  const projects = [
    {
      num: '01',
      title: 'Meeting Intelligence Aggregator',
      desc: 'n8n workflow that captures action items from Slack and syncs them to Google Sheets using AI extraction.',
      github: '#',
      live: '#',
    },
    {
      num: '02',
      title: 'Portfolio Website',
      desc: 'Next.js portfolio with TypeScript and Tailwind CSS, deployed on Vercel with smooth animations.',
      github: '#',
      live: '#',
    },
    {
      num: '03',
      title: 'Virtual Try-On System',
      desc: 'Computer vision pipeline for virtual clothing try-on, processing large photo datasets using OpenCV.',
      github: '#',
      live: '',
    },
    {
      num: '04',
      title: 'Broken Link Checker',
      desc: 'Automated SEO workflow integrating Screaming Frog with n8n to detect and report broken links.',
      github: '#',
      live: '',
    },
    {
      num: '05',
      title: 'Campaign Performance Dashboard',
      desc: 'Interactive dashboard to track ad spend, CTR, and conversion trends across channels with automated weekly reporting.',
      github: '#',
      live: '#',
    },
    {
      num: '06',
      title: 'Lead Nurture Automation',
      desc: 'Built an automated lead follow-up workflow with segmented email journeys and CRM updates to improve response rates.',
      github: '#',
      live: '',
    },
  ]

  return (
    <MotionSection delay={0.15}>
      <section id="projects" style={{ padding: '6rem 3rem', maxWidth: '1100px', margin: '0 auto' }}>
        <p style={{ color: 'var(--accent)', fontFamily: 'monospace', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          04 — Projects
        </p>
        <h2 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '3rem' }}>
          Things I&apos;ve Built
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', gridAutoRows: '1fr' }}>
          {projects.map((project) => (
            <div key={project.num} style={{ height: '100%' }}>
              <ThreeDTilt maxTilt={mode === 'high' ? 11 : mode === 'medium' ? 9 : 6}>
                <motion.div
                  whileHover={{ y: mode === 'high' ? -12 : mode === 'medium' ? -10 : -7, boxShadow: mode === 'high' ? '0 28px 46px rgba(0,0,0,0.28)' : '0 24px 40px rgba(0,0,0,0.24)' }}
                  transition={{ type: 'spring', stiffness: mode === 'high' ? 280 : 260, damping: 22 }}
                  style={{
                    background: 'var(--panel)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    padding: '2rem',
                    boxShadow: '0 14px 24px rgba(0,0,0,0.15)',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                  }}
                >
                  <div style={{ fontFamily: 'monospace', fontSize: '0.7rem', color: 'var(--muted)', marginBottom: '1rem' }}>
                    {project.num}
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem', letterSpacing: '-0.02em' }}>
                    {project.title}
                  </h3>
                  <p style={{ color: 'var(--muted)', fontFamily: 'monospace', fontSize: '0.82rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                    {project.desc}
                  </p>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                    <a href={project.github} style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--accent)', textDecoration: 'none' }}>
                      GitHub →
                    </a>
                    {project.live && (
                      <a href={project.live} style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--accent)', textDecoration: 'none' }}>
                        Live Demo →
                      </a>
                    )}
                  </div>
                </motion.div>
              </ThreeDTilt>
            </div>
          ))}
        </div>
      </section>
    </MotionSection>
  )
}