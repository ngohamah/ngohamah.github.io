import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, scrollToTarget } from '../lib/motion'
import { work } from '../data'

export default function Work({ onOpen }) {
  const root = useRef()
  const track = useRef()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 900px)', () => {
        const distance = () => track.current.scrollWidth - window.innerWidth
        const tween = gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.work__pin',
            pin: true,
            scrub: 0.8,
            start: 'top top',
            end: () => '+=' + distance(),
            invalidateOnRefresh: true,
            onUpdate: (self) => gsap.set('.work__progress i', { scaleX: self.progress }),
          },
        })

        gsap.utils.toArray('.card__media img').forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: 'none',
              scrollTrigger: { trigger: img.closest('.card'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
            },
          )
        })
        gsap.utils.toArray('.card').forEach((card) => {
          gsap.from(card.querySelectorAll('.card__reveal'), {
            yPercent: 110,
            duration: 1,
            ease: 'expo.out',
            stagger: 0.06,
            scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 85%' },
          })
        })
      })

      mm.add('(max-width: 899px)', () => {
        gsap.utils.toArray('.card').forEach((card) => {
          gsap.from(card, { y: 80, autoAlpha: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: card, start: 'top 88%' } })
        })
      })

      gsap.from('.work__intro .line > span', {
        yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 65%' },
      })
    },
    { scope: root },
  )

  return (
    <section className="work" id="work" ref={root}>
      <div className="work__pin">
        <div className="section-head mono work__head">
          <span>(02)</span>
          <span>Selected work</span>
          <span className="work__progress hide-sm"><i /></span>
          <span>{String(work.length).padStart(2, '0')} case studies</span>
        </div>

        <div className="work__track" ref={track}>
          <div className="work__intro">
            <h2 className="display">
              <span className="line"><span>Systems</span></span>
              <span className="line"><span>that <em>hold</em></span></span>
              <span className="line"><span>under load.</span></span>
            </h2>
            <p className="work__intro-copy">
              A selection of pipelines, platforms and AI products, from 41-million-row lakehouses to voice AI. Open
              any card for the full case study.
            </p>
            <span className="mono work__hint hide-sm">Keep scrolling →</span>
          </div>

          {work.map((p) => (
            <article
              key={p.id}
              className="card"
              data-cursor="Open"
              onClick={() => onOpen(p.id)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen(p.id))}
              tabIndex={0}
              role="button"
              aria-label={`Open case study: ${p.title}`}
            >
              <div className="card__media">
                <img src={p.image} alt="" loading="lazy" />
                <span className="card__index mono">{p.index}</span>
                <span className="card__open mono">Case study ↗</span>
              </div>
              <div className="card__body">
                <div className="card__meta mono">
                  <span className="mask"><span className="card__reveal">{p.kicker}</span></span>
                  <span className="mask"><span className="card__reveal">{p.year}</span></span>
                </div>
                <h3 className="card__title mask"><span className="card__reveal">{p.title}</span></h3>
                <p className="card__headline mask"><span className="card__reveal">{p.headline}</span></p>
                <ul className="card__tags">
                  {p.tags.slice(0, 4).map((t) => <li key={t} className="mono">{t}</li>)}
                </ul>
              </div>
            </article>
          ))}

          <div className="work__end">
            <p className="mono">More work</p>
            <a href="#archive" className="display" data-cursor="hover" onClick={(e) => { e.preventDefault(); scrollToTarget('#archive') }}>
              The <em>archive</em> ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
