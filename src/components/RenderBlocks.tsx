import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Page } from '@/payload-types'
import { MediaImage } from './MediaImage'
import { Video } from './Video'
import { Carousel } from './Carousel'

export function RenderBlocks({ blocks }: { blocks: Page['layout'] }) {
  return <div id="contenu">{blocks?.map((block, i) => {
    const key = block.id || i
    switch (block.blockType) {
      case 'richText': return <section className="section text-section" key={key}>{block.heading && <h2>{block.heading}</h2>}<RichText data={block.content} /></section>
      case 'imageText': return <section className={`section split ${block.position === 'right' ? 'split-reverse' : ''}`} key={key}><figure><MediaImage media={block.image} /></figure><div>{block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}{block.heading && <h2>{block.heading}</h2>}<RichText data={block.content} /></div></section>
      case 'image': return <section className="section" key={key}><figure className="wide-image"><MediaImage media={block.image} />{block.caption && <figcaption>{block.caption}</figcaption>}</figure></section>
      case 'video': return <section className="section" key={key}>{block.heading && <h2>{block.heading}</h2>}<Video url={block.url} title={block.heading || 'Vidéo'} poster={block.poster} />{block.caption && <p className="caption">{block.caption}</p>}</section>
      case 'carousel': return <section className="section" key={key}>{block.heading && <h2>{block.heading}</h2>}<Carousel items={block.items} /></section>
      case 'gallery': return <section className="section" key={key}>{block.heading && <h2>{block.heading}</h2>}<div className={`gallery cols-${block.columns || '3'}`}>{block.items?.map((item, n) => <figure key={item.id || n}><MediaImage media={item.image} />{item.caption && <figcaption>{item.caption}</figcaption>}</figure>)}</div></section>
    }
  })}</div>
}
