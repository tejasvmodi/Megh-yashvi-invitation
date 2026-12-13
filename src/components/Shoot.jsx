import Carousel from './Carousel'

// Every image dropped into src/assets/photos shows up here, sorted by file name (photo1, photo2, ... photo10).
const found = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true, query: '?url', import: 'default',
})
const photos = Object.entries(found)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, url]) => url)

export default function Shoot() {
  return (
    <section className="panel" id="shoot" aria-label="Pre-wedding shoot">
      <div className="eyebrow">Before the big day</div>
      <h2>Pre-wedding shoot</h2>
      <p className="sub">Swipe through their favourite frames</p>
      <Carousel label="Photos">
        {photos.map((src, i) => (
          <div className="shot" key={src}>
            <img src={src} alt={`Pre-wedding photo ${i + 1}`} loading={i < 3 ? 'eager' : 'lazy'} decoding="async" />
          </div>
        ))}
      </Carousel>
    </section>
  )
}
