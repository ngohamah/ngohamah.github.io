import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/motion'
import { stats, stackMarquee } from '../data'
import Counter from './Counter'

// A sentence made of words and inline image "pills".
const sentence = [
  'Six', 'years', 'of', 'turning', 'CSVs,', 'APIs,', 'XML', 'and', 'spreadsheets', { img: '/img/server.jpg' },
  'into', 'validated,', 'analysis‑ready', 'data.', 'I', 'care', 'about', 'the', 'unglamorous', 'parts:',
  { em: 'schema contracts,' }, { em: 'idempotent loads,' }, { em: 'reconciliation to the row,' }, 'because',
  'that’s', 'what', 'makes', 'the', { img: '/img/particles.jpg' }, 'dashboard', 'worth', 'believing.',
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
      gsap.fromTo(
        '.statement__text .pill',
        { width: 0 },
        {
          width: (i, el) => el.dataset.w,
          ease: 'expo.out',
          duration: 1.4,
          stagger: 0.2,
          scrollTrigger: { trigger: '.statement__text', start: 'top 70%' },
        },
      )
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
        <span>Approach</span>
        <span className="hide-sm">Data engineering · Analytics · Applied AI</span>
      </div>

      <p className="statement__text">
        {sentence.map((w, i) =>
          typeof w === 'string' ? (
            <span key={i} className="w">{w} </span>
          ) : w.img ? (
            <span key={i} className="pill w" data-w="1.9em">
              <img src={w.img} alt="" loading="lazy" />
            </span>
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
