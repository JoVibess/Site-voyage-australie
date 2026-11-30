import type { Block } from 'payload'

export const Team: Block = {
  slug: 'team',
  interfaceName: 'TeamBlock',
  labels: { singular: 'Équipe — portraits', plural: 'Équipes — portraits' },
  fields: [
    { name: 'heading', label: 'Titre de la section (facultatif)', type: 'text', localized: true },
    { name: 'note', label: 'Note de présentation', type: 'textarea', localized: true },
    { name: 'members', label: 'Membres de l’équipe', type: 'array', minRows: 1, maxRows: 30, required: true,
      admin: { description: 'Réordonner les membres par glisser-déposer. Les portraits et textes alternent automatiquement.' },
      fields: [
        { name: 'name', label: 'Nom', type: 'text', required: true },
        { name: 'role', label: 'Rôle / formation', type: 'text', localized: true, required: true },
        { name: 'photo', label: 'Portrait', type: 'upload', relationTo: 'media', admin: { description: 'Privilégier un portrait vertical, avec le visage centré. Le cadre vintage est ajouté automatiquement.' } },
        { name: 'description', label: 'Courte présentation', type: 'richText', localized: true, required: true },
      ],
    },
  ],
}
