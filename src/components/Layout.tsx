import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useLang } from '../i18n'
import { SITE, waLink } from '../config'
import { CATEGORIES } from '../data/catalog'
import Logo from './Logo'
import { Container } from './ui'
import { FlagEG, FlagUK, IconClose, IconFacebook, IconInstagram, IconMenu, IconTiktok, IconWhatsApp } from './Icons'

const NAV = [
  { path: '/products', key: 'nav.products' },
  { path: '/stores', key: 'nav.stores' },
  { path: '/warranty', key: 'nav.warranty' },
  { path: '/wholesale', key: 'nav.b2b' },
  { path: '/about', key: 'nav.about' },
  { path: '/contact', key: 'nav.contact' },
] as const

/** Segmented EN | AR switch with flags; the active language is highlighted. */
function LangSwitch({ className = '' }: { className?: string }) {
  const { t, switchLang, lang } = useLang()
  const opts = [
    { code: 'en' as const, label: 'EN', Flag: FlagUK, name: 'English' },
    { code: 'ar' as const, label: 'AR', Flag: FlagEG, name: 'العربية' },
  ]
  return (
    <div role="group" aria-label={t('nav.switchLabel')} className={`inline-flex h-10 items-center gap-0.5 rounded-full border border-ink-200 bg-white p-1 ${className}`}>
      {opts.map(({ code, label, Flag, name }) => {
        const active = lang === code
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            aria-label={name}
            onClick={() => !active && switchLang()}
            className={`inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-bold tracking-wide transition-colors ${
              active ? 'bg-ink-900 text-white' : 'text-ink-700 hover:bg-ink-100'
            }`}
          >
            <span className="flex h-3.5 w-5 overflow-hidden rounded-[3px] ring-1 ring-ink-950/10">
              <Flag className="h-full w-full" />
            </span>
            <span dir="ltr">{label}</span>
          </button>
        )
      })}
    </div>
  )
}

