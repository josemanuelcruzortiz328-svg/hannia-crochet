import { steps } from '../data/site'
import './Process.css'

export default function Process() {
  return (
    <section className="section" id="proceso">
      <div className="wrap proc-grid">
        <div className="proc-sticky" data-reveal>
          <span className="eyebrow"><span className="bead" />Puntada a puntada</span>
          <h2>Así nace<br />cada <em>figura</em></h2>
          <p className="lead">
            De una simple idea a una pieza con alma. Este es el viaje que recorre cada encargo antes de llegar a tus manos.
          </p>
          <div className="proc-line"><div className="fill" data-procfill /></div>
        </div>

        <div className="steps" data-steps>
          {steps.map((s, i) => (
            <article className="step" data-reveal key={i}>
              <div className="core">
                <div className="n">{s.n}</div>
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
