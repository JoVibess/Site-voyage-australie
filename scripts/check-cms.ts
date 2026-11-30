import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { teamPage } from './content/team'

if (process.env.NODE_ENV === 'production') throw new Error('Ce test écrit des données temporaires : utiliser une base de développement.')
const payload = await getPayload({ config })
const suffix = randomUUID()
const created: { collection: 'users' | 'pages'; id: number }[] = []
try {
  assert.equal((await payload.count({ collection: 'users' })).totalDocs, 0, 'Utiliser une base de test sans utilisateurs.')
  // Explicitly local integration data, cleaned at the end; no credentials are logged.
  const admin = await payload.create({ collection: 'users', data: { name: 'Test admin', email: `admin-${suffix}@example.test`, password: randomUUID(), role: 'admin' } })
  created.push({ collection: 'users', id: admin.id })
  const adminUser = { ...admin, collection: 'users' as const }
  const editor = await payload.create({ collection: 'users', user: adminUser, overrideAccess: false, data: { name: 'Test editor', email: `editor-${suffix}@example.test`, password: randomUUID(), role: 'editor' } })
  created.push({ collection: 'users', id: editor.id })
  const editorUser = { ...editor, collection: 'users' as const }
  await assert.rejects(payload.create({ collection: 'users', user: editorUser, overrideAccess: false, data: { name: 'Denied', email: `denied-${suffix}@example.test`, password: randomUUID(), role: 'editor' } }))
  const updated = await payload.update({ collection: 'users', id: editor.id, user: editorUser, overrideAccess: false, data: { role: 'admin' } })
  assert.equal(updated.role, 'editor')
  const page = await payload.create({ collection: 'pages', user: editorUser, overrideAccess: false, data: { ...teamPage, title: 'Lorem ipsum test', slug: `test-${suffix}`, _status: 'draft' } })
  created.push({ collection: 'pages', id: page.id })
  assert.equal((await payload.find({ collection: 'pages', overrideAccess: false, where: { id: { equals: page.id } } })).totalDocs, 0)
  await payload.update({ collection: 'pages', id: page.id, user: editorUser, overrideAccess: false, data: { _status: 'published' } })
  assert.equal((await payload.find({ collection: 'pages', overrideAccess: false, where: { id: { equals: page.id } } })).totalDocs, 1)
  await payload.update({ collection: 'pages', id: page.id, locale: 'en', user: editorUser, overrideAccess: false, data: { title: 'Our team', hero: { ...page.hero, heading: 'Our study trip team' }, layout: page.layout } })
  assert.equal((await payload.findByID({ collection: 'pages', id: page.id, locale: 'en', fallbackLocale: false })).hero.heading, 'Our study trip team')
  assert.equal((await payload.findByID({ collection: 'pages', id: page.id, locale: 'fr' })).hero.heading, teamPage.hero.heading)
  await payload.update({ collection: 'pages', id: page.id, user: editorUser, overrideAccess: false, draft: true, data: { title: 'Unpublished edit', _status: 'draft' } })
  const publicPage = await payload.findByID({ collection: 'pages', id: page.id, overrideAccess: false })
  assert.equal(publicPage.title, 'Lorem ipsum test')
  assert.equal(publicPage.hero.variant, 'editorial')
  const team = publicPage.layout?.[0]
  assert.equal(team?.blockType, 'team')
  if (team?.blockType === 'team') {
    assert.equal(team.members.length, 7)
    assert.equal(team.members[0].name, 'Alperen EKINCI')
    assert.equal(team.members.at(-1)?.name, 'Alexis Morel')
    assert.ok(team.members.every(member => !member.photo))
  }
  const teachers = publicPage.layout?.[1]
  assert.equal(teachers?.blockType, 'team')
  if (teachers?.blockType === 'team') {
    assert.deepEqual(teachers.members.map(member => member.name), ['Jean François BERNAT', 'Jérôme GIANETTA'])
  }
  await assert.rejects(payload.updateGlobal({ slug: 'site-settings', user: editorUser, overrideAccess: false, data: { name: 'Denied' } }))
  await assert.rejects(payload.create({ collection: 'pages', overrideAccess: false, data: { title: 'Denied', slug: `denied-${suffix}`, hero: { heading: 'Denied' } } }))
  console.log('CMS OK : comptes, rôles, refus d’escalade, brouillons privés, publication et version publique préservée.')
} finally {
  for (const item of created.reverse()) await payload.delete({ collection: item.collection, id: item.id, overrideAccess: true })
  await payload.destroy()
}
process.exit(0)
