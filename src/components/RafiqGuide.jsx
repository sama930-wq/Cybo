import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import owlFlight from '../assets/rafiq-flight.webp'
import owlHappy from '../assets/rafiq-happy-clean.webp'
import owlSurprised from '../assets/rafiq-surprised-clean.webp'
import owlThinking from '../assets/rafiq-thinking-clean.webp'

const moodBySection = {
  top: owlFlight,
  problem: owlSurprised,
  idea: owlThinking,
  stages: owlThinking,
  characters: owlHappy,
  preview: owlThinking,
  builder: owlHappy,
  ages: owlThinking,
  privacy: owlSurprised,
  ideas: owlHappy,
  sheets: owlThinking,
  mockups: owlHappy,
  report: owlSurprised,
  team: owlHappy,
  cta: owlFlight,
}

export default function RafiqGuide({ lang = 'ar' }) {
  const guide = useRef(null)
  const owl = useRef(null)
  const en = lang === 'en'

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sections = gsap.utils.toArray('main > section[aria-label]')
    const guideEl = guide.current
    const owlEl = owl.current
    if (!sections.length || !guideEl || !owlEl) return
    Object.values(moodBySection).forEach((src) => { const image = new Image(); image.src = src })

    let lastIndex = -1
    let lastMood = owlFlight
    let scrollFrame = 0

    const positionFor = (side) => {
      const edge = Math.max(10, Math.min(24, window.innerWidth * 0.035))
      const width = guideEl.getBoundingClientRect().width
      return side === 'right' ? window.innerWidth - width - edge : edge
    }

    const moveToSide = (index, instant = false, force = false) => {
      const side = index % 2 === 0 ? 'right' : 'left'
      if (!force && guideEl.dataset.side === side) return
      guideEl.dataset.side = side
      const vars = { left: positionFor(side), duration: reduced ? 0 : instant ? 0.24 : 0.9, ease: 'power2.inOut', overwrite: true }
      gsap.to(guideEl, vars)
    }

    const changeMood = (nextMood) => {
      if (nextMood === lastMood) return
      if (reduced) {
        owlEl.src = nextMood
      } else {
        gsap.to(owlEl, { opacity: 0, duration: 0.2, ease: 'power1.out', overwrite: true, onComplete: () => {
          owlEl.src = nextMood
          gsap.to(owlEl, { opacity: 1, duration: 0.42, ease: 'power2.out', overwrite: true })
        } })
      }
      lastMood = nextMood
    }

    const activate = (section, index) => {
      const theme = section.dataset.theme || 'dark'
      guideEl.dataset.section = section.id
      document.documentElement.dataset.theme = theme
      document.body.dataset.theme = theme
      guideEl.setAttribute('aria-label', `${en ? 'Rafiq with you in ' : 'رفيق معاك في قسم '}${section.getAttribute(en ? 'data-label-en' : 'aria-label') || section.id || 'NEXO'}`)
      moveToSide(index)

      changeMood(moodBySection[section.id] || owlThinking)
      lastIndex = index
    }

    const onAnswer = (event) => changeMood(event.detail?.correct ? owlHappy : owlThinking)

    const updateActiveSection = () => {
      const focusY = window.innerHeight * 0.56
      let index = sections.findIndex((section) => {
        const rect = section.getBoundingClientRect()
        return rect.top <= focusY && rect.bottom > focusY
      })
      if (index < 0) {
        let smallest = Infinity
        sections.forEach((section, candidate) => {
          const rect = section.getBoundingClientRect()
          const distance = Math.abs((rect.top + rect.bottom) / 2 - focusY)
          if (distance < smallest) { smallest = distance; index = candidate }
        })
      }
      if (index >= 0 && index !== lastIndex) activate(sections[index], index)
    }

    const onScroll = () => {
      if (scrollFrame) cancelAnimationFrame(scrollFrame)
      scrollFrame = requestAnimationFrame(updateActiveSection)
    }
    const onResize = () => {
      updateActiveSection()
      if (lastIndex >= 0) moveToSide(lastIndex, true, true)
    }
    updateActiveSection()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('nexo:answer', onAnswer)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('nexo:answer', onAnswer)
      if (scrollFrame) cancelAnimationFrame(scrollFrame)
      gsap.killTweensOf(owlEl)
      gsap.killTweensOf(guideEl)
    }
  }, [en])

  return (
    <div className="rafiq-guide" ref={guide} aria-label={en ? 'Rafiq, your NEXO companion' : 'رفيق، مرافقك في عالم NEXO'} role="img">
      <span className="rafiq-tip" aria-hidden="true">{en ? 'Your guide through NEXO' : 'رفيقك في الرحلة'}</span>
      <img ref={owl} src={owlFlight} alt="" width="640" height="364" decoding="async" />
    </div>
  )
}
