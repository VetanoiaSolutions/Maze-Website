/**
 * Hides the inline #preloader (index.html) once the page is ready:
 * fonts + the first hero image loaded, with a short minimum so the logo
 * is actually seen, and a hard cap so a slow network never blocks the site.
 */
const MIN_MS = 900
const MAX_MS = 3500

function loadImage(src: string) {
  return new Promise<void>((resolve) => {
    const img = new Image()
    img.onload = img.onerror = () => resolve()
    img.src = src
  })
}

export function hidePreloaderWhenReady() {
  const el = document.getElementById('preloader')
  if (!el) {
    document.documentElement.classList.remove('is-loading')
    return
  }
  const start = performance.now()

  const ready = Promise.all([
    document.fonts?.ready.catch(() => undefined),
    loadImage('/products/hero-ca-122.webp'),
  ])
  const cap = new Promise((r) => setTimeout(r, MAX_MS))

  Promise.race([ready, cap]).then(() => {
    const wait = Math.max(0, MIN_MS - (performance.now() - start))
    setTimeout(() => {
      el.classList.add('is-done')
      document.documentElement.classList.remove('is-loading')
      el.addEventListener('transitionend', () => el.remove(), { once: true })
      setTimeout(() => el.remove(), 1000) // fallback if transitionend never fires
    }, wait)
  })
}
