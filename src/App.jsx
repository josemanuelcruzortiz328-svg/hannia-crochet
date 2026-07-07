import { useRef, useState, useCallback } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { gsap, ScrollTrigger, useGSAP } from './lib/gsap'
import { TransitionContext } from './lib/transition'
import { useLenis } from './hooks/useLenis'

import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Footer from './components/Footer'
import ScrollThread from './components/ScrollThread'
import './components/Transition.css'

import Home from './pages/Home'
import Catalogo from './pages/Catalogo'
import Galeria from './pages/Galeria'
import Taller from './pages/Taller'
import Contacto from './pages/Contacto'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function App() {
  const lenis = useLenis()
  const location = useLocation()
  const navigate = useNavigate()
  const [ready, setReady] = useState(false)
  const first = useRef(true)

  const go = useCallback((to) => {
    if (to === location.pathname) return
    if (reduced()) { navigate(to); return }
    gsap.timeline()
      .set('.pt-panel', { transformOrigin: 'bottom' })
      .to('.pt-panel', { scaleY: 1, stagger: 0.06, duration: 0.5, ease: 'power4.inOut' })
      .add(() => navigate(to))
  }, [location.pathname, navigate])

  useGSAP(() => {
    lenis.current?.scrollTo(0, { immediate: true })
    window.scrollTo(0, 0)
    if (first.current) {
      first.current = false
      gsap.set('.pt-panel', { scaleY: 0 })
    } else if (!reduced()) {
      gsap.set('.pt-panel', { transformOrigin: 'top', scaleY: 1 })
      gsap.to('.pt-panel', { scaleY: 0, stagger: 0.06, duration: 0.6, ease: 'power4.inOut' })
    }
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, { dependencies: [location.pathname] })

  return (
    <TransitionContext.Provider value={{ go }}>
      {!ready && <Preloader onDone={() => setReady(true)} />}
      <Cursor />
      <ScrollThread />
      <Nav />

      <div className="pt" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => <span className="pt-panel" key={i} />)}
      </div>

      <main>
        <Routes location={location}>
          <Route path="/" element={<Home ready={ready} />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/galeria" element={<Galeria />} />
          <Route path="/taller" element={<Taller />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<Home ready={ready} />} />
        </Routes>
      </main>

      <Footer />
    </TransitionContext.Provider>
  )
}
