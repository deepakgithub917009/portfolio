import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-scroll'
import { useTheme } from '../App'

const NAV = [
  { label: 'Home',     to: 'hero'     },
  { label: 'About',    to: 'about'    },
  { label: 'Projects', to: 'projects' },
  { label: 'Skills',   to: 'skills'   },
  { label: 'Contact',  to: 'contact'  },
]

const SOCIALS = [
  { icon: '🐙', label: 'GitHub', href: 'https://github.com/deepakgithub917009?tab=repositories' },
  { icon: '💼', label: 'LinkedIn', href: 'https://www.linkedin.com/in/deepak-sharma-904192277' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)
  const [active,   setActive]   = useState('hero')
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const navBg = scrolled
    ? 'rgba(8,8,15,0.88)'
    : 'transparent'

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.4,0,0.2,1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 40px',
        background: navBg,
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'all 0.4s ease',
        willChange: 'background, backdrop-filter, border-bottom',
        transform: 'translateZ(0)',
      }}
    >
      {/* Logo */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        style={{ fontFamily: 'Orbitron, monospace', fontSize: '1.45rem', fontWeight: 900, letterSpacing: '2px', cursor: 'none' }}
      >
        DS<span style={{ color: 'var(--accent)' }}>.</span>
      </motion.div>

      {/* Desktop links */}
      <ul style={{ display: 'flex', listStyle: 'none', gap: '34px' }} className="desk-nav">
        {NAV.map(item => (
          <li key={item.to}>
            <Link
              to={item.to} spy smooth duration={700} offset={-80}
              onSetActive={() => setActive(item.to)}
              style={{
                fontFamily: 'Space Mono, monospace', fontSize: '0.76rem',
                letterSpacing: '1px', cursor: 'none', position: 'relative',
                paddingBottom: '4px',
                color: active === item.to ? 'var(--accent)' : 'var(--text-muted)',
                transition: 'color 0.2s',
              }}
            >
              {item.label}
              {active === item.to && (
                <motion.span layoutId="nav-line" style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  height: '1px', background: 'var(--accent)',
                }} />
              )}
            </Link>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Social links - Desktop only */}
        <div style={{ display: 'flex', gap: '10px' }} className="desk-socials">
          {SOCIALS.map(social => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.15, color: 'var(--accent)' }}
              style={{
                fontSize: '1.1rem',
                cursor: 'none',
                transition: 'color 0.2s',
                color: 'var(--text-muted)',
              }}
              title={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>

        <motion.button
          onClick={toggle}
          whileHover={{ scale: 1.12, rotate: 18 }}
          whileTap={{ scale: 0.9 }}
          style={{
            width: 38, height: 38, borderRadius: '50%',
            background: 'var(--surface)', border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1rem', color: 'var(--text)', cursor: 'none',
          }}
        >{theme === 'dark' ? '☀' : '◑'}</motion.button>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(o => !o)}
          className="ham-btn"
          style={{ display: 'flex', flexDirection: 'column', gap: '5px', padding: '8px', cursor: 'none', background: 'none', border: 'none' }}
        >
          {[0,1,2].map(i => (
            <motion.span key={i}
              animate={open
                ? i===0 ? {rotate:45,y:7}  : i===1 ? {opacity:0}  : {rotate:-45,y:-7}
                : {rotate:0,y:0,opacity:1}}
              style={{ display:'block', width:22, height:2, background:'var(--text)', borderRadius:2 }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }}
            style={{
              position:'fixed', top:68, left:0, right:0,
              background:'var(--bg2)', borderBottom:'1px solid var(--border)',
              padding:'22px 40px', display:'flex', flexDirection:'column', gap:'18px', zIndex:999,
            }}
          >
            {NAV.map((item,i) => (
              <motion.div key={item.to} initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:i*0.06}}>
                <Link to={item.to} spy smooth duration={700} offset={-80} onClick={() => setOpen(false)}
                  style={{ fontFamily:'Space Mono,monospace', fontSize:'0.9rem', color:'var(--text-muted)', cursor:'none' }}>
                  {item.label}
                </Link>
              </motion.div>
            ))}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '12px', display: 'flex', gap: '12px' }}>
              {SOCIALS.map(social => (
                <motion.a key={social.label} href={social.href} target="_blank" rel="noreferrer"
                  style={{ fontSize: '1.2rem', cursor: 'none' }} title={social.label}>
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .desk-nav { display:flex !important; }
        .desk-socials { display:flex !important; }
        .ham-btn  { display:none  !important; }
        @media(max-width:768px){
          .desk-nav { display:none !important; }
          .desk-socials { display:none !important; }
          .ham-btn  { display:flex !important; }
        }
      `}</style>
    </motion.nav>
  )
}
