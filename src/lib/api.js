// Wishes are stored in Firebase Firestore (collection "wishes": name, wish, timestamp).
import { initializeApp } from 'firebase/app'
import { addDoc, collection, getFirestore, limit, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore'

const cfg = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const firebaseReady = Boolean(cfg.apiKey && cfg.projectId && cfg.appId)
// Names of the settings the site could not read (shown on the wishes page to help with setup).
export const missingEnv = Object.entries({
  VITE_FIREBASE_API_KEY: cfg.apiKey, VITE_FIREBASE_AUTH_DOMAIN: cfg.authDomain, VITE_FIREBASE_PROJECT_ID: cfg.projectId,
  VITE_FIREBASE_STORAGE_BUCKET: cfg.storageBucket, VITE_FIREBASE_MESSAGING_SENDER_ID: cfg.messagingSenderId, VITE_FIREBASE_APP_ID: cfg.appId,
}).filter(([, v]) => !v).map(([k]) => k)
const db = firebaseReady ? getFirestore(initializeApp(cfg)) : null

export const MAX_NAME = 60
export const MAX_WISH = 500

// Calls `onData` with every wish, newest first, and again whenever a new wish arrives.
export function subscribeWishes(onData, onError) {
  if (!db) { onError(new Error('not-configured')); return () => {} }
  const q = query(collection(db, 'wishes'), orderBy('timestamp', 'desc'), limit(1000))
  return onSnapshot(q, (snap) => {
    onData(snap.docs.map(d => {
      const x = d.data({ serverTimestamps: 'estimate' })
      return { id: d.id, name: x.name, wish: x.wish, timestamp: x.timestamp.toDate().toISOString() }
    }))
  }, onError)
}

const clean = (s) => String(s).replace(/\s+/g, ' ').trim()

export async function sendWish({ name, wish, website }) {
  if (website) return                                   // hidden field: bots fill it, people don't
  const n = clean(name), w = clean(wish)
  if (!n || !w) throw new Error('Please add your name and your wish.')
  if (n.length > MAX_NAME || w.length > MAX_WISH) throw new Error(`Name up to ${MAX_NAME} and wish up to ${MAX_WISH} characters.`)
  if (!db) throw new Error('Wishes are not set up yet.')
  try {
    const last = Number(localStorage.getItem('wish-last') || 0)
    if (Date.now() - last < 10000) throw new Error('Please wait a few seconds before sending another wish.')
  } catch (e) { if (e.message.startsWith('Please wait')) throw e }
  try {
    await addDoc(collection(db, 'wishes'), { name: n, wish: w, timestamp: serverTimestamp() })
    try { localStorage.setItem('wish-last', String(Date.now())) } catch (e) { /* storage may be blocked */ }
  } catch (e) {
    throw new Error('Could not send your wish. Please try again.')
  }
}

export function timeAgo(iso) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000)
  if (s < 60) return 'just now'
  if (s < 3600) return `${Math.floor(s / 60)} min ago`
  if (s < 86400) { const h = Math.floor(s / 3600); return `${h} hour${h > 1 ? 's' : ''} ago` }
  if (s < 86400 * 7) { const d = Math.floor(s / 86400); return `${d} day${d > 1 ? 's' : ''} ago` }
  return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
}

// Builds wishes.csv (timestamp,name,wish) in the browser and saves it.
export function downloadCsv(wishes) {
  const esc = (v) => {
    let s = String(v).replace(/[\r\n]+/g, ' ').trim()
    if (/^[=+\-@\t]/.test(s)) s = "'" + s                // stops spreadsheet formula tricks
    return '"' + s.replace(/"/g, '""') + '"'
  }
  const rows = ['timestamp,name,wish', ...wishes.map(w => [w.timestamp, esc(w.name), esc(w.wish)].join(','))]
  const url = URL.createObjectURL(new Blob([rows.join('\n') + '\n'], { type: 'text/csv;charset=utf-8' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: 'wishes.csv' })
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
