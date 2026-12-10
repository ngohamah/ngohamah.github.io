import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, scrollToTarget } from '../lib/motion'
import { profile } from '../data'
import FlowField from './FlowField'
import Magnetic from './Magnetic'

function useClock(tz) {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: tz }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 1000)
    return () => clearInterval(id)
  }, []) // eslint-disable-line
  return time
}

export default function Hero({ ready }) {
  const root = useRef()
  const time = useClock(profile.timezone)

  useGSAP(
    () => {
      gsap.set('.hero__title .line > span', { yPercent: 115 })
      gsap.set(['.hero__fade', '.hero__labels > *'], { autoAlpha: 0, y: 14 })
      gsap.set('.flowfield', { autoAlpha: 0 })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      if (!ready) return
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.to('.flowfield', { autoAlpha: 1, duration: 2 }, 0)
        .to('.hero__title .line > span', { yPercent: 0, duration: 1.5, stagger: 0.12 }, 0.1)
        .to('.hero__fade', { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08 }, 0.6)
        .to('.hero__labels > *', { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 }, 0.9)

      gsap.to('.hero__content', {
        yPercent: -18,
        autoAlpha: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: root, dependencies: [ready] },
  )

  return (
    <section className="hero" id="top" ref={root}>
      <FlowField />
      <div className="hero__labels mono" aria-hidden="true">
        <span className="lbl lbl--raw">raw · unvalidated</span>
        <span className="lbl lbl--gate">validate()</span>
        <span className="lbl lbl--clean">modelled · trusted</span>
      </div>
      <div className="hero__gate" aria-hidden="true" />

      <div className="hero__content">
        <p className="hero__eyebrow mono hero__fade">
          <span>{profile.name}</span>
          <span className="sep" />
          <span>{profile.role}</span>
        </p>
        <h1 className="hero__title">
          <span className="line"><span>Building systems for</span></span>
          <span className="line"><span><em>decisions that matter.</em></span></span>
        </h1>
        <div className="hero__row">
          <p className="hero__intro hero__fade">
            Solutions architect and data engineer. I turn complex requirements into integrated, well-governed data
            and AI systems: architected from evidence, tested end to end and handed over ready to run.
          </p>
          <div className="hero__ctas hero__fade">
            <Magnetic>
              <button className="btn btn--light" onClick={() => scrollToTarget('#work')} data-cursor="hover">
                <span>See selected work</span>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 4v16m0 0l-6-6m6 6l6-6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
              </button>
            </Magnetic>
            <a className="link-underline" href={profile.cv} target="_blank" rel="noreferrer" data-cursor="CV ↗">Download CV</a>
            <a className="link-underline hide-sm" href={`mailto:${profile.email}`}>Get in touch</a>
          </div>
        </div>
      </div>

      <div className="hero__bottom mono hero__fade">
        <span><i className="pulse" /> Kigali {time}</span>
        <span className="hide-sm">Now · AmaliTech &amp; 7Loops</span>
        <span className="hero__scroll">Scroll <i /></span>
      </div>
    </section>
  )
}
