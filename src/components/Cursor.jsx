import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import './Cursor.css'

// Blend-mode custom cursor: a lagging ring + snappy dot, grows and shows a
// contextual label over anything marked with [data-cursor].
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useGSAP(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    document.body.classList.add('has-cursor')
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50 })

    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3' })
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' })

    const move = (e) => { rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY) }
    window.addEventListener('mousemove', move)

    const over = (e) => {
      const t = e.target.closest('[data-cursor]')
      if (!t) return
      const text = t.getAttribute('data-cursor-label') || ''
      gsap.to(ring.current, { scale: text ? 2.6 : 1.9, duration: 0.45, ease: 'power3' })
      gsap.to(dot.current, { scale: 0, duration: 0.3 })
      if (text) { label.current.textContent = text; gsap.to(label.current, { autoAlpha: 1, duration: 0.3 }) }
    }
    const out = (e) => {
      if (!e.target.closest('[data-cursor]')) return
      gsap.to(ring.current, { scale: 1, duration: 0.45, ease: 'power3' })
      gsap.to(dot.current, { scale: 1, duration: 0.3 })
      gsap.to(label.current, { autoAlpha: 0, duration: 0.2 })
    }
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)

    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
      document.body.classList.remove('has-cursor')
    }
  })

  return (
    <>
      <div className="cursor-ring" ref={ring}><span className="cursor-label" ref={label} /></div>
      <div className="cursor-dot" ref={dot} />
    </>
  )
}
