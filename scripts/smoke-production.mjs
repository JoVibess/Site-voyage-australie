import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import sharp from 'sharp'

if (new URL(process.env.DATABASE_URL).pathname !== '/australie_production_test') {
  throw new Error('Ce test est réservé à la base isolée australie_production_test.')
}
const origin = 'http://127.0.0.1:3000'
async function request(path, options) {
  const response = await fetch(`${origin}${path}`, options)
  assert.ok(response.ok, `${path}: HTTP ${response.status}`)
  return response
}
await request('/api/health')
if (!process.argv.includes('--verify')) {
  const account = { email: 'production-test@example.test', password: randomUUID(), name: 'Production test' }
  await request('/api/users/first-register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(account) })
  const login = await (await request('/api/users/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(account) })).json()
  assert.equal(login.user.role, 'admin')
  const headers = { Authorization: `JWT ${login.token}`, 'Content-Type': 'application/json' }
  const form = new FormData()
  form.set('_payload', JSON.stringify({ alt: 'Production smoke test' }))
  const png = await sharp({ create: { width: 8, height: 8, channels: 3, background: '#cccccc' } }).png().toBuffer()
  form.set('file', new Blob([png], { type: 'image/png' }), 'production-smoke.png')
  const media = await (await request('/api/media', { method: 'POST', headers: { Authorization: headers.Authorization }, body: form })).json()
  await request('/api/pages', { method: 'POST', headers, body: JSON.stringify({ title: 'Production smoke test', slug: 'production-smoke', hero: { variant: 'editorial', heading: 'Production smoke test' }, layout: [{ blockType: 'image', image: media.doc.id }], _status: 'published' }) })
  await request('/api/pages', { method: 'POST', headers, body: JSON.stringify({ title: 'Private draft', slug: 'private-smoke-draft', hero: { heading: 'Private draft' }, _status: 'draft' }) })
  assert.equal((await fetch(`${origin}/private-smoke-draft`)).status, 404)
  const forbidden = await fetch(`${origin}/api/pages`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: 'Forbidden' }) })
  assert.equal(forbidden.status, 403)
}
const page = await request('/production-smoke')
assert.ok((await page.text()).includes('Production smoke test'))
const { docs } = await (await request('/api/media?where[filename][equals]=production-smoke.png')).json()
assert.equal(docs.length, 1)
await request(new URL(docs[0].url, origin).pathname)
await request('/admin')
console.log('Production OK : santé, administration, page publiée et média accessibles.' + (process.argv.includes('--verify') ? ' Données conservées après remplacement du conteneur.' : ' Connexion, téléversement et confidentialité des brouillons vérifiés.'))
