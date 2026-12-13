// The site uses #/ routes, so plain "#section" links would change the page. Scroll with this instead.
export function scrollToId(id) {
  return (e) => {
    e?.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
}
