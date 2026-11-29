import type { Page } from '../../src/payload-types'

const names = ['Lorem ipsum', 'Dolor sit amet', 'Consectetur', 'Adipiscing elit', 'Sed do eiusmod', 'Tempor incididunt', 'Ut labore', 'Dolore magna', 'Aliqua enim']
const descriptions = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
]

export const teamPage: Pick<Page, 'title' | 'slug' | 'hero' | 'layout' | 'seo'> = {
  title: 'L’équipe', slug: 'notre-equipe',
  hero: {
    variant: 'editorial', textPosition: 'left', eyebrow: 'L’équipe',
    heading: 'Lorem ipsum dolor.',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
    image: null, linkLabel: null, linkUrl: null,
  },
  layout: [{
    blockType: 'team', blockName: 'Trombinoscope',
    members: names.map((name, index) => ({
      name, role: 'Lorem ipsum · Dolor sit amet', photo: null,
      description: { root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children: [
        { type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', children: [
          { type: 'text', text: descriptions[index % descriptions.length], format: 0, detail: 0, mode: 'normal', style: '', version: 1 },
        ] },
      ] } },
    })),
  }],
  seo: { title: 'L’équipe — Voyage d’études Australie 2027', description: 'Découvrez les membres de l’équipe du voyage d’études BTS FED en Australie.' },
}
