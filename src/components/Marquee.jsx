import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import './Marquee.css'

// Infinite marquee that speeds up and skews with scroll velocity.
export default function Marquee({ items, baseSpeed = 0.55, className = '' }) {
  const track = useRef(null)
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = track.current
    let x = 0, speed = baseSpeed, dir = -1, skew = 0, targetSkew = 0
    const half = () => el.scrollWidth / 2

    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const v = self.getVelocity()
        targetSkew = gsap.utils.clamp(-14, 14, v / -180)
        speed = baseSpeed + Math.min(Math.abs(v) / 2200, 6)
        dir = self.direction === 1 ? -1 : 1
      },
    })

    const tick = () => {
      skew += (targetSkew - skew) * 0.1
      x += speed * dir
      const w = half()
      if (w > 0) { if (x <= -w) x += w; else if (x > 0) x -= w }
      el.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`
    }
    gsap.ticker.add(tick)
    return () => { gsap.ticker.remove(tick); st.kill() }
  }, { scope: track })

  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee-track" ref={track}>
        {[...items, ...items].map((w, i) => (
          <span className="marquee-item" key={i}>{w}<i className="marquee-star" /></span>
        ))}
      </div>
    </div>
  )
}
