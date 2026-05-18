import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const EXPERIENCE = [
  {
    role: '⚙ Embedded Systems Developer',
    company: '4N6 Care and Technologies Pvt. Ltd.',
    location: 'Noida',
    period: 'Jul 2025 – Jan 2026',
    color: '#00e5a0',
    points: [
      'Developed firmware in Embedded C for USB-based forensic devices; handled USB 2.0 protocols (CDC, MSC)',
      'Built low-level drivers for FX2LP and VNC2 controllers using Keil uVision; integrated SPI, UART, I2C communication protocols',
      'Performed hardware debugging and system validation using logic-level analysis tools',
      'Collaborated on forensic device design ensuring reliability and compliance with data acquisition standards',
    ],
    tags: ['Embedded C', 'USB 2.0 (CDC/MSC)', 'Keil uVision', 'SPI/UART/I2C', 'FX2LP', 'VNC2'],
  },
  {
    role: '🤖 AI & Embedded Systems Intern',
    company: 'CSIR-CEERI',
    location: 'Jaipur',
    period: 'Jul – Dec 2024',
    color: '#7c6fff',
    points:[
  'Developed a real-time IoT soil monitoring system using NPK (7-in-1), pH, moisture, and temperature sensors',
  'Integrated ESP32 with sensors and implemented MQTT protocol for reliable data transmission',
  'Structured sensor data in JSON format for efficient cloud storage and real-time retrieval',
  'Built an interactive dashboard to monitor and analyze soil health parameters visually',
  'Implemented a data-driven crop selection system that recommends suitable crops based on soil nutrient values (NPK), pH, and environmental conditions'
],
    tags: ['Python', 'AI/ML', 'IoT', 'Edge Computing', 'Sensor Fusion', 'Cloud Integration'],
  },
]

function ExpCard({ exp, i }) {
  const [ref, inView] = useInView({ threshold: 0.12, triggerOnce: true })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 40, x: -20 }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.7, delay: i * 0.15 }}
      whileHover={{ x: 8 }}
      style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 18,
        padding: '28px 30px', position: 'relative', overflow: 'hidden',
        transition: 'border-color 0.3s, box-shadow 0.3s', cursor: 'none',
        marginBottom: i === 0 ? 20 : 0 }}>
      {/* Left accent bar */}
      <motion.div animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.6, delay: i * 0.15 + 0.3 }}
        style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3,
          background: `linear-gradient(180deg,${exp.color},${exp.color}44)`,
          transformOrigin: 'top', borderRadius: '0 0 0 18px' }} />

      {/* Top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <div style={{ fontSize: '1.05rem', fontWeight: 700 }}>{exp.role}</div>
          <div style={{ fontSize: '0.88rem', color: exp.color, fontWeight: 600, marginTop: 4 }}>
            {exp.company} — {exp.location}
          </div>
        </div>
        <span style={{ padding: '5px 14px', background: `${exp.color}12`,
          border: `1px solid ${exp.color}30`, borderRadius: 99,
          fontFamily: 'Space Mono,monospace', fontSize: '0.7rem', color: exp.color, flexShrink: 0 }}>
          {exp.period}
        </span>
      </div>

      {/* Bullet points */}
      <ul style={{ listStyle: 'none', margin: '16px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {exp.points.map((pt, j) => (
          <li key={j} style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.7,
            paddingLeft: '1.2rem', position: 'relative' }}>
            <span style={{ position: 'absolute', left: 0, color: exp.color, fontSize: '0.8rem' }}>▹</span>
            {pt}
          </li>
        ))}
      </ul>

      {/* Tech tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
        {exp.tags.map(t => (
          <span key={t} style={{ padding: '3px 10px', background: `${exp.color}08`,
            border: `1px solid ${exp.color}20`, borderRadius: 6,
            fontFamily: 'Space Mono,monospace', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })
  return (
    <section id="experience" className="section section-alt" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="section-label">// 02. experience</div>
          <h2 className="section-title">Professional Journey</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.75, maxWidth: 520, marginBottom: 44, marginTop: -10 }}>
            Real-world engineering experience in embedded systems, AI, and IoT development.
          </p>
        </motion.div>
        {EXPERIENCE.map((exp, i) => <ExpCard key={exp.company} exp={exp} i={i} />)}
      </div>
    </section>
  )
}
