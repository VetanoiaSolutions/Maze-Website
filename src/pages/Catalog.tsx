import { useMemo, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLang } from '../i18n'
import { CATEGORIES, CONNECTORS, POWER_BUCKETS, PRODUCTS } from '../data/catalog'
import { Container, PageHeader, btn, inputCls } from '../components/ui'
import ProductCard from '../components/ProductCard'
import { CategoryIcon, IconClose, IconFilter, IconSearch } from '../components/Icons'
import { usePageMeta } from '../usePageMeta'

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors ${
        active ? 'border-ink-900 bg-ink-900 text-white' : 'border-ink-200 bg-white text-ink-800 hover:border-ink-500'
      }`}
    >
      {children}
    </button>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-ink-200 pt-5">
      <legend className="mb-3 float-start w-full font-display text-lg font-bold uppercase text-ink-900">{title}</legend>
      <div className="clear-both flex flex-wrap gap-2">{children}</div>
    </fieldset>
  )
}

export default function Catalog() {
  const { t, l, lang } = useLang()
  const [params, setParams] = useSearchParams()
  const [panel, setPanel] = useState(false)
  usePageMeta(t('cat.title'), t('cat.lead'))

  const q = params.get('q') ?? ''
  const category = params.get('category') ?? ''
  const conn = params.get('conn') ?? ''
  const connector = params.get('connector') ?? ''
  const power = params.get('power') ?? ''

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }
  const toggle = (key: string, value: string, current: string) => set(key, current === value ? '' : value)
  const clear = () => setParams({}, { replace: true })
  const activeCount = [category, conn, connector, power].filter(Boolean).length + (q ? 1 : 0)

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return PRODUCTS.filter((p) => {
      if (category && p.category !== category) return false
      if (conn && p.attrs.connection !== conn) return false
      if (connector && !p.attrs.connectors?.includes(connector)) return false
      if (power) {
        const b = POWER_BUCKETS.find((x) => x.id === power)
        if (!b || p.attrs.watts == null || !b.test(p.attrs.watts)) return false
      }
      if (needle) {
        const hay = [p.sku, p.name.en, p.name.ar, p.tagline.en, p.tagline.ar].join(' ').toLowerCase()
        if (!hay.includes(needle)) return false
      }
      return true
    })
  }, [q, category, conn, connector, power])

  const fmt = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en')

  const filters = (
    <div className="flex flex-col gap-5">
      <Group title={t('cat.connection')}>
        <Chip active={conn === 'wired'} onClick={() => toggle('conn', 'wired', conn)}>{t('cat.wired')}</Chip>
        <Chip active={conn === 'wireless'} onClick={() => toggle('conn', 'wireless', conn)}>{t('cat.wireless')}</Chip>
      </Group>
      <Group title={t('cat.connector')}>
        {CONNECTORS.map((c) => (
          <Chip key={c} active={connector === c} onClick={() => toggle('connector', c, connector)}>
            <span dir="ltr">{c}</span>
          </Chip>
        ))}
      </Group>
      <Group title={t('cat.power')}>
        {POWER_BUCKETS.map((b) => (
          <Chip key={b.id} active={power === b.id} onClick={() => toggle('power', b.id, power)}>{l(b.label)}</Chip>
        ))}
      </Group>
      {activeCount > 0 && (
        <button type="button" onClick={clear} className="self-start text-sm font-semibold text-orange-600 underline-offset-4 hover:underline">
          {t('cat.clear')}
        </button>
      )}
    </div>
  )

  return (
    <>
      <PageHeader title={t('cat.title')} lead={t('cat.lead')} />

      {/* sticky category bar */}
      <div className="sticky top-16 z-20 border-b border-ink-200 bg-paper/95 backdrop-blur-md">
        <Container className="flex items-center gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          <Chip active={!category} onClick={() => set('category', '')}>{t('cat.all')}</Chip>
          {CATEGORIES.map((c) => (
            <Chip key={c.id} active={category === c.id} onClick={() => toggle('category', c.id, category)}>
              <CategoryIcon id={c.id} className="h-4.5 w-4.5" />
              {l(c.name)}
            </Chip>
          ))}
        </Container>
      </div>

      <Container className="grid gap-8 py-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block" aria-label={t('cat.filters')}>
          <div className="sticky top-36">{filters}</div>
        </aside>

        <section aria-live="polite">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <div className="relative min-w-0 flex-1">
              <label htmlFor="cat-search" className="sr-only">{t('cat.searchLabel')}</label>
              <IconSearch className="pointer-events-none absolute start-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-500" />
              <input id="cat-search" type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder={t('cat.search')} className={`${inputCls} ps-11`} />
            </div>
            <button type="button" onClick={() => setPanel(true)} className={`${btn('outline')} h-12 lg:hidden`}>
              <IconFilter className="h-5 w-5" /> {t('cat.filters')}
              {activeCount > 0 && <span className="ltr-nums rounded-full bg-orange-500 px-1.5 text-xs text-white">{activeCount}</span>}
            </button>
            <p className="w-full text-sm text-ink-500 sm:w-auto">
              <span className="font-semibold text-ink-900">{fmt.format(results.length)}</span>{' '}
              {results.length === 1 ? t('cat.result') : t('cat.results')}
            </p>
          </div>

          {results.length ? (
            <ul className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
              {results.map((p) => (
                <li key={p.slug} className="flex"><ProductCard product={p} /></li>
              ))}
            </ul>
          ) : (
            <div className="rounded-[var(--radius-card)] border border-dashed border-ink-300 bg-white px-6 py-16 text-center">
              <IconSearch className="mx-auto h-10 w-10 text-ink-300" />
              <p className="mt-4 text-xl font-bold">{t('cat.empty')}</p>
              <p className="mt-1 text-ink-500">{t('cat.emptyHint')}</p>
              <button type="button" onClick={clear} className={`${btn('dark')} mt-6`}>{t('cat.clear')}</button>
            </div>
          )}
        </section>
      </Container>

      {/* mobile filter sheet */}
      <div className={`fixed inset-0 z-50 overflow-hidden lg:hidden ${panel ? '' : 'pointer-events-none invisible transition-[visibility] delay-[400ms]'}`} aria-hidden={!panel}>
        <div className={`absolute inset-0 bg-ink-950/50 transition-opacity duration-300 ${panel ? 'opacity-100' : 'opacity-0'}`} onClick={() => setPanel(false)} />
        <div role="dialog" aria-modal="true" aria-label={t('cat.filters')} className={`absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-[1.25rem] bg-paper p-5 pb-8 transition-transform duration-400 ease-[var(--ease-out-expo)] ${panel ? 'translate-y-0' : 'translate-y-full'}`}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-extrabold uppercase">{t('cat.filters')}</h2>
            <button type="button" onClick={() => setPanel(false)} aria-label={t('nav.close')} className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-ink-100" tabIndex={panel ? 0 : -1}>
              <IconClose />
            </button>
          </div>
          {filters}
          <button type="button" onClick={() => setPanel(false)} className={`${btn('primary', 'lg')} mt-6 w-full`} tabIndex={panel ? 0 : -1}>
            {t('cat.showResults')} ({fmt.format(results.length)})
          </button>
        </div>
      </div>
    </>
  )
}
