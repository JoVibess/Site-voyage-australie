import { localizeLinks, type Locale } from '@/i18n/shared'
import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'

export const getPage = cache(async (slug: string, locale: Locale = 'fr') => {
  const payload = await getPayload({ config })
  const result = await payload.find({ collection: 'pages', locale, where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] }, depth: 2, limit: 1, overrideAccess: false })
  return result.docs[0] ? localizeLinks(result.docs[0], locale) : null
})

export const getSettings = cache(async (locale: Locale = 'fr') => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'site-settings', locale, overrideAccess: false })
})
