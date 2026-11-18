export type RoutePoint = { x: number; y: number }
export type RouteSample = { y: number; progress: number }

export function buildRoutePath(points: RoutePoint[], bend: number): string {
  if (!points.length) return ''
  return points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`
    const previous = points[index - 1]
    const height = point.y - previous.y
    const reach = height * 0.65
    const direction = index % 2 === 0 ? -1 : 1
    // Vertical tangents make the alternating desktop turns round and smooth
    // through each marker. Keep a small meander when mobile markers align.
    const curve = previous.x === point.x ? Math.min(bend, height / 4) : 0
    return `${path} C ${previous.x + curve * direction} ${previous.y + reach}, ${point.x - curve * direction} ${point.y - reach}, ${point.x} ${point.y}`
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
