import { test } from 'node:test'
import assert from 'node:assert/strict'
import { preferredLocale, localizedHref, localizeLinks } from '../src/i18n/shared'

test('browser language matches FR/EN regional codes and quality weights; explicit choice wins', () => {
  assert.equal(preferredLocale('en-GB,en;q=0.9,fr;q=0.8'), 'en')
  assert.equal(preferredLocale('fr-CA,fr;q=0.9,en;q=0.8'), 'fr')
  assert.equal(preferredLocale('fr;q=0.2,en-US;q=0.9'), 'en')
  assert.equal(preferredLocale('de,de-DE;q=0.9,en;q=0.7'), 'en')
  assert.equal(preferredLocale('en;q=0,fr;q=0.1'), 'fr')
  assert.equal(preferredLocale('en;q=wrong'), 'fr')
  assert.equal(preferredLocale(null), 'fr')
  assert.equal(preferredLocale('en-US', 'fr'), 'fr')
  assert.equal(preferredLocale('fr', 'en'), 'en')
  assert.equal(preferredLocale('en', 'invalid'), 'en')
})

test('language switch preserves path, query and fragment while excluding API, admin and external links', () => {
  assert.equal(localizedHref('/', 'en'), '/en')
  assert.equal(localizedHref('/fr/notre-equipe?from=home#teachers', 'en'), '/en/notre-equipe?from=home#teachers')
  assert.equal(localizedHref('/en', 'fr'), '/fr')
  assert.equal(localizedHref('/fr#contenu', 'en'), '/en#contenu')
  for (const url of ['/admin', '/api/media/file/photo.jpg', '/photo.svg', '#contenu', 'mailto:team@example.org', 'https://example.org']) assert.equal(localizedHref(url, 'en'), url)
  assert.equal(localizedHref('javascript:alert(1)', 'en'), '#')
  const content = { root: { children: [{ fields: { url: '/le-voyage' }, text: 'Le voyage' }] } }
  assert.equal(localizeLinks(content, 'en').root.children[0].fields.url, '/en/le-voyage')
  assert.equal(content.root.children[0].fields.url, '/le-voyage')
  assert.equal(localizeLinks({ image: { url: 'http://localhost:3001/api/media/file/photo.jpg' } }, 'en').image.url, 'http://localhost:3001/api/media/file/photo.jpg')
})
