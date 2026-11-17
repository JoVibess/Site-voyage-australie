import { cpSync, existsSync } from 'node:fs'
import path from 'node:path'

if (!existsSync('.next/standalone/server.js')) throw new Error('Exécuter npm run build avant npm start.')
cpSync('.next/static', '.next/standalone/.next/static', { recursive: true })
cpSync('public', '.next/standalone/public', { recursive: true })
process.env.MEDIA_DIR = path.resolve(process.env.MEDIA_DIR || 'media')
process.env.HOSTNAME = '0.0.0.0'
await import('../.next/standalone/server.js')
