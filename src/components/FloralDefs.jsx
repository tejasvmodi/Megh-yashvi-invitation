// Shared drawing shapes (flowers, leaves, garland) reused across sections via <use href="#...">.
export function FloralDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <radialGradient id="pk" cx="50%" cy="60%" r="60%"><stop offset="0" stopColor="#e8849a" /><stop offset=".7" stopColor="#cf5f78" /><stop offset="1" stopColor="#b94a66" /></radialGradient>
        <radialGradient id="pk2" cx="50%" cy="60%" r="60%"><stop offset="0" stopColor="#f6c7d0" /><stop offset="1" stopColor="#e08fa2" /></radialGradient>
        <linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8aa062" /><stop offset="1" stopColor="#55703d" /></linearGradient>
        <symbol id="bloom" viewBox="-50 -50 100 100">
          <g fill="url(#pk)" stroke="#a63f5b" strokeWidth=".6" strokeOpacity=".5">
            {[0, 72, 144, 216, 288].map(r => <ellipse key={r} rx="19" ry="30" cy="-18" transform={`rotate(${r})`} />)}
          </g>
          <g fill="url(#pk2)" opacity=".9">
            {[36, 108, 180, 252, 324].map(r => <ellipse key={r} rx="12" ry="19" cy="-10" transform={`rotate(${r})`} />)}
          </g>
          <circle r="6" fill="#e8c35a" /><circle r="3" fill="#b8922f" />
        </symbol>
        <symbol id="leaf" viewBox="0 0 40 90">
          <path d="M20 2C38 28 38 62 20 88 2 62 2 28 20 2Z" fill="url(#lf)" />
          <path d="M20 8V84" stroke="#3f5a2c" strokeWidth="1" opacity=".5" />
        </symbol>
        <symbol id="garland" viewBox="0 0 460 170">
          <g>
            <use href="#leaf" x="20" y="-6" width="34" height="86" transform="rotate(-30 37 40)" />
            <use href="#leaf" x="108" y="-18" width="30" height="80" transform="rotate(14 120 20)" />
            <use href="#leaf" x="330" y="-14" width="34" height="86" transform="rotate(-8 347 30)" />
            <use href="#leaf" x="400" y="0" width="34" height="86" transform="rotate(32 417 40)" />
            <use href="#bloom" x="-18" y="-24" width="120" height="120" />
            <use href="#bloom" x="96" y="-34" width="74" height="74" transform="rotate(30 133 3)" />
            <use href="#bloom" x="300" y="-30" width="86" height="86" transform="rotate(-20 343 13)" />
            <use href="#bloom" x="372" y="-26" width="120" height="120" />
            <use href="#bloom" x="205" y="-52" width="52" height="52" transform="rotate(12 231 -26)" />
          </g>
        </symbol>
      </defs>
    </svg>
  )
}

// Decorative corner art. `kind` is 'garland' or 'bloom'; `style` positions it inside its section.
export function Art({ kind = 'garland', style }) {
  if (kind === 'bloom') {
    return (
      <svg className="bloom-art" style={style} viewBox="-50 -50 100 100" aria-hidden="true">
        <use href="#bloom" x="-50" y="-50" width="100" height="100" />
      </svg>
    )
  }
  return (
    <svg className="bloom-art" style={style} viewBox="0 0 460 170" aria-hidden="true">
      <use href="#garland" />
    </svg>
  )
}
