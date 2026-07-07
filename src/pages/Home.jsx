import { useRef } from 'react'
import { gsap, ScrollTrigger, SplitText, useGSAP } from '../lib/gsap'
import { TLink } from '../lib/transition'
import { px, marquee, pieces } from '../data/site'
import Marquee from '../components/Marquee'
import Magnetic from '../components/Magnetic'
import SplitReveal from '../components/SplitReveal'
import Figure from '../components/Figure'
import { brand } from '../data/site'
import './Home.css'

const collections = [
  { title: 'Amigurumis', tag: 'Personajes tiernos', img: px(16228973, 1000, 1200) },
  { title: 'Ramos eternos', tag: 'Flores que no se marchitan', img: px(16228902, 1000, 1200) },
  { title: 'Llaveros', tag: 'Detalles diminutos', img: px(33480808, 1000, 1200) },
  { title: 'Personalizados', tag: 'Tu idea, tejida', img: px(6694284, 1000, 1200) },
]

export default function Home({ ready }) {
  const root = useRef(null)

  // Hero entrance — runs once the preloader is done (depends on `ready`)
  useGSAP(() => {
    if (!ready || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
    tl.from('.hero-tag', { yPercent: 100, opacity: 0, duration: 0.8 }, 0.1)
      .from('.hero-actions > *', { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.5)
      .fromTo('.hero-fig', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, stagger: 0.14 }, 0.35)
      .from('.hero-scroll', { opacity: 0, duration: 0.6 }, 1)

    const hero = root.current.querySelector('.hero')
    const onMove = (e) => {
      const mx = e.clientX / window.innerWidth - 0.5
      const my = e.clientY / window.innerHeight - 0.5
      gsap.to('.hero-fig-1', { x: mx * -26, y: my * -18, duration: 1, ease: 'power3.out' })
      gsap.to('.hero-fig-2', { x: mx * 40, y: my * 28, duration: 1, ease: 'power3.out' })
    }
    hero.addEventListener('mousemove', onMove)
    return () => hero.removeEventListener('mousemove', onMove)
  }, { dependencies: [ready], scope: root })

  // Scroll-driven effects — created ONCE on mount (never re-created)
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const st = root.current.querySelector('.statement')
    if (st) {
      const split = new SplitText(st, { type: 'words' })
      gsap.from(split.words, {
        opacity: 0.14, stagger: 0.06, ease: 'none',
        scrollTrigger: { trigger: st, start: 'top 78%', end: 'bottom 62%', scrub: true },
      })
    }

    const mm = gsap.matchMedia()
    mm.add('(min-width: 861px)', () => {
      const track = root.current.querySelector('.hscroll-track')
      const section = root.current.querySelector('.hscroll')
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth)
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: section, start: 'top top', end: () => '+=' + dist(),
          pin: true, scrub: 1, invalidateOnRefresh: true,
        },
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <div className="home" ref={root}>
      {/* HERO */}
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="hero-tag serif">El taller de {brand.name}</p>
            <SplitReveal as="h1" className="hero-title" type="lines" trigger="load" play={ready}>
              Figuras de <i className="serif">hilo</i> que se quedan a vivir contigo
            </SplitReveal>
            <div className="hero-actions">
              <Magnetic>
                <TLink to="/catalogo" className="btn" data-cursor data-cursor-label="ver">
                  <span className="btn__label">Ver el catálogo</span>
                </TLink>
              </Magnetic>
              <Magnetic>
                <a href={brand.whatsappMsg} target="_blank" rel="noopener" className="btn btn--outline">
                  <span className="btn__label">Pedir algo único</span>
                </a>
              </Magnetic>
            </div>
          </div>
          <div className="hero-media">
            <figure className="hero-fig hero-fig-1" data-cursor data-cursor-label="ver"><img src={px(12109904, 900, 1200)} alt="Amigurumi tejido a mano" /></figure>
            <figure className="hero-fig hero-fig-2"><img src={px(17758247, 700, 700)} alt="Conejitos de crochet" /></figure>
          </div>
        </div>
        <span className="hero-scroll">Scroll para descubrir</span>
      </section>

      {/* MARQUEE */}
      <div className="home-marquee"><Marquee items={marquee} /></div>

      {/* STATEMENT */}
      <section className="statement-sec">
        <div className="shell">
          <p className="statement">
            Cada figura empieza con una idea y termina con un abrazo. Elijo los hilos, cuento las
            puntadas y le pongo un pedazo de mí a cada detalle — para que llegue a tus manos hecha
            para durar toda la vida.
          </p>
        </div>
      </section>

      {/* HORIZONTAL COLLECTIONS */}
      <section className="hscroll">
        <div className="hscroll-track">
          <div className="hscroll-intro">
            <SplitReveal as="h2" className="h-xl" type="lines">Lo que<br />tejo</SplitReveal>
          </div>
          {collections.map((c, i) => (
            <TLink to="/catalogo" className="hpanel" key={i} data-cursor data-cursor-label="ver">
              <div className="hpanel-media"><img src={c.img} alt={c.title} /></div>
              <div className="hpanel-meta">
                <h3>{c.title}</h3>
                <span>{c.tag}</span>
              </div>
            </TLink>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="featured section">
        <div className="shell">
          <div className="featured-head">
            <SplitReveal as="h2" className="h-lg" type="lines">Recién salidas<br />de las agujas</SplitReveal>
            <Magnetic>
              <TLink to="/catalogo" className="featured-all" data-cursor>Ver todo el catálogo →</TLink>
            </Magnetic>
          </div>
          <div className="featured-grid">
            {pieces.slice(0, 4).map((p, i) => (
              <TLink to="/catalogo" className={`featured-item i${i}`} key={i} data-cursor data-cursor-label="ver">
                <Figure src={p.img} alt={p.name} className="featured-fig" />
                <div className="featured-cap"><span>{p.name}</span><span className="featured-price">{p.price}</span></div>
              </TLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
