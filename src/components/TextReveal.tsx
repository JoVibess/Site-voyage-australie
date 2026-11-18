'use client'

import { useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'

export function TextReveal() {
  const pathname = usePathname()

  useLayoutEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const candidates = Array.from(document.querySelectorAll<HTMLElement>(
      '.site-header > .brand, .site-header > nav, main h1, main h2, main h3, main h4, main h5, main h6, main p, main figcaption, main blockquote, main .payload-richtext li, main .button, .site-footer > .footer-brand, .site-footer > h2, .footer-content > *, .footer-bottom',
    ))
    const selected = new Set(candidates)
    // Animate a text block once, including its inline links and formatting.
    const elements = candidates.filter(element => {
      for (let parent = element.parentElement; parent; parent = parent.parentElement) {
        if (selected.has(parent)) return false
      }
      return Boolean(element.textContent?.trim() || element.querySelector('img')) && !element.closest('[aria-hidden="true"]')
    })
    const animations = new Set<Animation>()
    let observer: IntersectionObserver | undefined

    function reveal(element: HTMLElement, animate = true) {
      if (!element.hasAttribute('data-text-pending')) return
      element.removeAttribute('data-text-pending')
      if (!animate || motion.matches) return
      // Animate layout groups so inline menu links and image logos move too.
      const header = element.closest('.site-header')
      const delay = header ? (element.matches('nav') ? 180 : 80) : 0
      const animation = element.animate([
        { opacity: 0, transform: 'translateY(18px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ], { duration: 750, delay, fill: 'backwards', easing: 'cubic-bezier(0.22, 1, 0.36, 1)' })
      animations.add(animation)
      animation.onfinish = () => animations.delete(animation)
    }

    function revealAtPageEnd() {
      // The final footer lines cannot always reach the 70% viewport line.
      if (window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 2) return
      elements.forEach(element => {
        if (element.getBoundingClientRect().top < window.innerHeight) reveal(element)
      })
    }

    function observe() {
      observer?.disconnect()
      if (motion.matches) {
        animations.forEach(animation => animation.cancel())
        animations.clear()
        elements.forEach(element => reveal(element, false))
        return
      }
      // Pixel margins keep the threshold tied to viewport height on mobile too.
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement)
            observer?.unobserve(entry.target)
          }
        }
      }, { rootMargin: `0px 0px -${window.innerHeight * 0.3}px 0px`, threshold: 0 })
      for (const element of elements) {
        if (!element.hasAttribute('data-text-pending')) continue
        if (element.getBoundingClientRect().top <= window.innerHeight * 0.7) reveal(element)
        else observer.observe(element)
      }
      revealAtPageEnd()
    }

    elements.forEach(element => element.setAttribute('data-text-pending', ''))
    observe()
    const onFocus = (event: FocusEvent) => {
      const target = event.target as HTMLElement
      const element = target.closest<HTMLElement>('[data-text-pending]')
      if (element) reveal(element, false)
    }
    document.addEventListener('focusin', onFocus)
    window.addEventListener('scroll', revealAtPageEnd, { passive: true })
    window.addEventListener('resize', observe)
    motion.addEventListener('change', observe)

    return () => {
      observer?.disconnect()
      animations.forEach(animation => animation.cancel())
      elements.forEach(element => element.removeAttribute('data-text-pending'))
      document.removeEventListener('focusin', onFocus)
      window.removeEventListener('scroll', revealAtPageEnd)
      window.removeEventListener('resize', observe)
      motion.removeEventListener('change', observe)
    }
  }, [pathname])

  return null
}
