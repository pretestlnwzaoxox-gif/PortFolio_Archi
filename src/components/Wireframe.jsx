import { useEffect, useRef } from 'react'

const ICE = '#7fd6ff'
const GOLD = '#f4b92e'
const range = (n) => Array.from({ length: n }, (_, i) => i)
const lines = [] // [x1, y1, z1, x2, y2, z2, color, alpha]

const box = (x, y, z, w, h, d, color) => {
  const p = [[x, y, z], [x + w, y, z], [x + w, y, z + d], [x, y, z + d]]
  p.forEach((a, i) => {
    const b = p[(i + 1) % 4]
    lines.push([...a, ...b, color, 1], [a[0], y + h, a[2], b[0], y + h, b[2], color, 1], [...a, a[0], y + h, a[2], color, 1])
  })
}

// A small network: server rack at the back, router in the middle, devices around it
for (let i = -5; i <= 5; i++) lines.push([i, 0, -5, i, 0, 5, ICE, 0.16], [-5, 0, i, 5, 0, i, ICE, 0.16])
range(3).forEach((r) => range(4).forEach((k) => box(-2.1 + r * 1.5, k * 0.65, -4.2, 1.2, 0.5, 1, ICE)))
box(-0.8, 0, -0.5, 1.6, 0.45, 1, GOLD)
lines.push([-0.6, 0.45, -0.5, -0.6, 1.4, -0.5, GOLD, 1], [0.6, 0.45, -0.5, 0.6, 1.4, -0.5, GOLD, 1])
const devices = [[-3.8, -0.4], [-2.8, 3], [0, 4], [2.8, 3], [3.8, -0.4]]
devices.forEach(([x, z]) => box(x - 0.45, 0, z - 0.45, 0.9, 0.6, 0.9, ICE))

// Each route carries packets between the router and one device or the servers
const routes = [...devices.map(([x, z]) => [x, 0.3, z]), [-1.5, 0.3, -3.2], [0, 0.3, -3.2], [1.5, 0.3, -3.2]]
routes.forEach(([x, y, z]) => lines.push([0, 0.25, 0, x, y, z, ICE, 0.55]))

export default function Wireframe() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, yaw = 0.6, pitch = 0.55, time = 0, drag = null, visible = true, frame = 0, last = performance.now()

    const project = (x, y, z) => {
      const cx = x * Math.cos(yaw) - z * Math.sin(yaw)
      const cz = x * Math.sin(yaw) + z * Math.cos(yaw)
      const cy = (y - 0.9) * Math.cos(pitch) - cz * Math.sin(pitch)
      const depth = 17 + cz * Math.cos(pitch) + (y - 0.9) * Math.sin(pitch)
      const s = (Math.min(w, h * 1.5) * 1.12) / depth
      return [w / 2 + cx * s, h / 2 - cy * s]
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.lineWidth = 1.4
      for (const [a, b, c, d, e, f, color, alpha] of lines) {
        ctx.globalAlpha = alpha
        ctx.strokeStyle = color
        ctx.beginPath()
        ctx.moveTo(...project(a, b, c))
        ctx.lineTo(...project(d, e, f))
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      ctx.fillStyle = GOLD
      routes.forEach(([x, y, z], i) => {
        const p = (time * 0.35 + i * 0.37) % 1
        const t = i % 2 ? 1 - p : p // alternate direction: in and out of the router
        ctx.beginPath()
        ctx.arc(...project(x * t, 0.25 + (y - 0.25) * t, z * t), 4, 0, 6.29)
        ctx.fill()
      })
    }
    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      time += dt
      if (!drag) yaw += dt * 0.2
      last = now
      draw()
      frame = visible ? requestAnimationFrame(loop) : 0
    }
    const start = () => {
      if (still || frame || !visible) return
      last = performance.now()
      frame = requestAnimationFrame(loop)
    }

    const down = (e) => { drag = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId) }
    const move = (e) => {
      if (!drag) return
      yaw += (e.clientX - drag[0]) * 0.01
      pitch = Math.max(0.1, Math.min(1.3, pitch + (e.clientY - drag[1]) * 0.006))
      drag = [e.clientX, e.clientY]
      draw()
    }
    const up = () => { drag = null }

    const sizer = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    })
    // No drawing while the model is scrolled out of view
    const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start() })
    sizer.observe(canvas)
    watcher.observe(canvas)
    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up)
    canvas.addEventListener('pointercancel', up)
    start()
    return () => {
      cancelAnimationFrame(frame)
      sizer.disconnect()
      watcher.disconnect()
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <figure className="model">
      <canvas ref={ref} role="img" aria-label="Rotating 3D network: servers, a router and five devices exchanging packets" />
      <figcaption>Servers, router and devices. Drag to rotate</figcaption>
    </figure>
  )
}
