import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildRoutePath, routeProgressAtY, stepRevealAtY } from '../src/lib/parcours'

test('Le tracé relie des marqueurs espacés irrégulièrement sans rupture', () => {
  assert.equal(buildRoutePath([], 20), '')
  assert.equal(buildRoutePath([{ x: 50, y: 60 }, { x: 70, y: 300 }, { x: 50, y: 900 }], 20), 'M 50 60 C 70 180, 50 180, 70 300 C 50 600, 70 600, 50 900')
})
test('La progression suit la hauteur réelle, et non un pourcentage linéaire de la longueur', () => {
  const samples = [{ y: 10, progress: 0 }, { y: 100, progress: 0.3 }, { y: 120, progress: 0.7 }, { y: 200, progress: 1 }]
  assert.equal(routeProgressAtY(samples, -100), 0)
  assert.equal(routeProgressAtY(samples, 300), 1)
  assert.equal(routeProgressAtY(samples, 100), 0.3)
  assert.equal(routeProgressAtY(samples, 110), 0.5)
  assert.equal(routeProgressAtY([], 100), 0)
})
test('L’apparition des étapes est réversible avec le scroll et bornée', () => {
  assert.equal(stepRevealAtY(500, 300), 0)
  assert.equal(stepRevealAtY(500, 600), 1)
  assert.ok(stepRevealAtY(500, 500) > stepRevealAtY(500, 460))
  assert.equal(stepRevealAtY(500, 300), 0)
})
