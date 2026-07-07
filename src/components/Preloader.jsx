import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import './Preloader.css'

export default function Preloader({ onDone }) {
  const root = useRef(null)
  const [n, setN] = useState(0)

  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setN(100); gsap.set(root.current, { display: 'none' }); onDone?.(); return }

    const counter = { v: 0 }
    const tl = gsap.timeline({ onComplete: () => onDone?.() })
    tl.to(counter, { v: 100, duration: 1.7, ease: 'power2.inOut', onUpdate: () => setN(Math.round(counter.v)) })
      .from('.pre-word .char', { yPercent: 120, stagger: 0.045, duration: 0.9, ease: 'power4.out' }, 0.15)
      .to('.pre-count', { autoAlpha: 0, y: -10, duration: 0.4 }, '-=0.25')
      .to('.pre-word .char', { yPercent: -120, stagger: 0.03, duration: 0.6, ease: 'power3.in' }, '-=0.1')
      .to('.pre-panel', { scaleY: 0, transformOrigin: 'top', stagger: 0.07, duration: 0.9, ease: 'power4.inOut' }, '-=0.35')
      .set(root.current, { display: 'none' })
  }, { scope: root })

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="pre-panels">
        {[0, 1, 2, 3, 4].map((i) => <span className="pre-panel" key={i} />)}
      </div>
      <div className="pre-center">
        <h2 className="pre-word">
          {'Hannia'.split('').map((c, i) => <span className="char" key={i}>{c}</span>)}
        </h2>
        <div className="pre-count">{String(n).padStart(3, '0')} <span>/ tejiendo</span></div>
      </div>
    </div>
  )
}
