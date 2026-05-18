import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', padding: '44px 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <motion.div whileHover={{ scale: 1.05 }}
            style={{ fontFamily: 'Orbitron,monospace', fontSize: '2rem', fontWeight: 900, marginBottom: 14, cursor: 'none',
              background: 'linear-gradient(135deg,var(--accent),var(--accent2))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            DS.
          </motion.div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 6 }}>
            Designed & Built by <strong style={{ color: 'var(--text)' }}>Deepak Sharma</strong> — Embedded Systems & AI Developer
          </p>
          <p style={{ fontFamily: 'Space Mono,monospace', fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 16, opacity: 0.65 }}>
            BTech CSE (AI) · AKTU · Ayodhya, India 🇮🇳
          </p>

          {/* Quick links */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 18, flexWrap: 'wrap' }}>
            {[
              ['GitHub', 'https://github.com/deepakgithub917009?tab=repositories'],
              ['LinkedIn', 'https://www.linkedin.com/in/deepak-sharma-904192277'],
              ['Instagram', 'https://instagram.com/deepak_.sharma.__'],
              ['Email', 'mailto:deepak917009@gmail.com'],
            ].map(([label, href]) => (
              <motion.a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer" whileHover={{ color: 'var(--accent)' }}
                style={{ fontFamily: 'Space Mono,monospace', fontSize: '0.72rem', color: 'var(--text-muted)',
                  textDecoration: 'none', transition: 'color 0.2s', cursor: 'none' }}>
                {label}
              </motion.a>
            ))}
          </div>

          <p style={{ fontFamily: 'Space Mono,monospace', fontSize: '0.68rem', color: 'var(--text-muted)', opacity: 0.45 }}>
            © {new Date().getFullYear()} · Built with React + Vite + Three.js + Framer Motion ❤
          </p>
        </div>
      </div>
    </footer>
  )
}
