import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos,     setPos]     = useState({ x: -200, y: -200 })
  const [trail,   setTrail]   = useState({ x: -200, y: -200 })
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useEffect(() => {
    if (window.innerWidth <= 768) return

    const move = e => {
      setPos({ x: e.clientX, y: e.clientY })
      setTimeout(() => setTrail({ x: e.clientX, y: e.clientY }), 75)
    }
    const down = () => setClicked(true)
    const up   = () => setClicked(false)

    const attach = () => {
      document.querySelectorAll('a,button,.proj-card,.skill-card,[data-hover]').forEach(el => {
        el.addEventListener('mouseenter', () => setHovered(true))
        el.addEventListener('mouseleave', () => setHovered(false))
      })
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup',   up)
    const obs = new MutationObserver(attach)
    obs.observe(document.body, { childList: true, subtree: true })
    attach()
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup',   up)
      obs.disconnect()
    }
  }, [])

  return (
    <>
      {/* Dot */}
      <div style={{
        position: 'fixed', left: pos.x, top: pos.y,
        width: clicked ? 7 : hovered ? 0 : 9,
        height: clicked ? 7 : hovered ? 0 : 9,
        borderRadius: '50%', background: '#00e5a0',
        transform: 'translate(-50%,-50%)',
        pointerEvents: 'none', zIndex: 99999,
        mixBlendMode: 'difference',
        transition: 'width .15s, height .15s',
      }} />
      {/* Ring */}
      <motion.div
        animate={{
          left: trail.x, top: trail.y,
          width:  hovered ? 52 : clicked ? 18 : 34,
          height: hovered ? 52 : clicked ? 18 : 34,
          borderColor: hovered ? '#7c6fff' : '#00e5a0',
          opacity: hovered ? 0.7 : 0.38,
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        style={{
          position: 'fixed', borderRadius: '50%',
          border: '1.5px solid #00e5a0',
          transform: 'translate(-50%,-50%)',
          pointerEvents: 'none', zIndex: 99998,
        }}
      />
    </>
  )
}
