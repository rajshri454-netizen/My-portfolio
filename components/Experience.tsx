export default function Experience() {
  const jobs = [
    {
      date: '2023 — Present',
      company: 'Company Name',
      role: 'Senior Frontend Developer',
      desc: 'Led development of customer-facing dashboard reducing load time by 40%. Built reusable component library adopted across 3 product teams.',
      tags: ['React', 'TypeScript', 'Next.js'],
    },
    {
      date: '2021 — 2023',
      company: 'Another Company',
      role: 'Full-Stack Developer',
      desc: 'Designed and shipped REST APIs powering 50k+ daily active users. Automated deployment pipelines cutting release time by 60%.',
      tags: ['Node.js', 'PostgreSQL', 'Docker'],
    },
    {
      date: '2020 — 2021',
      company: 'Startup',
      role: 'Developer Intern',
      desc: 'Built internal tools and dashboards. Contributed to open-source components still in production use.',
      tags: ['Python', 'FastAPI', 'React'],
    },
  ]

  return (
    <section id="experience" style={{ padding: '6rem 3rem', maxWidth: '1100px', margin: '0 auto' }}>
      <p style={{ color: 'var(--accent)', fontFamily: 'monospace', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
        03 — Experience
      </p>
      <h2 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '3rem' }}>
        Where I&apos;ve Worked
      </h2>
      <div>
        {jobs.map((job) => (
          <div key={job.role} style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '2rem',
            padding: '2.5rem 0',
            borderBottom: '1px solid var(--border)',
          }}>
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
          </div>
        ))}
      </div>
    </section>
  )
}