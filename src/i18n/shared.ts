import { safeHref } from '../lib/urls'

export const locales = ['fr', 'en'] as const
export type Locale = typeof locales[number]
export const localeCookie = 'site-language'
export function isLocale(value: unknown): value is Locale { return value === 'fr' || value === 'en' }

export function preferredLocale(header: string | null, saved?: string): Locale {
  if (isLocale(saved)) return saved
  const preferences = (header || '').split(',').map((entry, order) => {
    const [tag, ...parameters] = entry.trim().toLowerCase().split(';')
    const quality = parameters.find((part) => part.trim().startsWith('q='))
    const q = quality ? Number(quality.trim().slice(2)) : 1
    return { language: tag.split('-')[0], q, order }
  }).filter(({ q }) => Number.isFinite(q) && q > 0 && q <= 1)
    .sort((a, b) => b.q - a.q || a.order - b.order)
  for (const { language } of preferences) if (isLocale(language)) return language
  return 'fr'
}

export function localizedHref(value: string | null | undefined, locale: Locale): string {
  const href = safeHref(value)
  if (!href.startsWith('/') || href.startsWith('//')) return href
  if (/^\/(admin|api|_next|media)(\/|\?|#|$)/.test(href) || /\.[a-z0-9]+(?:[?#]|$)/i.test(href)) return href
  const path = href.replace(/^\/(fr|en)(?=\/|\?|#|$)/, '').replace(/^\/(?=[?#]|$)/, '')
  return `/${locale}${path}`
}

// Keep internal CMS and Lexical links in the selected language without changing stored URLs.
export function localizeLinks<T>(value: T, locale: Locale): T {
  if (Array.isArray(value)) return value.map((item) => localizeLinks(item, locale)) as T
  if (!value || typeof value !== 'object') return value
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key,
    ['href', 'linkUrl', 'url'].includes(key) && typeof item === 'string' && item.startsWith('/')
      ? localizedHref(item, locale) : localizeLinks(item, locale),
  ])) as T
}

export const ui = {
  fr: { skip: 'Aller au contenu', navigation: 'Navigation principale', language: 'Langue du site', home: 'Accueil', newTab: 'nouvel onglet', social: 'Réseaux sociaux et liens complémentaires', legal: 'Informations légales', admin: 'Administration', top: 'Revenir en haut de la page', gallery: 'Galerie d’images', carousel: 'carrousel', previous: 'Image précédente', next: 'Image suivante', video: 'Vidéo', play: 'Lire la vidéo', loadVideo: 'Lire la vidéo · Charger YouTube', team: 'Les membres de l’équipe', portrait: 'Portrait de', placeholder: 'Emplacement pour un portrait', step: 'Étape', notFound: 'Page introuvable', backHome: 'Revenir à l’accueil', setup: 'Configuration initiale', firstPage: 'Votre première page commence ici.', setupText: 'Créez une page avec l’adresse « accueil » dans Payload, ajoutez vos blocs, puis publiez-la.', openPayload: 'Ouvrir Payload' },
  en: { skip: 'Skip to content', navigation: 'Main navigation', language: 'Site language', home: 'Home', newTab: 'new tab', social: 'Social media and other links', legal: 'Legal information', admin: 'Administration', top: 'Back to top', gallery: 'Image gallery', carousel: 'carousel', previous: 'Previous image', next: 'Next image', video: 'Video', play: 'Play video', loadVideo: 'Play video · Load YouTube', team: 'Our team members', portrait: 'Portrait of', placeholder: 'Portrait placeholder', step: 'Stop', notFound: 'Page not found', backHome: 'Back to home', setup: 'Initial setup', firstPage: 'Your first page starts here.', setupText: 'Create a page with the slug “accueil” in Payload, add your blocks, then publish it.', openPayload: 'Open Payload' },
}
