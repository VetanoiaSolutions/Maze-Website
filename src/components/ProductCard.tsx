import { Link } from 'react-router-dom'
import { categoryById, type Product } from '../data/catalog'
import { useLang } from '../i18n'
import ProductMedia from './ProductMedia'
import { IconArrow } from './Icons'

export default function ProductCard({ product }: { product: Product }) {
  const { l, t, to } = useLang()
  const cat = categoryById(product.category)
  return (
    <Link
      to={to(`/products/${product.slug}`)}
      className="group flex w-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-ink-200 bg-white transition-[border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-ink-300 hover:shadow-[0_18px_40px_-24px_rgb(23_24_27/0.45)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-ink-100 [container-type:inline-size]">
        <div className="h-full w-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]">
          <ProductMedia product={product} />
        </div>
        {product.status === 'coming-soon' && (
          <span className="absolute start-3 top-3 rounded-full bg-ink-900 px-2.5 py-1 text-xs font-bold text-white">{t('p.comingSoon')}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-ink-500">
          <span className="truncate">{cat && l(cat.name)}</span>
          <span className="ltr-nums shrink-0 rounded bg-ink-100 px-1.5 py-0.5 text-ink-700">{product.sku}</span>
        </div>
        <h3 className="text-xl font-bold text-ink-900">{l(product.name)}</h3>
        <p className="text-sm text-ink-500">{l(product.tagline)}</p>
        <span className="mt-auto flex items-center gap-1.5 pt-3 text-sm font-semibold text-orange-600">
          {t('p.view')}
          <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
        </span>
      </div>
    </Link>
  )
}
