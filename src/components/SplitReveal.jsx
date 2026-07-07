import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '../lib/gsap'

// Masked line/word/char reveal built on SplitText.
// trigger="scroll" fires on enter; trigger="load" waits for the `play` prop.
export default function SplitReveal({
  as: Tag = 'h2', className = '', children, type = 'lines',
  delay = 0, stagger = 0.09, trigger = 'scroll', play = false,
}) {
  const el = useRef(null)
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (trigger === 'load' && !play) return
    const split = new SplitText(el.current, { type, mask: type, linesClass: 'sr-line' })
    const targets = type === 'chars' ? split.chars : type === 'words' ? split.words : split.lines
    const anim = gsap.from(targets, {
      yPercent: 118, duration: 1, ease: 'power4.out', stagger, delay,
      ...(trigger === 'scroll' ? { scrollTrigger: { trigger: el.current, start: 'top 88%' } } : {}),
    })
    return () => { anim.scrollTrigger?.kill(); split.revert() }
  }, { dependencies: [play], scope: el })
  const armed = trigger === 'load' && !play
  return <Tag className={`${className}${armed ? ' sr-armed' : ''}`} ref={el}>{children}</Tag>
}
