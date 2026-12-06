import { useEffect, useRef, useState } from 'react'
import { gsap, isTouch } from '../lib/motion'

// A dot + ring cursor. Elements opt in with data-cursor="label" (shows a label bubble)
// or data-cursor="hover" (ring grows).
export default function Cursor() {
  const dot = useRef()
  const ring = useRef()
  const [label, setLabel] = useState('')
  const [mode, setMode] = useState('')

  useEffect(() => {
    if (isTouch) return
    document.documentElement.classList.add('has-cursor')
    const xd = gsap.quickTo(dot.current, 'x', { duration: 0.08, ease: 'power3' })
    const yd = gsap.quickTo(dot.current, 'y', { duration: 0.08, ease: 'power3' })
    const xr = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' })
    const yr = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' })

    let shown = false
    const move = (e) => {
      if (!shown) { shown = true; gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY }); gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 }) }
      xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY)
    }
    const over = (e) => {
      const t = e.target.closest('[data-cursor], a, button')
      if (!t) { setMode(''); setLabel(''); return }
      const c = t.getAttribute('data-cursor')
      if (c && c !== 'hover') { setMode('label'); setLabel(c) }
      else { setMode('hover'); setLabel('') }
    }
    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.2 })
    const enter = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.2 })

    window.addEventListener('pointermove', move)
    document.addEventListener('pointerover', over)
    document.documentElement.addEventListener('pointerleave', leave)
    document.documentElement.addEventListener('pointerenter', enter)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', leave)
      document.documentElement.removeEventListener('pointerenter', enter)
    }
  }, [])

  if (isTouch) return null
  return (
    <>
      <div ref={ring} className={`cursor-ring ${mode}`} aria-hidden="true">
        <span>{label}</span>
      </div>
      <div ref={dot} className={`cursor-dot ${mode}`} aria-hidden="true" />
    </>
  )
}
