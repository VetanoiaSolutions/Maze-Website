import { useId, useState, type FormEvent } from 'react'
import { useLang } from '../i18n'
import { CATEGORIES } from '../data/catalog'
import { GOVERNORATES } from '../data/dealers'
import { isEgyptMobile, submitInquiry } from '../lib/forms'
import { Container, Eyebrow, Field, Select, btn, inputCls, textareaCls } from '../components/ui'
import { CategoryIcon, IconCheck } from '../components/Icons'
import Logo from '../components/Logo'
import { unsplash, unsplashSet } from '../data/photos'
import { usePageMeta } from '../usePageMeta'

export default function Wholesale() {
  const { t, l } = useLang()
  const id = useId()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [cats, setCats] = useState<string[]>([])
  usePageMeta(t('b2b.title'), t('b2b.lead'))

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    const errs: Record<string, string> = {}
    for (const k of ['company', 'contact', 'governorate', 'businessType']) {
      if (!String(fd.get(k) ?? '').trim()) errs[k] = t('f.errRequired')
    }
    if (!isEgyptMobile(String(fd.get('phone')))) errs.phone = t('f.errPhone')
    if (!cats.length) errs.cats = t('f.errCats')
    setErrors(errs)
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      return
    }
    setState('sending')
    await submitInquiry('b2b', { ...Object.fromEntries(fd), categories: cats })
    setState('done')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const err = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-err` : undefined })
  const perks = [t('b2b.perk1'), t('b2b.perk2'), t('b2b.perk3'), t('b2b.perk4')]

  return (
    <div className="grid lg:min-h-[calc(100vh-4rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* orange panel */}
      <aside className="relative isolate overflow-hidden bg-ink-950 text-white">
        {/* photo → black overlay */}
        <img
          src={unsplash('warehouse', 1400)}
          srcSet={unsplashSet('warehouse', [640, 1000, 1400])}
          sizes="(min-width: 1024px) 42vw, 100vw"
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink-950/70" />
        <Logo variant="mark" aria-hidden className="pointer-events-none absolute -bottom-16 -end-16 -z-10 h-80 w-auto text-white/10" />
        <div className="relative px-4 py-12 sm:px-10 lg:sticky lg:top-16 lg:px-12 lg:py-20">
          <Eyebrow tone="light">{t('b2b.eyebrow')}</Eyebrow>
          <h1 className="rise mt-4 text-5xl font-extrabold uppercase sm:text-6xl">{t('b2b.title')}</h1>
          <p className="rise rise-1 mt-4 max-w-md text-lg text-white/95">{t('b2b.lead')}</p>
          <ul className="rise rise-2 mt-8 flex flex-col gap-3">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3 font-semibold">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white"><IconCheck className="h-4 w-4" strokeWidth={3} /></span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <section className="bg-paper">
        <Container className="max-w-2xl! py-12 lg:py-20">
          {state === 'done' ? (
            <div className="rounded-[1.25rem] border border-ink-200 bg-white p-10 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-50 text-success-600"><IconCheck className="h-8 w-8" /></span>
              <h2 className="mt-5 text-4xl font-extrabold uppercase">{t('f.successTitle')}</h2>
              <p className="mt-3 text-lg text-ink-700">{t('f.successBody')}</p>
              <button type="button" className={`${btn('outline')} mt-8`} onClick={() => { setState('idle'); setCats([]) }}>{t('f.another')}</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id={`${id}-company`} label={t('f.company')} required error={errors.company}>
                  <input id={`${id}-company`} name="company" autoComplete="organization" className={inputCls} {...err('company')} />
                </Field>
                <Field id={`${id}-contact`} label={t('f.contact')} required error={errors.contact}>
                  <input id={`${id}-contact`} name="contact" autoComplete="name" className={inputCls} {...err('contact')} />
                </Field>
                <Field id={`${id}-phone`} label={t('f.phone')} required error={errors.phone}>
                  <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" placeholder="010 1234 5678" className={inputCls} {...err('phone')} />
                </Field>
                <Field id={`${id}-email`} label={t('f.email')}>
                  <input id={`${id}-email`} name="email" type="email" autoComplete="email" dir="ltr" className={inputCls} />
                </Field>
                <Field id={`${id}-governorate`} label={t('f.governorate')} required error={errors.governorate}>
                  <Select id={`${id}-governorate`} name="governorate" defaultValue="" {...err('governorate')}>
                    <option value="" disabled>{t('f.select')}</option>
                    {Object.entries(GOVERNORATES).map(([k, v]) => <option key={k} value={k}>{l(v)}</option>)}
                  </Select>
                </Field>
                <Field id={`${id}-city`} label={t('f.city')}>
                  <input id={`${id}-city`} name="city" autoComplete="address-level2" className={inputCls} />
                </Field>
              </div>

              <fieldset aria-describedby={errors.businessType ? `${id}-businessType-err` : undefined}>
                <legend className="mb-2 text-sm font-semibold text-ink-800">{t('f.businessType')}<span className="text-orange-600" aria-hidden> *</span></legend>
                <div className="grid grid-cols-3 gap-2">
                  {(['retailer', 'distributor', 'corporate'] as const).map((v) => (
                    <label key={v} className="relative flex h-12 cursor-pointer items-center justify-center rounded-[var(--radius-chip)] border border-ink-300 bg-white text-sm font-semibold has-checked:border-ink-900 has-checked:bg-ink-900 has-checked:text-white has-focus-visible:ring-3 has-focus-visible:ring-blue-100">
                      <input type="radio" name="businessType" value={v} className="sr-only" aria-invalid={!!errors.businessType} />
                      {t(`f.${v}`)}
                    </label>
                  ))}
                </div>
                {errors.businessType && <p id={`${id}-businessType-err`} role="alert" className="mt-1.5 text-sm font-medium text-danger-600">{errors.businessType}</p>}
              </fieldset>

              <fieldset aria-describedby={errors.cats ? `${id}-cats-err` : undefined}>
                <legend className="mb-2 text-sm font-semibold text-ink-800">{t('f.categories')}<span className="text-orange-600" aria-hidden> *</span></legend>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => {
                    const on = cats.includes(c.id)
                    return (
                      <label key={c.id} className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors has-focus-visible:ring-3 has-focus-visible:ring-blue-100 ${on ? 'border-orange-600 bg-orange-50 text-orange-700' : 'border-ink-300 bg-white text-ink-800 hover:border-ink-500'}`}>
                        <input type="checkbox" className="sr-only" checked={on} onChange={() => setCats((s) => (on ? s.filter((x) => x !== c.id) : [...s, c.id]))} />
                        <CategoryIcon id={c.id} className="h-4.5 w-4.5" />
                        {l(c.name)}
                      </label>
                    )
                  })}
                </div>
                {errors.cats && <p id={`${id}-cats-err`} role="alert" className="mt-1.5 text-sm font-medium text-danger-600">{errors.cats}</p>}
              </fieldset>

              <Field id={`${id}-notes`} label={t('f.notes')}>
                <textarea id={`${id}-notes`} name="notes" placeholder={t('f.notesPh')} className={textareaCls} />
              </Field>

              <button type="submit" disabled={state === 'sending'} className={`${btn('primary', 'lg')} w-full sm:w-auto sm:justify-self-start`}>
                {state === 'sending' ? t('f.sending') : t('f.submit')}
              </button>
            </form>
          )}
        </Container>
      </section>
    </div>
  )
}
