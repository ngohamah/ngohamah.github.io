import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/motion'
import { education, recognition } from '../data'

export default function About() {
  const root = useRef()

  useGSAP(
    () => {
      gsap.utils.toArray('.about__img').forEach((fig, i) => {
        gsap.fromTo(fig, { clipPath: 'inset(14% 14% 14% 14% round 24px)' }, {
          clipPath: 'inset(0% 0% 0% 0% round 6px)', ease: 'none',
          scrollTrigger: { trigger: '.about__media', start: `top ${90 - i * 6}%`, end: 'center 55%', scrub: true },
        })
        gsap.fromTo(fig.querySelector('img'), { scale: 1.25, yPercent: -5 }, {
          scale: 1, yPercent: 5, ease: 'none',
          scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
      gsap.from('.about__title .line > span', {
        yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: '.about__title', start: 'top 85%' },
      })
      gsap.from('.about__col', {
        y: 50, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: '.about__cols', start: 'top 85%' },
      })
    },
    { scope: root },
  )

  return (
    <section className="about theme-light" id="about" ref={root}>
      <div className="section-head mono">
        <span>(06)</span>
        <span>About</span>
        <span className="hide-sm">Kigali · Accra · Pittsburgh</span>
      </div>

      <div className="about__intro">
        <h2 className="display about__title">
          <span className="line"><span>Engineer by training,</span></span>
          <span className="line"><span><em>researcher</em> by temperament.</span></span>
        </h2>
        <div className="about__copy">
          <p>
            I’m Rodney. I studied computer science at Ashesi and information technology at Carnegie Mellon, and today I
            architect data and AI systems from Kigali for organisations in Europe, the US and Africa.
          </p>
          <p>
            My work sits where engineering meets institutions: translating policy and operational needs into
            requirements, integrating systems built by different teams, and giving decision-makers evidence they can
            defend.
          </p>
          <p>
            Outside client work I lead <strong>quantitative research</strong> on financial market structure and
            mentor 30+ practitioners in risk management. When decisions ride on a number, you check how it was made.
          </p>
        </div>
      </div>

      <div className="about__media">
        <figure className="about__img about__img--portrait">
          <img src="/img/rodney-portrait.jpg" alt="Ngoh Rodney Amah in a navy three-piece suit at Carnegie Mellon University Africa" loading="lazy" />
          <figcaption className="mono">Carnegie Mellon University Africa</figcaption>
        </figure>
        <figure className="about__img">
          <img src="/img/kigali.jpg" alt="Aerial view of Nyandungu Eco-Park in Kigali, Rwanda" loading="lazy" />
          <figcaption className="mono">Kigali, Rwanda · home base · GMT+2</figcaption>
        </figure>
      </div>

      <div className="about__cols">
        <div className="about__col">
          <h3 className="mono">Education</h3>
          {education.map((e) => (
            <div className="about__item" key={e.school}>
              <div>
                <strong>{e.school}</strong>
                <span>{e.detail}</span>
              </div>
              <span className="mono muted">{e.years}</span>
            </div>
          ))}
        </div>
        <div className="about__col">
          <h3 className="mono">Recognition</h3>
          {recognition.map((r) => (
            <div className="about__item" key={r.title}>
              <div><strong>{r.title}</strong></div>
              <span className="mono muted">{r.year}</span>
            </div>
          ))}
        </div>
        <div className="about__col">
          <h3 className="mono">Beyond the pipeline</h3>
          <div className="about__item"><div><strong>Founder & Risk Engineer, Confluence</strong><span>Quantitative research platform · 30+ practitioners trained</span></div><span className="mono muted">2023 —</span></div>
          <div className="about__item"><div><strong>Programming Instructor, PremierDev</strong><span>Digital literacy for early learners</span></div><span className="mono muted">2021</span></div>
          <div className="about__item"><div><strong>Languages</strong><span>English · French (intermediate)</span></div><span className="mono muted" /></div>
        </div>
      </div>
    </section>
  )
}
