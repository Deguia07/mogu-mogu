import { useEffect, useRef } from 'react'

const rand = (min, max) => min + Math.random() * (max - min)

// One bubble drawn once, then stamped at every size. Much cheaper than redrawing gradients.
function makeSprite(color) {
  const size = 160
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')
  const r = size / 2 - 2
  const body = g.createRadialGradient(size / 2, size / 2, r * 0.3, size / 2, size / 2, r)
  body.addColorStop(0, `${color}22`)
  body.addColorStop(0.75, `${color}66`)
  body.addColorStop(0.95, '#ffffffcc')
  body.addColorStop(1, '#ffffff00')
  g.fillStyle = body
  g.beginPath()
  g.arc(size / 2, size / 2, r, 0, Math.PI * 2)
  g.fill()
  g.strokeStyle = '#ffffffdd'
  g.lineCap = 'round'
  g.lineWidth = 7
  g.beginPath()
  g.arc(size / 2, size / 2, r * 0.72, Math.PI * 1.08, Math.PI * 1.38)
  g.stroke()
  g.lineWidth = 4
  g.beginPath()
  g.arc(size / 2, size / 2, r * 0.76, Math.PI * 0.2, Math.PI * 0.34)
  g.stroke()
  return c
}

// Full-screen bubbles: a big rush when the flavor changes, a few quiet ones in the hero.
export default function Bubbles({ flavor }) {
  const canvasRef = useRef(null)
  const engine = useRef(null)
  const lastId = useRef(flavor.id)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let bubbles = []
    let frame = 0
    let before = 0
    let width = 0
    let height = 0

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2)
      width = innerWidth
      height = innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const draw = (now) => {
      const dt = Math.min((now - before) / 1000, 0.05)
      before = now
      ctx.clearRect(0, 0, width, height)
      bubbles = bubbles.filter((b) => b.y > b.end)
      for (const b of bubbles) {
        b.age += dt
        if (b.age < 0) continue
        b.y -= b.speed * dt
        const x = b.x + Math.sin(b.age * b.sway + b.phase) * b.drift
        // Swell a little and fade out just before popping.
        const left = Math.min(1, (b.y - b.end) / 90)
        const r = b.r * (1 + (1 - left) * 0.25)
        ctx.globalAlpha = Math.max(0, left) * b.alpha
        ctx.drawImage(b.sprite, x - r, b.y - r, r * 2, r * 2)
      }
      ctx.globalAlpha = 1
      frame = bubbles.length ? requestAnimationFrame(draw) : 0
    }

    const add = (list) => {
      bubbles.push(...list)
      if (!frame) {
        before = performance.now()
        frame = requestAnimationFrame(draw)
      }
    }

    engine.current = {
      sprite: makeSprite(flavor.liquid),
      setColor(color) { this.sprite = makeSprite(color) },
      burst() {
        const amount = width < 700 ? 60 : 120
        add(Array.from({ length: amount }, () => {
          const r = Math.random() < 0.14 ? rand(45, 85) : rand(6, 32)
          return {
            r, sprite: this.sprite, x: rand(0, width), y: height + r, end: rand(-80, height * 0.35),
            speed: rand(420, 900), sway: rand(2, 5), drift: rand(6, 26), phase: rand(0, 6), age: -rand(0, 0.55), alpha: 1,
          }
        }))
      },
    }

    const quiet = setInterval(() => {
      if (document.hidden || width < 700 || scrollY > height * 0.4) return
      add([{
        r: rand(4, 12), sprite: engine.current.sprite, x: rand(width * 0.56, width * 0.94), y: height + 10, end: rand(90, height * 0.5),
        speed: rand(50, 110), sway: rand(1, 2), drift: rand(6, 14), phase: rand(0, 6), age: 0, alpha: 0.85,
      }])
    }, 650)

    resize()
    addEventListener('resize', resize)
    return () => {
      clearInterval(quiet)
      cancelAnimationFrame(frame)
      removeEventListener('resize', resize)
      engine.current = null
    }
    // The engine lives for the whole visit; color changes go through setColor below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (lastId.current === flavor.id) return
    lastId.current = flavor.id
    engine.current?.setColor(flavor.liquid)
    engine.current?.burst()
  }, [flavor])

  return <canvas ref={canvasRef} className="bubbles" aria-hidden="true" />
}
