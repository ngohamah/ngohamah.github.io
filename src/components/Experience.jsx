import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/motion'
import { experience } from '../data'

export default function Experience() {
  const root = useRef()
  const [open, setOpen] = useState(0)

  useGSAP(
    () => {
      gsap.from('.xp__title .line > span', {
        yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
      gsap.from('.xp__row', {
        y: 50, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08,
        scrollTrigger: { trigger: '.xp__list', start: 'top 80%' },
      })
      gsap.fromTo('.xp__progress', { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '.xp__list', start: 'top 70%', end: 'bottom 60%', scrub: true },
      })
    },
    { scope: root },
  )

  return (
    <section className="xp theme-light" id="experience" ref={root}>
      <div className="section-head mono">
        <span>(04)</span>
        <span>Experience</span>
        <span className="hide-sm">Industry · Startups · Academia</span>
      </div>

      <div className="xp__grid">
        <div className="xp__aside">
          <h2 className="display xp__title">
            <span className="line"><span>Where I’ve</span></span>
            <span className="line"><span><em>shipped.</em></span></span>
          </h2>
          <p className="xp__note">
            From annotating aerial imagery in Accra to architecting AI products for a Delaware startup, the common
            thread is data that has to be right.
          </p>
        </div>

        <ol className="xp__list">
          <span className="xp__progress" aria-hidden="true" />
          {experience.map((x, i) => {
            const isOpen = open === i
            return (
              <li key={x.company + x.role} className={`xp__row ${isOpen ? 'is-open' : ''}`}>
                <button className="xp__head" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} data-cursor="hover">
                  <span className="mono xp__period">{x.period}</span>
                  <span className="xp__company">{x.company}</span>
                  <span className="xp__role">{x.role}</span>
                  <span className="xp__toggle" aria-hidden="true"><i /><i /></span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="xp__detail"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                    >
                      <div className="xp__detail-inner">
                        <span className="mono muted">{x.place}</span>
                        <ul>
                          {x.points.map((pt) => <li key={pt}>{pt}</li>)}
                        </ul>
                        {x.link && (
                          <a className="link-underline xp__link" href={x.link.href} target="_blank" rel="noreferrer" data-cursor="Open ↗">
                            {x.link.label} ↗
                          </a>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
