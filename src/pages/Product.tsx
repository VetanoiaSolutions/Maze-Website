import { useState, type MouseEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLang } from '../i18n'
import { categoryById, productBySlug, relatedTo, type Product } from '../data/catalog'
import { waLink } from '../config'
import { ButtonLink, Container, btn } from '../components/ui'
import ProductMedia, { isCutout } from '../components/ProductMedia'
import ProductCard from '../components/ProductCard'
import QuoteDialog from '../components/QuoteDialog'
import { IconCheck, IconChevron, IconPin, IconShield, IconTruck, IconWhatsApp, IconZoom } from '../components/Icons'
import { usePageMeta } from '../usePageMeta'
import NotFound from './NotFound'

/** Gallery with click-to-zoom that follows the pointer (US-CAT-02 #2). */
function Gallery({ product }: { product: Product }) {
  const { t, lang } = useLang()
  const imgs = product.images
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
  }
  const fmt = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en')

  if (!imgs.length) {
    return (
      <div className="aspect-square overflow-hidden rounded-[1.25rem] border border-ink-200 [container-type:inline-size]">
        <ProductMedia product={product} eager />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <div
        className={`relative aspect-square overflow-hidden rounded-[1.25rem] border border-ink-200 bg-gradient-to-b from-ink-50 to-ink-100 ${zoom ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
        onClick={() => setZoom((z) => !z)}
        onMouseMove={onMove}
        onMouseLeave={() => setZoom(false)}
      >
        <img
          src={imgs[active]}
          alt={`${product.name.en}, ${t('p.image')} ${active + 1}`}
          className={`h-full w-full transition-transform duration-300 ease-[var(--ease-out-expo)] ${isCutout(imgs[active]) ? 'object-contain p-[8%] drop-shadow-[0_24px_28px_rgb(23_24_27/0.22)]' : 'object-cover'}`}
          style={{ transform: zoom ? 'scale(2.2)' : 'scale(1)', transformOrigin: origin }}
        />
        <span className="pointer-events-none absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-ink-800 shadow">
          <IconZoom className="h-4 w-4" /> {t('p.zoom')}
        </span>
        {imgs.length > 1 && (
          <span className="absolute start-3 top-3 rounded-full bg-ink-900/80 px-2.5 py-1 text-xs font-semibold text-white">
            {fmt.format(active + 1)} {t('p.of')} {fmt.format(imgs.length)}
          </span>
        )}
      </div>
      {imgs.length > 1 && (
        <div className="flex gap-2">
          {imgs.map((src, i) => (
            <button key={src} type="button" onClick={() => setActive(i)} aria-label={`${t('p.image')} ${i + 1}`} aria-current={i === active} className={`h-20 w-20 overflow-hidden rounded-[var(--radius-chip)] border-2 ${i === active ? 'border-orange-500' : 'border-transparent opacity-70 hover:opacity-100'}`}>
              <img src={src} alt="" className={`h-full w-full ${isCutout(src) ? 'bg-ink-50 object-contain p-1.5' : 'object-cover'}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function ProductPage() {
  const { slug } = useParams()
  const { t, l, to, lang } = useLang()
  const product = productBySlug(slug)
  const [quote, setQuote] = useState(false)
  usePageMeta(product ? `${product.sku} · ${l(product.name)}` : t('p.notFound'), product ? l(product.overview) : undefined)

  if (!product) return <NotFound message={t('p.notFound')} />

  const cat = categoryById(product.category)
  const fmt = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en')
  const waText = `${t('wa.product')} ${product.sku} – ${l(product.name)}\n${window.location.href}`

  return (
    <>
      <Container className="pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-500">
            <li><Link to={to('/products')} className="hover:text-ink-900">{t('nav.products')}</Link></li>
            <li aria-hidden><IconChevron className="h-4 w-4" /></li>
            <li><Link to={to(`/products?category=${product.category}`)} className="hover:text-ink-900">{cat && l(cat.name)}</Link></li>
            <li aria-hidden><IconChevron className="h-4 w-4" /></li>
            <li aria-current="page" className="ltr-nums font-semibold text-ink-900">{product.sku}</li>
          </ol>
        </nav>
      </Container>

      <Container className="grid gap-10 py-8 lg:grid-cols-2 lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Gallery product={product} />
        </div>

        <div className="flex flex-col">
          {/* (1) Title + SKU badge */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="ltr-nums rounded-[var(--radius-chip)] bg-ink-900 px-2.5 py-1 font-display text-sm font-bold tracking-wider text-white">
              {t('p.model')}: {product.sku}
            </span>
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-semibold ${product.status === 'in-stock' ? 'bg-success-50 text-success-600' : 'bg-orange-50 text-orange-700'}`}>
              <span className={`h-2 w-2 rounded-full ${product.status === 'in-stock' ? 'bg-success-600' : 'bg-orange-500'}`} />
              {product.status === 'in-stock' ? t('p.inStock') : t('p.comingSoon')}
            </span>
          </div>
          <h1 className="mt-4 text-4xl font-extrabold uppercase sm:text-5xl">{l(product.name)}</h1>
          <p className="mt-2 text-lg font-semibold text-orange-600">{l(product.tagline)}</p>

          {/* (3) Overview */}
          <h2 className="sr-only">{t('p.overview')}</h2>
          <p className="mt-5 text-lg text-ink-700">{l(product.overview)}</p>

          {/* trust row */}
          <ul className="mt-6 grid grid-cols-2 gap-3 border-y border-ink-200 py-5 text-sm sm:grid-cols-3">
            <li className="flex items-center gap-2"><IconShield className="h-5 w-5 text-blue-600" /><span><b>{fmt.format(product.warrantyMonths)}</b> {t('p.months')} {t('p.warranty')}</span></li>
            <li className="flex items-center gap-2"><IconCheck className="h-5 w-5 text-blue-600" />{t('p.original')}</li>
            <li className="flex items-center gap-2"><IconTruck className="h-5 w-5 text-blue-600" />{t('nav.b2b')}</li>
          </ul>

          {/* (6) CTAs */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a href={waLink(waText)} target="_blank" rel="noreferrer" className={btn('whatsapp', 'lg')}>
              <IconWhatsApp className="h-5 w-5" /> {t('p.whatsapp')}
            </a>
            <ButtonLink to={to('/stores')} variant="outline" size="lg">
              <IconPin className="h-5 w-5" /> {t('p.findStore')}
            </ButtonLink>
            <button type="button" onClick={() => setQuote(true)} className={`${btn('dark', 'lg')} sm:col-span-2`}>
              {t('p.quote')}
            </button>
          </div>

          {/* (4) Highlights */}
          <section className="mt-10" aria-labelledby="hl">
            <h2 id="hl" className="text-2xl font-extrabold uppercase">{t('p.highlights')}</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {product.highlights.map((h) => (
                <li key={h.en} className="flex gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white"><IconCheck className="h-3.5 w-3.5" strokeWidth={3} /></span>
                  <span className="text-ink-800">{l(h)}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* (5) Spec table */}
          <section className="mt-10" aria-labelledby="specs">
            <h2 id="specs" className="text-2xl font-extrabold uppercase">{t('p.specs')}</h2>
            <table className="mt-4 w-full overflow-hidden rounded-[var(--radius-card)] border border-ink-200 text-[0.9375rem]">
              <tbody>
                {product.specs.map((s, i) => (
                  <tr key={s.label.en} className={i % 2 ? 'bg-white' : 'bg-ink-50'}>
                    <th scope="row" className="w-2/5 border-e border-ink-200 px-4 py-3 text-start font-semibold text-ink-700">{l(s.label)}</th>
                    <td className="px-4 py-3 font-medium text-ink-900">{l(s.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      </Container>

      {/* Related (US-CAT-03) */}
      <section className="border-t border-ink-200 pt-16" aria-labelledby="rel">
        <Container>
          <h2 id="rel" className="mb-8 text-4xl font-extrabold uppercase">{t('p.related')}</h2>
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {relatedTo(product).map((p) => (
              <li key={p.slug} className="flex"><ProductCard product={p} /></li>
            ))}
          </ul>
        </Container>
      </section>

      <QuoteDialog product={product} open={quote} onClose={() => setQuote(false)} />
    </>
  )
}
