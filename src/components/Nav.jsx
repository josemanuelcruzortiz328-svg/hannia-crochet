import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { TLink } from '../lib/transition'
import { routes, brand } from '../data/site'
import Magnetic from './Magnetic'
import './Nav.css'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <header className="nav">
      <div className="nav-bar">
        <TLink to="/" className="nav-brand" data-cursor onClick={() => setOpen(false)}>
          {brand.name}<i className="nav-dot" />
        </TLink>

        <nav className="nav-links">
          {routes.map((r) => (
            <Magnetic key={r.to} strength={0.28}>
              <TLink to={r.to} className={`nav-link ${pathname === r.to ? 'is-active' : ''}`} data-cursor>
                {r.label}
              </TLink>
            </Magnetic>
          ))}
        </nav>

        <button
          className={`nav-burger ${open ? 'open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          data-cursor aria-label="Abrir menú"
        >
          <span /><span />
        </button>
      </div>

      <div className={`nav-menu ${open ? 'open' : ''}`}>
        {routes.map((r) => (
          <TLink
            key={r.to} to={r.to} className="nav-menu-link"
            onClick={() => setOpen(false)}
          >
            {r.label}
          </TLink>
        ))}
      </div>
    </header>
  )
}
