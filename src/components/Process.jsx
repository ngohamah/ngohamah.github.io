import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, prefersReduced } from '../lib/motion'
import { process } from '../data'

export default function Process() {
  const root = useRef()
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: root.current, start: 'top 60%', end: 'bottom 40%',
      onToggle: (self) => setInView(self.isActive),
    })
    return () => st.kill()
  }, [])

  useEffect(() => {
    if (!auto || !inView || prefersReduced) return
    const id = setInterval(() => setActive((a) => (a + 1) % process.length), 4200)
    return () => clearInterval(id)
  }, [auto, inView])

  useGSAP(
    () => {
      gsap.from('.process__title .line > span', {
        yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
      gsap.from('.process__step', {
        y: 30, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.07,
        scrollTrigger: { trigger: '.process__rail', start: 'top 85%' },
      })
    },
    { scope: root },
  )

  const s = process[active]
  const pick = (i) => { setActive(i); setAuto(false) }

  return (
    <section className="process" id="process" ref={root}>
      <div className="section-head mono">
        <span>(03)</span>
        <span>Process</span>
        <span className="hide-sm">How I deliver, from requirement to handover</span>
      </div>

      <h2 className="display process__title">
        <span className="line"><span>From first requirement</span></span>
        <span className="line"><span>to <em>final handover.</em></span></span>
      </h2>

      <div className="process__rail" role="tablist" aria-label="Delivery stages" style={{ gridTemplateColumns: `repeat(${process.length}, minmax(0, 1fr))` }}>
        <div className="process__track" aria-hidden="true">
          <motion.span
            className="process__fill"
            animate={{ scaleX: (active + 1) / process.length }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.span
            className="process__packet"
            animate={{ left: `${((active + 0.5) / process.length) * 100}%` }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          />
        </div>
        {process.map((p, i) => (
          <button
            key={p.n}
            role="tab"
            aria-selected={i === active}
            className={`process__step ${i === active ? 'is-active' : ''} ${i < active ? 'is-done' : ''}`}
            onClick={() => pick(i)}
            onMouseEnter={() => pick(i)}
            data-cursor="hover"
          >
            <span className="mono">{p.n}</span>
            <span className="process__step-title">{p.title}</span>
          </button>
        ))}
      </div>

      <div className="process__panel" role="tabpanel">
        <AnimatePresence mode="wait">
          <motion.div
            key={s.n}
            className="process__content"
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.06 } },
              exit: { transition: { staggerChildren: 0.03 } },
            }}
          >
            <motion.div className="process__big" variants={fx}>{s.n}</motion.div>
            <div>
              <motion.p className="mono process__name" variants={fx}>{s.title}</motion.p>
              <motion.h3 className="process__line" variants={fx}>{s.line}</motion.h3>
              <motion.p className="process__body" variants={fx}>{s.body}</motion.p>
              <motion.p className="process__proof" variants={fx}><span className="mono">Proof</span>{s.proof}</motion.p>
              <motion.ul className="process__tools" variants={fx}>
                {s.tools.map((t) => <li key={t} className="mono">{t}</li>)}
              </motion.ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

const fx = {
  hidden: { y: 24, opacity: 0, filter: 'blur(6px)' },
  show: { y: 0, opacity: 1, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  exit: { y: -16, opacity: 0, filter: 'blur(6px)', transition: { duration: 0.3 } },
}
