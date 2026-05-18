import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const CATS = [
  {
    icon: '⚡', title: 'Embedded & Hardware', color: '#00e5a0',
    skills: [
      { n: 'Embedded C', v: 90 }, { n: 'STM32 / ESP32', v: 82 },
      { n: 'USB 2.0 (CDC/MSC)', v: 78 }, { n: 'SPI / UART / I2C', v: 85 },
      { n: 'Keil uVision / PlatformIO', v: 80 },
    ],
  },
  {
    icon: '🤖', title: 'AI & Machine Learning', color: '#7c6fff',
    skills: [
      { n: 'Python', v: 88 }, { n: 'Scikit-learn', v: 80 },
      { n: 'Pandas / NumPy', v: 82 }, { n: 'Edge AI / IoT AI', v: 75 },
      { n: 'Data Visualization', v: 78 },
    ],
  },
  {
    icon: '📡', title: 'IoT & Protocols', color: '#ffc83c',
    skills: [
      { n: 'MQTT Protocol', v: 85 }, { n: 'Sensor Integration', v: 88 },
      { n: 'Real-time Data', v: 82 }, { n: 'Cloud Integration', v: 75 },
      { n: 'Linux (Ubuntu)', v: 72 },
    ],
  },
  {
    icon: '🌐', title: 'Web ', color: '#ff6b6b',
    skills: [
      { n: 'HTML5 / CSS3', v: 88 }, { n: 'JavaScript', v: 80 },
      { n: 'SQL', v: 78 }, { n: 'React.js (learning)', v: 55 },
      { n: 'Node.js (learning)', v: 45 },
    ],
  },
]

const CHIPS = [
  'Git / GitHub', 'Verilog HDL', 'Java', 'REST APIs',
  'MS Excel (Pivot)', 'PlatformIO', 'Sensor Fusion',
  'Flask', 'Data Structures', 'IoT Architecture',
  'FX2LP / VNC2', 'Algorithms', 'Next.js (learning)',
]

function SkillCard({ cat, idx }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })
  return (
    <motion.div ref={ref} className="skill-card"
      initial={{ opacity: 0, y: 38 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.62, delay: idx * 0.1 }}
      whileHover={{ y: -6, borderColor: cat.color }}
      style={{ background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 18, padding: 26, cursor: 'none', transition: 'border-color 0.3s, box-shadow 0.3s' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, fontSize: '1.25rem',
          background: `${cat.color}14`, border: `1px solid ${cat.color}28`,
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{cat.icon}</div>
        <h3 style={{ fontFamily: 'Space Mono,monospace', fontSize: '0.86rem', color: cat.color, fontWeight: 700 }}>{cat.title}</h3>
      </div>
      {cat.skills.map((s, si) => (
        <div key={s.n} style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{s.n}</span>
            <span style={{ fontFamily: 'Space Mono,monospace', fontSize: '0.68rem', color: cat.color }}>{s.v}%</span>
          </div>
          <div style={{ height: 4, background: 'var(--surface2)', borderRadius: 99, overflow: 'hidden' }}>
            <motion.div
              initial={{ width: 0 }} animate={inView ? { width: `${s.v}%` } : { width: 0 }}
              transition={{ duration: 1.2, delay: 0.25 + si * 0.09, ease: [0.4, 0, 0.2, 1] }}
              style={{ height: '100%', borderRadius: 99, background: `linear-gradient(to right,${cat.color},${cat.color}80)` }} />
          </div>
        </div>
      ))}
    </motion.div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })
  return (
    <section id="skills" className="section section-alt" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="section-label">// 03. skills</div>
          <h2 className="section-title">Tech Stack</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.75, maxWidth: 520, marginBottom: 44, marginTop: -10 }}>
            From bare-metal firmware to cloud-connected AI platforms — a versatile engineering toolkit.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(265px,1fr))', gap: 22 }}>
          {CATS.map((c, i) => <SkillCard key={c.title} cat={c} idx={i} />)}
        </div>

        {/* Chip cloud */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 36 }}>
          {CHIPS.map(chip => (
            <motion.span key={chip} whileHover={{ borderColor: 'var(--accent)', color: 'var(--accent)', scale: 1.05 }}
              style={{ padding: '6px 14px', background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 8, fontFamily: 'Space Mono,monospace', fontSize: '0.73rem',
                color: 'var(--text-muted)', cursor: 'none', transition: 'all 0.2s' }}>
              {chip}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
