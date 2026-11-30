import type { Block, Field } from 'payload'
import { youtubeID } from '../lib/urls'
import { Parcours } from './Parcours'
import { Team } from './Team'

const heading: Field = { name: 'heading', label: 'Titre', type: 'text', localized: true }
const caption: Field = { name: 'caption', label: 'Légende', type: 'text', localized: true }
const image: Field = { name: 'image', label: 'Image', type: 'upload', relationTo: 'media', required: true }
const items: Field = { name: 'items', label: 'Images', type: 'array', minRows: 1, maxRows: 24, required: true, fields: [image, caption] }

export const blocks: Block[] = [
  Parcours,
  Team,
  { slug: 'richText', interfaceName: 'TextBlock', labels: { singular: 'Texte enrichi', plural: 'Textes enrichis' }, fields: [heading, { name: 'content', label: 'Contenu', type: 'richText', localized: true, required: true }] },
  { slug: 'imageText', interfaceName: 'ImageTextBlock', labels: { singular: 'Image et texte', plural: 'Images et textes' }, fields: [image, { name: 'eyebrow', label: 'Surtitre', type: 'text', localized: true }, heading, { name: 'content', label: 'Contenu', type: 'richText', localized: true, required: true }, { name: 'position', label: 'Position de l’image', type: 'select', defaultValue: 'left', admin: { description: 'En haut ou en bas : l’image occupe toute la largeur du bloc.' }, options: [{ label: 'À gauche', value: 'left' }, { label: 'À droite', value: 'right' }, { label: 'En haut', value: 'top' }, { label: 'En bas', value: 'bottom' }] }] },
  { slug: 'video', interfaceName: 'VideoBlock', labels: { singular: 'Vidéo YouTube', plural: 'Vidéos YouTube' }, fields: [heading, { name: 'url', label: 'Lien YouTube (HTTPS)', type: 'text', required: true, validate: (value: string | null | undefined) => Boolean(value && youtubeID(value)) || 'Saisissez un lien YouTube valide (watch, youtu.be, shorts ou embed).' }, { name: 'poster', label: 'Image de couverture', type: 'upload', relationTo: 'media' }, caption] },
  { slug: 'image', interfaceName: 'ImageBlock', labels: { singular: 'Image seule', plural: 'Images seules' }, fields: [image, caption] },
  { slug: 'carousel', interfaceName: 'CarouselBlock', labels: { singular: 'Carrousel', plural: 'Carrousels' }, fields: [heading, items] },
  { slug: 'gallery', interfaceName: 'GalleryBlock', labels: { singular: 'Grille d’images', plural: 'Grilles d’images' }, fields: [heading, { name: 'columns', label: 'Colonnes sur ordinateur', type: 'select', defaultValue: '3', options: ['2', '3', '4'] }, items] },
]
