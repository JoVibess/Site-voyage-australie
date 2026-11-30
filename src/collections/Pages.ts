import type { CollectionConfig } from 'payload'
import { blocks } from '../blocks'
import { isEditor, publishedOrEditor } from '../lib/access'
import { safeHref } from '../lib/urls'

export const Pages: CollectionConfig = {
  slug: 'pages', labels: { singular: 'Page', plural: 'Pages' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'slug', '_status', 'updatedAt'] },
  access: { read: publishedOrEditor, create: isEditor, update: isEditor, delete: isEditor },
  versions: { drafts: true, maxPerDoc: 30 },
  fields: [
    { name: 'title', label: 'Titre de la page', type: 'text', localized: true, required: true },
    { name: 'slug', label: 'Adresse de la page', type: 'text', unique: true, required: true, index: true, admin: { description: 'Utiliser accueil pour la page d’accueil. Exemple : notre-voyage.' }, validate: (value: string | null | undefined) => Boolean(value && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && !['admin', 'api'].includes(value)) || 'Utilisez des minuscules, chiffres et tirets. admin et api sont réservés.' },
    { name: 'hero', label: 'Bannière d’introduction', type: 'group', fields: [
      { name: 'variant', label: 'Présentation', type: 'select', defaultValue: 'banner', options: [{ label: 'Bannière avec image', value: 'banner' }, { label: 'Introduction épurée, sans image', value: 'editorial' }] },
      { name: 'textPosition', label: 'Position du texte', type: 'select', defaultValue: 'left', options: [{ label: 'À gauche', value: 'left' }, { label: 'Centré', value: 'center' }], admin: { description: 'Aligne le surtitre, le titre, l’introduction et le bouton, sur ordinateur et mobile.' } },
      { name: 'eyebrow', label: 'Surtitre', type: 'text', localized: true },
      { name: 'heading', label: 'Grand titre', type: 'text', localized: true, required: true },
      { name: 'description', label: 'Introduction', type: 'textarea', localized: true },
      { name: 'image', label: 'Image de fond', type: 'upload', relationTo: 'media' },
      { name: 'linkLabel', label: 'Texte du bouton', type: 'text', localized: true },
      { name: 'linkUrl', label: 'Destination du bouton', type: 'text', validate: (value: string | null | undefined) => !value || safeHref(value) !== '#' || 'Utilisez une adresse HTTPS, un chemin /page ou une ancre #contenu.' },
    ] },
    { name: 'layout', label: 'Blocs de construction', type: 'blocks', blocks },
    { name: 'seo', label: 'Référencement', type: 'group', fields: [
      { name: 'title', label: 'Titre SEO', type: 'text', localized: true, maxLength: 70 },
      { name: 'description', label: 'Description SEO', type: 'textarea', localized: true, maxLength: 170 },
    ] },
  ],
}
