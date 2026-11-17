import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'

export const getPage = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const result = await payload.find({ collection: 'pages', where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] }, depth: 2, limit: 1, overrideAccess: false })
  return result.docs[0] || null
})

export const getSettings = cache(async () => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'site-settings', overrideAccess: false })
})
