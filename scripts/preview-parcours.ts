import assert from 'node:assert/strict'
import { getPayload } from 'payload'
import sharp from 'sharp'
import config from '../src/payload.config'

if (!process.env.DATABASE_URL || !new URL(process.env.DATABASE_URL).pathname.endsWith('_test')) throw new Error('Cette démonstration nécessite une base dédiée terminant par _test.')
const payload = await getPayload({ config })
const slug = 'test-parcours-preview'
const existing = await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1 })
if (process.argv.includes('--cleanup')) {
  for (const page of existing.docs) await payload.delete({ collection: 'pages', id: page.id })
  const images = await payload.find({ collection: 'media', where: { filename: { equals: 'test-parcours-preview.webp' } } })
  for (const image of images.docs) await payload.delete({ collection: 'media', id: image.id })
} else if (!existing.totalDocs) {
  const text = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
  const rich = (value: string) => ({ root: { type: 'root', format: '' as const, indent: 0, version: 1, direction: 'ltr' as const, children: [{ type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', children: [{ type: 'text', text: value, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }] }] } })
  const buffer = await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#b9bfa6"/><circle cx="620" cy="180" r="90" fill="#f1dcad"/><path d="M0 500Q230 100 500 480T900 400V600H0Z" fill="#63765b"/></svg>')).webp().toBuffer()
  const media = await payload.create({ collection: 'media', data: { alt: 'Lorem ipsum' }, file: { name: 'test-parcours-preview.webp', data: buffer, size: buffer.length, mimetype: 'image/webp' } })
  const page = await payload.create({ collection: 'pages', data: {
    slug, title: 'Lorem ipsum', _status: 'published', hero: { heading: 'Lorem ipsum.', description: text, linkLabel: 'Lorem ipsum', linkUrl: '#contenu' },
    layout: [
      { blockType: 'parcours', eyebrow: 'Lorem ipsum', heading: 'Lorem ipsum dolor sit amet.', introduction: text, steps: [
        { title: 'Lorem ipsum.', description: rich(text), information: 'Lorem ipsum · 01' },
        { title: 'Dolor sit amet.', description: rich(text), image: media.id },
        { title: 'Consectetur adipiscing.', description: rich(`${text} ${text}`), information: 'Lorem ipsum · 03' },
        { title: 'Sed do eiusmod.', description: rich(text), image: media.id },
      ] },
      { blockType: 'parcours', heading: 'Lorem ipsum.', steps: [{ title: 'Lorem ipsum dolor.', description: rich(text) }] },
    ],
  } })
  const stored = await payload.findByID({ collection: 'pages', id: page.id, overrideAccess: false, depth: 2 })
  assert.equal(stored.layout?.[0]?.blockType, 'parcours')
  if (stored.layout?.[0]?.blockType === 'parcours') {
    assert.equal(stored.layout[0].steps.length, 4)
    assert.equal(typeof stored.layout[0].steps[1].image, 'object')
  }
  console.log('Parcours enregistré et relu : 4 étapes, image, texte enrichi, informations et deuxième instance à une étape.')
}
await payload.destroy()
process.exit(0)
