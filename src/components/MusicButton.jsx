export default function MusicButton({ playing, onToggle }) {
  return (
    <button
      className={'music' + (playing ? ' on' : '')}
      type="button"
      aria-pressed={playing}
      aria-label={playing ? 'Pause music' : 'Play music'}
      onClick={onToggle}
    >
      <span className="bars" aria-hidden="true"><i /><i /><i /></span>
      <span>{playing ? 'Pause music' : 'Play music'}</span>
    </button>
  )
}
