import { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import Lenis from 'lenis'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Problem from './components/Problem.jsx'
import Idea from './components/Idea.jsx'
import Stages from './components/Stages.jsx'
import Characters from './components/Characters.jsx'
import Preview from './components/Preview.jsx'
import Report from './components/Report.jsx'
import { Team, CTA } from './components/Team.jsx'
import { Builder, Ages, Privacy, Ideas } from './components/Extra.jsx'
import { Sheets, Mockups } from './components/Gallery.jsx'
import RafiqGuide from './components/RafiqGuide.jsx'
import IntroLoader from './components/IntroLoader.jsx'

const initialLanguage = () => {
  try { return localStorage.getItem('nexo-language') === 'en' ? 'en' : 'ar' } catch { return 'ar' }
}

export default function App() {
  const [lang, setLang] = useState(initialLanguage)
  const isEnglish = lang === 'en'

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = isEnglish ? 'ltr' : 'rtl'
    root.dataset.lang = lang
    document.body.dataset.lang = lang
    document.title = isEnglish
      ? 'NEXO — Cybersecurity adventures for kids'
      : 'NEXO نيكسو — لعبة مغامرات تعلّم الأطفال الأمن السيبراني'
    const description = document.querySelector('meta[name="description"]')
    if (description) description.content = isEnglish
      ? 'NEXO is an Arabic-first learning adventure where children practice spotting digital scams through play, with safe fictional scenarios.'
      : 'نيكسو لعبة مغامرات تعليمية بالعربي: الطفل بيصنع بطله ويدخل مراحل مستوحاة من محاولات نصب حقيقية، ويتعلم الأمن السيبراني باللعب مش بالشرح النظري.'
    try { localStorage.setItem('nexo-language', lang) } catch { /* Local preference is optional. */ }
  }, [lang, isEnglish])

  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.reveal'))
    if (!items.length) return
    const setupObserver = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced || !('IntersectionObserver' in window)) {
        items.forEach((item) => item.classList.add('is-visible'))
        return () => {}
      }

      const observer = new IntersectionObserver((entries) => {
        entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
          const item = entry.target
          observer.unobserve(item)
          item.classList.add('is-visible')
          const siblings = Array.from(item.parentElement?.children || []).filter((el) => el.classList.contains('reveal'))
          const siblingIndex = Math.max(0, siblings.indexOf(item))
          gsap.fromTo(item, { opacity: 0 }, { opacity: 1, duration: 0.78, delay: Math.min(siblingIndex * 0.1, 0.3), ease: 'power1.out', clearProps: 'opacity' })
        })
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })

      items.forEach((item) => observer.observe(item))
      return () => {
        observer.disconnect()
        gsap.killTweensOf(items)
      }
    }

    let cleanupObserver = () => {}
    if (document.querySelector('.intro-loader')) {
      const startReveals = () => { cleanupObserver = setupObserver() }
      window.addEventListener('nexo:intro-complete', startReveals, { once: true })
      return () => {
        window.removeEventListener('nexo:intro-complete', startReveals)
        cleanupObserver()
      }
    }
    return setupObserver()
  }, [])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis
    let rafId = 0
    if (!reduce) {
      lenis = new Lenis({ duration: 0.8, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.2 })
      window.__lenis = lenis
      const frame = (time) => { lenis.raf(time); rafId = requestAnimationFrame(frame) }
      rafId = requestAnimationFrame(frame)
    }
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')
      if (!id || id === '#') return
      const el = document.querySelector(id)
      if (!el) return
      e.preventDefault()
      if (lenis) lenis.scrollTo(el, { offset: -10, duration: 0.8 })
      else window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 10, behavior: 'auto' })
    }
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      if (rafId) cancelAnimationFrame(rafId)
      lenis?.destroy()
      delete window.__lenis
    }
  }, [])

  return (
    <>
      <a className="skip" href="#main">{isEnglish ? 'Skip to content' : 'روحوا للمحتوى'}</a>
      <Nav lang={lang} onLanguageChange={setLang} />
      <RafiqGuide lang={lang} />
      <main id="main">
        <Hero lang={lang} />
        <Problem lang={lang} />
        <Idea lang={lang} />
        <Stages lang={lang} />
        <Characters lang={lang} />
        <Builder lang={lang} />
        <Ages lang={lang} />
        <Preview lang={lang} />
        <Report lang={lang} />
        <Privacy lang={lang} />
        <Sheets lang={lang} />
        <Mockups lang={lang} />
        <Ideas lang={lang} />
        <Team lang={lang} />
        <CTA lang={lang} />
      </main>
      <IntroLoader lang={lang} />
    </>
  )
}
