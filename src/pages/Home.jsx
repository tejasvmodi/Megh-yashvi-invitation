import Cover from '../components/Cover'
import Events from '../components/Events'
import Shoot from '../components/Shoot'
import Blessings from '../components/Blessings'
import Venue from '../components/Venue'
import Closing from '../components/Closing'

export default function Home() {
  return (
    <main className="wrap">
      <Cover />
      <Events />
      <Shoot />
      <Blessings />
      <Venue />
      <Closing />
    </main>
  )
}
