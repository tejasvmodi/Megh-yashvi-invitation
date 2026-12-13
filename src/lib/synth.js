// Fallback tune (a soft raag-style melody over a drone), used only if music.mp3 can't load.
export function createSynth() {
  let ac, master, timer, on = false, step = 0
  const base = 146.83
  const scale = [0, 2, 4, 6, 7, 9, 11, 12, 14, 16]
  const phrase = [4,5,6,5,4,3,2,3,4,0, 2,3,4,6,5,4,3,2, 4,6,7,8,7,6,5,4, 6,5,4,3,2,1,0,1,2,0]
  const dur = [.9,.7,.9,.7,.9,.9,.9,.9,1.4,1.2, .8,.8,.9,1,.8,.8,.9,1.6, .8,.8,1,.8,.8,.8,.8,1.4, .9,.8,.8,.8,.8,.8,.9,.8,1.6,1.4]

  function note(f, t, d) {
    const o = ac.createOscillator(), g = ac.createGain(), fl = ac.createBiquadFilter()
    const lfo = ac.createOscillator(), lg = ac.createGain()
    o.type = 'triangle'; o.frequency.value = f
    fl.type = 'lowpass'; fl.frequency.value = 2200
    lfo.frequency.value = 5.2; lg.gain.value = f * .006
    lfo.connect(lg); lg.connect(o.frequency)
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(.22, t + .06)
    g.gain.exponentialRampToValueAtTime(.001, t + d + .9)
    o.connect(fl); fl.connect(g); g.connect(master)
    o.start(t); lfo.start(t); o.stop(t + d + 1); lfo.stop(t + d + 1)
  }
  function next() {
    if (!on) return
    const i = step % phrase.length
    const f = base * 2 * Math.pow(2, scale[phrase[i] % scale.length] / 12)
    const d = dur[i] * 1.15
    note(f, ac.currentTime + .05, d); step++
    timer = setTimeout(next, d * 1000)
  }
  function init() {
    const C = window.AudioContext || window.webkitAudioContext
    if (!C) return false
    ac = new C(); master = ac.createGain(); master.gain.value = 0
    const dl = ac.createDelay(1), fb = ac.createGain(), wet = ac.createGain()
    dl.delayTime.value = .38; fb.gain.value = .38; wet.gain.value = .4
    master.connect(ac.destination); master.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(ac.destination)
    ;[[base / 2, .07], [base * .75, .05], [base, .035]].forEach(([fr, gn]) => {
      const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter()
      o.type = 'sawtooth'; o.frequency.value = fr; f.type = 'lowpass'; f.frequency.value = 500; g.gain.value = gn
      o.connect(f); f.connect(g); g.connect(master); o.start()
    })
    return true
  }
  return {
    async start() {
      if (!ac && !init()) return false
      await ac.resume()
      if (ac.state !== 'running') return false
      master.gain.cancelScheduledValues(ac.currentTime)
      master.gain.linearRampToValueAtTime(.8, ac.currentTime + 1.2)
      on = true; next(); return true
    },
    stop() {
      on = false; clearTimeout(timer)
      if (ac) { master.gain.cancelScheduledValues(ac.currentTime); master.gain.linearRampToValueAtTime(0, ac.currentTime + .6) }
    },
  }
}
