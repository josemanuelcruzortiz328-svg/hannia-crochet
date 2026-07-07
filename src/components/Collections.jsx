import { collections } from '../data/site'
import { IconArrowUR } from './icons'
import './Collections.css'

export default function Collections() {
  return (
    <section className="section" id="colecciones">
      <div className="wrap">
        <div className="head-row">
          <div>
            <span className="eyebrow" data-reveal><span className="bead" />Lo que se teje aquí</span>
            <h2 data-reveal>Cuatro formas<br />de tejer <em>cariño</em></h2>
          </div>
          <p className="lead" data-reveal>
            Cada familia de piezas es única y personalizable en color, tamaño y detalles. Tú imaginas, yo lo tejo.
          </p>
        </div>

        {/* Reemplaza cada src por tus fotos cuando quieras */}
        <div className="bento">
          {collections.map((c, i) =>
            c.stat ? (
              <article className={`tile stat ${c.cls}`} data-reveal key={i}>
                <span className="big">{c.big}</span>
                <div><h3>{c.title}</h3><p>{c.desc}</p></div>
              </article>
            ) : (
              <article className={`tile ${c.cls}`} data-reveal key={i}>
                <div className="core"><img src={c.img} alt={c.title} /></div>
                <div className="veil" />
                <a href="#contacto" className="arrow" aria-label={`Pedir ${c.title}`}><IconArrowUR /></a>
                <div className="txt"><h3>{c.title}</h3>{c.desc && <p>{c.desc}</p>}</div>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  )
}
