import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, scrollToTarget } from '../lib/motion'
import { profile, offerings } from '../data'
import Magnetic from './Magnetic'

export default function Contact() {
  const root = useRef()
  const [copied, setCopied] = useState(false)

  useGSAP(
    () => {
      gsap.from('.contact__big .line > span', {
        yPercent: 115, duration: 1.5, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: '.contact__big', start: 'top 85%' },
      })
      gsap.from('.offer', {
        y: 50, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07,
        scrollTrigger: { trigger: '.offers', start: 'top 85%' },
      })
    },
    { scope: root },
  )

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <footer className="contact" id="contact" ref={root}>
      <div className="contact__inner">
        <p className="mono">(07) Offerings</p>
        <h2 className="contact__big" id="offerings">
          <span className="line"><span>What I bring</span></span>
          <span className="line"><span>to <em>your team.</em></span></span>
        </h2>

        <ol className="offers">
          {offerings.map((o) => (
            <li className="offer" key={o.n}>
              <span className="mono offer__n">{o.n}</span>
              <h3 className="offer__title">{o.title}</h3>
              <p className="offer__tag serif italic">{o.tag}</p>
              <p className="offer__proof mono">{o.proof}</p>
            </li>
          ))}
        </ol>

        <div className="contact__actions">
          <Magnetic strength={0.25}>
            <a className="contact__circle" href={`mailto:${profile.email}`} data-cursor="hover">
              <span>Start a<br />conversation</span>
            </a>
          </Magnetic>
          <div className="contact__mail">
            <span className="mono">Email</span>
            <button onClick={copy} className="contact__email" data-cursor={copied ? 'Copied' : 'Copy'}>
              {profile.email}
            </button>
            <span className="mono contact__copied" aria-live="polite">{copied ? 'Copied to clipboard ✓' : 'Click to copy'}</span>
          </div>
        </div>

        <div className="contact__foot mono">
          <div className="contact__socials">
            <a href={profile.github} target="_blank" rel="noreferrer" className="roll"><span data-text="GitHub ↗">GitHub ↗</span></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="roll"><span data-text="LinkedIn ↗">LinkedIn ↗</span></a>
            <a href={profile.cv} target="_blank" rel="noreferrer" className="roll"><span data-text="Résumé ↗">Résumé ↗</span></a>
          </div>
          <span>© {new Date().getFullYear()} Ngoh Rodney Amah</span>
          <button className="roll" onClick={() => scrollToTarget('#top')}><span data-text="Back to top ↑">Back to top ↑</span></button>
        </div>
      </div>
    </footer>
  )
}
