import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const GITHUB = 'https://github.com/deepakgithub917009?tab=repositories'

const PROJECTS = [
  {
    id: 1, num: '01', icon: '🌱', cat: 'iot',
    title: 'Soil Health Monitoring & Precision Farming',
    desc: 'Real-time IoT system using NPK sensors, pH/moisture monitoring with ESP32. MQTT protocol for reliable data transmission. Built interactive dashboard with Chart.js for real-time analytics and crop recommendations.',
    tech: ['ESP32', 'MQTT', 'IoT Sensors', 'JSON', 'Chart.js'],
    tags: [{ l: 'IoT', c: 'tag-iot' }, { l: 'Real-time', c: 'tag-rt' }],
    color: '#00e5a0', demo: '#', github: GITHUB,
  },
  
  {
    id: 3, num: '03', icon: '🔐', cat: 'Embedded',
    title: 'Hardware USB Write Blocker (FPGA)',
    desc: 'Forensic-grade USB write blocker using VNC2 and FPGA. Intercepts USB WRITE commands to enforce READ-only access. Critical for forensic data acquisition compliance and data integrity.',
    tech: ['FPGA', 'Verilog', 'SPI', 'Embedded C', 'VNC2'],
    tags: [{ l: 'Embedded', c: 'tag-iot' }, { l: 'Forensics', c: 'tag-rt' }],
    color: '#ff9f43', demo: '#', github: GITHUB,
  },
 
  {
    id: 5, num: '05', icon: '🛕', cat: 'web',
    title: 'TempleRoute – Smart Tourism Platform',
    desc: 'Full-stack travel platform for religious tours. Features hotel booking, taxi integration, custom packages and WhatsApp automation. Built with React.js and Node.js for scalability.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'WhatsApp API'],
    tags: [{ l: 'Startup', c: 'tag-web' }, { l: 'Full-Stack', c: 'tag-ml' }],
    color: '#00c2ff', demo: '#', github: GITHUB,
  },
]

const FILTERS = ['all', 'iot', 'web','Embedded']

function ProjCard({ p, i }) {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true })
  const [hov, setHov] = useState(false)

  return (
    <motion.div
      ref={ref}
      className="proj-card"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.62, delay: i * 0.1 }}
      whileHover={{ y: -10 }}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      style={{
        background: 'var(--surface)', borderRadius: 18, padding: 30,
        border: `1px solid ${hov ? p.color : 'var(--border)'}`,
        position: 'relative', overflow: 'hidden', cursor: 'none',
        transition: 'border-color 0.3s',
        boxShadow: hov ? `0 24px 60px rgba(0,0,0,0.35), 0 0 30px ${p.color}20` : 'none',
      }}
    >
      {/* Glow blob */}
      <motion.div
        animate={{ opacity: hov ? 1 : 0, scale: hov ? 1.3 : 1 }}
        style={{
          position: 'absolute', top: -60, right: -60, width: 160, height: 160,
          background: `radial-gradient(circle, ${p.color}18, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Number */}
      <div style={{ fontFamily: 'Space Mono,monospace', fontSize: '0.62rem', color: 'var(--text-muted)', letterSpacing: '2px', marginBottom: 14 }}>
        {p.num}
      </div>

      {/* Icon + Tags */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <span style={{ fontSize: '2.1rem' }}>{p.icon}</span>
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          {p.tags.map(t => <span key={t.l} className={`tag ${t.c}`}>{t.l}</span>)}
        </div>
      </div>

      {/* Title */}
      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 11, lineHeight: 1.35, color: 'var(--text)' }}>
        {p.title}
      </h3>

      {/* Description */}
      <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: 18 }}>
        {p.desc}
      </p>

      {/* Tech chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 22 }}>
        {p.tech.map(t => (
          <span key={t} style={{
            padding: '4px 10px', background: 'var(--bg)', border: '1px solid var(--border)',
            borderRadius: 6, fontFamily: 'Space Mono,monospace', fontSize: '0.67rem', color: 'var(--text-muted)',
          }}>{t}</span>
        ))}
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: 9 }}>
        <motion.a
          href={p.demo}
          onClick={e => e.preventDefault()}
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
          style={{
            flex: 1, textAlign: 'center', padding: '9px 14px', borderRadius: 9,
            fontFamily: 'Space Mono,monospace', fontSize: '0.73rem', fontWeight: 700,
            background: p.color, color: '#000', cursor: 'none',
            transition: 'all 0.2s', textDecoration: 'none',
          }}
        >🔗 Live Demo</motion.a>
        <motion.a
          href={p.github} target="_blank" rel="noreferrer"
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
          style={{
            flex: 1, textAlign: 'center', padding: '9px 14px', borderRadius: 9,
            fontFamily: 'Space Mono,monospace', fontSize: '0.73rem', fontWeight: 700,
            background: 'transparent', color: 'var(--text-muted)', cursor: 'none',
            border: '1px solid var(--border)', transition: 'all 0.2s', textDecoration: 'none',
          }}
        >⌨ GitHub</motion.a>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })

  const shown = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.cat === filter)

  return (
    <section id="projects" className="section" ref={ref}>
      <div className="container">

        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="section-label">// 03. projects</div>
          <h2 className="section-title">Featured Work</h2>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.18 }}
          style={{ display: 'flex', gap: 10, marginBottom: 46, flexWrap: 'wrap' }}
        >
          {FILTERS.map(f => (
            <motion.button
              key={f} onClick={() => setFilter(f)}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              style={{
                padding: '8px 22px', borderRadius: 99, cursor: 'none',
                fontFamily: 'Space Mono,monospace', fontSize: '0.76rem',
                textTransform: 'capitalize', transition: 'all 0.2s',
                fontWeight: filter === f ? 700 : 400,
                background: filter === f ? 'var(--accent)' : 'var(--surface)',
                color: filter === f ? '#000' : 'var(--text-muted)',
                border: `1px solid ${filter === f ? 'var(--accent)' : 'var(--border)'}`,
              }}
            >{f}</motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 22 }}
          >
            {shown.map((p, i) => <ProjCard key={p.id} p={p} i={i} />)}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  )
}