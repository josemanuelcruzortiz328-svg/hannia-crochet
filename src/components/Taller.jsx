import { tallerImage } from '../data/site'
import './Taller.css'

export default function Taller() {
  return (
    <section className="section" id="taller">
      <div className="wrap taller-grid">
        <div className="taller-visual" data-reveal>
          {/* Reemplaza el src por tu foto: <img src="/fotos/hannia.jpg" /> */}
          <div className="frame"><div className="inner"><img src={tallerImage} alt="Hilos, ganchillo y patrón en el taller" /></div></div>
          <div className="seal"><span>tejiendo</span><b>2018</b><span>con amor</span></div>
        </div>
        <div>
          <span className="eyebrow" data-reveal><span className="bead" />Detrás de cada puntada</span>
          <p className="manifesto" data-manifesto>
            Cada figura empieza con una idea y termina con un abrazo. Elijo los hilos, cuento las
            puntadas y le pongo un pedacito de mí a cada detalle, para que llegue a tus manos como un
            regalo hecho para durar toda la vida.
          </p>
          <div className="sign" data-reveal>
            <span className="sig">Hannia</span>
            <span className="who"><b>Hannia Mendoza</b><span>Artista textil &amp; fundadora del taller</span></span>
          </div>
        </div>
      </div>
    </section>
  )
}
