export default function Skills() {
  const skills = [
    { category: 'Digital Marketing', items: ['SEO', 'PPC', 'Social Media', 'Content Strategy', 'Analytics'] },
    { category: 'Tools', items: ['SemRush', 'Google Analytics', 'Hubspot', 'Canva', 'Screaming Frog'] },
    { category: 'Platforms', items: ['Google Ads', 'Meta Ads', 'Linkedin Ads', '', 'Linux'] },
    { category: 'Soft Skills', items: ['Communication', 'Presentation', 'Lead Generation'] },
  ]

  return (
    <section id="skills" style={{ padding: '6rem 3rem', maxWidth: '1100px', margin: '0 auto' }}>
      <p style={{ color: 'var(--accent)', fontFamily: 'monospace', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
        02 — Skills
      </p>
      <h2 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '3rem' }}>
        Tech Stack
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        {skills.map((group) => (
          <div key={group.category} style={{
            background: 'var(--panel)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '1.5rem',
          }}>
            <p style={{ color: 'var(--accent)', fontFamily: 'monospace', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '1rem' }}>
              {group.category}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {group.items.map((item) => (
                <span key={item} style={{
                  background: 'var(--panel-2)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                  fontFamily: 'monospace',
                  fontSize: '0.75rem',
                  padding: '0.3rem 0.7rem',
                  borderRadius: '3px',
                }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}