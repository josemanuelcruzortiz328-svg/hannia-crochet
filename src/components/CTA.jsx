import { brand } from '../data/site'
import { IconWhats, IconArrow } from './icons'
import './CTA.css'

export default function CTA() {
  return (
    <section className="section" id="contacto">
      <div className="wrap">
        <div className="cta" data-reveal>
          <div className="core">
            <span className="glow a" />
            <span className="glow b" />
            <span className="eyebrow"><span className="bead" style={{ background: 'var(--gold)' }} />Encargos personalizados</span>
            <h2>¿Te imaginas tu propia figura de hilo?</h2>
            <p className="lead">
              Cuéntame tu idea y la hago realidad. Escríbeme por WhatsApp o Instagram y empezamos a tejer algo único, solo para ti.
            </p>
            <div className="cta-actions">
              <a href={brand.whatsappMsg} target="_blank" rel="noopener" className="btn btn-cream">Escríbeme por WhatsApp <span className="ic"><IconWhats /></span></a>
              <a href="#galeria" className="btn btn-ghost">Ver más piezas <span className="ic"><IconArrow /></span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
