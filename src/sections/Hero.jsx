import { motion } from 'framer-motion'
import Typewriter from 'typewriter-effect'
import { Link } from 'react-scroll'
import Scene3D from '../components/Scene3D'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.4, 0, 0.2, 1] },
})

export default function Hero() {
  return (
    <section id="hero" style={{ minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden', willChange: 'transform' }}>
      <Scene3D />
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'linear-gradient(105deg, rgba(8,8,15,0.96) 42%, rgba(8,8,15,0.55) 70%, rgba(8,8,15,0.15) 100%)' }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 40, width: '100%' }}>

        {/* LEFT */}
        <div style={{ flex: '1 1 0', minWidth: 0 }}>
          <motion.div {...fade(0.3)} style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 16px', marginBottom: 24,
            background: 'rgba(0,229,160,0.08)', border: '1px solid rgba(0,229,160,0.22)',
            borderRadius: 99, fontFamily: 'Space Mono,monospace', fontSize: '0.7rem', color: 'var(--accent)', letterSpacing: '2px',
          }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block', animation: 'pulse 2s infinite' }} />
            OPEN TO OPPORTUNITIES
          </motion.div>

          <motion.h1 {...fade(0.45)} style={{
            fontFamily: 'Orbitron,monospace', fontSize: 'clamp(2.8rem,8vw,6.5rem)',
            fontWeight: 900, lineHeight: 0.92, letterSpacing: '-2px', marginBottom: 22,
          }}>
            DEEPAK<br />
           
          </motion.h1>

          <motion.div {...fade(0.58)} style={{ fontFamily: 'Space Mono,monospace',
            fontSize: 'clamp(0.82rem,1.8vw,1.05rem)', color: 'var(--accent2)', minHeight: 28, marginBottom: 20 }}>
            <Typewriter options={{
              strings: ['Embedded Systems Developer', 'IoT & AI Engineer', 'Full-Stack Developer', 'Hardware & Firmware Specialist'],
              autoStart: true, loop: true, delay: 65, deleteSpeed: 38,
            }} />
          </motion.div>

          <motion.p {...fade(0.68)} style={{ maxWidth: 500, fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.78, marginBottom: 42 }}>
            From <em style={{ color: 'var(--accent)', fontStyle: 'normal' }}>Embedded C firmware</em> &amp; USB protocols
            to <em style={{ color: 'var(--accent2)', fontStyle: 'normal' }}>AI-powered IoT systems</em> —
            I build solutions that work at every layer of the stack.
          </motion.p>

          <motion.div {...fade(0.78)} style={{ display: 'flex', flexWrap: 'wrap', gap: 13, marginBottom: 56 }}>
            <motion.a href="https://drive.google.com/uc?export=download&id=1lG3anV6bf4bNGtus_hjkxG6PmYzhLHnu"
              className="btn btn-primary" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              ⬇ Download Resume
            </motion.a>
            <motion.a href="mailto:deepak917009@gmail.com" className="btn btn-ghost" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              💬 deepak917009@gmail.com
            </motion.a>
            <Link to="projects" smooth duration={700} offset={-80}>
              <motion.button className="btn btn-ghost" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                🚀 View Work
              </motion.button>
            </Link>
            <Link to="contact" smooth duration={700} offset={-80}>
              <motion.button className="btn btn-ghost" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                📞 Get in Touch
              </motion.button>
            </Link>
          </motion.div>

          <motion.div {...fade(0.9)} style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            {[['2+', 'Years Exp'], ['4+', 'Projects'], ['BTech', 'CSE (AI)'], ['10+', 'Tech Stack']].map(([n, l], i) => (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
                {i > 0 && <div style={{ width: 1, height: 38, background: 'var(--border)' }} />}
                <div>
                  <div style={{ fontFamily: 'Orbitron,monospace', fontSize: '1.3rem', fontWeight: 900, color: 'var(--accent)' }}>{n}</div>
                  <div style={{ fontFamily: 'Space Mono,monospace', fontSize: '0.62rem', color: 'var(--text-muted)', letterSpacing: '1px' }}>{l}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — Photo */}
        <motion.div initial={{ opacity: 0, x: 60, scale: 0.92 }} animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
          style={{ flexShrink: 0, position: 'relative' }} className="hero-photo-wrap">
          <div style={{ position: 'absolute', inset: -3, borderRadius: 24,
            background: 'linear-gradient(135deg,var(--accent),var(--accent2),var(--accent3))', zIndex: 0, filter: 'blur(1px)' }} />
          <div style={{ position: 'relative', zIndex: 1, width: 300, height: 390, borderRadius: 22, overflow: 'hidden', background: 'var(--bg3)' }}>
            <motion.img src="/deepak.jpg" alt="Deepak Sharma"
              animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 20px',
              background: 'linear-gradient(to top,rgba(8,8,15,0.95),transparent)' }}>
              <div style={{ fontFamily: 'Orbitron,monospace', fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent)' }}>Deepak Sharma</div>
              <div style={{ fontFamily: 'Space Mono,monospace', fontSize: '0.62rem', color: 'var(--text-muted)', marginTop: 3 }}>Embedded & AI Developer</div>
            </div>
          </div>
          <motion.div animate={{ rotate: [0, 8, 0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity }}
            style={{ position: 'absolute', top: -18, right: -18, zIndex: 2, width: 56, height: 56, borderRadius: '50%',
              background: 'linear-gradient(135deg,var(--accent),var(--accent2))',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>⚡</motion.div>
          <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2.8, repeat: Infinity, delay: 0.5 }}
            style={{ position: 'absolute', bottom: 24, left: -22, zIndex: 2, padding: '8px 14px', borderRadius: 10,
              background: 'var(--bg2)', border: '1px solid var(--border2)',
              fontFamily: 'Space Mono,monospace', fontSize: '0.68rem', color: 'var(--accent)' }}>📡 IoT + AI</motion.div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
        style={{ position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, zIndex: 2 }}>
        <motion.div animate={{ y: [0, 9, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 24, height: 40, border: '1.5px solid var(--border2)', borderRadius: 12, display: 'flex', justifyContent: 'center', paddingTop: 6 }}>
          <div style={{ width: 3, height: 8, background: 'var(--accent)', borderRadius: 3 }} />
        </motion.div>
        <span style={{ fontFamily: 'Space Mono,monospace', fontSize: '0.58rem', color: 'var(--text-muted)', letterSpacing: '3px' }}>SCROLL</span>
      </motion.div>

      <style>{`.hero-photo-wrap{width:300px}@media(max-width:900px){.hero-photo-wrap{display:none!important}}`}</style>
    </section>
  )
}
