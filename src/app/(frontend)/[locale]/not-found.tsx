'use client'

import { useParams } from 'next/navigation'
import { isLocale, ui } from '@/i18n/shared'

export default function NotFound() {
  const params = useParams()
  const locale = isLocale(params.locale) ? params.locale : 'fr'
  return <main id="main" className="empty-state"><p>404</p><h1>{ui[locale].notFound}</h1><a className="button" href={`/${locale}`}>{ui[locale].backHome} ↗</a></main>
}
