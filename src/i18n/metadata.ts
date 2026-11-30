import type { Page } from '@/payload-types'
import type { Locale } from './shared'

export function pageMetadata(page: Page | null, locale: Locale, slug = '') {
  const origin = process.env.SITE_URL || 'http://localhost:3001'
  const path = slug ? `/${slug}` : ''
  return {
    title: page?.seo?.title || page?.title || (locale === 'en' ? 'Australia study trip' : 'Voyage d’études en Australie'),
    description: page?.seo?.description || undefined,
    alternates: {
      canonical: `${origin}/${locale}${path}`,
      languages: { fr: `${origin}/fr${path}`, en: `${origin}/en${path}`, 'x-default': `${origin}${path || '/'}` },
    },
  }
}
