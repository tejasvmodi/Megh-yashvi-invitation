import { useEffect, useRef } from 'react'

const COLORS = ['#d9627b', '#e58a9d', '#c24761', '#f0aab8', '#e3768c']

// Falling petals drawn on a canvas that fills its parent section. Starts when `active` turns true.
export default function Petals({ active }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!active) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cv = ref.current, cx = cv.getContext('2d')
    let W = 0, H = 0, raf = 0, visible = true
    const size = () => { const r = cv.parentNode.getBoundingClientRect(); W = cv.width = r.width; H = cv.height = r.height }
    size()
    const make = (top) => ({
      x: Math.random() * W, y: top ? -20 - Math.random() * H * .6 : Math.random() * H,
      s: 6 + Math.random() * 9, r: Math.random() * 6, vr: (Math.random() - .5) * .05,
      vy: .5 + Math.random() * 1.1, ph: Math.random() * 6, c: COLORS[(Math.random() * COLORS.length) | 0],
    })
    const P = Array.from({ length: 34 }, () => make(true))

    function loop() {
      if (!visible) return
      cx.clearRect(0, 0, W, H)
      for (const p of P) {
        p.y += p.vy; p.ph += .02; p.x += Math.sin(p.ph) * .7; p.r += p.vr
        if (p.y > H + 20) Object.assign(p, make(true))
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.scale(1, .62 + .38 * Math.sin(p.ph * 1.3))
        cx.fillStyle = p.c; cx.globalAlpha = .85
        cx.beginPath(); cx.ellipse(0, 0, p.s * .55, p.s, 0, 0, 6.283); cx.fill(); cx.restore()
      }
      raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) { cancelAnimationFrame(raf); loop() }
    })
    io.observe(cv.parentNode)
    window.addEventListener('resize', size)
    loop()
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', size) }
  }, [active])

  return <canvas id="petals" ref={ref} aria-hidden="true" />
}
