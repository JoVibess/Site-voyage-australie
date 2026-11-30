'use client'

import { ui, type Locale } from '@/i18n/shared'

import { useState } from 'react'
import { youtubeID } from '@/lib/urls'
import type { Media } from '@/payload-types'
import { MediaImage } from './MediaImage'

export function Video({ url, title, poster, locale = 'fr' }: { url: string; title: string; poster?: number | Media | null; locale?: Locale }) {
  const [playing, setPlaying] = useState(false)
  const id = youtubeID(url)
  if (!id) return null
  return <div className="video-frame">{playing ? <iframe title={title} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : <button className="video-start" onClick={() => setPlaying(true)} aria-label={`${ui[locale].play}: ${title}`}>
    <MediaImage media={poster} /><span className="play-icon" aria-hidden="true">▶</span><span className="video-consent">{ui[locale].loadVideo}</span>
  </button>}</div>
}
