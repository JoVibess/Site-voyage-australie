import type { Page, TextBlock } from '../../src/payload-types'

const paragraph = (text: string) => ({
  type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr' as const,
  children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
})
const content = (children: ReturnType<typeof paragraph>[]): TextBlock => ({
  blockType: 'richText',
  content: { root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children } },
})

export const contactPage: Pick<Page, 'title' | 'slug' | 'hero' | 'layout' | 'seo'> = {
  title: 'Nous contacter', slug: 'nous-contacter',
  hero: {
    variant: 'editorial', textPosition: 'left', eyebrow: null,
    heading: 'Nous contacter',
    description: 'Une question, une proposition de visite ou l’envie d’échanger avec notre groupe ? Contactez-nous.',
    image: null, linkLabel: null, linkUrl: null,
  },
  layout: [
    {
      blockType: 'richText', blockName: 'Coordonnées',
      content: { root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children: [
        { ...paragraph(''), children: [{
          type: 'link', version: 3, format: '', indent: 0, direction: 'ltr',
          fields: { linkType: 'custom', url: 'mailto:voyage.australie@example.org', newTab: false },
          children: paragraph('voyage.australie@example.org').children,
        }] },
        paragraph('00 00 00 00 00'),
        paragraph('Coordonnées fictives, à remplacer prochainement.'),
      ] } },
    },
    {
      ...content([paragraph('Du 9 au 23 octobre 2027, sept étudiants en BTS FED et deux enseignants de la MFR à Cranves-Sales partiront dans la région de Sydney pour découvrir les systèmes frigorifiques, les pompes à chaleur et les installations de climatisation, et échanger avec des professionnels australiens.')]),
      blockType: 'richText', blockName: 'Résumé du voyage', heading: 'Le voyage en quelques mots',
    },
  ],
  seo: { title: 'Nous contacter — Voyage d’études Australie 2027', description: 'Contactez le groupe du voyage d’études BTS FED en Australie pour proposer une visite technique ou échanger sur le projet.' },
}
