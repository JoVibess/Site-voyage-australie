export function youtubeID(value: string): string | null {
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:') return null
    const host = url.hostname.replace(/^www\./, '')
    let id: string | null = null
    if (host === 'youtu.be') id = url.pathname.slice(1)
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      id = url.pathname === '/watch' ? url.searchParams.get('v') : /^\/(embed|shorts)\//.test(url.pathname) ? url.pathname.split('/')[2] : null
    }
    return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null
  } catch { return null }
}

export function safeHref(value?: string | null): string {
  if (!value || /[\s\\]/.test(value)) return '#'
  if (value.startsWith('/') && !value.startsWith('//')) return value
  if (/^#[a-zA-Z0-9_-]+$/.test(value)) return value
  try {
    const url = new URL(value)
    return ['https:', 'mailto:', 'tel:'].includes(url.protocol) ? value : '#'
  } catch { return '#' }
}
