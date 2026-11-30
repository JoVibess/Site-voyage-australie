import assert from 'node:assert/strict'
const origin = process.argv[2] || 'http://localhost:3102'
async function redirect(path, headers, expected) {
  const response = await fetch(origin + path, { headers, redirect: 'manual' })
  assert.equal(response.status, 307)
  assert.equal(new URL(response.headers.get('location'), origin).pathname, expected)
}
await redirect('/', { 'Accept-Language': 'en-GB,en;q=0.9,fr;q=0.5' }, '/en')
await redirect('/notre-equipe?from=test', { 'Accept-Language': 'fr-CH' }, '/fr/notre-equipe')
await redirect('/', { 'Accept-Language': 'en-US', Cookie: 'site-language=fr' }, '/fr')
await redirect('/', { 'Accept-Language': 'fr', Cookie: 'site-language=en' }, '/en')
for (const locale of ['fr','en']) {
  for (const slug of ['', '/le-voyage', '/notre-equipe', '/nous-contacter']) {
    const response = await fetch(`${origin}/${locale}${slug}`)
    assert.equal(response.status, 200, `${locale}${slug}`)
    const html = await response.text()
    assert.ok(html.includes(`<html lang="${locale}"`))
    assert.ok(html.includes(`href="/${locale}/le-voyage"`))
    assert.ok(html.includes(`href="/${locale}/notre-equipe"`))
    assert.ok(html.includes('hrefLang="en"') || html.includes('hrefLang="en"'.toLowerCase()))
    if (slug === '/le-voyage' && locale === 'en') assert.ok(html.includes('Eleven proposed stops'))
    if (slug === '/notre-equipe' && locale === 'en') assert.ok(html.includes('Different backgrounds, one shared journey'))
    if (slug === '/nous-contacter' && locale === 'en') assert.ok(html.includes('Get in touch.'))
    console.log(`OK ${locale}${slug || '/'}`)
  }
  assert.equal((await fetch(`${origin}/${locale}/nonexistent-test-page`)).status, 404)
}
assert.equal((await fetch(`${origin}/api/health`)).status, 200)
assert.equal((await fetch(`${origin}/admin`)).status, 200)
console.log('Language detection, manual preference, localized links, metadata, 404 and admin OK.')
