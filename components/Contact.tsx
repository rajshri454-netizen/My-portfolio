export default function Contact() {
  return (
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
      <a href="mailto:your@email.com" style={{
        fontSize: '2rem', fontWeight: 800, color: 'var(--accent)',
        textDecoration: 'none', letterSpacing: '-0.03em',
      }}>
        your@email.com
      </a>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '2.5rem' }}>
        {[
          { label: 'GitHub', href: 'https://github.com/' },
          { label: 'LinkedIn', href: 'https://linkedin.com/' },
          { label: 'Twitter', href: 'https://twitter.com/' },
        ].map((link) => (
          <a key={link.label} href={link.href} target="_blank" style={{
            fontFamily: 'monospace', fontSize: '0.78rem',
            color: 'var(--muted)', textDecoration: 'none',
            letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>
            {link.label}
          </a>
        ))}
      </div>
    </section>
  )
}