import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/motion'
import { stats, stackMarquee } from '../data'
import Counter from './Counter'

// Bio, revealed word by word on scroll. { em } = serif italic emphasis.
const sentence = [
  ...'Six years designing data and AI systems end to end, from the first stakeholder conversation to the dashboard on a director’s screen. I connect field data, platforms and the people who run them, and I make every step'.split(' '),
  { em: 'traceable:' }, 'requirements', 'linked', 'to', 'tests,', { em: 'records reconciled to the row' }, 'and',
  { em: 'recommendations backed by evidence.' },
]

export default function Statement() {
  const root = useRef()

  useGSAP(
    () => {
      gsap.fromTo(
        '.statement__text .w',
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: { trigger: '.statement__text', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      )
      gsap.from('.statement__byline > *', {
        y: 24, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08,
        scrollTrigger: { trigger: '.statement__byline', start: 'top 85%' },
      })
      gsap.from('.stat', {
        y: 60, autoAlpha: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: '.stats', start: 'top 85%' },
      })
    },
    { scope: root },
  )

  return (
    <section className="statement theme-light" ref={root}>
      <div className="section-head mono">
        <span>(01)</span>
        <span>Profile</span>
        <span className="hide-sm">Solution architecture · Data engineering · Applied AI</span>
      </div>

      <div className="statement__byline">
        <img src="/img/rodney-headshot.jpg" alt="Portrait of Ngoh Rodney Amah" width="88" height="88" />
        <div>
          <strong>Ngoh Rodney Amah</strong>
          <span className="mono">Solutions Architect · Kigali, Rwanda</span>
        </div>
        <a className="statement__cv mono" href="/Ngoh-Rodney-Amah-CV.pdf" target="_blank" rel="noreferrer" data-cursor="CV ↗">
          Résumé (PDF) ↗
        </a>
      </div>

      <p className="statement__text">
        {sentence.map((w, i) =>
          typeof w === 'string' ? (
            <span key={i} className="w">{w} </span>
          ) : (
            <em key={i} className="w serif italic">{w.em} </em>
          ),
        )}
      </p>

      <div className="stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat__value">
              <Counter to={s.value} decimals={s.decimals || 0} />
              <span className="accent">{s.suffix}</span>
            </div>
            <div className="stat__label mono">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="marquee" aria-label="Tools I use">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <div className="marquee__group" key={k} aria-hidden={k === 1}>
              {stackMarquee.map((t) => (
                <span key={t}>{t}<i>✳</i></span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
