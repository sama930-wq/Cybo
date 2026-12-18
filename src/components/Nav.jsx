import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Wordmark } from './Logo.jsx'

const links = [
  ['#idea', 'الفكرة', 'The idea'], ['#stages', 'المراحل', 'Levels'], ['#characters', 'الشخصيات', 'Characters'],
  ['#builder', 'بطلك', 'Your hero'], ['#report', 'للتيم', 'For the team'], ['#sheets', 'الشيتات', 'Sheets'], ['#ideas', 'أفكار', 'Ideas'], ['#team', 'التيم', 'Team'],
]

const EgyptFlag = () => (
  <svg className="flag" viewBox="0 0 18 12" aria-hidden="true"><path fill="#CE1126" d="M0 0h18v4H0z" /><path fill="#fff" d="M0 4h18v4H0z" /><path fill="#000" d="M0 8h18v4H0z" /><path fill="#C09300" d="M9 4.4l1.5 1-.6 2.2H8.1l-.6-2.2z" /></svg>
)
const UsaFlag = () => (
  <svg className="flag" viewBox="0 0 18 12" aria-hidden="true"><path fill="#fff" d="M0 0h18v12H0z" /><path stroke="#B22234" strokeWidth="1.71" d="M0 .86h18M0 4.29h18M0 7.71h18M0 11.14h18" /><path fill="#3C3B6E" d="M0 0h8v6H0z" /><path fill="#fff" d="M1.2 1.2h1v1h-1zM3.6 1.2h1v1h-1zM6 1.2h1v1H6zM2.4 2.6h1v1h-1zM4.8 2.6h1v1h-1zM1.2 4h1v1h-1zM3.6 4h1v1h-1zM6 4h1v1H6z" /></svg>
)

const initialMode = () => {
  try { return localStorage.getItem('nexo-mode') === 'light' ? 'light' : 'dark' } catch { return 'dark' }
}

export default function Nav({ lang = 'ar', onLanguageChange }) {
  const en = lang === 'en'
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mode, setMode] = useState(initialMode)
  const wipe = useRef(null)
  const busy = useRef(false)

  useEffect(() => {
    document.documentElement.dataset.mode = mode
    try { localStorage.setItem('nexo-mode', mode) } catch { /* optional */ }
  }, [mode])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [])

  const toggleMode = () => {
    const next = mode === 'dark' ? 'light' : 'dark'
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setMode(next); return }
    if (busy.current) return
    busy.current = true
    const el = wipe.current
    const line = el.querySelector('.wipe-line')
    const st = { p: 0 }
    const draw = () => { el.style.clipPath = `inset(0 0 0 ${st.p}%)`; line.style.left = `${st.p}%` }
    gsap.set(el, { autoAlpha: 1, background: mode === 'light' ? '#f5efe5' : '#07061a' })
    draw()
    setMode(next)
    gsap.timeline({ onComplete: () => { gsap.set(el, { autoAlpha: 0 }); busy.current = false } })
      .to(st, { p: 100, duration: 0.7, ease: 'power2.inOut', onUpdate: draw })
  }

  const themeLabel = mode === 'dark' ? (en ? 'Switch to light theme' : 'حوّلوا للوضع الفاتح') : (en ? 'Switch to dark theme' : 'حوّلوا للوضع الداكن')

  return (
    <>
      <header className={`nav ${scrolled || open ? 'scrolled' : ''}`}>
        <a href="#top" aria-label={en ? 'NEXO home' : 'أول الصفحة'}><Wordmark lang={lang} /></a>
        <nav className="nav-links" aria-label={en ? 'Main' : 'الأقسام'}>
          {links.map(([href, ar, english]) => <a key={href} href={href}>{en ? english : ar}</a>)}
        </nav>
        <div className="nav-actions">
          <div className="lang-switch" role="group" aria-label={en ? 'Language' : 'اللغة'}>
            <button type="button" lang="ar" className={`lang-option ${!en ? 'is-active' : ''}`} aria-pressed={!en} aria-label="العربية (مصر)" onClick={() => onLanguageChange('ar')}><EgyptFlag /><span className="lang-name">عربي</span></button>
            <button type="button" lang="en" className={`lang-option ${en ? 'is-active' : ''}`} aria-pressed={en} aria-label="English (US)" onClick={() => onLanguageChange('en')}><UsaFlag /><span className="lang-name">EN</span></button>
          </div>
          <button type="button" className="theme-toggle" onClick={toggleMode} aria-label={themeLabel} title={themeLabel}>{mode === 'dark' ? '☀' : '☾'}</button>
          <button type="button" className="burger" aria-expanded={open} aria-label={en ? 'Menu' : 'القائمة'} onClick={() => setOpen(!open)}><span /></button>
        </div>
        {open && <nav className="mobile-nav">{links.map(([href, ar, english]) => <a key={href} href={href} onClick={() => setOpen(false)}>{en ? english : ar}</a>)}</nav>}
      </header>
      <div className="theme-wipe" ref={wipe} aria-hidden="true"><i className="wipe-line" /></div>
    </>
  )
}
