import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { heroImages } from '../data/site'
import { IconArrow, IconArrowUR } from './icons'
import './Hero.css'

export default function Hero() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.hero [data-r]', { opacity: 0, y: 18 })

        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
        tl.from('.hero h1 .ln > span', { yPercent: 115, duration: 1.15, stagger: 0.12 }, 0.1)
          .to('.hero .eyebrow-wrap', { opacity: 1, y: 0, duration: 0.8 }, 0.15)
          .to('.hero .lead', { opacity: 1, y: 0, duration: 0.9 }, 0.5)
          .to('.hero-actions', { opacity: 1, y: 0, duration: 0.9 }, 0.65)
          .to('.hero-trust', { opacity: 1, y: 0, duration: 0.9 }, 0.8)
          .from('.frame-main', { opacity: 0, scale: 0.92, y: 30, filter: 'blur(14px)', duration: 1.2, ease: 'expo.out' }, 0.3)
          .from('.frame-sub', { opacity: 0, scale: 0.8, y: 20, duration: 1, ease: 'back.out(1.5)' }, 0.6)
          .from('.hero-chip', { opacity: 0, scale: 0.7, duration: 0.6, ease: 'back.out(2)' }, 0.95)

        const hv = root.current.querySelector('.hero-visual')
        const onMove = (e) => {
          const r = hv.getBoundingClientRect()
          const px = (e.clientX - r.left) / r.width - 0.5
          const py = (e.clientY - r.top) / r.height - 0.5
          gsap.to('.frame-main', { x: px * -18, y: py * -14, duration: 1, ease: 'power3.out' })
          gsap.to('.frame-sub', { x: px * 30, y: py * 22, duration: 1, ease: 'power3.out' })
          gsap.to('.hero-chip', { x: px * -40, y: py * 28, duration: 1, ease: 'power3.out' })
        }
        hv.addEventListener('mousemove', onMove)
        return () => hv.removeEventListener('mousemove', onMove)
      })

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <header className="hero" ref={root}>
      <span className="hero-glow g1" />
      <span className="hero-glow g2" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="eyebrow-wrap" data-r>
            <span className="eyebrow"><span className="bead" />Taller de crochet · Hecho a mano</span>
          </div>
          <h1>
            <span className="ln"><span>Figuras de <em>hilo</em></span></span>
            <span className="ln"><span>tejidas a mano,</span></span>
            <span className="ln"><span>hechas para durar.</span></span>
          </h1>
          <p className="lead" data-r>
            Amigurumis, ramos que nunca se marchitan y detalles personalizados que se quedan a vivir
            contigo, creados puntada a puntada en algodón y con muchísimo cariño.
          </p>
          <div className="hero-actions" data-r>
            <a href="#galeria" className="btn btn-primary">Ver la galería <span className="ic"><IconArrow /></span></a>
            <a href="#contacto" className="btn btn-ghost">Pedido personalizado <span className="ic"><IconArrowUR /></span></a>
          </div>
          <div className="hero-trust" data-r>
            <div>
              <div className="stars">★★★★★</div>
              <span className="t"><b>+320 figuras</b> tejidas a mano</span>
            </div>
            <span className="divider" />
            <span className="t"><b>100% algodón</b> premium, hipoalergénico</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="frame frame-main"><div className="inner"><img src={heroImages.main} alt="Osito amigurumi tejido a mano" loading="eager" /></div></div>
          <div className="frame frame-sub"><div className="inner"><img src={heroImages.sub} alt="Figura de crochet con luz de ventana" loading="eager" /></div></div>
          <div className="hero-chip"><span className="pulse" />Encargos abiertos</div>
        </div>
      </div>
    </header>
  )
}
