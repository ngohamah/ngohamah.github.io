import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { prefersReduced } from '../lib/motion'

const TOTAL = 41829938
const steps = ['reading parquet', 'validating schema', 'reconciling rows', 'ready']

export default function Loader({ onDone }) {
  const [p, setP] = useState(0)
  const raf = useRef()

  useEffect(() => {
    const dur = prefersReduced ? 300 : 2100
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur)
      // ease-in-out with a hesitation, like a real job
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      setP(e)
      if (t < 1) raf.current = requestAnimationFrame(tick)
      else setTimeout(onDone, 350)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [onDone])

  const rows = Math.round(p * TOTAL).toLocaleString('en-US')
  const step = steps[Math.min(steps.length - 1, Math.floor(p * steps.length))]

  return (
    <motion.div
      className="loader"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="loader__top mono">
        <span>rodney.amah / portfolio</span>
        <span>job · ingest_2026</span>
      </div>
      <div className="loader__center">
        <div className="loader__rows">{rows}</div>
        <div className="mono loader__label">rows ingested · <span className="accent">{step}</span></div>
      </div>
      <div className="loader__bar">
        <span style={{ transform: `scaleX(${p})` }} />
      </div>
      <div className="loader__bottom mono">
        <span>{String(Math.round(p * 100)).padStart(3, '0')}%</span>
        <span>Kigali · RW</span>
      </div>
    </motion.div>
  )
}
