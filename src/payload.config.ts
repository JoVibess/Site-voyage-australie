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

export default buildConfig({
  admin: { user: 'users', importMap: { baseDir: dirname }, meta: { titleSuffix: ' · Cap Australie' } },
  i18n: { fallbackLanguage: 'fr', supportedLanguages: { fr } },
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
