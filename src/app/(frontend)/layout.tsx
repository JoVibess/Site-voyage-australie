import Link from 'next/link'
import { getSettings } from '@/lib/content'
import { safeHref } from '@/lib/urls'
import './styles.css'

export const dynamic = 'force-dynamic'

export default async function Layout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()
  return <html lang="fr"><body><a className="skip-link" href="#main">Aller au contenu</a><header className="site-header"><Link className="brand" href="/">{settings.name}<span className="brand-dot">.</span></Link><nav aria-label="Navigation principale">{settings.navigation?.map((link) => <a key={link.id || link.href} href={safeHref(link.href)}>{link.label}</a>)}</nav></header>{children}<footer className="site-footer"><p className="eyebrow">{settings.name}</p><h2>{settings.tagline}</h2><div className="footer-row"><p>{settings.footerText}</p>{settings.email && <a href={`mailto:${settings.email}`}>{settings.email} ↗</a>}</div><div className="footer-bottom"><span>© {new Date().getFullYear()} {settings.name}</span><Link href="/admin">Administration ↗</Link></div></footer></body></html>
}
