
import { ui, type Locale } from '@/i18n/shared'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Page } from '@/payload-types'
import { MediaImage } from './MediaImage'
import { Video } from './Video'
import { Carousel } from './Carousel'
import { Parcours } from './Parcours'
import { Team } from './Team'
import './single-image.css'

export function RenderBlocks({ blocks, locale = 'fr' }: { blocks: Page['layout']; locale?: Locale }) {
  return <div id="contenu">{blocks?.map((block, i) => {
    const key = block.id || i
    switch (block.blockType) {
      case 'team': return <Team key={key} block={block} locale={locale} />
      case 'parcours': return <Parcours key={key} block={block} locale={locale} />
      case 'richText': return <section className="section text-section" key={key}>{block.heading && <h2>{block.heading}</h2>}<RichText data={block.content} /></section>
      case 'imageText': {
        const stacked = block.position === 'top' || block.position === 'bottom'
        const image = <figure><MediaImage media={block.image} /></figure>
        const content = <div>{block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}{block.heading && <h2>{block.heading}</h2>}<RichText data={block.content} /></div>
        return <section className={`section split ${stacked ? 'split-stacked' : block.position === 'right' ? 'split-reverse' : ''}`} key={key}>
          {block.position === 'bottom' ? <>{content}{image}</> : <>{image}{content}</>}
        </section>
      }
      case 'image': return <section className="section" key={key}><figure className="wide-image"><MediaImage media={block.image} />{block.caption && <figcaption>{block.caption}</figcaption>}</figure></section>
      case 'video': return <section className="section" key={key}>{block.heading && <h2>{block.heading}</h2>}<Video url={block.url} title={block.heading || ui[locale].video} locale={locale} poster={block.poster} />{block.caption && <p className="caption">{block.caption}</p>}</section>
      case 'carousel': return <section className="section" key={key}>{block.heading && <h2>{block.heading}</h2>}<Carousel items={block.items} locale={locale} /></section>
      case 'gallery': return <section className="section" key={key}>{block.heading && <h2>{block.heading}</h2>}<div className={`gallery cols-${block.columns || '3'}`}>{block.items?.map((item, n) => <figure key={item.id || n}><MediaImage media={item.image} />{item.caption && <figcaption>{item.caption}</figcaption>}</figure>)}</div></section>
    }
  })}</div>
}
