import { useId, type SVGProps } from 'react'
import type { CategoryId } from '../data/catalog'

/* Maze icon set: 24px grid, 1.75 stroke, square-ish terminals echoing the maze mark. */
type P = SVGProps<SVGSVGElement>
const base = (p: P) => ({
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  ...p,
})

export const IconArrow = (p: P) => (
  <svg {...base(p)} className={`flip-rtl ${p.className ?? ''}`}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
export const IconChevron = (p: P) => (
  <svg {...base(p)} className={`flip-rtl ${p.className ?? ''}`}><path d="m9 6 6 6-6 6" /></svg>
)
export const IconSearch = (p: P) => (
  <svg {...base(p)}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
)
export const IconMenu = (p: P) => (
  <svg {...base(p)}><path d="M4 7h16M4 12h16M4 17h10" /></svg>
)
export const IconClose = (p: P) => (
  <svg {...base(p)}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
export const IconGlobe = (p: P) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5Z" /></svg>
)
export const IconPin = (p: P) => (
  <svg {...base(p)}><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></svg>
)
export const IconPhone = (p: P) => (
  <svg {...base(p)}><path d="M5 4h3.5l1.8 4.4-2.2 1.4a11 11 0 0 0 6.1 6.1l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4Z" /></svg>
)
export const IconClock = (p: P) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
)
export const IconMail = (p: P) => (
  <svg {...base(p)}><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
)
export const IconShield = (p: P) => (
  <svg {...base(p)}><path d="M12 3.5 5 6v5.5c0 4.3 3 7.6 7 9 4-1.4 7-4.7 7-9V6l-7-2.5Z" /><path d="m9 12 2.2 2.2L15.5 10" /></svg>
)
export const IconShieldX = (p: P) => (
  <svg {...base(p)}><path d="M12 3.5 5 6v5.5c0 4.3 3 7.6 7 9 4-1.4 7-4.7 7-9V6l-7-2.5Z" /><path d="m9.5 9.5 5 5M14.5 9.5l-5 5" /></svg>
)
export const IconBolt = (p: P) => (
  <svg {...base(p)}><path d="M13 3 5.5 13.5H12L11 21l7.5-10.5H12L13 3Z" /></svg>
)
export const IconChip = (p: P) => (
  <svg {...base(p)}><rect x="6.5" y="6.5" width="11" height="11" rx="1.5" /><path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3M10 10h4v4h-4z" /></svg>
)
export const IconCheck = (p: P) => (
  <svg {...base(p)}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
)
export const IconStore = (p: P) => (
  <svg {...base(p)}><path d="M4 9.5 5.5 4h13L20 9.5M4 9.5h16M4 9.5c0 1.4 1.1 2.5 2.7 2.5s2.6-1.1 2.6-2.5c0 1.4 1.1 2.5 2.7 2.5s2.7-1.1 2.7-2.5c0 1.4 1 2.5 2.6 2.5S20 10.9 20 9.5M5.5 12v8h13v-8M10 20v-4.5h4V20" /></svg>
)
export const IconTruck = (p: P) => (
  <svg {...base(p)}><path d="M3.5 6.5h10v10h-10zM13.5 10h4l3 3v3.5h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></svg>
)
export const IconZoom = (p: P) => (
  <svg {...base(p)}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2M11 8.5v5M8.5 11h5" /></svg>
)
export const IconFilter = (p: P) => (
  <svg {...base(p)}><path d="M4 6h16M7 12h10M10 18h4" /></svg>
)
export const IconInfo = (p: P) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8h.01" /></svg>
)

