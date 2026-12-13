import { useEffect, useState } from 'react'
import { Art } from './FloralDefs'
import Petals from './Petals'
import { scrollToId } from '../lib/scroll'
import { couple, place, dateLine, events, calendarLink } from '../data'

export default function Cover() {
  const [open, setOpen] = useState(false)
  const [calOpen, setCalOpen] = useState(false)

  // The scroll opens by itself shortly after load; tapping it opens it sooner.
  useEffect(() => { const t = setTimeout(() => setOpen(true), 1200); return () => clearTimeout(t) }, [])

  const openNow = () => setOpen(true)
  const onKey = (e) => { if (!open && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openNow() } }

  return (
    <section className="panel cover" id="cover" aria-label="Invitation">
      <Art style={{ top: -8, left: -6, width: '112%', maxWidth: 520 }} />
      <Art style={{ bottom: -30, right: -24, width: '78%', transform: 'rotate(180deg)' }} />
      <Art kind="bloom" style={{ bottom: 12, left: -20, width: '52%' }} />
      <Petals active={open} />

      <div
        className={'scroll' + (open ? ' open' : '')}
        style={{ marginTop: 48 }}
        onClick={openNow}
        onKeyDown={onKey}
        {...(!open ? { role: 'button', tabIndex: 0 } : {})}
        aria-expanded={open}
        aria-label="Invitation scroll"
      >
        <div className="rod" />
        <div className="sheet">
          <svg className="mono" viewBox="0 0 100 100" role="img" aria-label="Y and M monogram">
            <text x="50" y="62" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="46" fontWeight="500" fill="#3d4a22">Y·M</text>
            <path d="M18 78h64" stroke="#a33b4d" strokeWidth="2" strokeLinecap="round" />
            <circle cx="50" cy="86" r="3" fill="#a33b4d" />
          </svg>
          <div className="fold">
            <div className="foldin" inert={open ? undefined : ''}>
              <div className="eyebrow">Wedding invitation</div>
              <div className="name" style={{ marginTop: 14 }}>{couple.first}</div>
              <span className="and">AND</span>
              <div className="name">{couple.second}</div>
              <button className="datebtn pulse" type="button" aria-expanded={calOpen} aria-controls="calpop"
                onClick={(e) => { e.stopPropagation(); setCalOpen(v => !v) }}>
                <span aria-hidden="true">🗓</span> {dateLine}
              </button>
              <div className="tapnote">Tap the date to save it to your calendar</div>
              <div className="calpop" id="calpop" hidden={!calOpen}>
                {events.map(ev => (
                  <a key={ev.id} href={calendarLink(ev)} target="_blank" rel="noopener noreferrer"><b>{ev.title}</b><span>{ev.short}</span></a>
                ))}
                <a className="seeall" href="#/" onClick={scrollToId('events')}>See all celebrations ↓</a>
              </div>
              <div className="place">{place}</div>
            </div>
          </div>
        </div>
        <div className="rod" />
      </div>
      <div className="tapopen gone" aria-hidden="true" />
    </section>
  )
}
