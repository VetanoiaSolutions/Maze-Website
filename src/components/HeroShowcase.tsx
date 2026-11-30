import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang, type L10n } from '../i18n'
import { IconArrow } from './Icons'

type Slide = {
  img: string // base path without extension (webp + png fallback)
  slug: string
  sku: string
  name: L10n
  spec: L10n
  big: string // packaging-style headline number
}

const SLIDES: Slide[] = [
  {
    img: '/products/hero-ca-122',
    slug: 'ca-122-150w-super-fast-charger',
    sku: 'CA-122',
    name: { en: 'High Power Charger', ar: 'شاحن هاي باور' },
    spec: { en: 'QC + PD · PPS · Super fast 5.0', ar: 'QC + PD · PPS · سوبر فاست 5.0' },
    big: '150W',
  },
  {
    img: '/products/hero-d30c',
    slug: 'd30c-6a-silicone-gel-cable',
    sku: 'D30C',
    name: { en: 'Silicone Gel Cable', ar: 'كابل سيليكون جل' },
    spec: { en: '100% silicone gel · 1m · Hi-speed data', ar: 'سيليكون جل ١٠٠٪ · ١ متر · نقل بيانات سريع' },
    big: '6A',
  },
  {
    img: '/products/hero-d30c-colors',
    slug: 'd30c-6a-silicone-gel-cable',
    sku: 'D30C',
    name: { en: 'Gel Cable, 4 Colors', ar: 'كابل جل بـ ٤ ألوان' },
    spec: { en: 'Black · White · Blue · Green', ar: 'أسود · أبيض · أزرق · أخضر' },
    big: '4×',
  },
]

const DURATION = 5000

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

/**
 * Hero product stage: the active box stands centered; the other two wait
 * behind it, scaled down and tilted. Every DURATION ms the stack rotates
 * and the product name + spec swap with a staggered rise.
 */
export default function HeroShowcase() {
  const { l, to, dir } = useLang()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = usePrefersReducedMotion()
  const n = SLIDES.length
  const s = dir === 'rtl' ? -1 : 1

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n])

  useEffect(() => {
    if (paused || reduced) return
    const id = window.setTimeout(() => go(active + 1), DURATION)
    return () => window.clearTimeout(id)
  }, [active, paused, reduced, go])

  const slide = SLIDES[active]

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Maze products"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* stage */}
      <div className="relative mx-auto h-[380px] sm:h-[480px] lg:h-[540px]">
        {/* soft glow behind the active box */}
        <div aria-hidden className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/25 blur-3xl" />

        {/* giant spec number, packaging-style */}
        <p
          key={`big-${active}`}
          aria-hidden
          className="hero-big ltr-nums pointer-events-none absolute inset-x-0 top-[8%] select-none text-center font-display text-[clamp(7rem,22vw,15rem)] font-extrabold leading-none text-ink-900/[0.06]"
        >
          {slide.big}
        </p>

        {SLIDES.map((sl, i) => {
          const rel = (i - active + n) % n // 0 = front, 1 = next, 2 = previous
          const pose =
            rel === 0
              ? { transform: 'translateX(-50%) translateY(0) scale(1) rotate(0deg)', opacity: 1, zIndex: 30, filter: 'none' }
              : rel === 1
                ? { transform: `translateX(calc(-50% + ${s * 62}%)) translateY(6%) scale(0.7) rotate(${s * 7}deg)`, opacity: 0.55, zIndex: 20, filter: 'saturate(0.6)' }
                : { transform: `translateX(calc(-50% - ${s * 62}%)) translateY(6%) scale(0.7) rotate(${-s * 7}deg)`, opacity: 0.55, zIndex: 10, filter: 'saturate(0.6)' }
          return (
            <button
              key={sl.img}
              type="button"
              onClick={() => go(i)}
              tabIndex={rel === 0 ? -1 : 0}
              aria-hidden={rel === 0}
              aria-label={`${sl.sku} ${l(sl.name)}`}
              className="absolute bottom-0 left-1/2 h-full cursor-pointer transition-[transform,opacity,filter] duration-[900ms] ease-[var(--ease-out-expo)] will-change-transform"
              style={pose}
            >
              <picture>
                <source srcSet={`${sl.img}.webp`} type="image/webp" />
                <img
                  src={`${sl.img}.png`}
                  alt=""
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  className={`h-full w-auto max-w-none drop-shadow-[0_30px_30px_rgb(23_24_27/0.35)] ${rel === 0 ? 'hero-float' : ''}`}
                />
              </picture>
            </button>
          )
        })}
      </div>

      {/* caption: product name swaps with the box */}
      <div className="relative z-40 mx-auto -mt-4 flex max-w-md flex-col items-center gap-4 text-center lg:-mt-6">
        <Link
          to={to(`/products/${slide.slug}`)}
          className="group flex w-full items-center gap-4 rounded-[var(--radius-card)] bg-ink-900 p-4 pe-5 text-start text-white shadow-xl"
          aria-live={paused ? 'polite' : 'off'}
        >
          <span key={`sku-${active}`} className="hero-swap ltr-nums shrink-0 rounded-[var(--radius-chip)] bg-orange-500 px-2.5 py-1.5 font-display text-lg font-bold">
            {slide.sku}
          </span>
          <span className="min-w-0 flex-1">
            <span key={`name-${active}`} className="hero-swap block truncate font-display text-2xl font-extrabold uppercase leading-tight sm:text-[1.75rem]">
              {l(slide.name)}
            </span>
            <span key={`spec-${active}`} className="hero-swap hero-swap-2 block truncate text-sm text-ink-300">
              {l(slide.spec)}
            </span>
          </span>
          <IconArrow className="h-5 w-5 shrink-0 text-orange-500 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
        </Link>

      </div>
    </div>
  )
}
