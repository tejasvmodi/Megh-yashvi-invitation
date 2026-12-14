import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Art } from '../components/FloralDefs'
import { MAX_NAME, MAX_WISH, downloadCsv, firebaseReady, missingEnv, sendWish, subscribeWishes, timeAgo } from '../lib/api'
import { couple } from '../data'

export default function Wishes() {
  const [wishes, setWishes] = useState(null)      // null = loading
  const [loadFailed, setLoadFailed] = useState(false)
  const [name, setName] = useState('')
  const [wish, setWish] = useState('')
  const [website, setWebsite] = useState('')       // hidden spam trap
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState({ type: '', text: '' })

  const [, tick] = useState(0)

  useEffect(() => {
    window.scrollTo(0, 0)
    // Live list: new wishes from any guest appear by themselves, newest first.
    const stop = subscribeWishes(d => { setWishes(d); setLoadFailed(false) }, () => setLoadFailed(true))
    const t = setInterval(() => tick(n => n + 1), 30000)    // refresh "x min ago"
    return () => { stop(); clearInterval(t) }
  }, [])

  async function submit(e) {
    e.preventDefault()
    if (!name.trim() || !wish.trim()) { setMsg({ type: 'err', text: 'Please add your name and your wish.' }); return }
    setBusy(true); setMsg({ type: '', text: '' })
    try {
      await sendWish({ name, wish, website })
      setName(''); setWish('')
      setMsg({ type: 'ok', text: 'Thank you! Your wish has been added.' })
    } catch (err) {
      setMsg({ type: 'err', text: err.message })
    } finally { setBusy(false) }
  }

  return (
    <div className="wrap">
      <section className="panel wishpage" aria-label="Send your wishes">
        <Art style={{ top: -6, left: -10, width: '105%' }} />
        <div style={{ height: 76 }} />
        <div className="eyebrow">For {couple.first} &amp; {couple.second}</div>
        <h2>Send your wishes</h2>
        <p className="sub">Write a few words for the happy couple.</p>

        <form onSubmit={submit} noValidate>
          <label className="srlabel" htmlFor="wname">Your name</label>
          <input id="wname" className="field" placeholder="Your name" maxLength={MAX_NAME} autoComplete="name"
            value={name} onChange={e => setName(e.target.value)} />
          <label className="srlabel" htmlFor="wtext">Your wishes</label>
          <textarea id="wtext" className="field" placeholder="Write your wishes for the couple" maxLength={MAX_WISH}
            value={wish} onChange={e => setWish(e.target.value)} />
          <div className="counter">{wish.length} / {MAX_WISH}</div>
          <input className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website"
            value={website} onChange={e => setWebsite(e.target.value)} />
          <div className={'err ' + msg.type} role="alert">{msg.text}</div>
          <button className="btn" type="submit" disabled={busy}>
            <span aria-hidden="true">➤</span> {busy ? 'Sending…' : 'Send wishes'}
          </button>
        </form>
      </section>

      <section className="panel wishfeed" aria-label="Wishes received">
        <div className="eyebrow">Wishes received{wishes ? ` (${wishes.length})` : ''}</div>
        <h2 style={{ fontSize: 26 }}>Latest first</h2>

        {!firebaseReady && <p className="sub" style={{ maxWidth: 'none' }}>
          Wishes are not set up yet. Missing settings: {missingEnv.join(', ')}.<br />
          Put them in a file named <b>.env</b> next to package.json, then stop and restart <b>npm run dev</b>.
        </p>}
        {firebaseReady && loadFailed && !wishes && <p className="sub">Could not load wishes right now. Please try again in a moment.</p>}
        {firebaseReady && !loadFailed && !wishes && <p className="sub">Loading wishes…</p>}
        {wishes && wishes.length === 0 && <p className="sub">Be the first to send a wish.</p>}

        <div className="wishlist">
          {wishes && wishes.map((w, i) => (
            <article className="wcard" key={w.timestamp + i}>
              <q>{w.wish}</q>
              <cite>
                <b>{w.name}</b>
                <time dateTime={w.timestamp} title={new Date(w.timestamp).toLocaleString()}>{timeAgo(w.timestamp)}</time>
              </cite>
            </article>
          ))}
        </div>

        <div className="row">
          <Link className="btn" to="/">Back to the invitation</Link>
        /*  {wishes && wishes.length > 0 && (
            <button className="btn" type="button" onClick={() => downloadCsv(wishes)}>Download CSV</button>
          )} */
        </div>
      </section>
    </div>
  )
}
