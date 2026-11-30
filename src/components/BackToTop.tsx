'use client'

import { ui, type Locale } from '@/i18n/shared'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export function BackToTop({ locale = 'fr' }: { locale?: Locale }) {
  const [visible, setVisible] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 80)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [pathname])

  return <button
    type="button"
    className="back-to-top"
    data-visible={visible}
    aria-label={ui[locale].top}
    aria-hidden={!visible}
    tabIndex={visible ? 0 : -1}
    onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}
  >
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 12 6-6 6 6M12 6v13" />
    </svg>
  </button>
}
