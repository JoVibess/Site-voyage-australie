import type { Block } from 'payload'

export const Parcours: Block = {
  slug: 'parcours',
  interfaceName: 'ParcoursBlock',
  labels: { singular: 'Parcours', plural: 'Parcours' },
  fields: [
    { name: 'eyebrow', label: 'Surtitre', type: 'text', localized: true },
    { name: 'heading', label: 'Titre du parcours', type: 'text', localized: true, required: true },
    { name: 'introduction', label: 'Introduction', type: 'textarea', localized: true },
    { name: 'steps', label: 'Étapes de l’itinéraire', type: 'array', required: true, minRows: 1, maxRows: 20,
      admin: { description: 'Réordonner les étapes par glisser-déposer. Le tracé et les animations s’adaptent automatiquement au contenu.' },
      fields: [
        { name: 'title', label: 'Titre court de l’étape', type: 'text', localized: true, required: true, maxLength: 80 },
        { name: 'description', label: 'Description', type: 'richText', localized: true, required: true },
        { name: 'image', label: 'Image (facultative)', type: 'upload', relationTo: 'media' },
        { name: 'information', label: 'Information complémentaire', type: 'text', localized: true, admin: { description: 'Par exemple : une durée, une distance ou un lieu de rendez-vous.' } },
      ],
    },
  ],
}
