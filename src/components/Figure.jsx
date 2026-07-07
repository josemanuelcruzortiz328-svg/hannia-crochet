import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import './Figure.css'

// Image with a clip-path reveal on enter + gentle scroll parallax on the image.
export default function Figure({ src, alt = '', className = '', speed = 7, label, style }) {
  const wrap = useRef(null)
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const img = wrap.current.querySelector('img')
    gsap.fromTo(wrap.current,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'power4.out',
        scrollTrigger: { trigger: wrap.current, start: 'top 92%' } })
    gsap.fromTo(img,
      { yPercent: -speed },
      { yPercent: speed, ease: 'none',
        scrollTrigger: { trigger: wrap.current, start: 'top bottom', end: 'bottom top', scrub: true } })
  }, { scope: wrap })

  return (
    <figure className={`figure ${className}`} ref={wrap} style={style}
            {...(label ? { 'data-cursor': '', 'data-cursor-label': label } : {})}>
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  )
}
