import { getPayload } from 'payload'
import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import config from '../src/payload.config'
import { studyTripPages, studyTripSettings } from './content/study-trip'

const payload = await getPayload({ config })
try {
  const pages = await payload.find({ collection: 'pages', depth: 0, limit: 100, draft: true })
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const home = pages.docs.find(page => page.slug === 'accueil')
  const image = typeof home?.hero.image === 'number' ? home.hero.image : home?.hero.image?.id || null
  const content = studyTripPages(image)
  if (!process.argv.includes('--apply')) {
    console.log('Aperçu uniquement. Ajouter --apply pour remplacer et publier le contenu des quatre pages et leurs menus.')
    console.log(JSON.stringify(content.map(page => ({ title: page.title, slug: page.slug, blocks: page.layout?.length, steps: page.layout?.find(block => block.blockType === 'parcours')?.steps.length })), null, 2))
  } else {
    const published = await payload.find({ collection: 'pages', depth: 0, limit: 100, draft: false })
    const backup = join(tmpdir(), `australie-before-study-trip-${Date.now()}.json`)
    await writeFile(backup, JSON.stringify({ savedAt: new Date().toISOString(), pages: pages.docs, publishedPages: published.docs, settings }, null, 2), { mode: 0o600 })
    console.log(`Sauvegarde avant modification : ${backup}`)

    const transactionID = await payload.db.beginTransaction()
    if (!transactionID) throw new Error('Transaction indisponible : import annulé.')
    const req = { transactionID }
    try {
      for (const page of content) {
        const existing = pages.docs.find(item => item.slug === page.slug)
        const data = { ...page, _status: 'published' as const }
        const saved = existing
          ? await payload.update({ collection: 'pages', id: existing.id, data, req })
          : await payload.create({ collection: 'pages', data, req })
        const readback = await payload.findByID({ collection: 'pages', id: saved.id, depth: 0, draft: false, req })
        assert.equal(readback._status, 'published')
        assert.equal(readback.hero.heading, page.hero.heading)
        assert.equal(readback.layout?.length, page.layout?.length)
        if (page.slug !== 'notre-equipe') assert.equal(/lorem|ipsum/i.test(JSON.stringify(readback)), false)
        if (page.slug === 'le-voyage') {
          const route = readback.layout?.find(block => block.blockType === 'parcours')
          assert.equal(route?.steps.length, 11)
          assert.equal(route?.steps.at(-1)?.title, 'TAFE NSW — campus d’Ultimo')
        }
        console.log(`Page préparée : ${saved.title} (${saved.id})`)
      }
      await payload.updateGlobal({ slug: 'site-settings', data: studyTripSettings, req })
      const readback = await payload.findGlobal({ slug: 'site-settings', depth: 0, req })
      assert.deepEqual(readback.navigation?.map(link => link.label), ['Accueil', 'Le voyage', 'L’équipe', 'Nous contacter'])
      assert.equal(readback.email, 'voyage.australie@example.org')
      await payload.db.commitTransaction(transactionID)
      console.log('Import validé : quatre pages publiées, onze étapes sur Le voyage, menus et footer enregistrés.')
    } catch (error) {
      await payload.db.rollbackTransaction(transactionID)
      throw error
    }
  }
} finally {
  await payload.destroy()
}
process.exit(0)
