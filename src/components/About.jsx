import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/motion'
import { education, recognition } from '../data'

export default function About() {
  const root = useRef()

  useGSAP(
    () => {
      gsap.fromTo('.about__img', { clipPath: 'inset(18% 18% 18% 18% round 24px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
        scrollTrigger: { trigger: '.about__img', start: 'top 90%', end: 'center 50%', scrub: true },
      })
      gsap.fromTo('.about__img img', { scale: 1.3, yPercent: -6 }, {
        scale: 1, yPercent: 6, ease: 'none',
        scrollTrigger: { trigger: '.about__img', start: 'top bottom', end: 'bottom top', scrub: true },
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
          <span className="line"><span><em>trader</em> by temperament.</span></span>
        </h2>
        <div className="about__copy">
          <p>
            I’m Rodney. I studied computer science at Ashesi and information technology at Carnegie Mellon, and today I
            build data platforms from Kigali for teams in Europe, the US and Africa.
          </p>
          <p>
            Outside client work I run <strong>Confluence Trading Lab</strong>, where I coach 30+ active traders in risk
            management. That’s where my obsession with clean, trustworthy data started: when money rides on a number,
            you check how it was made.
          </p>
        </div>
      </div>

      <figure className="about__img">
        <img src="/img/kigali.jpg" alt="Aerial view of Nyandungu Eco-Park in Kigali, Rwanda" loading="lazy" />
        <figcaption className="mono">Kigali, Rwanda · home base · GMT+2</figcaption>
      </figure>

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
          <div className="about__item"><div><strong>Founder, Confluence Trading Lab</strong><span>Risk engineering & trader education</span></div><span className="mono muted">2023 —</span></div>
          <div className="about__item"><div><strong>Programming Instructor, PremierDev</strong><span>Digital literacy for early learners</span></div><span className="mono muted">2021</span></div>
          <div className="about__item"><div><strong>Languages</strong><span>English · French (intermediate)</span></div><span className="mono muted" /></div>
        </div>
      </div>
    </section>
  )
}
