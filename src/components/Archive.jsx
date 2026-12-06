import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useGSAP } from '@gsap/react'
import { gsap, isTouch, ScrollTrigger } from '../lib/motion'
import { archive, archiveCats } from '../data'

export default function Archive() {
  const root = useRef()
  const preview = useRef()
  const [cat, setCat] = useState('All')
  const [hover, setHover] = useState(null)
  const items = cat === 'All' ? archive : archive.filter((a) => a.cat === cat)

  // cursor-following image preview
  useEffect(() => {
    if (isTouch) return
    const el = preview.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })
    const rTo = gsap.quickTo(el, 'rotation', { duration: 0.8, ease: 'power3' })
    let lastX = 0
    const move = (e) => {
      xTo(e.clientX); yTo(e.clientY)
      rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6))
      lastX = e.clientX
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useEffect(() => { ScrollTrigger.refresh() }, [cat])

  useGSAP(
    () => {
      gsap.from('.archive__title .line > span', {
        yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
    },
    { scope: root },
  )

  return (
    <section className="archive" id="archive" ref={root}>
      <div className="section-head mono">
        <span>(05)</span>
        <span>Archive</span>
        <span className="hide-sm">Labs, experiments &amp; side projects</span>
      </div>

      <div className="archive__top">
        <h2 className="display archive__title">
          <span className="line"><span>Everything</span></span>
          <span className="line"><span><em>else.</em></span></span>
        </h2>
        <div className="archive__filters" role="group" aria-label="Filter projects">
          {archiveCats.map((c) => (
            <button key={c} className={`chip ${c === cat ? 'is-active' : ''}`} onClick={() => setCat(c)} aria-pressed={c === cat}>
              {c}
              <sup className="mono">{c === 'All' ? archive.length : archive.filter((a) => a.cat === c).length}</sup>
            </button>
          ))}
        </div>
      </div>

      <div className="archive__list" onPointerLeave={() => setHover(null)}>
        <div className="archive__row archive__row--head mono" aria-hidden="true">
          <span>Year</span><span>Project</span><span className="hide-sm">Stack</span><span className="hide-sm">Type</span><span />
        </div>
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((a, i) => (
            <motion.a
              layout
              key={a.name}
              href={a.href}
              target="_blank"
              rel="noreferrer"
              className="archive__row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: i * 0.03, duration: 0.5 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              onPointerEnter={() => setHover(a)}
              data-cursor="GitHub"
            >
              <span className="mono">{a.year}</span>
              <span className="archive__name">{a.name}</span>
              <span className="mono muted hide-sm">{a.stack}</span>
              <span className="mono muted hide-sm">{a.cat}</span>
              <span className="archive__arrow" aria-hidden="true">↗</span>
            </motion.a>
          ))}
        </AnimatePresence>
      </div>

      <div className="archive__more">
        <a href="https://github.com/ngohamah?tab=repositories" target="_blank" rel="noreferrer" className="link-underline mono">
          All repositories on GitHub ↗
        </a>
      </div>

      <div ref={preview} className={`archive__preview ${hover ? 'is-on' : ''}`} aria-hidden="true">
        {archive.map((a) => (
          <img key={a.name} src={a.img} alt="" loading="lazy" className={hover?.name === a.name ? 'is-on' : ''} />
        ))}
      </div>
    </section>
  )
}
