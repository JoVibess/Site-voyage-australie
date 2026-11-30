import { notFound } from 'next/navigation'
import { getPage } from '@/lib/content'
import { PageView } from '@/components/PageView'
import { isLocale, ui } from '@/i18n/shared'
import { pageMetadata } from '@/i18n/metadata'

type Props = { params: Promise<{ locale: string }> }
export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return pageMetadata(await getPage('accueil', locale), locale)
}
export default async function Home({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const page = await getPage('accueil', locale)
  const t = ui[locale]
  if (!page) return <main id="main" className="empty-state"><p className="eyebrow">{t.setup}</p><h1>{t.firstPage}</h1><p>{t.setupText}</p><a className="button" href="/admin">{t.openPayload} ↗</a></main>
  return <PageView page={page} locale={locale} />
}
