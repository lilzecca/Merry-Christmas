import { useEffect, useRef } from 'react'
import './ParticleTree.css'

const TAU = Math.PI * 2

function random(min, max) {
  return min + Math.random() * (max - min)
}

function makeScene(isMobile) {
  const treeCount = isMobile ? 1650 : 2900
  const spiralCount = Math.floor(treeCount * 0.76)
  const tree = []

  for (let i = 0; i < spiralCount; i++) {
    const u = Math.random()
    const h = Math.pow(u, 1.6)
    const branchWave = Math.max(0, Math.sin((h * 5.8 + 0.15) * TAU))
    const baseR = Math.pow(1 - h, 1.1) * 3.65 * (1 + 0.72 * branchWave)
    const angle = u * 9 * TAU + random(-0.22, 0.22)
    const radius = baseR * random(0.85, 1.08)
    const midBoost = Math.max(0.15, 1 - Math.abs(h - 0.55) * 1.5)
    const g = Math.min(255, 155 + 90 * midBoost + random(-15, 20))
    const b = Math.min(255, 65 + 45 * midBoost + random(-10, 18))
    const accent = Math.random() < 0.08
    tree.push({
      x: Math.cos(angle) * radius,
      y: 12 * h + 0.2,
      z: Math.sin(angle) * radius,
      color: accent ? '#ffe6a3' : `rgb(${random(30, 75) | 0},${g | 0},${b | 0})`,
      size: accent ? random(1.7, 2.5) : random(0.8, 1.65),
      alpha: random(0.72, 1),
    })
  }

  for (let i = spiralCount; i < treeCount; i++) {
    const h = Math.pow(Math.random(), 1.9)
    const baseR = Math.pow(1 - h, 1.1) * 4.8 * (1 + 0.72 * Math.max(0, Math.sin((h * 5.8 + 0.15) * TAU)))
    const radius = baseR * Math.sqrt(Math.random())
    const angle = random(0, TAU)
    tree.push({
      x: Math.cos(angle) * radius + random(-0.08, 0.08),
      y: 12 * h + 0.2 + random(-0.08, 0.08),
      z: Math.sin(angle) * radius + random(-0.08, 0.08),
      color: Math.random() < 0.12 ? '#ffe5a1' : `rgb(${random(35, 85) | 0},${random(145, 225) | 0},${random(65, 125) | 0})`,
      size: random(0.75, 1.55),
      alpha: random(0.58, 0.92),
    })
  }

  const ground = []
  const rings = [4.6, 6, 7.4, 8.8, 10.2]
  const groundCount = isMobile ? 180 : 320
  for (let i = 0; i < groundCount; i++) {
    const ring = rings[Math.floor(Math.random() * rings.length)]
    const radius = random(ring - 0.42, ring + 0.42)
    const angle = random(0, TAU)
    const shade = random(205, 255) | 0
    ground.push({ x: Math.cos(angle) * radius, y: -0.22, z: Math.sin(angle) * radius, color: `rgb(${shade},${shade},255)`, size: random(0.65, 1.35), alpha: random(0.35, 0.8) })
  }

  const stars = Array.from({ length: isMobile ? 70 : 125 }, () => ({
    x: random(-12, 12), y: random(2, 16), z: random(-12, 12),
    color: '#dceeff', size: random(0.45, 1.25), alpha: random(0.25, 0.78), phase: random(0, TAU),
  }))

  const heart = []
  while (heart.length < (isMobile ? 90 : 150)) {
    const x = random(-1.3, 1.3)
    const y = random(-1.4, 1.4)
    if (Math.pow(x * x + y * y - 1, 3) - x * x * Math.pow(y, 3) <= 0) {
      heart.push({
        x: x * 0.72,
        y: 12.05 + (y + 1) * 0.45,
        z: random(-0.12, 0.12),
        color: Math.random() > 0.35 ? '#ffb0c7' : '#fff0c7',
        size: random(1, 2.1),
        alpha: random(0.72, 1),
      })
    }
  }

  return { tree, ground, stars, heart }
}

function project(point, angle, scale, cx, groundY, pitch) {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const rx = point.x * cos - point.z * sin
  const rz = point.x * sin + point.z * cos
  const py = point.y * Math.cos(pitch) - rz * Math.sin(pitch)
  const depth = point.y * Math.sin(pitch) + rz * Math.cos(pitch)
  const perspective = 15 / (15 + depth * 0.075 + 8)
  return {
    x: cx + rx * scale * perspective,
    y: groundY - py * scale * perspective,
    depth,
    perspective,
  }
}

