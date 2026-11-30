import type { Page, TeamBlock } from '../../src/payload-types'

export const studentNames = ['Alperen EKINCI', 'Haydan WILBAUX', 'Joey DECROIX', 'Elisa CAMP', 'Nassim', 'Kenzo Bouveret', 'Alexis Morel']
export const teacherNames = ['Jean François BERNAT', 'Jérôme GIANETTA']
const descriptions = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
]

export const teamPage: Pick<Page, 'title' | 'slug' | 'hero' | 'layout' | 'seo'> = {
  title: 'L’équipe', slug: 'notre-equipe',
  hero: {
    variant: 'editorial', textPosition: 'left', eyebrow: 'L’équipe',
    heading: 'Des parcours différents, un voyage commun',
    description: 'Sept étudiants issus de cursus différents et deux enseignants réunis autour d’un même projet. Chacun apporte son expérience, ses centres d’intérêt et ses aspirations professionnelles. Ce voyage en Australie sera l’occasion d’apprendre ensemble, de partager nos regards et d’enrichir le parcours de chacun.',
    image: null, linkLabel: null, linkUrl: null,
  },
  layout: [
    teamGroup('Les étudiants', studentNames, 'BTS FED'),
    teamGroup('Les enseignants accompagnateurs', teacherNames, 'Enseignant accompagnateur'),
  ],
  seo: { title: 'L’équipe — Voyage d’études Australie 2027', description: 'Découvrez les membres de l’équipe du voyage d’études BTS FED en Australie.' },
}

function teamGroup(heading: string, names: string[], role: string): TeamBlock {
  return {
    blockType: 'team', blockName: heading, heading,
    members: names.map((name, index) => ({
      name, role, photo: null,
      description: { root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children: [
        { type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', children: [
          { type: 'text', text: descriptions[index % descriptions.length], format: 0, detail: 0, mode: 'normal', style: '', version: 1 },
        ] },
      ] } },
    })),
  }
}
