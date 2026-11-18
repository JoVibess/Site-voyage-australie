'use client'

import { useEffect, useRef } from 'react'
import type { Page } from '@/payload-types'
import { MediaImage } from './MediaImage'

export function HeroImage({ media }: { media: Page['hero']['image'] }) {
  const frameRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const frame = frameRef.current
    const photo = frame?.querySelector('img')
    if (!frame || !photo) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let pendingFrame = 0

    const update = () => {
      pendingFrame = 0
      const { top, height } = frame.getBoundingClientRect()
      // Extend only behind the header so the photo can stay fixed from the
      // first scroll pixel without exposing an empty strip above it.
      const leadIn = motion.matches ? 0 : Math.max(0, top + window.scrollY)
      const offset = motion.matches ? 0 : Math.min(height + leadIn, Math.max(0, window.scrollY)) - leadIn
      photo.style.height = `calc(100% + ${leadIn}px)`
      photo.style.transform = `translate3d(0, ${offset}px, 0)`
    }
    const schedule = () => {
      if (!pendingFrame) pendingFrame = window.requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(frame)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', schedule)
    update()

    return () => {
      window.cancelAnimationFrame(pendingFrame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', schedule)
      photo.style.removeProperty('height')
      photo.style.removeProperty('transform')
    }
  }, [media])

  return <div className="hero-image" ref={frameRef}><MediaImage media={media} priority /></div>
}
