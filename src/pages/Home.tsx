import { Link, useNavigate } from 'react-router-dom'
import { useState, type FormEvent } from 'react'
import { useLang } from '../i18n'
import { CATEGORIES, PRODUCTS } from '../data/catalog'
import { ButtonLink, Container, Eyebrow, btn, inputCls } from '../components/ui'
import ProductCard from '../components/ProductCard'
import Logo from '../components/Logo'
import HeroShowcase from '../components/HeroShowcase'
import { CategoryIcon, IconArrow, IconBolt, IconChip, IconPin, IconShield } from '../components/Icons'
import { usePageMeta } from '../usePageMeta'

function Hero() {
  const { t, to, lang } = useLang()
  return (
    <section className="relative overflow-hidden bg-ink-50">
      <div aria-hidden className="maze-pattern pointer-events-none absolute inset-0 text-ink-200" />
      {/* orange packaging band */}
      <div aria-hidden className="band-diagonal absolute inset-x-0 bottom-0 h-[30%] bg-orange-500 lg:h-[22%]" />
      <Container className="relative grid items-center gap-10 pb-0 pt-12 sm:pt-16 lg:grid-cols-[0.95fr_1.2fr] lg:gap-4 lg:pt-20">
        <div className="pb-6 lg:pb-40">
          <div className="rise"><Eyebrow>{t('home.eyebrow')}</Eyebrow></div>
          <h1 className={`rise rise-1 mt-4 font-extrabold uppercase text-ink-900 ${lang === 'ar' ? 'text-5xl sm:text-7xl' : 'text-6xl sm:text-8xl'}`}>
            {t('home.title1')}{' '}
            <span className="relative inline-block text-orange-500">
              {t('home.title2')}
              <IconBolt aria-hidden className="absolute -end-7 top-1 h-7 w-7 fill-orange-500 text-orange-500 sm:-end-10 sm:h-10 sm:w-10" />
            </span>
            <br />
            {t('home.title3')}
          </h1>
          <p className="rise rise-2 mt-6 max-w-lg text-lg text-ink-700 sm:text-xl">{t('home.lead')}</p>
          <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
            <ButtonLink to={to('/products')} variant="primary" size="lg">
              {t('home.ctaProducts')} <IconArrow className="h-5 w-5" />
            </ButtonLink>
            <ButtonLink to={to('/stores')} variant="outline" size="lg">
              <IconPin className="h-5 w-5" /> {t('home.ctaStores')}
            </ButtonLink>
          </div>
        </div>

        {/* hero: animated product showcase */}
        <div className="rise rise-4 relative w-full pb-10 lg:pb-14">
          <HeroShowcase />
        </div>
      </Container>
    </section>
  )
}