function Header() {
  const { t, to } = useLang()
  const [open, setOpen] = useState(false)
  const loc = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [loc.pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Active tab: orange bar on the header's bottom edge
  const linkCls = ({ isActive }: { isActive: boolean }) =>
    [
      'relative flex h-full items-center px-3 text-[0.9375rem] font-semibold transition-colors',
      'after:absolute after:inset-x-3 after:-bottom-px after:h-[3px] after:rounded-t-full after:bg-orange-500 after:transition-transform after:duration-300 after:ease-[var(--ease-out-expo)]',
      isActive ? 'text-ink-900 after:scale-x-100' : 'text-ink-700 after:scale-x-0 hover:text-ink-900',
    ].join(' ')

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-paper/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link to={to('/')} className="shrink-0 text-orange-500" aria-label={`Maze, ${t('nav.home')}`}>
          <Logo variant="inline" className="h-9 w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden h-full items-stretch gap-1 self-stretch lg:flex">
          {NAV.map((n) => (
            <NavLink key={n.path} to={to(n.path)} className={linkCls}>
              {t(n.key)}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch className="hidden sm:inline-flex" />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-chip)] text-ink-900 hover:bg-ink-100 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label={t('nav.menu')}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <IconMenu />
          </button>
        </div>
      </Container>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={`fixed inset-0 z-50 overflow-hidden lg:hidden ${open ? '' : 'pointer-events-none invisible transition-[visibility] delay-[400ms]'}`}
        aria-hidden={!open}
      >
        <div className={`absolute inset-0 bg-ink-950/50 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} onClick={() => setOpen(false)} />
        <nav
          aria-label="Mobile"
          className={`absolute inset-y-0 end-0 flex w-[min(86vw,360px)] flex-col bg-paper shadow-2xl transition-transform duration-400 ease-[var(--ease-out-expo)] ${open ? 'translate-x-0' : 'ltr:translate-x-full rtl:-translate-x-full'}`}
        >
          <div className="flex h-16 items-center justify-between border-b border-ink-200 px-4">
            <Logo variant="inline" className="h-8 w-auto text-orange-500" />
            <button type="button" onClick={() => setOpen(false)} aria-label={t('nav.close')} className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-chip)] hover:bg-ink-100" tabIndex={open ? 0 : -1}>
              <IconClose />
            </button>
          </div>
          <ul className="flex flex-col p-2">
            {[{ path: '/', key: 'nav.home' as const }, ...NAV].map((n) => (
              <li key={n.path}>
                <NavLink
                  to={to(n.path)}
                  end={n.path === '/'}
                  tabIndex={open ? 0 : -1}
                  className={({ isActive }) => `flex h-13 items-center rounded-[var(--radius-chip)] px-4 font-display text-2xl font-bold uppercase ${isActive ? 'bg-orange-50 text-orange-600' : 'text-ink-900 hover:bg-ink-100'}`}
                >
                  {t(n.key)}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-auto border-t border-ink-200 p-4">
            <LangSwitch className="w-full justify-center" />
          </div>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  const { t, to, l, lang } = useLang()
  const year = new Date().getFullYear()
  const col = 'flex flex-col gap-2.5 text-[0.9375rem]'
  const a = 'text-ink-300 transition-colors hover:text-white'
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink-900 text-ink-300">
      <div aria-hidden className="h-2 bg-orange-500" />
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Logo variant="stacked" className="h-20 w-auto self-start text-white" />
          <p className="max-w-xs">{t('ft.tagline')}</p>
          <div className="flex gap-2">
            {[
              { href: SITE.social.facebook, Icon: IconFacebook, label: 'Facebook' },
              { href: SITE.social.instagram, Icon: IconInstagram, label: 'Instagram' },
              { href: SITE.social.tiktok, Icon: IconTiktok, label: 'TikTok' },
            ].map(({ href, Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-700 text-white transition-colors hover:border-orange-500 hover:bg-orange-500">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        <div className={col}>
          <h2 className="mb-1 font-display text-lg font-bold uppercase text-white">{t('ft.explore')}</h2>
          {CATEGORIES.map((c) => (
            <Link key={c.id} to={to(`/products?category=${c.id}`)} className={a}>{l(c.name)}</Link>
          ))}
        </div>
        <div className={col}>
          <h2 className="mb-1 font-display text-lg font-bold uppercase text-white">{t('ft.support')}</h2>
          <Link to={to('/warranty')} className={a}>{t('nav.warranty')}</Link>
          <Link to={to('/stores')} className={a}>{t('nav.stores')}</Link>
          <Link to={to('/contact')} className={a}>{t('nav.contact')}</Link>
        </div>
        <div className={col}>
          <h2 className="mb-1 font-display text-lg font-bold uppercase text-white">{t('ft.company')}</h2>
          <Link to={to('/about')} className={a}>{t('nav.about')}</Link>
          <Link to={to('/wholesale')} className={a}>{t('nav.b2b')}</Link>
          <a href={`mailto:${SITE.email}`} className={a}>{SITE.email}</a>
          <span className="ltr-nums">{SITE.phone}</span>
        </div>
      </Container>
      <Container className="flex flex-col justify-between gap-2 border-t border-ink-800 py-6 text-sm sm:flex-row">
        <p>© {year} MGM Technology. {t('ft.rights')}</p>
        <p lang={lang}>Maze™</p>
      </Container>
    </footer>
  )
}

function WhatsAppFab() {
  const { t } = useLang()
  return (
    <a
      href={waLink(t('wa.greeting'))}
      target="_blank"
      rel="noreferrer"
      aria-label={t('wa.label')}
      className="group fixed bottom-5 end-5 z-30 inline-flex h-14 items-center gap-2 rounded-full bg-success-600 ps-4 pe-4 text-white shadow-[0_12px_30px_-10px_rgb(28_124_71/0.7)] transition-[transform,padding] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 sm:pe-5"
    >
      <IconWhatsApp className="h-7 w-7" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  )
}

export default function Layout() {
  const { t } = useLang()
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-white">
        {t('nav.skip')}
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
