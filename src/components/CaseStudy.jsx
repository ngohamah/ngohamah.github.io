import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import PipelineDiagram from './PipelineDiagram'
import { work } from '../data'

const ease = [0.76, 0, 0.24, 1]
const up = {
  hidden: { y: 40, opacity: 0 },
  show: (i = 0) => ({ y: 0, opacity: 1, transition: { delay: 0.35 + i * 0.07, duration: 0.9, ease: [0.22, 1, 0.36, 1] } }),
}

export default function CaseStudy({ project: p, onClose, onNext }) {
  const scroller = useRef()
  const closeBtn = useRef()

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    closeBtn.current?.focus({ preventScroll: true })
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      className="case"
      role="dialog"
      aria-modal="true"
      aria-label={`${p.title} case study`}
      initial={{ clipPath: 'inset(100% 0 0 0)' }}
      animate={{ clipPath: 'inset(0% 0 0 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.85, ease }}
    >
      <div className="case__bar mono">
        <span>{p.index} / {String(work.length).padStart(2, '0')} · {p.title}</span>
        <button ref={closeBtn} className="case__close" onClick={onClose} data-cursor="hover" aria-label="Close case study">
          Close <span aria-hidden="true">✕</span>
        </button>
      </div>

      <div className="case__scroll" ref={scroller} data-lenis-prevent>
        <header className="case__hero">
          <motion.div
            className="case__img"
            initial={{ scale: 1.25 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={p.image} alt="" />
          </motion.div>
          <div className="case__hero-text">
            <motion.p className="mono case__kicker" variants={up} initial="hidden" animate="show" custom={0}>{p.kicker}</motion.p>
            <h2 className="case__title">
              <span className="line">
                <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.3, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
                  {p.title}
                </motion.span>
              </span>
            </h2>
          </div>
        </header>

        <div className="case__body">
          <motion.dl className="case__facts" variants={up} initial="hidden" animate="show" custom={1}>
            <div><dt className="mono">Role</dt><dd>{p.role}</dd></div>
            <div><dt className="mono">Year</dt><dd>{p.year}</dd></div>
            <div><dt className="mono">Stack</dt><dd>{p.tags.join(', ')}</dd></div>
            <div>
              <dt className="mono">Links</dt>
              <dd className="case__links">
                {p.links.length ? p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link-underline">{l.label} ↗</a>
                )) : <span className="muted">{p.note}</span>}
              </dd>
            </div>
          </motion.dl>

          <motion.p className="case__headline" variants={up} initial="hidden" animate="show" custom={2}>
            {p.headline}
          </motion.p>
          <motion.p className="case__summary" variants={up} initial="hidden" animate="show" custom={3}>{p.summary}</motion.p>

          <section className="case__section">
            <h3 className="mono">The flow</h3>
            <PipelineDiagram stages={p.flow} delay={0.5} />
          </section>

          <section className="case__metrics">
            {p.metrics.map((m, i) => (
              <motion.div
                key={m.l}
                className="case__metric"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, root: scroller }}
                transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="case__metric-v">{m.v}</span>
                <span className="mono">{m.l}</span>
              </motion.div>
            ))}
          </section>

          <section className="case__cols">
            <div>
              <h3 className="mono">The problem</h3>
              <p>{p.problem}</p>
            </div>
            <div>
              <h3 className="mono">What I built</h3>
              <ol className="case__list">
                {p.built.map((b, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, root: scroller }}
                    transition={{ delay: i * 0.06, duration: 0.7 }}
                  >
                    <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                    {b}
                  </motion.li>
                ))}
              </ol>
            </div>
          </section>

          <button className="case__next" onClick={() => { onNext(); scroller.current.scrollTo(0, 0) }} data-cursor="Next">
            <span className="mono">Next case study</span>
            <span className="case__next-title">Next project →</span>
          </button>
        </div>
      </div>
    </motion.div>
  )
}
