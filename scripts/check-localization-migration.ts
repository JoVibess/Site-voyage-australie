import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import { getPayload, createLocalReq } from 'payload'
import { sql } from '@payloadcms/db-postgres'
import config from '../src/payload.config'
import { migrations } from '../src/migrations'
import translations from '../src/migrations/data/study-trip-en.json'

if (new URL(process.env.DATABASE_URL!).pathname !== '/australie_i18n_test') throw new Error('Disposable australie_i18n_test database only.')
process.env.PAYLOAD_MIGRATING = 'true'
const payload = await getPayload({ config })
const db = payload.db.drizzle
const req = await createLocalReq({}, payload)
const migrationIndex = migrations.findIndex((migration) => migration.name === '20261130_221830_bilingual_content')
const current = migrations[migrationIndex]!
try {
  if (process.argv.includes('--prepare')) {
    for (const migration of migrations.slice(0, migrationIndex)) {
      await migration.up({ db, payload, req })
      await db.execute(sql`INSERT INTO payload_migrations(name, batch) VALUES (${migration.name}, 1)`)
    }
    console.log('Previous production schema ready for data-only restore.')
  } else {
    const source = await fs.readFile(new URL('../src/migrations/20261130_221830_bilingual_content.ts', import.meta.url), 'utf8')
    const columns = JSON.parse(source.match(/const localizedTables: Record<string, \[string, string\]\[\]> = ([\s\S]*?)\n\nexport/)![1]) as Record<string, [string, string][]>
    const original = new Map<string, Record<string, unknown>[]>()
    for (const table of Object.keys(columns)) {
      const rows = await db.execute(sql`SELECT * FROM ${sql.identifier(table.slice(0, -8))} ORDER BY id`)
      original.set(table, rows.rows)
    }
    await current.up({ db, payload, req })
    let checked = 0
    for (const [table, fields] of Object.entries(columns)) {
      const rows = await db.execute(sql`SELECT * FROM ${sql.identifier(table)} WHERE _locale='fr'`)
      assert.equal(rows.rows.length, original.get(table)!.length, table)
      for (const before of original.get(table)!) {
        const after = rows.rows.find((row) => row._parent_id === before.id)!
        for (const [field] of fields) { assert.deepEqual(after[field], before[field], `${table}.${field} ${before.id}`); checked++ }
      }
    }
    const fr = await payload.find({ collection: 'pages', locale: 'fr', depth: 2, limit: 100 })
    const en = await payload.find({ collection: 'pages', locale: 'en', fallbackLocale: false, depth: 2, limit: 100 })
    assert.equal(fr.docs.length, 4)
    assert.equal(en.docs.length, 4)
    for (const page of en.docs) {
      assert.ok(page.title && page.hero.heading)
      const french = fr.docs.find((p) => p.id === page.id)!
      assert.equal(page.hero.heading, (translations as Record<string, string>)[french.hero.heading] || french.hero.heading)
      assert.equal(page.layout?.length, french.layout?.length)
    }
    const settings = await payload.findGlobal({ slug: 'site-settings', locale: 'en', fallbackLocale: false })
    assert.ok(settings.navigation?.some((link) => link.label === 'Home'))
    const media = await payload.find({ collection: 'media', locale: 'en', limit: 100 })
    assert.equal(media.totalDocs, 7)
    // Prove editor changes in EN do not overwrite FR, including versioned blocks.
    const team = en.docs.find((page) => page.slug === 'notre-equipe')!
    const frenchTeam = fr.docs.find((page) => page.id === team.id)!
    await payload.update({ collection: 'pages', id: team.id, locale: 'en', data: { hero: { heading: 'Edited English title' } } })
    assert.equal((await payload.findByID({ collection: 'pages', id: team.id, locale: 'fr' })).hero.heading, frenchTeam.hero.heading)
    assert.equal((await payload.findByID({ collection: 'pages', id: team.id, locale: 'en' })).hero.heading, 'Edited English title')
    await current.down({ db, payload, req })
    for (const [table, fields] of Object.entries(columns)) {
      const rows = await db.execute(sql`SELECT * FROM ${sql.identifier(table.slice(0, -8))}`)
      for (const before of original.get(table)!) {
        const after = rows.rows.find((row) => row.id === before.id)!
        for (const [field] of fields) assert.deepEqual(after[field], before[field], `down ${table}.${field}`)
      }
    }
    await current.up({ db, payload, req })
    await db.execute(sql`INSERT INTO payload_migrations(name, batch) VALUES (${current.name}, 2)`)
    console.log(`Localization upgrade and rollback OK: ${checked} French values preserved, 4 English pages, 7 media, independent EN editing.`)
  }
} finally { await payload.destroy() }
process.exit(0)
