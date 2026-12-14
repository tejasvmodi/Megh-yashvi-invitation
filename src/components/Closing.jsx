import { Art } from './FloralDefs'
import { scrollToId } from '../lib/scroll'
import { couple, place, dateLineLong } from '../data'

export default function Closing() {
  return (
    <section className="panel closing" id="close" aria-label="Together with families">
      <Art style={{ top: -4, right: -30, width: '90%', transform: 'scaleX(-1)' }} />
      <div style={{ height: 60 }} />
      <p className="host">Together with our families, we invite you to celebrate the wedding of</p>
      <div className="big">{couple.first}</div>
      <div className="and" style={{ margin: '10px 0' }}>AND</div>
      <div className="big">{couple.second}</div>
      <div className="rule" />
      <h4>The celebration of love</h4>
      <p className="sub" style={{ maxWidth: 'none' }}>{dateLineLong}, {place}</p>
      <a className="btn" href="#/" onClick={scrollToId('cover')}>Back to the invitation</a>
      <p className="sub" style={{ marginTop: 22, fontSize: 13 }}>Made with love for {couple.first} &amp; {couple.second}</p>
    </section>
  )
}
