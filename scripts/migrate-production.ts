import { getPayload } from 'payload'
import config from '../src/payload.config'

if (process.env.NODE_ENV !== 'production') throw new Error('Cette commande nécessite NODE_ENV=production.')
process.env.PAYLOAD_MIGRATING = 'true'
const payload = await getPayload({ config })
const connection = await payload.db.pool.connect()
try {
  // Serialize startup migrations when two deployment containers overlap.
  await connection.query('SELECT pg_advisory_lock(73472501)')
  const { rows } = await connection.query("SELECT to_regclass('public.payload_migrations') AS name")
  if (rows[0].name) {
    const development = await connection.query('SELECT 1 FROM public.payload_migrations WHERE batch = -1 LIMIT 1')
    if (development.rowCount) {
      throw new Error('Base synchronisée en développement : ne pas lancer les migrations dessus. Transférer les données vers une base migrée vierge selon docs/COOLIFY.md.')
    }
  }
  await payload.db.migrate()
} finally {
  await connection.query('SELECT pg_advisory_unlock(73472501)')
  connection.release()
  await payload.destroy()
}
process.exit(0)
