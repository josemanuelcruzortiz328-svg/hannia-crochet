import { gallery } from '../data/site'
import './Gallery.css'

export default function Gallery() {
  return (
    <section className="section gallery-band" id="galeria">
      <div className="wrap">
        <div className="head-row">
          <div>
            <span className="eyebrow" data-reveal><span className="bead" />Un vistazo al taller</span>
            <h2 data-reveal>Piezas que ya<br />encontraron su <em>hogar</em></h2>
          </div>
          <p className="lead" data-reveal>
            Una pequeña muestra de figuras recién salidas de las agujas. Cada una única, tejida a mano y lista para abrazar.
          </p>
        </div>

        <div className="gal-grid">
          {gallery.map((g, i) => (
            <figure className={`gal ${g.tall ? 'tall' : ''}`} data-gal key={i}>
              <div className="core"><img src={g.img} alt={g.cap} /></div>
              <figcaption className="cap">{g.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
