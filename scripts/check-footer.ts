import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { getPayload } from 'payload'
import sharp from 'sharp'
import config from '../src/payload.config'
import { SiteFooter } from '../src/components/SiteFooter'

if (!process.env.DATABASE_URL || !new URL(process.env.DATABASE_URL).pathname.endsWith('_test')) {
  throw new Error('Utiliser une base dédiée dont le nom se termine par _test.')
}
const payload = await getPayload({ config })
const previous = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
let mediaID: number | undefined
try {
  const buffer = await sharp({ create: { width: 40, height: 20, channels: 4, background: '#aa563c' } }).png().toBuffer()
  const media = await payload.create({ collection: 'media', data: { alt: 'Lorem logo' }, file: { data: buffer, name: `footer-test-${randomUUID()}.png`, mimetype: 'image/png', size: buffer.length } })
  mediaID = media.id
  await payload.updateGlobal({ slug: 'site-settings', data: {
    footerLogo: mediaID, footerText: 'Lorem ipsum', footerMenus: [
      { title: 'Lorem primum', links: [{ label: 'Lorem lien', href: '/lorem' }] },
      { title: 'Lorem secundum', links: [{ label: 'Lorem externe', href: 'https://example.com', newTab: true }] },
    ],
    footerPhone: '+33 1 23 45 67 89', footerAddress: 'Lorem\nIpsum',
    footerLegalLinks: [{ label: 'Lorem legal', href: '/mentions-legales' }],
    footerSocialLinks: [{ label: 'Lorem social', href: 'https://example.com' }],
    footerCopyright: '© {year} {site}', footerShowAdminLink: false,
  } })
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 1, overrideAccess: false })
  assert.equal(typeof settings.footerLogo === 'object' && settings.footerLogo?.id, mediaID)
  assert.deepEqual(settings.footerMenus?.map(menu => menu.title), ['Lorem primum', 'Lorem secundum'])
  const html = renderToStaticMarkup(createElement(SiteFooter, { settings }))
  assert.ok(html.includes('alt="Lorem logo"'))
  assert.ok(html.includes('href="/fr/lorem"'))
  assert.ok(html.includes('rel="noopener noreferrer"'))
  assert.ok(html.includes('href="tel:+33123456789"'))
  assert.ok(html.includes('href="/fr/mentions-legales"'))
  assert.ok(!html.includes('href="/admin"'))
  assert.ok(!html.includes('{year}'))
  const fallback = renderToStaticMarkup(createElement(SiteFooter, { settings: { ...settings, footerLogo: null, footerMenus: [], footerSocialLinks: [], footerLegalLinks: [], footerShowAdminLink: true } }))
  assert.ok(!fallback.includes('<img'))
  assert.ok(fallback.includes('href="/admin"'))
  console.log('Footer OK : logo, menus ordonnés, coordonnées, liens légaux, nouvel onglet, copyright et affichage optionnel.')
} finally {
  await payload.updateGlobal({ slug: 'site-settings', data: { ...previous, footerLogo: previous.footerLogo || null, footerMenus: previous.footerMenus || [], footerSocialLinks: previous.footerSocialLinks || [], footerLegalLinks: previous.footerLegalLinks || [], footerContactTitle: previous.footerContactTitle || null, footerPhone: previous.footerPhone || null, footerAddress: previous.footerAddress || null, footerCopyright: previous.footerCopyright || null, footerShowAdminLink: previous.footerShowAdminLink ?? true } })
  if (mediaID) await payload.delete({ collection: 'media', id: mediaID })
  await payload.destroy()
}
process.exit(0)
