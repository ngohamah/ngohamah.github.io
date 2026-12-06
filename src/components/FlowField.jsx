import { useEffect, useRef } from 'react'
import { prefersReduced } from '../lib/motion'

/*
  The hero's "pipeline": particles drift in chaotically from the left (raw data),
  hit a validation gate, and either get rejected (orange, they fall away) or
  snap into tidy lanes (modelled data) on the right.
*/
export default function FlowField({ gate = 0.58 }) {
  const canvasRef = useRef()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, dpr = 1, gateX = 0, parts = [], raf = 0, running = true, t = 0
    const mouse = { x: -9999, y: -9999 }
    const LANE = 16
    const INK = '13,13,12'

    const spawn = (p, initial = false) => {
      p.x = initial ? Math.random() * w : -Math.random() * 80
      p.y = Math.random() * h
      p.vx = 0; p.vy = 0
      p.speed = 0.7 + Math.random() * 1.1
      p.bad = Math.random() < 0.09
      p.state = 0 // 0 raw, 1 clean, 2 rejected
      p.a = 1
      p.lane = 0
      if (initial && p.x > gateX) {
        if (p.bad) p.x = Math.random() * gateX
        else { p.state = 1; p.lane = Math.round(p.y / LANE) * LANE; p.y = p.lane }
      }
      return p
    }

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width; h = r.height
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      gateX = w * (w < 760 ? 0.62 : gate)
      const n = Math.min(1500, Math.floor((w * h) / (w < 760 ? 1400 : 950)))
      parts = Array.from({ length: n }, () => spawn({}, true))
      ctx.fillStyle = `rgb(${INK})`
      ctx.fillRect(0, 0, w, h)
    }

    const field = (x, y) => {
      const n =
        Math.sin(x * 0.0042 + t * 0.6) * Math.cos(y * 0.0051 - t * 0.4) +
        Math.sin((x + y) * 0.0021 + t * 0.25) * 0.6
      return n * Math.PI * 0.9
    }

    const step = () => {
      t += 0.006
      ctx.fillStyle = `rgba(${INK},0.2)`
      ctx.fillRect(0, 0, w, h)
      ctx.lineCap = 'round'

      for (const p of parts) {
        const px = p.x, py = p.y
        if (p.state === 0) {
          const ang = field(p.x, p.y)
          p.vx += (p.speed + Math.cos(ang) * 0.9 - p.vx) * 0.08
          p.vy += (Math.sin(ang) * 1.5 - p.vy) * 0.08
          const dx = p.x - mouse.x, dy = p.y - mouse.y
          const d2 = dx * dx + dy * dy
          if (d2 < 22000) {
            const f = (1 - d2 / 22000) * 2.2
            const d = Math.sqrt(d2) || 1
            p.vx += (dx / d) * f; p.vy += (dy / d) * f
          }
          if (p.x >= gateX) {
            if (p.bad) { p.state = 2; p.vx *= 0.4 }
            else { p.state = 1; p.lane = Math.round(p.y / LANE) * LANE }
          }
        } else if (p.state === 1) {
          p.vx += (2.1 + p.speed * 0.4 - p.vx) * 0.06
          p.vy = (p.lane - p.y) * 0.12
        } else {
          p.vx *= 0.94
          p.vy += 0.09
          p.a -= 0.012
        }
        p.x += p.vx; p.y += p.vy

        if (p.x > w + 10 || p.y > h + 10 || p.y < -20 || p.a <= 0) { spawn(p); continue }

        if (p.bad) ctx.strokeStyle = `rgba(255,90,31,${(p.state === 2 ? 0.95 : 0.7) * p.a})`
        else if (p.state === 1) ctx.strokeStyle = 'rgba(236,235,229,0.55)'
        else ctx.strokeStyle = 'rgba(236,235,229,0.42)'
        ctx.lineWidth = p.bad ? 1.6 : p.state === 1 ? 1.1 : 1
        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(p.x, p.y)
        ctx.stroke()
      }
    }

    const loop = () => {
      if (running) step()
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top
    }
    const onLeave = () => { mouse.x = mouse.y = -9999 }

    resize()
    if (prefersReduced) {
      for (let i = 0; i < 260; i++) step()
    } else {
      loop()
    }

    const io = new IntersectionObserver(([e]) => { running = e.isIntersecting && !document.hidden })
    io.observe(canvas)
    const onVis = () => { running = !document.hidden }
    let rt
    const onResize = () => { clearTimeout(rt); rt = setTimeout(resize, 150) }
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onMove)
    document.addEventListener('visibilitychange', onVis)
    canvas.parentElement.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [gate])

  return <canvas ref={canvasRef} className="flowfield" aria-hidden="true" />
}
