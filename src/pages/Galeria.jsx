import { useRef } from 'react'
import { gsap, Draggable, useGSAP } from '../lib/gsap'
import { galleryImgs } from '../data/site'
import SplitReveal from '../components/SplitReveal'
import './Galeria.css'

// scattered positions across the draggable plane (% of plane, vw width, rotation)
const layout = [
  { x: 6, y: 10, w: 19, r: -5 }, { x: 33, y: 4, w: 15, r: 4 }, { x: 56, y: 12, w: 21, r: -3 }, { x: 82, y: 6, w: 15, r: 6 },
  { x: 14, y: 42, w: 18, r: 5 }, { x: 42, y: 38, w: 20, r: -4 }, { x: 70, y: 44, w: 16, r: 3 }, { x: 90, y: 38, w: 14, r: -6 },
  { x: 8, y: 72, w: 17, r: 4 }, { x: 35, y: 74, w: 21, r: -5 }, { x: 62, y: 76, w: 16, r: 5 }, { x: 86, y: 70, w: 18, r: -3 },
]

export default function Galeria() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.from('.gal-img', { scale: 0.6, autoAlpha: 0, duration: 1, stagger: 0.05, ease: 'power3.out', delay: 0.2 })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const d = Draggable.create('.gal-plane', {
      type: 'x,y', inertia: true, bounds: '.gal-stage', edgeResistance: 0.85, dragClickables: false,
    })
    return () => d.forEach((x) => x.kill())
  }, { scope: root })

  return (
    <div className="page galeria" ref={root}>
      <header className="page-head shell">
        <SplitReveal as="h1" className="page-title" type="chars" trigger="load" play stagger={0.03}>
          Galería
        </SplitReveal>
        <p className="lead page-lead">Arrastra para pasear por el taller — cada figura ya encontró su hogar.</p>
      </header>

      <div className="gal-stage" data-cursor data-cursor-label="arrastra">
        <div className="gal-plane">
          {galleryImgs.map((src, i) => {
            const p = layout[i % layout.length]
            return (
              <div className="gal-img" key={i} style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}vw`, rotate: `${p.r}deg` }}>
                <img src={src} alt="Figura de crochet" draggable="false" loading="lazy" />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
