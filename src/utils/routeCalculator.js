import { haversineDistance } from './distance'

/**
 * Calculate optimal walking route using nearest neighbor algorithm
 * @param {Array} landmarks - Array of landmarks with coordinates
 * @param {[number, number]} startPoint - Optional starting point [lat, lon]
 * @returns {Object} Route info with ordered landmarks, total distance, segments
 */
export function calculateWalkingRoute(landmarks, startPoint = null) {
  if (landmarks.length === 0) {
    return { route: [], totalDistance: 0, segments: [] }
  }

  if (landmarks.length === 1) {
    return { route: landmarks, totalDistance: 0, segments: [] }
  }

  // Start from the first landmark or provided start point
  const unvisited = [...landmarks]
  const route = []
  const segments = []

  // Find starting point (westernmost building if no start provided)
  let currentPoint = startPoint
  if (!currentPoint) {
    // Start from westernmost building (lowest longitude)
    unvisited.sort((a, b) => a.coordinates[1] - b.coordinates[1])
    const first = unvisited.shift()
    route.push(first)
    currentPoint = first.coordinates
  }

  // Nearest neighbor algorithm
  while (unvisited.length > 0) {
    let nearestIndex = 0
    let nearestDistance = Infinity

    for (let i = 0; i < unvisited.length; i++) {
      const distance = haversineDistance(currentPoint, unvisited[i].coordinates)
      if (distance < nearestDistance) {
        nearestDistance = distance
        nearestIndex = i
      }
    }

    const nearest = unvisited.splice(nearestIndex, 1)[0]

    segments.push({
      from: route[route.length - 1] || { name: 'Start', coordinates: startPoint },
      to: nearest,
      distance: nearestDistance,
    })

    route.push(nearest)
    currentPoint = nearest.coordinates
  }

  // Calculate total distance
  const totalDistance = segments.reduce((sum, seg) => sum + seg.distance, 0)

  return { route, totalDistance, segments }
}

/**
 * Get route polyline coordinates for Leaflet
 * @param {Array} route - Ordered array of landmarks
 * @returns {Array} Array of [lat, lon] coordinates
 */
export function getRoutePolyline(route) {
  return route.map(landmark => landmark.coordinates)
}
