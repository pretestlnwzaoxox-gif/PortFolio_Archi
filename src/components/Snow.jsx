import { useEffect, useRef } from 'react'

const makeFlake = (w, h, y = Math.random() * h) => {
  const depth = Math.random() // 0 = far away, 1 = close
  return { x: Math.random() * w, y, r: 0.8 + depth * 2.2, speed: 14 + depth * 30, alpha: 0.25 + depth * 0.5, phase: Math.random() * 6.28 }
}

// Light snowfall behind the page content
export default function Snow() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h, flakes = [], frame, last = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(120, Math.round((w * h) / 11000))
      flakes = Array.from({ length: count }, (_, i) => flakes[i] ?? makeFlake(w, h))
    }
    const draw = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#dff3ff'
      flakes.forEach((f, i) => {
        f.y += f.speed * dt
        f.x += Math.sin(now / 1800 + f.phase) * 9 * dt
        if (f.y > h + 4 || f.x < -8 || f.x > w + 8) flakes[i] = makeFlake(w, h, -4)
        ctx.globalAlpha = f.alpha
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, 6.29)
        ctx.fill()
      })
      frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="snow" aria-hidden="true" />
}
