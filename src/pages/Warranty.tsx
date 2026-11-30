import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useLang } from '../i18n'
import { DEMO_SERIALS, expiryOf, lookupSerial, type WarrantyRecord } from '../data/warranty'
import { productBySlug } from '../data/catalog'
import { waLink } from '../config'
import { Container, btn, inputCls } from '../components/ui'
import { IconInfo, IconShield, IconShieldX, IconWhatsApp } from '../components/Icons'
import ProductMedia from '../components/ProductMedia'
import { usePageMeta } from '../usePageMeta'

type Result = { kind: 'valid'; rec: WarrantyRecord } | { kind: 'invalid'; serial: string } | null

export default function Warranty() {
  const { t, l, to, lang } = useLang()
  const [params, setParams] = useSearchParams()
  const [serial, setSerial] = useState(params.get('serial') ?? '')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<Result>(null)
  const resultRef = useRef<HTMLDivElement>(null)
  usePageMeta(t('w.title'), t('w.lead'))

  const run = async (value: string) => {
    if (!value.trim()) return
    setLoading(true)
    setResult(null)
    const rec = await lookupSerial(value)
    setLoading(false)
    setResult(rec ? { kind: 'valid', rec } : { kind: 'invalid', serial: value.trim().toUpperCase() })
    setParams({ serial: value.trim().toUpperCase() }, { replace: true })
    requestAnimationFrame(() => resultRef.current?.focus())
  }

  // deep link from home strip: /warranty?serial=...
  useEffect(() => {
    const s = params.get('serial')
    if (s) run(s)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    run(serial)
  }

  const date = (d: Date) => d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  const fmt = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en')

  return (
    <section className="relative overflow-hidden bg-ink-50">
      <div aria-hidden className="maze-pattern pointer-events-none absolute inset-0 text-ink-200" />
      <Container className="relative grid max-w-3xl! gap-8 py-14 sm:py-20">
        <div className="text-center">
          <IconShield className="rise mx-auto h-14 w-14 text-blue-600" strokeWidth={1.4} />
          <h1 className="rise rise-1 mt-4 text-4xl font-extrabold uppercase sm:text-6xl">{t('w.title')}</h1>
          <p className="rise rise-2 mx-auto mt-3 max-w-xl text-lg text-ink-700">{t('w.lead')}</p>
        </div>

        <form onSubmit={onSubmit} className="rise rise-3 rounded-[1.25rem] border border-ink-200 bg-white p-4 shadow-[0_30px_60px_-40px_rgb(23_24_27/0.5)] sm:p-6">
          <label htmlFor="serial" className="mb-2 block text-sm font-semibold text-ink-800">{t('w.label')}</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="serial"
              value={serial}
              onChange={(e) => setSerial(e.target.value)}
              placeholder={t('w.ph')}
              dir="ltr"
              autoComplete="off"
              spellCheck={false}
              autoCapitalize="characters"
              className={`${inputCls} h-14 flex-1 text-lg font-semibold uppercase tracking-wider`}
            />
            <button type="submit" disabled={loading || !serial.trim()} className={`${btn('primary', 'lg')} h-14 sm:px-10`}>
              {loading ? t('w.checking') : t('w.check')}
            </button>
          </div>
          <details className="mt-4 text-sm text-ink-700">
            <summary className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-blue-600"><IconInfo className="h-4.5 w-4.5" />{t('w.where')}</summary>
            <p className="mt-2">{t('w.whereBody')}</p>
          </details>
        </form>

        <div ref={resultRef} tabIndex={-1} aria-live="polite" className="outline-none">
          {result?.kind === 'valid' && (() => {
            const p = productBySlug(result.rec.productSlug)
            const exp = expiryOf(result.rec)
            const active = exp.getTime() > Date.now()
            return (
              <article className="rise overflow-hidden rounded-[1.25rem] border-2 border-success-600 bg-white">
                <header className="flex items-center gap-3 bg-success-600 px-6 py-4 text-white">
                  <IconShield className="h-7 w-7" />
                  <h2 className="text-2xl font-extrabold uppercase">{t('w.validTitle')}</h2>
                </header>
                <div className="grid gap-6 p-6 sm:grid-cols-[140px_1fr]">
                  {p && <div className="aspect-square overflow-hidden rounded-[var(--radius-card)] border border-ink-200 [container-type:inline-size]"><ProductMedia product={p} /></div>}
                  <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
                    <div className="col-span-2">
                      <dt className="text-sm text-ink-500">{t('w.product')}</dt>
                      <dd className="text-xl font-bold">{p ? <Link className="hover:text-orange-600" to={to(`/products/${p.slug}`)}>{l(p.name)}</Link> : result.rec.sku}</dd>
                    </div>
                    <div><dt className="text-sm text-ink-500">{t('w.label')}</dt><dd className="ltr-nums font-semibold">{result.rec.serial}</dd></div>
                    <div><dt className="text-sm text-ink-500">{t('w.duration')}</dt><dd className="font-semibold">{fmt.format(result.rec.months)} {t('p.months')}</dd></div>
                    <div><dt className="text-sm text-ink-500">{t('w.activated')}</dt><dd className="font-semibold">{date(new Date(result.rec.activated))}</dd></div>
                    <div><dt className="text-sm text-ink-500">{t('w.expires')}</dt><dd className="font-semibold">{date(exp)}</dd></div>
                    <div className="col-span-2">
                      <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold ${active ? 'bg-success-50 text-success-600' : 'bg-orange-50 text-orange-700'}`}>
                        <span className={`h-2 w-2 rounded-full ${active ? 'bg-success-600' : 'bg-orange-500'}`} />
                        {active ? t('w.active') : t('w.expired')}
                      </span>
                    </div>
                  </dl>
                </div>
              </article>
            )
          })()}

          {result?.kind === 'invalid' && (
            <article className="rise rounded-[1.25rem] border-2 border-danger-600 bg-white p-6">
              <div className="flex items-start gap-4">
                <IconShieldX className="h-10 w-10 shrink-0 text-danger-600" />
                <div>
                  <h2 className="text-2xl font-extrabold uppercase text-danger-600">{t('w.invalidTitle')}</h2>
                  <p className="ltr-nums mt-1 font-semibold">{result.serial}</p>
                  <p className="mt-2 text-ink-700">{t('w.invalidBody')}</p>
                  <a href={waLink(`${t('w.invalidTitle')}: ${result.serial}`)} target="_blank" rel="noreferrer" className={`${btn('whatsapp')} mt-5`}>
                    <IconWhatsApp className="h-5 w-5" /> {t('w.contact')}
                  </a>
                </div>
              </div>
            </article>
          )}
        </div>

        {/* demo helper, remove at launch */}
        <div className="rounded-[var(--radius-card)] border border-dashed border-ink-300 p-4 text-sm text-ink-700">
          <p className="font-semibold">{t('w.try')}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {DEMO_SERIALS.map((s) => (
              <button key={s} type="button" dir="ltr" onClick={() => { setSerial(s); run(s) }} className="rounded-full border border-ink-300 bg-white px-3 py-1 font-mono text-xs hover:border-ink-900">
                {s}
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
