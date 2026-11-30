import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { useLang } from '../i18n'
import { SITE, waLink } from '../config'
import { isEgyptMobile, submitInquiry } from '../lib/forms'
import { Container, Field, PageHeader, btn, inputCls, textareaCls } from '../components/ui'
import { IconCheck, IconClock, IconFacebook, IconInstagram, IconMail, IconPhone, IconPin, IconTiktok, IconWhatsApp } from '../components/Icons'
import { usePageMeta } from '../usePageMeta'

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 border-b border-ink-200 py-5 last:border-0">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-600">{icon}</span>
      <div>
        <p className="text-sm text-ink-500">{label}</p>
        <div className="font-semibold text-ink-900">{children}</div>
      </div>
    </li>
  )
}

export default function Contact() {
  const { t, l } = useLang()
  const id = useId()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  usePageMeta(t('c.title'), t('c.lead'))

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const errs: Record<string, string> = {}
    if (!String(fd.get('name')).trim()) errs.name = t('f.errRequired')
    if (!isEgyptMobile(String(fd.get('phone')))) errs.phone = t('f.errPhone')
    if (!String(fd.get('message')).trim()) errs.message = t('f.errRequired')
    setErrors(errs)
    if (Object.keys(errs).length) return
    setState('sending')
    await submitInquiry('contact', Object.fromEntries(fd))
    setState('done')
  }
  const err = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-err` : undefined })

  return (
    <>
      <PageHeader title={t('c.title')} lead={t('c.lead')} />
      <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_1.2fr]">
        <section>
          <ul>
            <Row icon={<IconWhatsApp className="h-5 w-5" />} label={t('c.whatsapp')}>
              <a href={waLink(t('wa.greeting'))} target="_blank" rel="noreferrer" className="ltr-nums hover:text-orange-600">+{SITE.whatsapp}</a>
            </Row>
            <Row icon={<IconPhone className="h-5 w-5" />} label={t('c.phone')}>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="ltr-nums hover:text-orange-600">{SITE.phone}</a>
            </Row>
            <Row icon={<IconMail className="h-5 w-5" />} label={t('c.email')}>
              <a href={`mailto:${SITE.email}`} className="hover:text-orange-600">{SITE.email}</a>
            </Row>
            <Row icon={<IconPin className="h-5 w-5" />} label={t('c.address')}>{l(SITE.address)}</Row>
            <Row icon={<IconClock className="h-5 w-5" />} label={t('c.hours')}>{t('c.hoursValue')}</Row>
          </ul>
          <div className="mt-6">
            <p className="text-sm font-semibold text-ink-500">{t('c.follow')}</p>
            <div className="mt-3 flex gap-2">
              {[
                { href: SITE.social.facebook, Icon: IconFacebook, label: 'Facebook' },
                { href: SITE.social.instagram, Icon: IconInstagram, label: 'Instagram' },
                { href: SITE.social.tiktok, Icon: IconTiktok, label: 'TikTok' },
              ].map(({ href, Icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink-900 text-white transition-colors hover:bg-orange-600">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-[1.25rem] border border-ink-200 bg-white p-6 sm:p-8" aria-labelledby="cf">
          <h2 id="cf" className="mb-6 text-3xl font-extrabold uppercase">{t('c.formTitle')}</h2>
          {state === 'done' ? (
            <div className="py-8 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success-50 text-success-600"><IconCheck className="h-7 w-7" /></span>
              <p className="mt-4 text-2xl font-bold">{t('f.msgSuccessTitle')}</p>
              <p className="mt-2 text-ink-700">{t('f.msgSuccessBody')}</p>
              <button type="button" onClick={() => setState('idle')} className={`${btn('outline')} mt-6`}>{t('f.another')}</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id={`${id}-name`} label={t('f.name')} required error={errors.name}>
                  <input id={`${id}-name`} name="name" autoComplete="name" className={inputCls} {...err('name')} />
                </Field>
                <Field id={`${id}-phone`} label={t('f.phone')} required error={errors.phone}>
                  <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" dir="ltr" autoComplete="tel" placeholder="010 1234 5678" className={inputCls} {...err('phone')} />
                </Field>
              </div>
              <Field id={`${id}-email`} label={t('f.email')}>
                <input id={`${id}-email`} name="email" type="email" dir="ltr" autoComplete="email" className={inputCls} />
              </Field>
              <Field id={`${id}-message`} label={t('f.message')} required error={errors.message}>
                <textarea id={`${id}-message`} name="message" className={textareaCls} {...err('message')} />
              </Field>
              <button type="submit" disabled={state === 'sending'} className={`${btn('primary', 'lg')} sm:justify-self-start`}>
                {state === 'sending' ? t('f.sending') : t('f.send')}
              </button>
            </form>
          )}
        </section>
      </Container>
    </>
  )
}