function Categories() {
  const { t, to, l } = useLang()
  return (
    <section className="py-20 sm:py-24" aria-labelledby="cats">
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="cats" className="text-4xl font-extrabold uppercase sm:text-5xl">{t('home.categories')}</h2>
            <p className="mt-2 text-lg text-ink-500">{t('home.categoriesLead')}</p>
          </div>
          <Link to={to('/products')} className="inline-flex items-center gap-1.5 font-semibold text-orange-600 hover:text-orange-700">
            {t('home.viewAll')} <IconArrow className="h-4.5 w-4.5" />
          </Link>
        </div>
        {/* asymmetric bento: chargers lead, the rest follow */}
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
          {CATEGORIES.map((c, i) => {
            const big = i === 0
            return (
              <li key={c.id} className={big ? 'col-span-2 lg:row-span-2' : ''}>
                <Link
                  to={to(`/products?category=${c.id}`)}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-5 transition-colors duration-300 sm:p-6 ${
                    big ? 'min-h-64 bg-orange-500 text-white lg:min-h-full' : 'min-h-44 border border-ink-200 bg-white text-ink-900 hover:border-ink-900'
                  }`}
                >
                  <CategoryIcon id={c.id} className={`${big ? 'h-14 w-14 sm:h-20 sm:w-20' : 'h-10 w-10 text-orange-500'}`} strokeWidth={1.4} />
                  <div>
                    <h3 className={`font-extrabold uppercase ${big ? 'text-4xl sm:text-5xl' : 'text-2xl'}`}>{l(c.name)}</h3>
                    <p className={`mt-1 text-sm ${big ? 'text-white/90' : 'text-ink-500'}`}>{l(c.blurb)}</p>
                  </div>
                  <IconArrow aria-hidden className={`absolute bottom-5 end-5 h-6 w-6 opacity-0 transition-all duration-300 group-hover:opacity-100 ${big ? '' : 'text-orange-600'}`} />
                </Link>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}

function Pillars() {
  const { t } = useLang()
  const items = [
    { Icon: IconChip, title: t('home.p1.title'), body: t('home.p1.body') },
    { Icon: IconShield, title: t('home.p2.title'), body: t('home.p2.body') },
    { Icon: IconBolt, title: t('home.p3.title'), body: t('home.p3.body') },
  ]
  return (
    <section className="relative overflow-hidden bg-ink-900 py-20 text-white sm:py-24" aria-labelledby="pillars">
      <Logo variant="mark" aria-hidden className="pointer-events-none absolute -end-24 -top-10 h-[420px] w-auto text-ink-800" />
      <Container className="relative">
        <Eyebrow tone="light">{t('home.pillarsTitle')}</Eyebrow>
        <h2 id="pillars" className="sr-only">{t('home.pillarsTitle')}</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {items.map(({ Icon, title, body }, i) => (
            <li key={title} className="border-t border-ink-700 pt-6">
              <div className="flex items-center gap-3">
                <span className="ltr-nums font-display text-sm font-bold text-orange-300">0{i + 1}</span>
                <Icon className="h-7 w-7 text-orange-500" />
              </div>
              <h3 className="mt-5 text-3xl font-extrabold uppercase">{title}</h3>
              <p className="mt-3 text-ink-300">{body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

function Featured() {
  const { t } = useLang()
  const items = PRODUCTS.filter((p) => p.featured).slice(0, 4)
  return (
    <section className="py-20 sm:py-24" aria-labelledby="featured">
      <Container>
        <h2 id="featured" className="mb-10 text-4xl font-extrabold uppercase sm:text-5xl">{t('home.featured')}</h2>
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {items.map((p) => (
            <li key={p.slug} className="flex"><ProductCard product={p} /></li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function VerifyStrip() {
  const { t, to } = useLang()
  const nav = useNavigate()
  const [serial, setSerial] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    nav(to(`/warranty${serial.trim() ? `?serial=${encodeURIComponent(serial.trim())}` : ''}`))
  }
  return (
    <section aria-labelledby="verify">
      <Container>
        <div className="grid items-center gap-8 overflow-hidden rounded-[1.25rem] bg-blue-50 p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="flex gap-5">
            <IconShield className="hidden h-14 w-14 shrink-0 text-blue-600 sm:block" strokeWidth={1.4} />
            <div>
              <h2 id="verify" className="text-3xl font-extrabold uppercase text-ink-900 sm:text-4xl">{t('home.verifyTitle')}</h2>
              <p className="mt-2 text-ink-700">{t('home.verifyBody')}</p>
            </div>
          </div>
          <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="home-serial" className="sr-only">{t('w.label')}</label>
            <input id="home-serial" value={serial} onChange={(e) => setSerial(e.target.value)} placeholder={t('w.ph')} dir="ltr" className={`${inputCls} flex-1 font-semibold uppercase tracking-wider`} autoComplete="off" spellCheck={false} />
            <button type="submit" className={`${btn('dark', 'md')} h-12`}>{t('home.verifyCta')}</button>
          </form>
        </div>
      </Container>
    </section>
  )
}

function SplitCTA() {
  const { t, to } = useLang()
  return (
    <section className="pt-20 sm:pt-24">
      <Container className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="relative overflow-hidden rounded-[1.25rem] bg-orange-500 p-8 text-white sm:p-12">
          <div aria-hidden className="maze-pattern pointer-events-none absolute inset-0 text-white/15" />
          <div className="relative">
            <Eyebrow tone="light"><span className="text-white">{t('home.b2bEyebrow')}</span></Eyebrow>
            <h2 className="mt-4 max-w-md text-4xl font-extrabold uppercase sm:text-6xl">{t('home.b2bTitle')}</h2>
            <p className="mt-4 max-w-md text-white/95">{t('home.b2bBody')}</p>
            <ButtonLink to={to('/wholesale')} variant="dark" size="lg" className="mt-8">
              {t('home.b2bCta')} <IconArrow className="h-5 w-5" />
            </ButtonLink>
          </div>
        </div>
        <Link to={to('/stores')} className="group flex flex-col justify-between gap-8 rounded-[1.25rem] border border-ink-200 bg-white p-8 transition-colors hover:border-ink-900 sm:p-12">
          <IconPin className="h-12 w-12 text-orange-500" strokeWidth={1.4} />
          <div>
            <h2 className="text-3xl font-extrabold uppercase sm:text-4xl">{t('home.storesTitle')}</h2>
            <p className="mt-3 text-ink-500">{t('home.storesBody')}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-orange-600">
              {t('nav.stores')} <IconArrow className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </span>
          </div>
        </Link>
      </Container>
    </section>
  )
}

export default function Home() {
  const { t } = useLang()
  usePageMeta(t('home.eyebrow'), t('home.lead'))
  return (
    <>
      <Hero />
      <Categories />
      <Pillars />
      <Featured />
      <VerifyStrip />
      <SplitCTA />
    </>
  )
}
