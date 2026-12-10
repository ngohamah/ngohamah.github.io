import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { scrollToTarget, lockScroll } from '../lib/motion'
import { profile } from '../data'
import Magnetic from './Magnetic'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Approach' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#offerings', label: 'Offerings' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = 0
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 400)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { lockScroll(open) }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    setTimeout(() => scrollToTarget(href), open ? 500 : 0)
  }

  return (
    <>
      <header className={`nav ${hidden && !open ? 'nav--hidden' : ''}`}>
        <a href="#top" className="nav__logo" onClick={(e) => go(e, '#top')} data-cursor="hover">
          <span className="serif italic">Rodney</span> <span className="mono">Amah</span>
        </a>
        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className="roll">
              <span data-text={l.label}>{l.label}</span>
            </a>
          ))}
          <a href={profile.cv} target="_blank" rel="noreferrer" className="roll"><span data-text="Résumé ↗">Résumé ↗</span></a>
        </nav>
        <Magnetic>
          <a href="#contact" className="nav__cta" onClick={(e) => go(e, '#contact')}>
            <i className="pulse" /> Available for work
          </a>
        </Magnetic>
        <button className={`nav__burger ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <span /><span />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 36px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {[...links, { href: '#contact', label: 'Contact' }].map((l, i) => (
                <li key={l.href} className="menu__item">
                  <motion.a
                    href={l.href}
                    onClick={(e) => go(e, l.href)}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '110%' }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="mono">0{i + 1}</span> {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="menu__foot mono">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.cv} target="_blank" rel="noreferrer">Résumé ↗</a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
