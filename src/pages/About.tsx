import { useLang } from '../i18n'
import { ButtonLink, Container, Eyebrow } from '../components/ui'
import Logo from '../components/Logo'
import { IconArrow, IconCheck } from '../components/Icons'
import { usePageMeta } from '../usePageMeta'
import { unsplash } from '../data/photos'

export default function About() {
  const { t, to } = useLang()
  usePageMeta(t('a.eyebrow'), t('a.lead'))
  const quality = [t('a.q1'), t('a.q2'), t('a.q3'), t('a.q4')]

  return (
    <>
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <div aria-hidden className="maze-pattern pointer-events-none absolute inset-0 text-ink-800" />
        <Container className="relative grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="rise"><Eyebrow tone="light">{t('a.eyebrow')}</Eyebrow></div>
            <h1 className="rise rise-1 mt-4 text-5xl font-extrabold uppercase sm:text-7xl">{t('a.title')}</h1>
            <p className="rise rise-2 mt-6 max-w-xl text-lg text-ink-300">{t('a.lead')}</p>
          </div>
          <div className="rise rise-3 flex aspect-square items-center justify-center rounded-[1.25rem] bg-blue-500 p-12">
            <Logo variant="stacked" className="w-full max-w-72 text-white" />
          </div>
        </Container>
        <div aria-hidden className="h-2 bg-orange-500" />
      </section>

      <Container className="grid gap-14 py-20 lg:grid-cols-2">
        <section>
          <h2 className="text-4xl font-extrabold uppercase">{t('a.storyTitle')}</h2>
          <p className="mt-5 text-lg text-ink-700">{t('a.story1')}</p>
          <p className="mt-4 text-lg text-ink-700">{t('a.story2')}</p>
          <figure className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[1.25rem]">
            <img src={unsplash('storeBrowsing', 1000, 625)} srcSet={`${unsplash('storeBrowsing', 600, 375)} 600w, ${unsplash('storeBrowsing', 1000, 625)} 1000w`} sizes="(min-width: 1024px) 45vw, 100vw" alt="" loading="lazy" className="h-full w-full object-cover" />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-orange-500" />
          </figure>
        </section>
        <section className="rounded-[1.25rem] bg-ink-50 p-8">
          <h2 className="text-4xl font-extrabold uppercase">{t('a.qualityTitle')}</h2>
          <ul className="mt-6 flex flex-col divide-y divide-ink-200">
            {quality.map((q) => (
              <li key={q} className="flex items-center gap-3 py-3.5 font-semibold">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white"><IconCheck className="h-4 w-4" strokeWidth={3} /></span>
                {q}
              </li>
            ))}
          </ul>
        </section>
      </Container>

      <Container>
        <section className="relative overflow-hidden rounded-[1.25rem] bg-orange-500 px-8 py-14 text-white sm:px-14">
          <Logo variant="mark" className="pointer-events-none absolute -end-10 -top-10 h-72 w-auto text-orange-600/40" />
          <div className="relative max-w-3xl">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-white/90">{t('a.visionTitle')}</h2>
            <p className="mt-4 font-display text-4xl font-extrabold uppercase sm:text-5xl">{t('a.vision')}</p>
            <ButtonLink to={to('/products')} variant="dark" size="lg" className="mt-8">
              {t('home.ctaProducts')} <IconArrow className="h-5 w-5" />
            </ButtonLink>
          </div>
        </section>
      </Container>
    </>
  )
}
