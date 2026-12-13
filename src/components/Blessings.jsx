import { Link } from 'react-router-dom'
import { Art } from './FloralDefs'
import { couple, blessings } from '../data'

export default function Blessings() {
  return (
    <section className="panel" id="wishes" aria-label="With love">
      <Art style={{ top: -6, left: -10, width: '105%' }} />
      <div style={{ height: 76 }} />
      <div className="eyebrow">From {couple.first} &amp; {couple.second}</div>
      <h2>With love<br />&amp; blessings</h2>
      <p className="sub">Your presence and your blessings are the greatest gift we could ask for.</p>
      <div className="wishlist">
        {blessings.map((b, i) => (
          <div key={i}>
            {i > 0 && <div className="rule" style={{ margin: '0 auto 14px' }} />}
            <div className="wish"><q>{b.text}</q><cite>{b.by}</cite></div>
          </div>
        ))}
      </div>
      <Link className="btn" to="/wishes" style={{ marginTop: 24 }}><span aria-hidden="true">➤</span> Send your wishes</Link>
    </section>
  )
}
