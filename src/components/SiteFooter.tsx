import Link from 'next/link'
import type { SiteSetting } from '@/payload-types'
import { safeHref } from '@/lib/urls'

type FooterLink = { label: string; href: string; newTab?: boolean | null; id?: string | null }

function LinkList({ links }: { links: FooterLink[] }) {
  return <ul>{links.map((link, index) => <li key={link.id || index}>
    <a href={safeHref(link.href)} target={link.newTab ? '_blank' : undefined} rel={link.newTab ? 'noopener noreferrer' : undefined}>
      {link.label}{link.newTab && <span className="sr-only"> (nouvel onglet)</span>}
    </a>
  </li>)}</ul>
}

export function SiteFooter({ settings }: { settings: SiteSetting }) {
  const logo = typeof settings.footerLogo === 'object' ? settings.footerLogo : null
  const hasContact = Boolean(settings.email || settings.footerPhone || settings.footerAddress)
  const copyright = (settings.footerCopyright || '© {year} {site}')
    .replaceAll('{year}', String(new Date().getFullYear()))
    .replaceAll('{site}', settings.name)

  return <footer className="site-footer">
    <Link className="footer-brand" href="/" aria-label={`${settings.name} — Accueil`}>
      {logo?.url ? <img src={logo.url} alt={logo.alt} width={logo.width || undefined} height={logo.height || undefined} loading="lazy" /> : <span className="eyebrow">{settings.name}</span>}
    </Link>
    {settings.tagline && <h2>{settings.tagline}</h2>}
    <div className="footer-content">
      {(settings.footerText || Boolean(settings.footerSocialLinks?.length)) && <div className="footer-about">
        {settings.footerText && <p>{settings.footerText}</p>}
        {Boolean(settings.footerSocialLinks?.length) && <nav className="footer-social" aria-label="Réseaux sociaux et liens complémentaires"><LinkList links={settings.footerSocialLinks!} /></nav>}
      </div>}
      {settings.footerMenus?.map((menu, index) => <nav className="footer-menu" key={menu.id || index} aria-label={menu.title}>
        <h3>{menu.title}</h3><LinkList links={menu.links} />
      </nav>)}
      {hasContact && <div className="footer-contact">
        {settings.footerContactTitle && <h3>{settings.footerContactTitle}</h3>}
        <address>
          {settings.email && <a href={`mailto:${settings.email}`}>{settings.email}</a>}
          {settings.footerPhone && <a href={`tel:${settings.footerPhone.replace(/[^+\d]/g, '')}`}>{settings.footerPhone}</a>}
          {settings.footerAddress && <p>{settings.footerAddress}</p>}
        </address>
      </div>}
    </div>
    <div className="footer-bottom">
      <span>{copyright}</span>
      {Boolean(settings.footerLegalLinks?.length) && <nav aria-label="Informations légales"><LinkList links={settings.footerLegalLinks!} /></nav>}
      {settings.footerShowAdminLink !== false && <Link href="/admin">Administration ↗</Link>}
    </div>
  </footer>
}
