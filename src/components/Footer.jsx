import { brand, routes } from '../data/site'
import { TLink } from '../lib/transition'
import Magnetic from './Magnetic'
import SplitReveal from './SplitReveal'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer act-dark">
      <div className="shell">
        <SplitReveal as="h2" className="footer-cta" type="words" stagger={0.12}>
          Hagamos algo juntas
        </SplitReveal>

        <div className="footer-actions">
          <Magnetic>
            <a href={brand.whatsappMsg} target="_blank" rel="noopener" className="btn"
               data-cursor data-cursor-label="escribir">
              <span className="btn__label">Empezar mi pedido</span>
            </a>
          </Magnetic>
        </div>

        <div className="footer-grid">
          <div className="footer-col">
            <span className="footer-h">Páginas</span>
            {routes.map((r) => (
              <TLink key={r.to} to={r.to} className="footer-link" data-cursor>{r.label}</TLink>
            ))}
          </div>
          <div className="footer-col">
            <span className="footer-h">Redes</span>
            <a href={brand.instagram} className="footer-link" data-cursor>Instagram</a>
            <a href={brand.tiktok} className="footer-link" data-cursor>TikTok</a>
            <a href={brand.whatsapp} target="_blank" rel="noopener" className="footer-link" data-cursor>WhatsApp</a>
          </div>
          <div className="footer-col">
            <span className="footer-h">Escríbeme</span>
            <a href={`mailto:${brand.email}`} className="footer-link" data-cursor>{brand.email}</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-mark">Hannia<i /></span>
          <span>Hecho con hilo y cariño · © 2026</span>
        </div>
      </div>
    </footer>
  )
}
