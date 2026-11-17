import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { randomBytes } from 'node:crypto'

if (existsSync('.env')) {
  console.log('.env existe déjà : aucune modification.')
} else {
  writeFileSync('.env', readFileSync('.env.example', 'utf8').replace('replace-with-a-random-secret', randomBytes(48).toString('hex')), { mode: 0o600 })
  console.log('.env créé avec un secret aléatoire. Vérifiez DATABASE_URL.')
}
