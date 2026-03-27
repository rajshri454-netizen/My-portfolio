export default function About() {
  return (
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
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
        <div>
          <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontFamily: 'monospace', fontSize: '0.95rem', marginBottom: '1rem' }}>
            I&apos;m a <span style={{ color: 'var(--text)' }}>Digital Marketer</span> with a strong passion for creativity, idea generation, and continuous learning.
          </p>
          <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontFamily: 'monospace', fontSize: '0.95rem', marginBottom: '1rem' }}>
            I love exploring automation workflows, contributing to open source, and experimenting with machine learning projects.
          </p>
          <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontFamily: 'monospace', fontSize: '0.95rem' }}>
            Currently open to <span style={{ color: 'var(--text)' }}>full-time roles</span> and <span style={{ color: 'var(--text)' }}>freelance projects</span>.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {[
            { num: '2+', label: 'Years Experience' },
            { num: '4', label: 'Companies Worked' },
            { num: '6', label: 'Certifications' },
            { num: '∞', label: 'Curiosity' },
          ].map((stat) => (
            <div key={stat.label} style={{
              background: 'var(--panel)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '1.5rem',
            }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)', letterSpacing: '-0.04em' }}>
                {stat.num}
              </div>
              <div style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}