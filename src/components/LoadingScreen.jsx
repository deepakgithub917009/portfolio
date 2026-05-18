import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'var(--bg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            pointerEvents: 'none',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            {/* Animated logo */}
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{ fontFamily: 'Orbitron, monospace', fontSize: '2rem', fontWeight: 900, letterSpacing: '2px' }}
            >
              DS<span style={{ color: 'var(--accent)' }}>.</span>
            </motion.div>

            {/* Loading bar */}
            <div style={{ width: 200, height: 2, background: 'var(--surface)', borderRadius: 99, overflow: 'hidden' }}>
              <motion.div
                animate={{ x: [-200, 200] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ width: 60, height: '100%', background: 'linear-gradient(90deg, transparent, var(--accent), transparent)', borderRadius: 99 }}
              />
            </div>

            {/* Loading text */}
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '1px' }}
            >
              LOADING...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
