import SplitReveal from '../components/SplitReveal'
import Magnetic from '../components/Magnetic'
import { brand } from '../data/site'
import './Contacto.css'

export default function Contacto() {
  const onSubmit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const txt = `Hola Hannia, soy ${f.get('nombre') || ''}. Mi idea: ${f.get('idea') || ''}`
    window.open(`https://wa.me/5210000000000?text=${encodeURIComponent(txt)}`, '_blank')
  }

  return (
    <div className="page contacto">
      <div className="shell">
        <SplitReveal as="h1" className="contacto-title" type="lines" trigger="load" play>
          Cuéntame tu <i className="serif">idea</i>
        </SplitReveal>
        <p className="lead page-lead">
          Escríbeme lo que te imaginas y lo hacemos realidad. Suelo responder por WhatsApp el mismo día.
        </p>

        <div className="contacto-grid">
          <form className="contacto-form" onSubmit={onSubmit}>
            <label className="field">
              <span>Tu nombre</span>
              <input name="nombre" type="text" placeholder="¿Cómo te llamas?" required />
            </label>
            <label className="field">
              <span>Tu idea</span>
              <textarea name="idea" rows="4" placeholder="Un amigurumi de mi perrita, un ramo de flores, un llavero…" required />
            </label>
            <Magnetic>
              <button type="submit" className="btn" data-cursor data-cursor-label="enviar">
                <span className="btn__label">Enviar por WhatsApp</span>
              </button>
            </Magnetic>
          </form>

          <aside className="contacto-side">
            <span className="contacto-side-h">O escríbeme directo</span>
            <a className="contacto-big" href={brand.whatsappMsg} target="_blank" rel="noopener" data-cursor data-cursor-label="whatsapp">WhatsApp</a>
            <a className="contacto-big" href={brand.instagram} data-cursor>Instagram</a>
            <a className="contacto-big" href={brand.tiktok} data-cursor>TikTok</a>
            <a className="contacto-mail" href={`mailto:${brand.email}`} data-cursor>{brand.email}</a>
          </aside>
        </div>
      </div>
    </div>
  )
}
