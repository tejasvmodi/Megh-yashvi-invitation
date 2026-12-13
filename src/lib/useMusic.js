import { useCallback, useEffect, useRef, useState } from 'react'
import musicUrl from '../assets/music.mp3'
import { createSynth } from './synth'

// Plays src/assets/music.mp3 in a loop. It tries to start on load; browsers often block that,
// so it also starts on the visitor's first touch, scroll or key press.
export function useMusic() {
  const [playing, setPlaying] = useState(false)
  const audio = useRef(null)
  const synth = useRef(null)
  const usingSynth = useRef(false)
  const userPaused = useRef(false)

  const begin = useCallback(async () => {
    if (!usingSynth.current) {
      try { await audio.current.play(); setPlaying(true); return true }
      catch (e) { if (e && e.name === 'NotAllowedError') return false; usingSynth.current = true }
    }
    synth.current = synth.current || createSynth()
    const ok = await synth.current.start()
    setPlaying(ok)
    return ok
  }, [])

  const halt = useCallback(() => {
    if (usingSynth.current) synth.current?.stop()
    else audio.current?.pause()
    setPlaying(false)
  }, [])

  useEffect(() => {
    const a = new Audio(musicUrl)
    a.loop = true; a.preload = 'auto'
    a.addEventListener('error', () => { usingSynth.current = true })
    audio.current = a

    const events = ['pointerdown', 'touchstart', 'keydown', 'wheel']
    const disarm = () => events.forEach(e => window.removeEventListener(e, onGesture, true))
    function onGesture(e) {
      if (e.target.closest && e.target.closest('.music')) return
      disarm()
      if (!userPaused.current) begin()
    }
    const t = setTimeout(async () => {
      const ok = await begin()
      if (!ok) events.forEach(e => window.addEventListener(e, onGesture, true))
    }, 900)

    return () => { clearTimeout(t); disarm(); a.pause(); synth.current?.stop() }
  }, [begin])

  const toggle = useCallback(() => {
    if (playing) { userPaused.current = true; halt() }
    else { userPaused.current = false; begin() }
  }, [playing, begin, halt])

  return { playing, toggle }
}
