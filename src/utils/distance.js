/**
 * Calculate distance between two coordinates using Haversine formula
 * @param {[number, number]} coord1 - [lat, lon]
 * @param {[number, number]} coord2 - [lat, lon]
 * @returns {number} Distance in kilometers
 */
export function haversineDistance(coord1, coord2) {
  const R = 6371 // Earth's radius in km
  const [lat1, lon1] = coord1
  const [lat2, lon2] = coord2

  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return R * c
}

function toRad(deg) {
  return deg * (Math.PI / 180)
}

/**
 * Calculate walking time for a given distance
 * @param {number} distanceKm - Distance in kilometers
 * @param {number} speedKmh - Walking speed (default 5 km/h)
 * @returns {number} Time in minutes
 */
export function calculateWalkingTime(distanceKm, speedKmh = 5) {
  return Math.round((distanceKm / speedKmh) * 60)
}

/**
 * Format distance for display
 * @param {number} distanceKm
 * @returns {string}
 */
export function formatDistance(distanceKm) {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)}m`
  }
  return `${distanceKm.toFixed(1)}km`
}

/**
 * Format walking time for display
 * @param {number} minutes
 * @returns {string}
 */
export function formatWalkingTime(minutes) {
  if (minutes < 60) {
    return `${minutes} min`
  }
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`
}
