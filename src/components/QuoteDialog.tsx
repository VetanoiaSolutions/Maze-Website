import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import type { Product } from '../data/catalog'
import { useLang } from '../i18n'
import { isEgyptMobile, submitInquiry } from '../lib/forms'
import { Field, btn, inputCls, textareaCls } from './ui'
import { IconCheck, IconClose } from './Icons'

/** US-INQ-02: product-specific quote request with the SKU pre-selected. */
export default function QuoteDialog({ product, open, onClose }: { product: Product; open: boolean; onClose: () => void }) {
  const { t, l } = useLang()
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      setState('idle')
      setErrors({})
      d.showModal()
    }
    if (!open && d.open) d.close()
  }, [open])

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const errs: Record<string, string> = {}
    if (!String(fd.get('name')).trim()) errs.name = t('f.errRequired')
    if (!isEgyptMobile(String(fd.get('phone')))) errs.phone = t('f.errPhone')
    setErrors(errs)
    if (Object.keys(errs).length) return
    setState('sending')
    await submitInquiry('quote', { sku: product.sku, ...Object.fromEntries(fd) })
    setState('done')
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby={`${id}-title`}
      className="m-auto w-[min(92vw,520px)] rounded-[1.25rem] bg-paper p-0 text-ink-900 shadow-2xl backdrop:bg-ink-950/60"
    >
      <div className="flex items-start justify-between gap-4 border-b border-ink-200 p-6">
        <div>
          <h2 id={`${id}-title`} className="text-3xl font-extrabold uppercase">{t('f.quoteTitle')}</h2>
          <p className="mt-1 text-sm text-ink-500">{t('f.quoteLead')}</p>
        </div>
        <button type="button" onClick={onClose} aria-label={t('nav.close')} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full hover:bg-ink-100">
          <IconClose />
        </button>
      </div>

      {state === 'done' ? (
        <div className="p-8 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success-50 text-success-600"><IconCheck className="h-7 w-7" /></span>
          <p className="mt-4 text-2xl font-bold">{t('f.successTitle')}</p>
          <p className="mt-2 text-ink-700">{t('f.successBody')}</p>
          <button type="button" onClick={onClose} className={`${btn('dark')} mt-6`}>{t('nav.close')}</button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="grid gap-4 p-6">
          <Field id={`${id}-product`} label={t('f.product')}>
            <input id={`${id}-product`} name="product" readOnly value={`${product.sku} · ${l(product.name)}`} className={`${inputCls} bg-ink-50 font-semibold`} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id={`${id}-name`} label={t('f.name')} required error={errors.name}>
              <input id={`${id}-name`} name="name" autoComplete="name" className={inputCls} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-err` : undefined} />
            </Field>
            <Field id={`${id}-phone`} label={t('f.phone')} required error={errors.phone}>
              <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" placeholder="010 1234 5678" className={inputCls} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}-phone-err` : undefined} />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
            <Field id={`${id}-company`} label={t('f.qty')}>
              <input id={`${id}-company`} name="qty" type="number" min={1} inputMode="numeric" dir="ltr" placeholder="100" className={inputCls} />
            </Field>
            <Field id={`${id}-co`} label={t('f.company')}>
              <input id={`${id}-co`} name="company" autoComplete="organization" className={inputCls} />
            </Field>
          </div>
          <Field id={`${id}-msg`} label={t('f.message')}>
            <textarea id={`${id}-msg`} name="message" className={textareaCls} />
          </Field>
          <button type="submit" disabled={state === 'sending'} className={`${btn('primary', 'lg')} w-full`}>
            {state === 'sending' ? t('f.sending') : t('f.send')}
          </button>
        </form>
      )}
    </dialog>
  )
}
