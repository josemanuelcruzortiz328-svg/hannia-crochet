import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

// Wrap any element to make it drift toward the cursor and ease back.
export default function Magnetic({ children, strength = 0.35, className }) {
  const el = useRef(null)
  useGSAP(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const node = el.current
    const xTo = gsap.quickTo(node, 'x', { duration: 0.9, ease: 'power4.out' })
    const yTo = gsap.quickTo(node, 'y', { duration: 0.9, ease: 'power4.out' })
    const move = (e) => {
      const r = node.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * strength)
      yTo((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const leave = () => { xTo(0); yTo(0) }
    node.addEventListener('mousemove', move)
    node.addEventListener('mouseleave', leave)
    return () => { node.removeEventListener('mousemove', move); node.removeEventListener('mouseleave', leave) }
  }, { scope: el })
  return <span ref={el} className={className} style={{ display: 'inline-flex' }}>{children}</span>
}
