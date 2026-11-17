import type { Page } from '@/payload-types'
import { safeHref } from '@/lib/urls'
import { MediaImage } from './MediaImage'
import { RenderBlocks } from './RenderBlocks'

export function PageView({ page }: { page: Page }) {
  return <main id="main"><section className={`hero${page.hero.textPosition === 'center' ? ' hero--center' : ''}`}><div className="hero-image"><MediaImage media={page.hero.image} priority /></div><div className="hero-shade" /><div className="hero-content"><p className="eyebrow">{page.hero.eyebrow}</p><h1>{page.hero.heading}</h1>{page.hero.description && <p className="hero-description">{page.hero.description}</p>}{page.hero.linkLabel && page.hero.linkUrl && <a className="button" href={safeHref(page.hero.linkUrl)}>{page.hero.linkLabel}<span aria-hidden="true">↗</span></a>}</div><span className="hero-index" aria-hidden="true">01 — 06</span></section><RenderBlocks blocks={page.layout} /></main>
}
