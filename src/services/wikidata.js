const SPARQL_ENDPOINT = 'https://query.wikidata.org/sparql'

// Curated list of London Brutalist buildings with verified Wikidata IDs
const BRUTALIST_BUILDING_IDS = [
  'Q653858',    // Barbican Centre
  'Q1571416',   // Trellick Tower
  'Q511108',    // Royal National Theatre
  'Q779736',    // Hayward Gallery
  'Q4979489',   // Brunswick Centre
  'Q7352508',   // Robin Hood Gardens
  'Q804926',    // Balfron Tower
  'Q2339207',   // Southbank Centre
  'Q2319878',   // Barbican Estate
  'Q4720740',   // Alexandra Road Estate
  'Q1622428',   // Queen Elizabeth Hall
  'Q3925902',   // Purcell Room
  'Q27087667',  // Space House (One Kemble Street)
  'Q15709545',  // Cromwell Tower (Barbican)
]

// Build SPARQL query for specific entity IDs
function buildQuery(ids) {
  const values = ids.map(id => `wd:${id}`).join(' ')
  return `
SELECT ?item ?itemLabel ?itemDescription ?image ?coord ?architectLabel ?inception WHERE {
  VALUES ?item { ${values} }
  OPTIONAL { ?item wdt:P625 ?coord . }
  OPTIONAL { ?item wdt:P84 ?architect . }
  OPTIONAL { ?item wdt:P571 ?inception . }
  OPTIONAL { ?item wdt:P18 ?image . }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
`
}

function parseCoordinates(pointStr) {
  if (!pointStr) return null
  // Wikidata returns: "Point(-0.0938 51.5195)" (lon lat)
  const match = pointStr.match(/Point\(([-\d.]+)\s+([-\d.]+)\)/)
  if (!match) return null
  // Return as [lat, lon] for Leaflet
  return [parseFloat(match[2]), parseFloat(match[1])]
}

function parseYear(inceptionStr) {
  if (!inceptionStr) return null
  // Wikidata dates: "1982-01-01T00:00:00Z" or just year
  const match = inceptionStr.match(/^(\d{4})/)
  return match ? match[1] : null
}

function generateId(wikidataUri) {
  // Extract Q-number from URI: "http://www.wikidata.org/entity/Q123" -> "Q123"
  return wikidataUri.split('/').pop()
}

function deriveWikiTitle(label) {
  // Convert "Barbican Centre" -> "Barbican_Centre" for Wikipedia API
  return label.replace(/\s+/g, '_')
}

export async function fetchBrutalistBuildings() {
  const query = buildQuery(BRUTALIST_BUILDING_IDS)
  const url = `${SPARQL_ENDPOINT}?query=${encodeURIComponent(query)}&format=json`

  const response = await fetch(url, {
    headers: {
      'Accept': 'application/sparql-results+json',
      'User-Agent': 'LondonBrutalistExplorer/1.0'
    }
  })

  if (!response.ok) {
    throw new Error(`Wikidata query failed: ${response.status}`)
  }

  const data = await response.json()

  const buildings = data.results.bindings
    .map(binding => {
      const coordinates = parseCoordinates(binding.coord?.value)
      if (!coordinates) return null // Skip buildings without coordinates

      const label = binding.itemLabel?.value
      if (!label || label.startsWith('Q')) return null // Skip items without proper labels

      return {
        id: generateId(binding.item.value),
        name: label,
        wikiTitle: deriveWikiTitle(label),
        coordinates,
        year: parseYear(binding.inception?.value),
        architects: binding.architectLabel?.value || 'Unknown',
        wikidataImage: binding.image?.value || null,
        description: binding.itemDescription?.value || null,
      }
    })
    .filter(Boolean)

  // Deduplicate by name (Wikidata can return duplicates with multiple architects)
  const seen = new Set()
  const deduplicated = buildings.filter(b => {
    if (seen.has(b.name)) return false
    seen.add(b.name)
    return true
  })

  // Sort by year (oldest first), unknowns at end
  return deduplicated.sort((a, b) => {
    if (!a.year && !b.year) return 0
    if (!a.year) return 1
    if (!b.year) return -1
    return parseInt(a.year) - parseInt(b.year)
  })
}

export const LONDON_CENTER = [51.51, -0.12]
export const DEFAULT_ZOOM = 12
