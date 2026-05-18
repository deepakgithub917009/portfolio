import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

function Reveal({ children, delay = 0, x = 0, y = 30 }) {
  const [ref, inView] = useInView({ threshold: 0.12, triggerOnce: true })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y, x }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.72, delay, ease: [0.4, 0, 0.2, 1] }}>
      {children}
    </motion.div>
  )
}

const badges = ['🎓 BTech CSE (AI) — AKTU', '⚡ Embedded C & USB', '📡 IoT & MQTT', '🤖 AI/ML Dev', '🌐 Full-Stack', '🚀 Available Now']

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <section id="about" className="section section-alt" ref={ref}>
      <div className="container">
        <Reveal>
          <div className="section-label">// 01. about</div>
          <h2 className="section-title">Building Real-World<br /><span style={{ color: 'var(--accent)' }}>Intelligent Systems</span></h2>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start', marginTop: 10 }} className="about-grid">

          {/* Text */}
          <Reveal delay={0.1}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.82, color: 'var(--text-muted)' }}>
                I'm <strong style={{ color: 'var(--text)' }}>Deepak Sharma</strong>, a BTech CSE (AI) graduate from{' '}
                <em style={{ color: 'var(--accent)', fontStyle: 'normal' }}>AKTU Lucknow</em> specializing in embedded systems, IoT, and AI-driven applications.
              </p>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.82, color: 'var(--text-muted)' }}>
                <strong style={{ color: 'var(--text)' }}>Embedded Systems Developer at 4N6 Care Technologies</strong> — Built USB firmware in Embedded C, handled USB 2.0 protocols (CDC, MSC), managed FX2LP/VNC2 controllers, and worked with SPI/UART/I2C communication.
              </p>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.82, color: 'var(--text-muted)' }}>
                <strong style={{ color: 'var(--text)' }}>AI/IoT Intern at CSIR-CEERI Jaipur</strong> — Developed real-time soil monitoring system with ESP32, MQTT, and sensor fusion. Built AI models for crop recommendations and IoT data pipelines.
              </p>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.82, color: 'var(--text-muted)' }}>
                Currently building <em style={{ color: 'var(--accent)', fontStyle: 'normal' }}>TempleRoute</em>, a full-stack travel platform with AI-powered recommendations.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
                {badges.map((b, i) => (
                  <motion.span key={b}
                    initial={{ opacity: 0, scale: 0.82 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.07 }}
                    whileHover={{ scale: 1.06, borderColor: 'var(--accent)', color: 'var(--accent)' }}
                    style={{ padding: '6px 15px', background: 'var(--surface)', border: '1px solid var(--border)',
                      borderRadius: 99, fontFamily: 'Space Mono,monospace', fontSize: '0.73rem',
                      color: 'var(--text-muted)', cursor: 'none', transition: 'all 0.2s' }}>
                    {b}
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Sidebar cards */}
          <Reveal delay={0.2} x={40} y={0}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

              {/* Photo */}
              <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 200 }}
                style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid var(--border2)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
                <img src="/deepak1.jpg" alt="Deepak Sharma"
                  style={{ width: '100%', height: 260, objectFit: 'cover', objectPosition: 'center 15%', display: 'block' }} />
                <div style={{ padding: '16px 20px', background: 'var(--surface)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontFamily: 'Orbitron,monospace', fontSize: '1rem', fontWeight: 700 }}>Deepak Sharma</div>
                    <div style={{ fontFamily: 'Space Mono,monospace', fontSize: '0.65rem', color: 'var(--accent)', marginTop: 3 }}>Embedded & AI Developer</div>
                  </div>
                  <div style={{ width: 40, height: 40, borderRadius: '50%',
                    background: 'linear-gradient(135deg,var(--accent),var(--accent2))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Orbitron,monospace', fontWeight: 900, color: '#000', fontSize: '0.85rem' }}>DS</div>
                </div>
              </motion.div>

              {/* Personal Info */}
              {[
                ['📍', 'Location', 'Ayodhya, Uttar Pradesh'],
                ['📧', 'Email', 'deepak917009@gmail.com'],
                ['📞', 'Phone', '+91 9170098837'],
                ['💼', 'Status', '✅ Available Immediately'],
                ['🎓', 'Education', 'BTech CSE (AI) — AKTU 2021–2025'],
              ].map(([icon, label, val]) => (
                <motion.div key={label} whileHover={{ x: 5, borderColor: 'var(--accent)' }}
                  style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px',
                    background: 'var(--surface)', border: '1px solid var(--border)',
                    borderRadius: 12, transition: 'all 0.2s', cursor: 'none' }}>
                  <span style={{ fontSize: '1.1rem' }}>{icon}</span>
                  <div>
                    <div style={{ fontFamily: 'Space Mono,monospace', fontSize: '0.62rem', color: 'var(--text-muted)', letterSpacing: '1px' }}>{label}</div>
                    <div style={{ fontSize: '0.85rem', color: label === 'Status' ? 'var(--accent3)' : 'var(--text)', marginTop: 2 }}>{val}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`@media(max-width:900px){.about-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
