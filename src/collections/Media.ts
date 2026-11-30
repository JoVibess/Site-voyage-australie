import path from 'node:path'
import type { CollectionConfig } from 'payload'
import { isEditor } from '../lib/access'

export const Media: CollectionConfig = {
  slug: 'media', labels: { singular: 'Média', plural: 'Médiathèque' },
  access: { read: () => true, create: isEditor, update: isEditor, delete: isEditor },
  upload: {
    staticDir: path.resolve(process.env.MEDIA_DIR || 'media'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    imageSizes: [{ name: 'card', width: 800 }, { name: 'hero', width: 1920 }],
    adminThumbnail: 'card',
  },
  fields: [
    { name: 'alt', label: 'Texte alternatif (accessibilité)', type: 'text', localized: true, required: true },
    { name: 'credit', label: 'Crédit photographique', type: 'text' },
  ],
}
