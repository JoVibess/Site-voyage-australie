
import { ui, type Locale } from '@/i18n/shared'
import Link from 'next/link'
import type { SiteSetting } from '@/payload-types'
import { localizedHref } from '@/i18n/shared'

type FooterLink = { label: string; href: string; newTab?: boolean | null; id?: string | null }

function LinkList({ links, locale }: { links: FooterLink[]; locale: Locale }) {
  return <ul>{links.map((link, index) => <li key={link.id || index}>
    <a href={localizedHref(link.href, locale)} target={link.newTab ? '_blank' : undefined} rel={link.newTab ? 'noopener noreferrer' : undefined}>
      {link.label}{link.newTab && <span className="sr-only"> ({ui[locale].newTab})</span>}
    </a>
  </li>)}</ul>
}

export function SiteFooter({ settings, locale = 'fr' }: { settings: SiteSetting; locale?: Locale }) {
  const logo = typeof settings.footerLogo === 'object' ? settings.footerLogo : null
  const hasContact = Boolean(settings.email || settings.footerPhone || settings.footerAddress)
  const copyright = (settings.footerCopyright || '© {year} {site}')
    .replaceAll('{year}', String(new Date().getFullYear()))
    .replaceAll('{site}', settings.name)

  return <footer className="site-footer">
    <Link className="footer-brand" href={`/${locale}`} aria-label={`${settings.name} — ${ui[locale].home}`}>
      {logo?.url ? <img src={logo.url} alt={logo.alt} width={logo.width || undefined} height={logo.height || undefined} loading="lazy" /> : <span className="eyebrow">{settings.name}</span>}
    </Link>
    {settings.tagline && <h2>{settings.tagline}</h2>}
    <div className="footer-content">
      {(settings.footerText || Boolean(settings.footerSocialLinks?.length)) && <div className="footer-about">
        {settings.footerText && <p>{settings.footerText}</p>}
        {Boolean(settings.footerSocialLinks?.length) && <nav className="footer-social" aria-label={ui[locale].social}><LinkList locale={locale} links={settings.footerSocialLinks!} /></nav>}
      </div>}
      {settings.footerMenus?.map((menu, index) => <nav className="footer-menu" key={menu.id || index} aria-label={menu.title}>
        <h3>{menu.title}</h3><LinkList locale={locale} links={menu.links} />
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
      {Boolean(settings.footerLegalLinks?.length) && <nav aria-label={ui[locale].legal}><LinkList locale={locale} links={settings.footerLegalLinks!} /></nav>}
      {settings.footerShowAdminLink !== false && <Link href="/admin">{ui[locale].admin} ↗</Link>}
    </div>
  </footer>
}
