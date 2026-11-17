import { test } from 'node:test'
import assert from 'node:assert/strict'
import { youtubeID, safeHref } from '../src/lib/urls'

test('YouTube: accepte les formats supportés et refuse les hôtes trompeurs', () => {
  for (const url of ['https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://youtu.be/dQw4w9WgXcQ?t=10', 'https://youtube.com/shorts/dQw4w9WgXcQ', 'https://youtube.com/embed/dQw4w9WgXcQ']) assert.equal(youtubeID(url), 'dQw4w9WgXcQ')
  for (const url of ['javascript:alert(1)', 'https://youtube.com.evil.test/watch?v=dQw4w9WgXcQ', 'http://youtu.be/dQw4w9WgXcQ', 'https://youtu.be/bad']) assert.equal(youtubeID(url), null)
})
test('Les liens de contenu ne permettent pas de scripts ou de redirections protocol-relative', () => {
  for (const url of ['javascript:alert(1)', '//evil.test', '/\\evil.test', 'data:text/html,test']) assert.equal(safeHref(url), '#')
  for (const url of ['/contact', '/#contenu', '#contenu', 'https://example.com', 'mailto:hello@example.com']) assert.equal(safeHref(url), url)
})