export default function ParticleTree({ lightsOn = true }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true, desynchronized: true })
    if (!canvas || !context) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobileQuery = window.matchMedia('(max-width: 600px)')
    let isMobile = mobileQuery.matches
    let scene = makeScene(isMobile)
    let width = 0
    let height = 0
    let dpr = 1
    let frame = 0
    let lastFrame = 0
    let angle = 0
    let running = true

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      const nextMobile = mobileQuery.matches
      if (nextMobile !== isMobile) {
        isMobile = nextMobile
        scene = makeScene(isMobile)
      }
    }

    const draw = (time) => {
      if (!running) return
      frame = window.requestAnimationFrame(draw)
      const targetInterval = isMobile ? 1000 / 28 : 1000 / 36
      if (time - lastFrame < targetInterval) return
      const delta = Math.min(40, time - (lastFrame || time))
      lastFrame = time
      if (!reduceMotion) angle += delta * 0.00062

      context.clearRect(0, 0, width, height)
      const scale = Math.min(width / 14.2, height / 13.8) * 1.02
      const cx = width * 0.5
      const groundY = height * 0.91
      const pitch = -0.18

      // Soft ground halo and two fine orbit rings.
      const halo = context.createRadialGradient(cx, groundY, 1, cx, groundY, scale * 10)
      halo.addColorStop(0, lightsOn ? 'rgba(179,220,255,.18)' : 'rgba(179,220,255,.09)')
      halo.addColorStop(1, 'rgba(179,220,255,0)')
      context.fillStyle = halo
      context.fillRect(0, groundY - scale * 2.2, width, scale * 4.5)

      context.save()
      context.translate(cx, groundY)
      context.scale(1, 0.2)
      context.strokeStyle = lightsOn ? 'rgba(196,225,255,.34)' : 'rgba(196,225,255,.17)'
      context.lineWidth = 1
      for (const radius of [scale * 5.2, scale * 7.1, scale * 9]) {
        context.beginPath()
        context.ellipse(0, 0, radius, radius, 0, 0, TAU)
        context.stroke()
      }
      context.restore()

      const all = []
      for (const p of scene.ground) all.push({ p, type: 'ground' })
      for (const p of scene.stars) all.push({ p, type: 'star' })
      for (const p of scene.tree) all.push({ p, type: 'tree' })
      for (const p of scene.heart) all.push({ p, type: 'heart' })
      all.sort((a, b) => project(a.p, angle, scale, cx, groundY, pitch).depth - project(b.p, angle, scale, cx, groundY, pitch).depth)

      for (const item of all) {
        const p = item.p
        const pos = project(p, angle, scale, cx, groundY, pitch)
        if (pos.x < -4 || pos.x > width + 4 || pos.y < -4 || pos.y > height + 4) continue
        let alpha = p.alpha
        if (item.type === 'star') alpha *= 0.72 + Math.sin(time * 0.0015 + p.phase) * 0.22
        if (!lightsOn && item.type === 'tree') alpha *= 0.58
        if (!lightsOn && item.type === 'heart') alpha *= 0.72
        context.globalAlpha = alpha
        context.fillStyle = p.color
        const size = Math.max(0.55, p.size * pos.perspective * (item.type === 'heart' ? 1.12 : 1))
        context.beginPath()
        context.arc(pos.x, pos.y, size, 0, TAU)
        context.fill()
      }
      context.globalAlpha = 1

      // A small glowing heart topper, drawn separately for a crisp silhouette.
      const top = project({ x: 0, y: 13.15, z: 0 }, angle, scale, cx, groundY, pitch)
      context.save()
      context.translate(top.x, top.y)
      context.scale(Math.max(0.7, scale / 35), Math.max(0.7, scale / 35))
      context.fillStyle = lightsOn ? '#ffb5cb' : '#c78d9f'
      context.globalAlpha = lightsOn ? 0.95 : 0.62
      context.font = 'bold 25px system-ui, sans-serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillText('♥', 0, 0)
      context.restore()
      context.globalAlpha = 1
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    const onVisibility = () => { if (document.hidden) { running = false; cancelAnimationFrame(frame) } else if (!running) { running = true; lastFrame = 0; frame = requestAnimationFrame(draw) } }
    document.addEventListener('visibilitychange', onVisibility)
    frame = requestAnimationFrame(draw)

    return () => {
      running = false
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [lightsOn])

  return (
    <div className="particle-tree" role="img" aria-label="缓慢旋转的绿色三维发光粒子圣诞树">
      <canvas ref={canvasRef} className="particle-tree-canvas" />
      <div className="particle-tree-caption" aria-hidden="true">A little universe, made of light</div>
    </div>
  )
}
