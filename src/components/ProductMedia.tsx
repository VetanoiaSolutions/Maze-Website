import type { Product } from '../data/catalog'
import { useLang } from '../i18n'
import { CategoryIcon } from './Icons'
import Logo from './Logo'

/** Transparent cut-out packshots (.webp/.png) are contained; photos (.jpg) fill the frame. */
export const isCutout = (src: string) => /\.(webp|png)$/i.test(src)

/**
 * Real photo when we have one; otherwise a packaging-style tile
 * (box-white face, orange band, big spec number), so the catalog
 * still looks intentional while client photography is pending.
 */
export default function ProductMedia({ product, className = '', eager = false }: { product: Product; className?: string; eager?: boolean }) {
  const { l } = useLang()
  if (product.images[0]) {
    const src = product.images[0]
    const cutout = isCutout(src)
    return (
      <div className={`h-full w-full ${cutout ? 'bg-gradient-to-b from-ink-50 to-ink-100 p-[9%]' : ''}`}>
        <img
          src={src}
          alt={l(product.name)}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={`h-full w-full ${cutout ? 'object-contain drop-shadow-[0_18px_22px_rgb(23_24_27/0.22)]' : 'object-cover'} ${className}`}
        />
      </div>
    )
  }
  return (
    <div role="img" aria-label={l(product.name)} className={`relative flex h-full w-full flex-col overflow-hidden bg-gradient-to-br from-white to-ink-100 ${className}`}>
      <div className="flex items-start justify-between p-[7%]">
        <Logo variant="stacked" className="h-[16%] min-h-6 w-auto text-orange-500" />
        <span className="ltr-nums font-display text-[clamp(1.5rem,7cqw,3rem)] font-extrabold leading-none text-orange-500">{product.badge}</span>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <CategoryIcon id={product.category} className="h-[42%] w-[42%] text-ink-800" strokeWidth={1.1} />
      </div>
      <div className="flex items-center justify-between bg-orange-500 px-[7%] py-[4%] text-white">
        <span className="ltr-nums font-display text-lg font-bold tracking-wide">{product.sku}</span>
        <span aria-hidden className="h-1.5 w-10 rounded-full bg-white/60" />
      </div>
    </div>
  )
}
