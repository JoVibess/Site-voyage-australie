import { notFound } from 'next/navigation'
import { getPage } from '@/lib/content'
import { PageView } from '@/components/PageView'
import { isLocale } from '@/i18n/shared'
import { pageMetadata } from '@/i18n/metadata'

type Props = { params: Promise<{ locale: string; slug: string }> }
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  return pageMetadata(await getPage(slug, locale), locale, slug)
}
export default async function Page({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale) || slug === 'accueil') notFound()
  const page = await getPage(slug, locale)
  if (!page) notFound()
  return <PageView page={page} locale={locale} />
}
