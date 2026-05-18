import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import toast from 'react-hot-toast'

// ── Real social SVG icons ──
const GH = <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
const LI = <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
const IG = <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>

const SOCIALS = [
  { icon: GH, label: 'GitHub', href: 'https://github.com/deepakgithub917009?tab=repositories' },
  { icon: LI, label: 'LinkedIn', href: 'https://www.linkedin.com/in/deepak-sharma-904192277' },
  { icon: IG, label: 'Instagram', href: 'https://instagram.com/deepak_.sharma.__' },
]

const inp = {
  width: '100%', padding: '13px 16px',
  background: 'var(--bg)', border: '1px solid var(--border)',
  borderRadius: 10, color: 'var(--text)',
  fontFamily: 'Syne,sans-serif', fontSize: '0.92rem',
  outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s',
}

// Uses Formspree — real form endpoint
const FORMSPREE = 'https://formspree.io/f/xvzdnqvb'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [busy, setBusy] = useState(false)
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async e => {
    e.preventDefault()
    setBusy(true)
    try {
      const res = await fetch(FORMSPREE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        toast.success('Message sent! I\'ll get back to you soon 🎉')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        toast.error('Something went wrong. Try emailing directly.')
      }
    } catch {
      toast.error('Network error. Please email deepak917009@gmail.com')
    } finally {
      setBusy(false)
    }
  }

  const focus = e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px rgba(0,229,160,0.1)' }
  const blur = e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }

  return (
    <section id="contact" className="section" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="section-label">// 04. contact</div>
          <h2 className="section-title">Let's Connect</h2>
          <p style={{ fontSize: '1rem', color: 'var(--text-muted)', maxWidth: 500, lineHeight: 1.75, marginBottom: 50, marginTop: -10 }}>
            Open to full-time roles, freelance projects, or research collaborations. Drop a message!
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '310px 1fr', gap: 38, alignItems: 'start' }} className="contact-grid">

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -28 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }}>
            <div className="glass" style={{ borderRadius: 18, padding: 28, marginBottom: 18 }}>
              <div style={{ fontFamily: 'Space Mono,monospace', fontSize: '0.74rem', color: 'var(--accent)', marginBottom: 20, fontWeight: 700, letterSpacing: '2px' }}>
                CONTACT INFO
              </div>
              {[
                ['📧', 'Email', 'deepak917009@gmail.com', `mailto:deepak917009@gmail.com`],
                ['📞', 'Phone', '+91 9170098837', `tel:+919170098837`],
                ['📍', 'Location', 'Ayodhya, Uttar Pradesh', null],
                ['💼', 'Status', '✅ Available Immediately', null],
              ].map(([ic, lb, vl, href]) => (
                <div key={lb} style={{ display: 'flex', gap: 14, padding: '12px 15px',
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  borderRadius: 10, marginBottom: 10 }}>
                  <span style={{ fontSize: '1.1rem' }}>{ic}</span>
                  <div>
                    <div style={{ fontFamily: 'Space Mono,monospace', fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '1px', marginBottom: 2 }}>{lb}</div>
                    {href
                      ? <a href={href} style={{ fontSize: '0.85rem', color: 'var(--accent)', textDecoration: 'none' }}>{vl}</a>
                      : <div style={{ fontSize: '0.85rem', color: lb === 'Status' ? 'var(--accent3)' : 'var(--text)' }}>{vl}</div>}
                  </div>
                </div>
              ))}

              {/* Social links */}
              <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
                {SOCIALS.map(s => (
                  <motion.a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                    whileHover={{ y: -4, background: 'var(--accent)', color: '#000' }}
                    style={{ width: 44, height: 44, borderRadius: 10, display: 'flex', alignItems: 'center',
                      justifyContent: 'center', background: 'var(--surface)', border: '1px solid var(--border)',
                      color: 'var(--text-muted)', cursor: 'none', transition: 'all 0.2s' }}
                    title={s.label}>
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Mini photo */}
            <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border2)', height: 160 }}>
              <img src="/deepak2.jpg" alt="Deepak Sharma"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 10%' }} />
            </div>
          </motion.div>

          {/* Form — uses Formspree (real endpoint) */}
          <motion.div initial={{ opacity: 0, x: 28 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.28 }}>
            <div className="glass" style={{ borderRadius: 18, padding: 34 }}>
              <div style={{ fontFamily: 'Space Mono,monospace', fontSize: '0.74rem', color: 'var(--accent)', marginBottom: 22, fontWeight: 700, letterSpacing: '2px' }}>
                SEND A MESSAGE
              </div>
              <form onSubmit={submit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 0 }}>
                  {[{ lb: 'Your Name', nm: 'name', tp: 'text', ph: 'John Doe' },
                    { lb: 'Email Address', nm: 'email', tp: 'email', ph: 'john@example.com' }].map(f => (
                    <div key={f.nm} style={{ marginBottom: 18 }}>
                      <label style={{ display: 'block', fontFamily: 'Space Mono,monospace', fontSize: '0.68rem', color: 'var(--text-muted)', letterSpacing: '1.5px', marginBottom: 8, textTransform: 'uppercase' }}>{f.lb}</label>
                      <input type={f.tp} name={f.nm} value={form[f.nm]} onChange={change} placeholder={f.ph} required style={inp} onFocus={focus} onBlur={blur} />
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: 18 }}>
                  <label style={{ display: 'block', fontFamily: 'Space Mono,monospace', fontSize: '0.68rem', color: 'var(--text-muted)', letterSpacing: '1.5px', marginBottom: 8, textTransform: 'uppercase' }}>Subject</label>
                  <input type="text" name="subject" value={form.subject} onChange={change}
                    placeholder="Job Opportunity / Collaboration / Project"
                    style={inp} onFocus={focus} onBlur={blur} />
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: 'block', fontFamily: 'Space Mono,monospace', fontSize: '0.68rem', color: 'var(--text-muted)', letterSpacing: '1.5px', marginBottom: 8, textTransform: 'uppercase' }}>Message</label>
                  <textarea name="message" value={form.message} onChange={change}
                    placeholder="Hi Deepak, I'd like to discuss..." required rows={5}
                    style={{ ...inp, resize: 'none' }} onFocus={focus} onBlur={blur} />
                </div>
                <motion.button type="submit" disabled={busy}
                  whileHover={!busy ? { scale: 1.02 } : {}} whileTap={!busy ? { scale: 0.98 } : {}}
                  style={{ width: '100%', padding: '14px',
                    background: busy ? 'var(--surface)' : 'var(--accent)',
                    color: busy ? 'var(--text-muted)' : '#000',
                    border: 'none', borderRadius: 10,
                    fontFamily: 'Space Mono,monospace', fontSize: '0.82rem', fontWeight: 700,
                    cursor: busy ? 'not-allowed' : 'none',
                    boxShadow: busy ? 'none' : '0 0 24px rgba(0,229,160,0.28)',
                    transition: 'all 0.2s' }}>
                  {busy ? '⏳ Sending…' : 'Send Message ✉'}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`@media(max-width:900px){.contact-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
