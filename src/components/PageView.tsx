
import { type Locale } from '@/i18n/shared'
import type { Page } from '@/payload-types'
import { safeHref } from '@/lib/urls'
import { HeroImage } from './HeroImage'
import { RenderBlocks } from './RenderBlocks'
import './team.css'
import './contact.css'

export function PageView({ page, locale = 'fr' }: { page: Page; locale?: Locale }) {
  if (page.hero.variant === 'editorial') return <main id="main" className={page.slug === 'nous-contacter' ? 'contact-page' : undefined}>
    <header className="editorial-intro">
      {page.hero.eyebrow && <p className="eyebrow">{page.hero.eyebrow}</p>}
      <h1>{page.hero.heading}</h1>
      {page.hero.description && <p className="editorial-intro-description">{page.hero.description}</p>}
    </header>
    <RenderBlocks blocks={page.layout} locale={locale} />
  </main>
  return <main id="main"><section className={`hero${page.hero.textPosition === 'center' ? ' hero--center' : ''}`}><HeroImage media={page.hero.image} /><div className="hero-shade" /><div className="hero-content"><p className="eyebrow">{page.hero.eyebrow}</p><h1>{page.hero.heading}</h1>{page.hero.description && <p className="hero-description">{page.hero.description}</p>}{page.hero.linkLabel && page.hero.linkUrl && <a className="button" href={safeHref(page.hero.linkUrl)}>{page.hero.linkLabel}<span aria-hidden="true">↗</span></a>}</div></section><RenderBlocks blocks={page.layout} locale={locale} /></main>
}
