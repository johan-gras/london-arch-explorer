import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import { useEffect } from 'react'
import L from 'leaflet'
import { LONDON_CENTER, DEFAULT_ZOOM } from '../services/wikidata'

// Custom brutalist building-shaped marker
const createMarkerIcon = (isActive = false) => {
  return L.divIcon({
    className: 'brutalist-marker',
    html: `
      <svg width="28" height="36" viewBox="0 0 28 36" style="cursor: pointer; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));">
        <polygon
          points="14,0 28,10 28,36 0,36 0,10"
          fill="${isActive ? '#FF3300' : '#222'}"
          stroke="#FF3300"
          stroke-width="2"
          style="transition: fill 0.2s ease;"
        />
        <rect x="6" y="14" width="5" height="6" fill="#111"/>
        <rect x="17" y="14" width="5" height="6" fill="#111"/>
        <rect x="10" y="26" width="8" height="10" fill="#111"/>
      </svg>
    `,
    iconSize: [28, 36],
    iconAnchor: [14, 36],
    popupAnchor: [0, -36],
  })
}

// Grayscale tile layer URL (CartoDB dark matter)
const TILE_URL = 'https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png'
const LABELS_URL = 'https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png'

function FlyToMarker({ center, zoom }) {
  const map = useMap()

  useEffect(() => {
    if (center) {
      map.flyTo(center, zoom || 15, { duration: 0.8 })
    }
  }, [center, zoom, map])

  return null
}

export default function Map({ landmarks, selectedId, onMarkerClick, flyTo }) {
  return (
    <MapContainer
      center={LONDON_CENTER}
      zoom={DEFAULT_ZOOM}
      className="w-full h-full"
      zoomControl={true}
      attributionControl={true}
    >
      <TileLayer
        url={TILE_URL}
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
      />
      <TileLayer url={LABELS_URL} />

      {flyTo && <FlyToMarker center={flyTo} />}

      {landmarks.map((landmark) => (
        <Marker
          key={landmark.id}
          position={landmark.coordinates}
          icon={createMarkerIcon(selectedId === landmark.id)}
          eventHandlers={{
            click: () => onMarkerClick(landmark),
          }}
        >
          <Popup className="brutalist-popup">
            <div className="bg-void text-concrete p-2 border border-orange">
              <h3 className="text-sm font-bold uppercase tracking-brutal">{landmark.name}</h3>
              <p className="text-xs text-gray-400 mt-1">{landmark.year} • {landmark.architects}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
