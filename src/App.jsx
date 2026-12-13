import { HashRouter, Route, Routes } from 'react-router-dom'
import { FloralDefs } from './components/FloralDefs'
import MusicButton from './components/MusicButton'
import Home from './pages/Home'
import Wishes from './pages/Wishes'
import { useMusic } from './lib/useMusic'

export default function App() {
  const { playing, toggle } = useMusic()   // lives here so the music keeps playing between pages
  return (
    <HashRouter>
      <FloralDefs />
      <MusicButton playing={playing} onToggle={toggle} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wishes" element={<Wishes />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </HashRouter>
  )
}
