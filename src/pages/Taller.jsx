import { useRef } from 'react'
import { steps, testimonials, px } from '../data/site'
import SplitReveal from '../components/SplitReveal'
import Figure from '../components/Figure'
import './Taller.css'

export default function Taller() {
  const root = useRef(null)

  return (
    <div className="page taller" ref={root}>
      <header className="page-head shell">
        <SplitReveal as="h1" className="page-title" type="chars" trigger="load" play stagger={0.03}>
          El taller
        </SplitReveal>
        <p className="lead page-lead">Soy Hannia. Tejo desde 2018 y cada pieza que sale de aquí lleva un pedacito de mí.</p>
      </header>

      <section className="shell taller-story">
        <Figure src={px(4102835, 900, 1150)} alt="Hilos, ganchillo y patrón" className="taller-img" label="mirar" />
        <div className="taller-text">
          <SplitReveal as="h2" className="h-lg" type="lines">Hecho a mano,<br />sin prisa</SplitReveal>
          <p className="lead">
            Empecé tejiendo para regalar. Hoy convierto ideas, mascotas y recuerdos en figuras de
            algodón que duran toda la vida. No uso moldes: cada puntada se cuenta a mano, una por una.
          </p>
          <p className="lead">Trabajo con hilos premium en decenas de tonos y cuido cada acabado como si fuera para mí.</p>
        </div>
      </section>

      <section className="shell taller-process">
        <SplitReveal as="h2" className="h-xl taller-process-h" type="lines">Cómo nace<br />cada figura</SplitReveal>
        <div className="steps-stack">
          {steps.map((s, i) => (
            <article className={`step-card tone-${i}`} key={i} style={{ top: `calc(15vh + ${i * 1.1}rem)`, zIndex: i + 1 }}>
              <span className="step-k">{s.k}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell taller-love">
        <div className="love-grid">
          {testimonials.map((t, i) => (
            <blockquote className={`love q${i}`} key={i}>
              <p>“{t.quote}”</p>
              <footer>{t.name} · <span>{t.city}</span></footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  )
}
