import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { studentNames, teacherNames } from './content/team'
import type { Page, TeamBlock } from '../src/payload-types'

const payload = await getPayload({ config })
try {
  const { docs } = await payload.find({ collection: 'pages', where: { slug: { equals: 'notre-equipe' } }, depth: 0, draft: true, limit: 1 })
  const existing = docs[0]
  assert.ok(existing, 'Page Équipe introuvable.')
  const groups = existing.layout?.filter(block => block.blockType === 'team') || []
  const members = groups.flatMap(group => group.members)
  assert.equal(members.length, 9, 'Vérifier les membres existants avant de mettre à jour les neuf présentations.')
  assert.ok(groups.length === 1 || (groups.length === 2 && groups[0].members.length === 7 && groups[1].members.length === 2))
  console.log('Présentations existantes :', members.map(member => ({ name: member.name, photo: Boolean(member.photo) })))
  if (process.argv.includes('--apply')) {
    const backup = join(tmpdir(), `australie-team-before-roster-${Date.now()}.json`)
    await writeFile(backup, JSON.stringify(existing, null, 2), { mode: 0o600 })
    const students: TeamBlock = {
      ...groups[0], blockName: 'Les étudiants', heading: 'Les étudiants',
      members: studentNames.map((name, index) => ({ ...members[index], name, role: 'BTS FED' })),
    }
    const teachers: TeamBlock = {
      ...groups[1], blockType: 'team', blockName: 'Les enseignants accompagnateurs', heading: 'Les enseignants accompagnateurs',
      members: teacherNames.map((name, index) => ({ ...members[index + 7], name, role: 'Enseignant accompagnateur' })),
    }
    let inserted = false
    const layout = existing.layout!.flatMap<NonNullable<Page['layout']>[number]>(block => {
      if (block.blockType !== 'team') return [block]
      if (inserted) return []
      inserted = true
      return [students, teachers]
    })
    await payload.update({ collection: 'pages', id: existing.id, data: { layout, _status: 'published' } })
    const updated = await payload.findByID({ collection: 'pages', id: existing.id, depth: 0 })
    const saved = updated.layout!.filter(block => block.blockType === 'team')
    assert.deepEqual(saved.map(group => group.members.map(member => member.name)), [studentNames, teacherNames])
    assert.deepEqual(saved.flatMap(group => group.members.map(member => member.photo)), members.map(member => member.photo))
    assert.deepEqual(saved.flatMap(group => group.members.map(member => member.description)), members.map(member => member.description))
    console.log(`Équipe publiée : sept étudiants et deux enseignants. Photos et descriptions préservées. Sauvegarde : ${backup}`)
  } else {
    console.log('Aperçu uniquement. Ajouter --apply pour publier les noms et les deux sections.')
  }
} finally {
  await payload.destroy()
}
process.exit(0)
