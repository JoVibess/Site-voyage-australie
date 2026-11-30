import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { fr } from '@payloadcms/translations/languages/fr'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { SiteSettings } from './globals/SiteSettings'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const buildOnly = process.env.NEXT_PHASE === 'phase-production-build'
if (!process.env.PAYLOAD_SECRET && !buildOnly) throw new Error('PAYLOAD_SECRET manquant : exécutez npm run setup.')
if (process.env.NODE_ENV === 'production' && !buildOnly) {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL est obligatoire en production.')
  if (!process.env.PAYLOAD_SECRET || process.env.PAYLOAD_SECRET.length < 32 || process.env.PAYLOAD_SECRET === 'replace-with-a-random-secret') {
    throw new Error('PAYLOAD_SECRET doit contenir au moins 32 caractères aléatoires en production.')
  }
  if (!process.env.SITE_URL) throw new Error('SITE_URL est obligatoire en production.')
  const site = new URL(process.env.SITE_URL)
  const local = ['localhost', '127.0.0.1'].includes(site.hostname)
  if ((site.protocol !== 'https:' && !(local && site.protocol === 'http:')) || site.origin !== process.env.SITE_URL) {
    throw new Error('SITE_URL doit être une origine HTTPS sans chemin ni slash final (HTTP autorisé uniquement sur localhost).')
  }
}

export default buildConfig({
  admin: { user: 'users', importMap: { baseDir: dirname }, meta: { titleSuffix: ' · Cap Australie' } },
  i18n: { fallbackLanguage: 'fr', supportedLanguages: { fr } },
  localization: { locales: [{ label: 'Français', code: 'fr' }, { label: 'English', code: 'en' }], defaultLocale: 'fr', fallback: true },
  collections: [Users, Media, Pages],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'build-only-no-runtime-secret',
  serverURL: process.env.SITE_URL || 'http://localhost:3000',
  csrf: [process.env.SITE_URL || 'http://localhost:3000'],
  db: postgresAdapter({ pool: { connectionString: process.env.DATABASE_URL || '' }, push: process.env.NODE_ENV !== 'production', migrationDir: path.resolve(dirname, 'migrations') }),
  sharp,
  upload: { limits: { fileSize: 15 * 1024 * 1024 } },
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})
