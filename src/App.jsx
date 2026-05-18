import { useState, useEffect, createContext, useContext } from 'react'
import { Toaster } from 'react-hot-toast'
import LoadingScreen from './components/LoadingScreen'
import Navbar      from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import Hero        from './sections/Hero'
import About       from './sections/About'
import Experience  from './sections/Experience'
import Projects    from './sections/Projects'
import Skills      from './sections/Skills'
import Contact     from './sections/Contact'
import Footer      from './sections/Footer'

export const ThemeCtx = createContext()
export const useTheme = () => useContext(ThemeCtx)

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('ds-theme') || 'dark')
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('ds-theme', theme)
  }, [theme])
  return (
    <ThemeCtx.Provider value={{ theme, toggle: () => setTheme(t => t === 'dark' ? 'light' : 'dark') }}>
      <LoadingScreen />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <Toaster position="bottom-right" toastOptions={{
        style: { background:'var(--bg3)', color:'var(--text)', border:'1px solid var(--border2)', fontFamily:'Space Mono,monospace', fontSize:'13px' }
      }} />
    </ThemeCtx.Provider>
  )
}
