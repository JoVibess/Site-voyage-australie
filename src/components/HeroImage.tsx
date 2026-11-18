'use client'

import { useLayoutEffect, useRef } from 'react'
import type { Page } from '@/payload-types'
import { MediaImage } from './MediaImage'

export function HeroImage({ media }: { media: Page['hero']['image'] }) {
  const frameRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const frame = frameRef.current
    const photo = frame?.querySelector('img')
    if (!frame || !photo) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let pendingFrame = 0
    let disposed = false

    const update = () => {
      pendingFrame = 0
      if (motion.matches) {
        delete frame.dataset.parallax
        return
      }
      const { top, left, width, height } = frame.getBoundingClientRect()
      const leadIn = Math.max(0, top + window.scrollY)
      // Keep the existing crop. Native fixed positioning handles scrolling;
      // JS only measures the frame when its layout changes.
      frame.style.setProperty('--hero-photo-left', `${left}px`)
      frame.style.setProperty('--hero-photo-width', `${width}px`)
      frame.style.setProperty('--hero-photo-height', `${height + leadIn}px`)
      frame.dataset.parallax = 'fixed'
    }
    const schedule = () => {
      if (!pendingFrame) pendingFrame = window.requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(frame)
    const header = document.querySelector('.site-header')
    if (header) observer.observe(header)
    window.addEventListener('resize', schedule)
    window.addEventListener('load', schedule)
    motion.addEventListener('change', schedule)
    void document.fonts.ready.then(() => { if (!disposed) schedule() })
    update()

    return () => {
      disposed = true
      window.cancelAnimationFrame(pendingFrame)
      observer.disconnect()
      window.removeEventListener('resize', schedule)
      window.removeEventListener('load', schedule)
      motion.removeEventListener('change', schedule)
      delete frame.dataset.parallax
      frame.style.removeProperty('--hero-photo-left')
      frame.style.removeProperty('--hero-photo-width')
      frame.style.removeProperty('--hero-photo-height')
    }
  }, [media])

  return <div className="hero-image" ref={frameRef}><MediaImage media={media} priority /></div>
}
