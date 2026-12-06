import { useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { initLenis, lockScroll, ScrollTrigger } from './lib/motion'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Statement from './components/Statement'
import Work from './components/Work'
import CaseStudy from './components/CaseStudy'
import Process from './components/Process'
import Experience from './components/Experience'
import Archive from './components/Archive'
import About from './components/About'
import Contact from './components/Contact'
import { work } from './data'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [openId, setOpenId] = useState(null)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    initLenis()
    lockScroll(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    lockScroll(false)
    const id = setTimeout(() => ScrollTrigger.refresh(), 200)
    return () => clearTimeout(id)
  }, [loaded])

  useEffect(() => {
    if (!loaded) return
    lockScroll(!!openId)
  }, [openId, loaded])

  const project = work.find((p) => p.id === openId)

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <AnimatePresence>{!loaded && <Loader onDone={() => setLoaded(true)} />}</AnimatePresence>
      <Nav />
      <main>
        <Hero ready={loaded} />
        <Statement />
        <Work onOpen={setOpenId} />
        <Process />
        <Experience />
        <Archive />
        <About />
      </main>
      <Contact />
      <AnimatePresence>
        {project && (
          <CaseStudy
            key={project.id}
            project={project}
            onClose={() => setOpenId(null)}
            onNext={() => {
              const i = work.findIndex((p) => p.id === openId)
              setOpenId(work[(i + 1) % work.length].id)
            }}
          />
        )}
      </AnimatePresence>
    </>
  )
}
