'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { ParcoursBlock } from '@/payload-types'
import { buildRoutePath, routeProgressAtY, stepRevealAtY } from '@/lib/parcours'
import { MediaImage } from './MediaImage'
import { ParcoursVehicle } from './ParcoursVehicle'
import './parcours.css'

export function Parcours({ block }: { block: ParcoursBlock }) {
  const rootRef = useRef<HTMLElement>(null)
  const titleID = useId()

  useLayoutEffect(() => {
    const root = rootRef.current
    const track = root?.querySelector<HTMLElement>('.parcours-track')
    const svg = root?.querySelector<SVGSVGElement>('.parcours-route')
    const base = svg?.querySelector<SVGPathElement>('.parcours-route-base')
    const line = svg?.querySelector<SVGPathElement>('.parcours-route-progress')
    const vehicle = track?.querySelector<HTMLElement>('.parcours-vehicle')
    if (!root || !track || !svg || !base || !line || !vehicle) return

    gsap.registerPlugin(ScrollTrigger)
    const anchors = Array.from(track.querySelectorAll<HTMLElement>('.parcours-anchor'))
    const pins = Array.from(track.querySelectorAll<SVGSVGElement>('.parcours-pin'))
    const dots = Array.from(track.querySelectorAll<HTMLElement>('.parcours-dot-active'))
    const cards = Array.from(track.querySelectorAll<HTMLElement>('.parcours-card'))
    if (!anchors.length) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let context: gsap.Context | undefined
    let trigger: ScrollTrigger | undefined
    let frame = 0
    let disposed = false
    let signature = ''

    function resetStyles() {
      for (const element of [...pins, ...dots, ...cards, line!, vehicle!]) element.removeAttribute('style')
    }

    function measure() {
      if (disposed) return
      const bounds = track!.getBoundingClientRect()
      const points = anchors.map(anchor => {
        const rect = anchor.getBoundingClientRect()
        return { x: rect.left + rect.width / 2 - bounds.left, y: rect.bottom - 8 - bounds.top }
      })
      const nextSignature = JSON.stringify([bounds.width, bounds.height, window.innerHeight, reducedMotion.matches, points])
      if (nextSignature === signature) {
        trigger?.refresh()
        return
      }
      signature = nextSignature
      context?.revert()
      trigger = undefined
      resetStyles()

      const mobile = window.matchMedia('(max-width: 760px)').matches
      const path = buildRoutePath(points, mobile ? 12 : 62)
      svg!.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`)
      base!.setAttribute('d', path)
      line!.setAttribute('d', path)
      root!.dataset.enhanced = 'true'

      const length = line!.getTotalLength()
      function positionVehicle(distance: number, visible: boolean) {
        const point = length > 0 ? line!.getPointAtLength(distance) : points[0]
        vehicle!.style.transform = `translate3d(${point.x}px, ${point.y}px, 0) translate(-50%, -50%)`
        vehicle!.style.opacity = visible ? '1' : '0'
      }
      if (reducedMotion.matches) {
        positionVehicle(length, true)
        return
      }
      const sampleCount = Math.min(2048, Math.max(128, Math.ceil(length / 6)))
      const samples = length === 0 ? [] : Array.from({ length: sampleCount + 1 }, (_, index) => ({
        y: line!.getPointAtLength(length * index / sampleCount).y,
        progress: index / sampleCount,
      }))
      const start = points[0].y - 100
      // Finish revealing the last card without extending the SVG past its marker.
      const end = points.at(-1)!.y + 40
      const cursor = { y: start }
      line!.style.strokeDasharray = `${length} ${length}`

      function render() {
        const distance = length * routeProgressAtY(samples, cursor.y)
        line!.style.strokeDashoffset = String(length - distance)
        positionVehicle(distance, cursor.y >= points[0].y)
        points.forEach((point, index) => {
          const reveal = stepRevealAtY(point.y, cursor.y)
          pins[index].style.opacity = String(reveal)
          pins[index].style.transform = `translateY(${(1 - reveal) * 10}px) scale(${0.72 + reveal * 0.28})`
          cards[index].style.opacity = String(reveal)
          cards[index].style.transform = `translateY(${(1 - reveal) * 22}px)`
          dots[index].style.opacity = cursor.y >= point.y ? '1' : '0'
        })
      }

      function syncToScroll(self: ScrollTrigger) {
        // During refresh, self.progress may temporarily be zero. Use the
        // restored browser position and seek the animation explicitly.
        const progress = Math.max(0, Math.min(1, (window.scrollY - self.start) / (self.end - self.start)))
        self.animation?.progress(progress)
        cursor.y = start + (end - start) * progress
        render()
      }

      context = gsap.context(() => {
        const tween = gsap.fromTo(cursor, { y: start }, {
          y: end, duration: 1, ease: 'none', onUpdate: render,
          scrollTrigger: {
            trigger: track,
            start: `top+=${start} 72%`,
            end: `top+=${end} 72%`,
            scrub: 0.25,
            invalidateOnRefresh: true,
            onRefresh: syncToScroll,
          },
        })
        trigger = tween.scrollTrigger
        // Initialize correctly even when arriving via history restoration or an anchor.
        if (trigger) syncToScroll(trigger)
        render()
      }, root!)
    }

    function scheduleMeasure() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }

    measure()
    const observer = new ResizeObserver(scheduleMeasure)
    observer.observe(track)
    // Changes elsewhere on the page can move the entire route without resizing it.
    observer.observe(document.body)
    window.addEventListener('resize', scheduleMeasure)
    window.addEventListener('load', scheduleMeasure)
    reducedMotion.addEventListener('change', scheduleMeasure)
    void document.fonts.ready.then(() => { if (!disposed) scheduleMeasure() })

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', scheduleMeasure)
      window.removeEventListener('load', scheduleMeasure)
      reducedMotion.removeEventListener('change', scheduleMeasure)
      context?.revert()
      resetStyles()
      delete root.dataset.enhanced
    }
  }, [block.steps])

  if (!block.steps?.length) return null

  return <section className="section parcours" ref={rootRef} aria-labelledby={titleID}>
    <header className="parcours-heading">
      {block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}
      <h2 id={titleID}>{block.heading}</h2>
      {block.introduction && <p className="parcours-introduction">{block.introduction}</p>}
    </header>
    <div className="parcours-track">
      <svg className="parcours-route" aria-hidden="true" focusable="false" preserveAspectRatio="none">
        <path className="parcours-route-base" />
        <path className="parcours-route-progress" />
      </svg>
      <ol className="parcours-steps">
        {block.steps.map((step, index) => <li className="parcours-step" key={step.id || index}>
          <div className="parcours-anchor" aria-hidden="true">
            <svg className="parcours-pin" viewBox="0 0 40 52" focusable="false">
              <path d="M20 48C15 41 3 28 3 19a17 17 0 0 1 34 0c0 9-12 22-17 29Z" />
              <circle cx="20" cy="19" r="7" />
            </svg>
            <span className="parcours-dot"><span className="parcours-dot-active" /></span>
          </div>
          <article className="parcours-card">
            <p className="parcours-step-number"><span className="sr-only">Étape </span>{String(index + 1).padStart(2, '0')}</p>
            <h3>{step.title}</h3>
            <RichText data={step.description} />
            {step.information && <p className="parcours-information">{step.information}</p>}
            {typeof step.image === 'object' && step.image?.url && <figure className="parcours-image"><MediaImage media={step.image} /></figure>}
          </article>
        </li>)}
      </ol>
      <div className="parcours-vehicle" aria-hidden="true"><ParcoursVehicle /></div>
    </div>
  </section>
}
