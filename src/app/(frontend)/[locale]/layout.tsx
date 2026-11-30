import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getSettings } from '@/lib/content'
import { isLocale, localizedHref, ui } from '@/i18n/shared'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { SiteFooter } from '@/components/SiteFooter'
import { TextReveal } from '@/components/TextReveal'
import { BackToTop } from '@/components/BackToTop'
import '../styles.css'

export const dynamic = 'force-dynamic'

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const settings = await getSettings(locale)
  const t = ui[locale]
  return <html lang={locale}><body>
    <a className="skip-link" href="#main">{t.skip}</a>
    <header className="site-header">
      <Link className="brand" href={`/${locale}`}>{settings.name}<span className="brand-dot">.</span></Link>
      <div className="header-actions">
        <nav aria-label={t.navigation}>{settings.navigation?.map((link) => <a key={link.id || link.href} href={localizedHref(link.href, locale)}>{link.label}</a>)}</nav>
        <LanguageSwitcher locale={locale} />
      </div>
    </header>
    {children}<SiteFooter settings={settings} locale={locale} /><TextReveal /><BackToTop locale={locale} />
  </body></html>
}
