import type { Field, GlobalConfig } from 'payload'
import { isAdmin } from '../lib/access'
import { safeHref } from '../lib/urls'

const linkFields: Field[] = [
  { name: 'label', label: 'Libellé', type: 'text', localized: true, required: true },
  { name: 'href', label: 'Destination', type: 'text', required: true, validate: (value: string | null | undefined) => Boolean(value && safeHref(value) !== '#') || 'Utilisez une adresse HTTPS, un chemin /page, une ancre #contenu, mailto: ou tel:.' },
  { name: 'newTab', label: 'Ouvrir dans un nouvel onglet', type: 'checkbox', defaultValue: false },
]

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings', label: 'Réglages du site',
  access: { read: () => true, update: isAdmin },
  fields: [
    { type: 'tabs', tabs: [
      { label: 'Général et en-tête', fields: [
        { name: 'name', label: 'Nom du site', type: 'text', defaultValue: 'Cap Australie', required: true },
        { name: 'navigation', label: 'Navigation de l’en-tête', type: 'array', maxRows: 6, fields: [
          { name: 'label', label: 'Libellé', type: 'text', localized: true, required: true },
          { name: 'href', label: 'Destination', type: 'text', required: true, validate: (value: string | null | undefined) => Boolean(value && safeHref(value) !== '#') || 'Adresse HTTPS ou chemin interne attendu.' },
        ] },
      ] },
      { label: 'Pied de page', description: 'Contenu commun à toutes les pages. Les menus du footer sont indépendants de ceux de l’en-tête.', fields: [
        { name: 'footerLogo', label: 'Logo du pied de page', type: 'upload', relationTo: 'media', admin: { description: 'Sans logo, le nom du site est affiché. Le logo renvoie vers l’accueil.' } },
        { name: 'tagline', label: 'Grand titre / signature', type: 'text', localized: true, defaultValue: 'Un voyage, mille horizons.' },
        { name: 'footerText', label: 'Texte de présentation', type: 'textarea', localized: true },
        { name: 'footerMenus', label: 'Colonnes de menu', type: 'array', maxRows: 4, admin: { description: 'Ajouter et réordonner les colonnes, puis leurs liens.' }, fields: [
          { name: 'title', label: 'Titre de la colonne', type: 'text', localized: true, required: true },
          { name: 'links', label: 'Liens', type: 'array', required: true, minRows: 1, maxRows: 12, fields: linkFields },
        ] },
        { name: 'footerContactTitle', label: 'Titre des coordonnées', type: 'text', localized: true },
        { name: 'email', label: 'Adresse e-mail de contact', type: 'email' },
        { name: 'footerPhone', label: 'Téléphone', type: 'text', validate: (value: string | null | undefined) => !value || /^\+?[\d\s().-]{3,30}$/.test(value) || 'Saisissez un numéro de téléphone valide.' },
        { name: 'footerAddress', label: 'Adresse', type: 'textarea', localized: true },
        { name: 'footerSocialLinks', label: 'Réseaux sociaux et liens complémentaires', type: 'array', maxRows: 8, fields: linkFields },
        { name: 'footerLegalLinks', label: 'Liens du bas de page (mentions légales, confidentialité…)', type: 'array', maxRows: 8, fields: linkFields },
        { name: 'footerCopyright', label: 'Mention de copyright', type: 'text', localized: true, admin: { description: 'Facultatif. Variables disponibles : {year} pour l’année et {site} pour le nom du site. Si vide : © année + nom du site.' } },
        { name: 'footerShowAdminLink', label: 'Afficher le lien Administration', type: 'checkbox', defaultValue: true },
      ] },
    ] },
  ],
}