export const IconWhatsApp = (p: P) => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12.04 2.5a9.45 9.45 0 0 0-8.1 14.3L2.5 21.5l4.83-1.4A9.45 9.45 0 1 0 12.04 2.5Zm0 17.2a7.74 7.74 0 0 1-3.95-1.08l-.28-.17-2.87.83.84-2.8-.18-.29a7.75 7.75 0 1 1 6.44 3.51Zm4.25-5.8c-.23-.12-1.38-.68-1.6-.76-.21-.08-.37-.12-.52.12-.16.23-.6.76-.74.91-.13.16-.27.18-.5.06a6.33 6.33 0 0 1-3.15-2.75c-.24-.41.24-.38.68-1.26.08-.15.04-.29-.02-.4l-.71-1.72c-.19-.45-.38-.39-.52-.4h-.45a.86.86 0 0 0-.62.3 2.6 2.6 0 0 0-.82 1.94 4.52 4.52 0 0 0 .95 2.4 10.36 10.36 0 0 0 3.96 3.5c1.47.64 2.05.69 2.78.58.45-.07 1.38-.56 1.57-1.11.2-.55.2-1.02.14-1.12-.06-.1-.21-.16-.45-.28Z" />
  </svg>
)
export const IconFacebook = (p: P) => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}><path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.3-3.8 3.8v2.3H8v3h2.5V21h3Z" /></svg>
)
export const IconInstagram = (p: P) => (
  <svg {...base(p)}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.2 6.8h.01" /></svg>
)
export const IconTiktok = (p: P) => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}><path d="M16.6 3h-3v12.2a2.7 2.7 0 1 1-2.7-2.7c.3 0 .5 0 .8.1V9.5a5.8 5.8 0 1 0 4.9 5.7V9a7.3 7.3 0 0 0 4.2 1.3v-3A4.2 4.2 0 0 1 16.6 3Z" /></svg>
)

/* ─── Flags (language switch) ─── */
export const FlagUK = (p: P) => {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden {...p}>
      <clipPath id={`${id}s`}><path d="M0 0v30h60V0z" /></clipPath>
      <clipPath id={`${id}t`}><path d="M30 15h30v15zv15H0zH0V0zV0h30z" /></clipPath>
      <g clipPath={`url(#${id}s)`}>
        <path d="M0 0v30h60V0z" fill="#012169" />
        <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
        <path d="M0 0l60 30m0-30L0 30" clipPath={`url(#${id}t)`} stroke="#C8102E" strokeWidth="4" />
        <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  )
}
export const FlagEG = (p: P) => (
  <svg viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice" aria-hidden {...p}>
    <path fill="#CE1126" d="M0 0h30v6.67H0z" />
    <path fill="#fff" d="M0 6.67h30v6.66H0z" />
    <path fill="#000" d="M0 13.33h30V20H0z" />
    {/* simplified Eagle of Saladin */}
    <path fill="#C09300" d="M15 7.3c-.7 0-1 .5-1 1v.6l-1.6-.5.6 2.3 2 .9 2-.9.6-2.3-1.6.5v-.6c0-.5-.3-1-1-1z" />
  </svg>
)

/* ─── Category glyphs (custom tech iconography, BR-BRD-02) ─── */
export const CatMobileCharger = (p: P) => (
  <svg {...base(p)}><rect x="6" y="7" width="12" height="13" rx="2.5" /><path d="M9.5 7V3.5M14.5 7V3.5M10.5 11.5 9 14.5h3l-1.5 3" /></svg>
)
export const CatLaptopCharger = (p: P) => (
  <svg {...base(p)}><rect x="3.5" y="8" width="11" height="8" rx="2" /><path d="M14.5 12h3a3 3 0 0 1 3 3v5.5M3.5 12h-1M8 10.5 7 12.5h2.5l-1 2" /></svg>
)
export const CatCable = (p: P) => (
  <svg {...base(p)}><path d="M7 3.5v4M10 3.5v4M5.5 7.5h6v3.5a3 3 0 0 1-3 3v0a3 3 0 0 0-3 3v3.5" /><path d="M16 20.5v-4M13 20.5v-4M18.5 16.5h-7V13a3 3 0 0 1 3-3v0a3 3 0 0 0 3-3V3.5" /></svg>
)
export const CatMouse = (p: P) => (
  <svg {...base(p)}><rect x="6" y="3.5" width="12" height="17" rx="6" /><path d="M12 3.5v6M6 9.5h12" /><path d="M12 6v1.5" strokeWidth={2.5} /></svg>
)
export const CatKeyboard = (p: P) => (
  <svg {...base(p)}><rect x="2.5" y="6.5" width="19" height="11" rx="2" /><path d="M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M6 13.5h.01M18 13.5h.01M9 14h6" strokeWidth={2.2} /></svg>
)

export const CategoryIcon = ({ id, ...p }: P & { id: CategoryId }) => {
  const C = {
    'mobile-chargers': CatMobileCharger,
    'laptop-chargers': CatLaptopCharger,
    cables: CatCable,
    mice: CatMouse,
    keyboards: CatKeyboard,
  }[id]
  return <C {...p} />
}
