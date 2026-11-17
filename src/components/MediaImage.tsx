import type { Media } from '@/payload-types'

export function MediaImage({ media, priority = false }: { media?: number | Media | null; priority?: boolean }) {
  if (!media || typeof media === 'number' || !media.url) return <div className="image-placeholder" aria-hidden="true"><span>◯</span></div>
  return <img src={media.url} alt={media.alt} width={media.width || undefined} height={media.height || undefined} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} />
}
