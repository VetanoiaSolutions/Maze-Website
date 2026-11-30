import { Link } from 'react-router-dom'
import type { ComponentProps, ReactNode } from 'react'

/* Shared primitives. Everything uses theme tokens (no raw hex). */

type BtnVariant = 'primary' | 'dark' | 'outline' | 'ghost' | 'whatsapp' | 'light'
type BtnSize = 'md' | 'lg'

export const btn = (variant: BtnVariant = 'primary', size: BtnSize = 'md') =>
  [
    'inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap select-none',
    'transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-out-expo)]',
    'active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none',
    size === 'lg' ? 'h-13 px-6 text-base rounded-[var(--radius-chip)]' : 'h-11 px-5 text-[0.9375rem] rounded-[var(--radius-chip)]',
    {
      primary: 'bg-orange-600 text-white hover:bg-orange-700',
      dark: 'bg-ink-900 text-white hover:bg-ink-950',
      outline: 'border-2 border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-white',
      ghost: 'text-ink-900 hover:bg-ink-100',
      whatsapp: 'bg-success-600 text-white hover:brightness-110',
      light: 'bg-white text-ink-900 hover:bg-orange-50',
    }[variant],
  ].join(' ')

export function ButtonLink({ to, variant, size, className = '', ...rest }: ComponentProps<typeof Link> & { variant?: BtnVariant; size?: BtnSize }) {
  return <Link to={to} className={`${btn(variant, size)} ${className}`} {...rest} />
}

export function Eyebrow({ children, tone = 'orange' }: { children: ReactNode; tone?: 'orange' | 'blue' | 'light' }) {
  const c = { orange: 'text-orange-600', blue: 'text-blue-600', light: 'text-orange-300' }[tone]
  return (
    <p className={`flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] ${c}`}>
      <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-current shadow-[0_0_0_4px_color-mix(in_oklab,currentColor_18%,transparent)]" />
      {children}
    </p>
  )
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
}

export function PageHeader({ eyebrow, title, lead, children }: { eyebrow?: ReactNode; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <header className="relative overflow-hidden border-b border-ink-200 bg-ink-50">
      <div aria-hidden className="maze-pattern pointer-events-none absolute inset-0 text-ink-200" />
      <Container className="relative py-12 sm:py-16">
        {eyebrow && <div className="rise mb-3"><Eyebrow>{eyebrow}</Eyebrow></div>}
        <h1 className="rise rise-1 max-w-3xl text-4xl font-extrabold uppercase text-ink-900 sm:text-6xl">{title}</h1>
        {lead && <p className="rise rise-2 mt-4 max-w-2xl text-lg text-ink-700">{lead}</p>}
        {children && <div className="rise rise-3 mt-6">{children}</div>}
      </Container>
    </header>
  )
}

/* ─── Form fields ─── */
const fieldBase =
  'w-full rounded-[var(--radius-chip)] border border-ink-300 bg-white px-3.5 text-ink-900 placeholder:text-ink-500 ' +
  'transition-colors focus:border-blue-500 focus:outline-none focus:ring-3 focus:ring-blue-100 aria-[invalid=true]:border-danger-600'

export function Field({ label, error, hint, required, children, id }: { label: string; error?: string; hint?: string; required?: boolean; children: ReactNode; id: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-ink-800">
        {label}
        {required && <span className="text-orange-600" aria-hidden> *</span>}
      </label>
      {children}
      {hint && !error && <p className="text-sm text-ink-500">{hint}</p>}
      {error && <p id={`${id}-err`} role="alert" className="text-sm font-medium text-danger-600">{error}</p>}
    </div>
  )
}

export const inputCls = `${fieldBase} h-12`
export const textareaCls = `${fieldBase} min-h-28 py-3`
const selectCls = `${fieldBase} h-12 appearance-none pe-10 cursor-pointer`

export function Select({ className = '', children, ...rest }: ComponentProps<'select'>) {
  return (
    <div className={`relative ${className}`}>
      <select className={selectCls} {...rest}>{children}</select>
      <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute end-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-500" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
    </div>
  )
}
