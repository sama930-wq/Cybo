import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

// Pointer-driven 3D tilt with a gentle idle float. Skipped when reduced motion is on.
export default function Tilt({ children, className = '', max = 12, float = true }) {
  const outer = useRef(null)
  const inner = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = outer.current, box = inner.current
    gsap.set(box, { transformPerspective: 900, transformOrigin: '50% 60%' })
    const rx = gsap.quickTo(box, 'rotationX', { duration: 0.5, ease: 'power3.out' })
    const ry = gsap.quickTo(box, 'rotationY', { duration: 0.5, ease: 'power3.out' })
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
      ry(x * max * 2); rx(-y * max)
    }
    const leave = () => { rx(0); ry(0) }
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
    const bob = float ? gsap.to(el, { y: -10, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }) : null
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); bob?.kill(); gsap.killTweensOf(box) }
  }, [max, float])
  return <div ref={outer} className={`tilt ${className}`}><div ref={inner} className="tilt-inner">{children}</div></div>
}
