import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { teamPage } from './content/team'

if (!process.argv.includes('--apply')) {
  console.log('Aperçu : remplacer uniquement notre-equipe par une introduction épurée, sept étudiants et deux enseignants avec descriptions lorem ipsum. Ajouter --apply pour publier.')
  process.exit(0)
}
const payload = await getPayload({ config })
try {
  const result = await payload.find({ collection: 'pages', where: { slug: { equals: 'notre-equipe' } }, depth: 0, draft: true, limit: 1 })
  const existing = result.docs[0]
  assert.ok(existing, 'La page Équipe doit déjà exister.')
  const backup = join(tmpdir(), `australie-team-before-redesign-${Date.now()}.json`)
  await writeFile(backup, JSON.stringify(existing, null, 2), { mode: 0o600 })
  await payload.update({ collection: 'pages', id: existing.id, data: { ...teamPage, _status: 'published' } })
  const page = await payload.findByID({ collection: 'pages', id: existing.id, depth: 1 })
  assert.equal(page.hero.variant, 'editorial')
  assert.equal(page.layout?.length, 2)
  const groups = page.layout?.filter(block => block.blockType === 'team') || []
  assert.deepEqual(groups.map(group => group.members.length), [7, 2])
  assert.ok(groups.every(group => group.members.every(member => !member.photo)))
  console.log(`Page Équipe publiée : 9 encarts sans image. Sauvegarde : ${backup}`)
} finally {
  await payload.destroy()
}
process.exit(0)
