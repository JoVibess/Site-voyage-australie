import { getPayload } from 'payload'
import sharp from 'sharp'
import config from '../src/payload.config'

const payload = await getPayload({ config })
const existing = await payload.find({ collection: 'pages', where: { slug: { equals: 'accueil' } }, limit: 1 })
if (existing.totalDocs) {
  console.log('La page accueil existe déjà : aucun contenu modifié.')
  await payload.destroy()
  process.exit(0)
}
const lorem = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
function rich(text: string) {
  return { root: { type: 'root', format: '' as const, indent: 0, version: 1, direction: 'ltr' as const, children: [{ type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }] }] } }
}
const palettes = [['#9ca98f', '#5c6d53', '#e5d7b6'], ['#d5b495', '#ac7155', '#f6e8c8'], ['#9caeaf', '#597c81', '#f1dcb0']]
const media = []
for (const [i, [bg, fg, sun]] of palettes.entries()) {
  const buffer = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000"><rect width="1600" height="1000" fill="${bg}"/><circle cx="1100" cy="300" r="150" fill="${sun}"/><path d="M0 750Q400 250 850 750T1700 600V1000H0Z" fill="${fg}"/><path d="M0 950Q400 500 900 900T1700 750V1000H0Z" fill="${bg}" opacity=".55"/></svg>`)).webp().toBuffer()
  const name = `lorem-${i + 1}.webp`
  const found = await payload.find({ collection: 'media', where: { filename: { equals: name } }, limit: 1 })
  media.push(found.docs[0] || await payload.create({ collection: 'media', data: { alt: 'Lorem ipsum dolor sit amet' }, file: { data: buffer, mimetype: 'image/webp', name, size: buffer.length } }))
}
await payload.create({ collection: 'pages', data: {
  title: 'Lorem ipsum', slug: 'accueil', _status: 'published',
  hero: { eyebrow: 'Lorem ipsum dolor', heading: 'Lorem ipsum dolor sit amet.', description: lorem.slice(0, 123), image: media[0].id, linkLabel: 'Lorem ipsum', linkUrl: '#contenu' },
  layout: [
    { blockType: 'richText', heading: 'Consectetur adipiscing elit.', content: rich(lorem) },
    { blockType: 'imageText', eyebrow: 'Lorem ipsum', heading: 'Sed do eiusmod tempor.', image: media[1].id, position: 'left', content: rich(lorem) },
    { blockType: 'image', image: media[2].id, caption: 'Lorem ipsum dolor sit amet.' },
    { blockType: 'carousel', heading: 'Ut enim ad minim veniam.', items: media.map((image) => ({ image: image.id, caption: 'Lorem ipsum dolor sit amet.' })) },
    { blockType: 'gallery', heading: 'Duis aute irure dolor.', columns: '3', items: media.map((image) => ({ image: image.id, caption: 'Lorem ipsum.' })) },
  ],
} })
// Do not overwrite an administrator's existing global configuration.
const settings = await payload.findGlobal({ slug: 'site-settings' })
if (!settings.navigation?.length) await payload.updateGlobal({ slug: 'site-settings', data: {
  name: 'Lorem ipsum', tagline: 'Lorem ipsum dolor sit amet.', footerText: lorem,
  navigation: [{ label: 'Lorem ipsum', href: '/' }, { label: 'Dolor sit amet', href: '/#contenu' }],
} })
console.log('Page lorem ipsum publiée : 5 blocs et 3 images de démonstration. Le bloc YouTube est disponible dans Payload ; ajoutez votre propre lien.')
await payload.destroy()
process.exit(0)
