import { useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import './ScrollThread.css'

// A rose crochet thread down the edge that literally draws itself as you
// scroll the page (DrawSVG). Re-created on every route change.
export default function ScrollThread() {
  const path = useRef(null)
  const loc = useLocation()

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tween = gsap.fromTo(
      path.current,
      { drawSVG: '0%' },
      { drawSVG: '100%', ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.6 } }
    )
    return () => tween.scrollTrigger?.kill()
  }, { dependencies: [loc.pathname] })

  return (
    <svg className="thread" viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true">
      <path
        ref={path}
        d="M20 0 C40 110 0 220 20 330 C40 440 0 550 20 660 C40 770 0 880 20 1000"
        fill="none" stroke="var(--rose)" strokeWidth="2.5" strokeLinecap="round"
      />
    </svg>
  )
}
