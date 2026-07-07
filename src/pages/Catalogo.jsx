import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { TLink } from '../lib/transition'
import { pieces, categories } from '../data/site'
import SplitReveal from '../components/SplitReveal'
import './Catalogo.css'

export default function Catalogo() {
  const root = useRef(null)
  const [cat, setCat] = useState('Todo')
  const list = cat === 'Todo' ? pieces : pieces.filter((p) => p.cat === cat)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.cat-item', { y: 50, opacity: 0, duration: 0.9, stagger: 0.06, ease: 'power3.out' })
  }, { dependencies: [cat], scope: root })

  return (
    <div className="page catalogo" ref={root}>
      <header className="page-head shell">
        <SplitReveal as="h1" className="page-title" type="chars" trigger="load" play stagger={0.03}>
          Catálogo
        </SplitReveal>
        <p className="lead page-lead">
          Cada pieza está tejida a mano y es única. Elige la tuya o pídeme una totalmente personalizada.
        </p>
        <div className="cat-filters">
          {categories.map((c) => (
            <button key={c} className={`cat-filter ${cat === c ? 'is-active' : ''}`} onClick={() => setCat(c)} data-cursor>
              {c}
            </button>
          ))}
        </div>
      </header>

      <div className="shell">
        <div className="cat-grid">
          {list.map((p) => (
            <TLink to="/contacto" className="cat-item" key={p.name} data-cursor data-cursor-label="pedir">
              <div className="cat-media"><img src={p.img} alt={p.name} loading="lazy" /></div>
              <div className="cat-cap">
                <span className="cat-name">{p.name}</span>
                <span className="cat-price">{p.price}</span>
              </div>
            </TLink>
          ))}
        </div>
      </div>
    </div>
  )
}
