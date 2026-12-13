import { Children, useRef, useState } from 'react'

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n))

// Sideways scroller with snap, arrow buttons, arrow keys and dots (or a counter when there are many items).
export default function Carousel({ label, children }) {
  const rail = useRef(null)
  const [i, setI] = useState(0)
  const count = Children.count(children)

  const onScroll = () => {
    const el = rail.current, first = el.firstElementChild
    if (!first) return
    setI(clamp(Math.round(el.scrollLeft / (first.getBoundingClientRect().width + 14)), 0, count - 1))
  }
  const go = (n) => {
    const k = rail.current.children[clamp(n, 0, count - 1)]
    if (k) k.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1) }
  }

  return (
    <>
      <div className="rail" tabIndex={0} aria-label={label} ref={rail} onScroll={onScroll} onKeyDown={onKey}>
        {children}
      </div>
      <div className="nav">
        <button className="arrow" type="button" aria-label="Previous" onClick={() => go(i - 1)}>‹</button>
        {count > 12
          ? <span className="pcount">{i + 1} / {count}</span>
          : <div className="dots">{Array.from({ length: count }, (_, k) => <i key={k} className={k === i ? 'on' : ''} />)}</div>}
        <button className="arrow" type="button" aria-label="Next" onClick={() => go(i + 1)}>›</button>
      </div>
    </>
  )
}
