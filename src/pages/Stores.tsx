import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useLang } from '../i18n'
import { DEALERS, GOVERNORATES, mapsUrl } from '../data/dealers'
import { waLink } from '../config'
import { Container, PageHeader, Select, btn, inputCls } from '../components/ui'
import { IconArrow, IconClock, IconPhone, IconPin, IconSearch, IconStore } from '../components/Icons'
import { usePageMeta } from '../usePageMeta'
import { unsplash } from '../data/photos'

export default function Stores() {
  const { t, l, to, lang } = useLang()
  const [params, setParams] = useSearchParams()
  const gov = params.get('gov') ?? ''
  const q = params.get('q') ?? ''
  usePageMeta(t('st.title'), t('st.lead'))

  const set = (k: string, v: string) => {
    const next = new URLSearchParams(params)
    if (v) next.set(k, v)
    else next.delete(k)
    setParams(next, { replace: true })
  }

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return DEALERS.filter((d) => {
      if (gov && d.governorate !== gov) return false
      if (needle) {
        const hay = [d.name.en, d.name.ar, d.area.en, d.area.ar, d.address.en, d.address.ar].join(' ').toLowerCase()
        if (!hay.includes(needle)) return false
      }
      return true
    })
  }, [gov, q])

  // governorates that actually have dealers first
  const govs = Object.entries(GOVERNORATES).filter(([k]) => DEALERS.some((d) => d.governorate === k))
  const fmt = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en')

  return (
    <>
      <PageHeader title={t('st.title')} lead={t('st.lead')}>
        <div className="grid max-w-2xl gap-3 sm:grid-cols-[1fr_220px]">
          <div className="relative">
            <label htmlFor="st-q" className="sr-only">{t('st.search')}</label>
            <IconSearch className="pointer-events-none absolute start-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-500" />
            <input id="st-q" type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder={t('st.search')} className={`${inputCls} ps-11`} />
          </div>
          <label htmlFor="st-gov" className="sr-only">{t('f.governorate')}</label>
          <Select id="st-gov" value={gov} onChange={(e) => set('gov', e.target.value)}>
            <option value="">{t('st.allGov')}</option>
            {govs.map(([k, v]) => <option key={k} value={k}>{l(v)}</option>)}
          </Select>
        </div>
      </PageHeader>

      <Container className="py-10">
        <p className="mb-5 text-sm text-ink-500" aria-live="polite">
          <span className="font-semibold text-ink-900">{fmt.format(list.length)}</span> {t('st.count')}
        </p>

        {list.length ? (
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {list.map((d) => (
              <li key={d.id} className="flex flex-col rounded-[var(--radius-card)] border border-ink-200 bg-white p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-orange-600">{l(GOVERNORATES[d.governorate])} · {l(d.area)}</p>
                    <h2 className="mt-1 text-2xl font-extrabold">{l(d.name)}</h2>
                  </div>
                  <IconStore className="h-7 w-7 shrink-0 text-ink-300" />
                </div>
                <dl className="mt-4 flex flex-col gap-2.5 text-[0.9375rem] text-ink-700">
                  <div className="flex gap-2.5"><dt className="sr-only">Address</dt><IconPin className="mt-0.5 h-5 w-5 shrink-0 text-ink-500" /><dd>{l(d.address)}</dd></div>
                  <div className="flex gap-2.5"><dt className="sr-only">{t('st.hours')}</dt><IconClock className="mt-0.5 h-5 w-5 shrink-0 text-ink-500" /><dd>{l(d.hours)}</dd></div>
                  <div className="flex gap-2.5"><dt className="sr-only">{t('c.phone')}</dt><IconPhone className="mt-0.5 h-5 w-5 shrink-0 text-ink-500" /><dd className="ltr-nums">{d.phone}</dd></div>
                </dl>
                <div className="mt-5 grid grid-cols-2 gap-2 pt-1">
                  <a href={`tel:${d.phone.replace(/\s/g, '')}`} className={`${btn('outline')} h-11`}><IconPhone className="h-4.5 w-4.5" /> {t('st.call')}</a>
                  <a href={mapsUrl(d.mapsQuery)} target="_blank" rel="noreferrer" className={`${btn('dark')} h-11 px-3`}><IconPin className="h-4.5 w-4.5" /> Maps</a>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-[var(--radius-card)] border border-dashed border-ink-300 bg-white px-6 py-16 text-center">
            <IconPin className="mx-auto h-10 w-10 text-ink-300" />
            <p className="mt-4 text-xl font-bold">{t('st.empty')}</p>
            <p className="mt-1 text-ink-500">{t('st.emptyHint')}</p>
            <a href={waLink(t('wa.greeting'))} target="_blank" rel="noreferrer" className={`${btn('whatsapp')} mt-6`}>WhatsApp</a>
          </div>
        )}

        <Link to={to('/wholesale')} className="group relative isolate mt-10 flex min-h-44 items-end justify-between gap-4 overflow-hidden rounded-[1.25rem] bg-ink-900 p-6 text-white sm:p-10">
          <img src={unsplash('warehouse2', 1400, 500)} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-ink-950/65" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-orange-600/85 via-orange-500/25 to-transparent" />
          <span className="text-2xl font-extrabold uppercase sm:text-3xl">{t('st.becomeDealer')}</span>
          <IconArrow className="h-7 w-7 shrink-0 text-orange-500 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
        </Link>
      </Container>
    </>
  )
}
