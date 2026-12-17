import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Mark } from './Logo.jsx'
import owl from '../assets/rafiq.webp'

export default function IntroLoader({ lang = 'ar' }) {
  const [visible, setVisible] = useState(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    try {
      if (reduce) { sessionStorage.setItem('nexo-intro-seen', '1'); return false }
      return sessionStorage.getItem('nexo-intro-seen') !== '1'
    } catch { return !reduce }
  })
  const root = useRef(null)
  const timeline = useRef(null)
  const en = lang === 'en'

  useEffect(() => {
    if (!visible) return
    document.body.classList.add('intro-open')
    const finish = () => {
      try { sessionStorage.setItem('nexo-intro-seen', '1') } catch { /* Storage is optional. */ }
      document.body.classList.remove('intro-open')
      setVisible(false)
      requestAnimationFrame(() => window.dispatchEvent(new Event('nexo:intro-complete')))
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      finish()
      return () => document.body.classList.remove('intro-open')
    }

    timeline.current = gsap.timeline({ onComplete: finish })
      .fromTo('.intro-kicker', { opacity: 0 }, { opacity: 1, duration: 0.62, ease: 'power1.out' }, 0)
      .fromTo('.intro-mark', { opacity: 0 }, { opacity: 1, duration: 0.76, ease: 'power1.out' }, 0.16)
      .fromTo('.intro-owl', { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' }, 0.3)
      .to('.intro-progress i', { scaleX: 1, duration: 1.55, ease: 'power1.inOut' }, 0.35)
      .to('.intro-content', { opacity: 0, duration: 0.38, ease: 'power1.out' }, 2.12)
      .to(root.current, { autoAlpha: 0, duration: 0.46, ease: 'power1.out' }, 2.16)

    return () => {
      timeline.current?.kill()
      document.body.classList.remove('intro-open')
    }
  }, [visible])

  const skip = () => {
    timeline.current?.kill()
    try { sessionStorage.setItem('nexo-intro-seen', '1') } catch { /* Storage is optional. */ }
    document.body.classList.remove('intro-open')
    setVisible(false)
    requestAnimationFrame(() => window.dispatchEvent(new Event('nexo:intro-complete')))
  }

  if (!visible) return null
  return (
    <div className="intro-loader" ref={root} role="status" aria-live="polite" aria-label={en ? 'Preparing your NEXO adventure' : 'بنجهّز مغامرة نيكسو'}>
      <div className="intro-orb intro-orb-a" aria-hidden="true" />
      <div className="intro-orb intro-orb-b" aria-hidden="true" />
      <div className="intro-content">
        <span className="intro-kicker">{en ? 'A CYBER-SMART ADVENTURE' : 'مغامرة تعليمية تفاعلية'}</span>
        <div className="intro-mark">
          <Mark className="intro-emblem-mark" />
          <span className="intro-title">NEXO</span>
          <span className="intro-subtitle">{en ? 'PAUSE · THINK · ASK' : 'وقّف · فكّر · اسأل'}</span>
        </div>
        <img className="intro-owl" src={owl} alt="" width="220" height="125" />
        <div className="intro-status">{en ? 'Getting your adventure ready…' : 'رفيق بيحضّر المغامرة…'}</div>
        <div className="intro-progress" aria-hidden="true"><i /></div>
        <button className="intro-skip" type="button" onClick={skip}>{en ? 'Skip intro' : 'عدّوا المقدمة'}</button>
      </div>
    </div>
  )
}
