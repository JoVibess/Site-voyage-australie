import type { GlobalConfig } from 'payload'
import { isAdmin } from '../lib/access'
import { safeHref } from '../lib/urls'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings', label: 'Réglages du site',
  access: { read: () => true, update: isAdmin },
  fields: [
    { name: 'name', label: 'Nom du site', type: 'text', defaultValue: 'Cap Australie', required: true },
    { name: 'tagline', label: 'Signature', type: 'text', defaultValue: 'Un voyage, mille horizons.' },
    { name: 'navigation', label: 'Navigation', type: 'array', maxRows: 6, fields: [
      { name: 'label', label: 'Libellé', type: 'text', required: true },
      { name: 'href', label: 'Destination', type: 'text', required: true, validate: (value: string | null | undefined) => Boolean(value && safeHref(value) !== '#') || 'Adresse HTTPS ou chemin interne attendu.' },
    ] },
    { name: 'email', label: 'Adresse e-mail de contact', type: 'email' },
    { name: 'footerText', label: 'Texte de pied de page', type: 'textarea' },
  ],
}
