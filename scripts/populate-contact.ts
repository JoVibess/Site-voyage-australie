import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { contactPage } from './content/contact'

if (!process.argv.includes('--apply')) {
  console.log('Aperçu : remplacer uniquement nous-contacter par une page sans bannière, des coordonnées fictives et un court résumé du voyage. Ajouter --apply pour publier.')
  process.exit(0)
}
const payload = await getPayload({ config })
try {
  const result = await payload.find({ collection: 'pages', where: { slug: { equals: 'nous-contacter' } }, depth: 0, draft: true, limit: 1 })
  const existing = result.docs[0]
  assert.ok(existing, 'La page Contact doit déjà exister.')
  const backup = join(tmpdir(), `australie-contact-before-redesign-${Date.now()}.json`)
  await writeFile(backup, JSON.stringify(existing, null, 2), { mode: 0o600 })
  await payload.update({ collection: 'pages', id: existing.id, data: { ...contactPage, _status: 'published' } })
  const page = await payload.findByID({ collection: 'pages', id: existing.id, depth: 1 })
  assert.equal(page.hero.variant, 'editorial')
  assert.equal(page.layout?.length, 2)
  assert.ok(page.layout?.every(block => block.blockType === 'richText'))
  assert.equal(page.hero.image, null)
  console.log(`Page Contact publiée avec des coordonnées fictives. Sauvegarde : ${backup}`)
} finally {
  await payload.destroy()
}
process.exit(0)
