import { useLang } from '../i18n'
import { ButtonLink, Container } from '../components/ui'
import Logo from '../components/Logo'
import { usePageMeta } from '../usePageMeta'

export default function NotFound({ message }: { message?: string }) {
  const { t, to } = useLang()
  usePageMeta(t('404.title'))
  return (
    <Container className="flex flex-col items-center py-24 text-center">
      <Logo variant="mark" className="h-24 w-auto text-orange-500" />
      <p className="ltr-nums mt-6 font-display text-8xl font-extrabold text-ink-200">404</p>
      <h1 className="mt-2 text-4xl font-extrabold uppercase">{message ?? t('404.title')}</h1>
      <p className="mt-3 text-ink-500">{t('404.body')}</p>
      <div className="mt-8 flex gap-3">
        <ButtonLink to={to('/')} variant="primary">{t('404.cta')}</ButtonLink>
        <ButtonLink to={to('/products')} variant="outline">{t('nav.products')}</ButtonLink>
      </div>
    </Container>
  )
}
