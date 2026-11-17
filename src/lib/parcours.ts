export type RoutePoint = { x: number; y: number }
export type RouteSample = { y: number; progress: number }

export function buildRoutePath(points: RoutePoint[], bend: number): string {
  if (!points.length) return ''
  return points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`
    const previous = points[index - 1]
    const middle = (previous.y + point.y) / 2
    const direction = index % 2 === 0 ? -1 : 1
    const curve = Math.min(bend, (point.y - previous.y) / 4)
    return `${path} C ${previous.x + curve * direction} ${middle}, ${point.x - curve * direction} ${middle}, ${point.x} ${point.y}`
  }, '')
}

// Arc length is not proportional to height on a curved path. Interpolate a sampled
// path by Y so the drawing reaches each marker at the same scroll position.
export function routeProgressAtY(samples: RouteSample[], y: number): number {
  if (!samples.length || y <= samples[0].y) return 0
  if (y >= samples[samples.length - 1].y) return 1
  let low = 0
  let high = samples.length - 1
  while (high - low > 1) {
    const middle = Math.floor((low + high) / 2)
    if (samples[middle].y <= y) low = middle
    else high = middle
  }
  const span = samples[high].y - samples[low].y
  const fraction = span > 0 ? (y - samples[low].y) / span : 0
  return samples[low].progress + fraction * (samples[high].progress - samples[low].progress)
}

export function stepRevealAtY(markerY: number, cursorY: number): number {
  const progress = Math.max(0, Math.min(1, (cursorY - markerY + 80) / 120))
  return progress * progress * (3 - 2 * progress)
}
