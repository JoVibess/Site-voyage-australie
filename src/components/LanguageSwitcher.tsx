'use client'

import { usePathname } from 'next/navigation'
import { localeCookie, localizedHref, ui, type Locale } from '@/i18n/shared'

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  return <div className="language-switcher" role="group" aria-label={ui[locale].language}>
    {(['fr', 'en'] as const).map((language) => <a
      key={language}
      href={localizedHref(pathname, language)}
      hrefLang={language}
      lang={language}
      aria-label={language === 'fr' ? 'Français' : 'English'}
      aria-current={language === locale ? 'true' : undefined}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
        document.cookie = `${localeCookie}=${language}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`
        event.preventDefault()
        location.assign(localizedHref(location.pathname, language) + location.search + location.hash)
      }}
    >{language.toUpperCase()}</a>)}
  </div>
}
