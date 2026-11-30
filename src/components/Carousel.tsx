'use client'

import { ui, type Locale } from '@/i18n/shared'

import { useState } from 'react'
import type { CarouselBlock } from '@/payload-types'
import { MediaImage } from './MediaImage'

export function Carousel({ items, locale = 'fr' }: { items: CarouselBlock['items']; locale?: Locale }) {
  const [active, setActive] = useState(0)
  if (!items?.length) return null
  const index = Math.min(active, items.length - 1)
  const item = items[index]
  return <div className="carousel" role="region" aria-roledescription={ui[locale].carousel} aria-label={ui[locale].gallery}>
    <figure><MediaImage media={item.image} />{item.caption && <figcaption>{item.caption}</figcaption>}</figure>
    <div className="carousel-controls"><span aria-live="polite">{index + 1} / {items.length}</span><div><button aria-label={ui[locale].previous} disabled={items.length < 2} onClick={() => setActive((index - 1 + items.length) % items.length)}>←</button><button aria-label={ui[locale].next} disabled={items.length < 2} onClick={() => setActive((index + 1) % items.length)}>→</button></div></div>
  </div>
}
