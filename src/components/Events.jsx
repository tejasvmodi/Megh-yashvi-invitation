import { Art } from './FloralDefs'
import Carousel from './Carousel'
import { events, calendarLink } from '../data'

export default function Events() {
  return (
    <section className="panel" id="events" aria-label="Celebrations">
      <Art style={{ top: -6, left: -10, width: '105%' }} />
      <div style={{ height: 70 }} />
      <div className="eyebrow">You are invited</div>
      <h2>The<br />celebrations</h2>
      <p className="sub">Swipe to see every function.</p>
      <Carousel label="Events">
        {events.map(ev => (
          <article className="ev" key={ev.id}>
            <div className="day">{ev.day}</div><div className="tiny">{ev.month}</div>
            <p>{ev.blurb}</p>
            <h3>{ev.title}</h3>
            <p><a href={ev.venue.mapUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>{ev.venue.name}</a><br /><small style={{ color: 'var(--ink-soft)' }}>{ev.venue.address}</small></p>
            <div className="when">{ev.when}</div>
            <a className="addcal" href={calendarLink(ev)} target="_blank" rel="noopener noreferrer">
              <span aria-hidden="true">🗓</span> Add to calendar
            </a>
          </article>
        ))}
      </Carousel>
    </section>
  )
}
