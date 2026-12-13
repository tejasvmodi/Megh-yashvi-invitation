import { venues } from '../data'

function MapCard({ v }) {
  return (
    <a className="mapcard" target="_blank" rel="noopener noreferrer" href={v.mapUrl} aria-label={`Open ${v.name} in Google Maps`}>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect width="320" height="150" fill="#e8e0c4" />
        <g stroke="#fffaf0" strokeWidth="9" fill="none" strokeLinecap="round"><path d="M-10 110C80 95 120 40 330 50" /><path d="M90 160 150 -10" /><path d="M200 160 230 20" /></g>
        <g stroke="#d6c999" strokeWidth="2" fill="none"><path d="M-10 70H330M-10 135H330M40-10V160M270-10V160" /></g>
        <rect x="215" y="82" width="60" height="40" rx="6" fill="#bfd3a0" />
        <path d="M150 28c-12 0-21 9-21 21 0 16 21 38 21 38s21-22 21-38c0-12-9-21-21-21Z" fill="#c25168" /><circle cx="150" cy="49" r="7" fill="#fff" />
      </svg>
      <span className="maplabel"><b>{v.name}</b><span className="addr">{v.address}</span><small>Tap to open in Google Maps ➤</small></span>
    </a>
  )
}

export default function Venue() {
  return (
    <section className="panel venue" id="venue" aria-label="Venues">
      <div className="eyebrow">The venues</div>
      <h2>Where to find us</h2>
      <p className="sub">Tap a place to open it in Google Maps.</p>
      {Object.values(venues).map(v => <MapCard key={v.name} v={v} />)}
    </section>
  )
}
