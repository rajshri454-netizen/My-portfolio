export default function Projects() {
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
  ]

  return (
    <section id="projects" style={{ padding: '6rem 3rem', maxWidth: '1100px', margin: '0 auto' }}>
      <p style={{ color: 'var(--accent)', fontFamily: 'monospace', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
        04 — Projects
      </p>
      <h2 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '3rem' }}>
        Things I&apos;ve Built
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {projects.map((project) => (
          <div key={project.num} style={{
            background: 'var(--panel)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '2rem',
          }}>
            <div style={{ fontFamily: 'monospace', fontSize: '0.7rem', color: 'var(--muted)', marginBottom: '1rem' }}>
              {project.num}
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem', letterSpacing: '-0.02em' }}>
              {project.title}
            </h3>
            <p style={{ color: 'var(--muted)', fontFamily: 'monospace', fontSize: '0.82rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>
              {project.desc}
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href={project.github} style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--accent)', textDecoration: 'none' }}>
                GitHub →
              </a>
              {project.live && (
                <a href={project.live} style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--accent)', textDecoration: 'none' }}>
                  Live Demo →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}