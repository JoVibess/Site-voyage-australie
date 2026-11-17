import { withPayload } from '@payloadcms/next/withPayload'
import { fileURLToPath } from 'node:url'

export default withPayload({
  poweredByHeader: false,
  outputFileTracingRoot: fileURLToPath(new URL('.', import.meta.url)),
  output: 'standalone',
})
