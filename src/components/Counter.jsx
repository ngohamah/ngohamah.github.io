import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/motion'

export default function Counter({ to, decimals = 0, duration = 2 }) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current
    const obj = { v: 0 }
    const fmt = (v) => v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    el.textContent = fmt(0)
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () =>
        gsap.to(obj, { v: to, duration, ease: 'power3.out', onUpdate: () => (el.textContent = fmt(obj.v)) }),
    })
    return () => st.kill()
  }, [to, decimals, duration])
  return <span ref={ref} />
}
