import { testimonials } from '../data/site'
import './Testimonials.css'

const grads = {
  clay: 'linear-gradient(150deg, var(--clay), var(--clay-deep))',
  sage: 'linear-gradient(150deg, var(--sage), var(--sage-deep))',
  gold: 'linear-gradient(150deg, var(--gold), #B0823E)',
}

export default function Testimonials() {
  return (
    <section className="section testi-section">
      <div className="wrap">
        <div className="head-row">
          <div>
            <span className="eyebrow" data-reveal><span className="bead" />Corazones contentos</span>
            <h2 data-reveal>Lo que dicen quienes<br />ya tienen la <em>suya</em></h2>
          </div>
        </div>
        <div className="testi-grid">
          {testimonials.map((t, i) => (
            <article className="testi" data-reveal key={i}>
              <div className="core">
                <div className="stars">★★★★★</div>
                <p>“{t.quote}”</p>
                <div className="who">
                  <span className="ava" style={{ background: grads[t.grad] }}>{t.initial}</span>
                  <div><b>{t.name}</b><span>{t.city}</span></div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
