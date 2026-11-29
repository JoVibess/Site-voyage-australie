import Link from 'next/link'
import { getSettings } from '@/lib/content'
import { safeHref } from '@/lib/urls'
import { SiteFooter } from '@/components/SiteFooter'
import { TextReveal } from '@/components/TextReveal'
import { BackToTop } from '@/components/BackToTop'
import './styles.css'

export const dynamic = 'force-dynamic'

export default async function Layout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()
  return <html lang="fr"><body><a className="skip-link" href="#main">Aller au contenu</a><header className="site-header"><Link className="brand" href="/">{settings.name}<span className="brand-dot">.</span></Link><nav aria-label="Navigation principale">{settings.navigation?.map((link) => <a key={link.id || link.href} href={safeHref(link.href)}>{link.label}</a>)}</nav></header>{children}<SiteFooter settings={settings} /><TextReveal /><BackToTop /></body></html>
}
