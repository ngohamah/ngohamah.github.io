import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, scrollToTarget } from '../lib/motion'
import { profile } from '../data'
import Magnetic from './Magnetic'

export default function Contact() {
  const root = useRef()
  const [copied, setCopied] = useState(false)

  useGSAP(
    () => {
      gsap.from('.contact__big .line > span', {
        yPercent: 115, duration: 1.5, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
      // marquee speeds up / reverses with scroll velocity
      const tl = gsap.to('.contact__marquee-track', { xPercent: -50, ease: 'none', duration: 28, repeat: -1 })
      gsap.to({}, {
        scrollTrigger: {
          trigger: root.current, start: 'top bottom', end: 'bottom top',
          onUpdate: (self) => {
            const v = gsap.utils.clamp(-4, 4, self.getVelocity() / 400)
            gsap.to(tl, { timeScale: 1 + Math.abs(v), duration: 0.3, overwrite: true })
            gsap.to(tl, { timeScale: 1, duration: 1.2, delay: 0.3 })
          },
        },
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
      <div className="contact__marquee" aria-hidden="true">
        <div className="contact__marquee-track">
          {[0, 1].map((k) => (
            <span key={k}>Let’s build something that holds <i>✳</i> Let’s build something that holds <i>✳</i> </span>
          ))}
        </div>
      </div>

      <div className="contact__inner">
        <p className="mono">(07) Contact</p>
        <h2 className="contact__big">
          <span className="line"><span>Have messy data</span></span>
          <span className="line"><span>and a <em>deadline?</em></span></span>
        </h2>

        <div className="contact__actions">
          <Magnetic strength={0.25}>
            <a className="contact__circle" href={`mailto:${profile.email}`} data-cursor="hover">
              <span>Start a<br />project</span>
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
            <a href={`mailto:${profile.email}`} className="roll"><span data-text="Email ↗">Email ↗</span></a>
          </div>
          <span>© {new Date().getFullYear()} Ngoh Rodney Amah</span>
          <button className="roll" onClick={() => scrollToTarget('#top')}><span data-text="Back to top ↑">Back to top ↑</span></button>
        </div>
      </div>
    </footer>
  )
}
