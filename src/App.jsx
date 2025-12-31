import { useState, useEffect, useMemo } from 'react'
import { AnimatePresence } from 'framer-motion'
import Map from './components/Map'
import Sidebar from './components/Sidebar'
import DetailModal from './components/DetailModal'
import ArchitectModeToggle from './components/ArchitectModeToggle'
import TimelineSlider from './components/TimelineSlider'
import { fetchBrutalistBuildings, LONDON_CENTER } from './services/wikidata'
import { fetchAllLandmarks } from './hooks/useWikipedia'

export default function App() {
  const [landmarks, setLandmarks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedLandmark, setSelectedLandmark] = useState(null)
  const [detailLandmark, setDetailLandmark] = useState(null)
  const [architectMode, setArchitectMode] = useState(false)
  const [flyTo, setFlyTo] = useState(null)
  const [decadeFilter, setDecadeFilter] = useState(null)

  // Fetch Wikidata buildings + Wikipedia enrichment on mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      setError(null)

      try {
        // Step 1: Fetch buildings from Wikidata SPARQL
        const buildings = await fetchBrutalistBuildings()

        // Step 2: Enrich with Wikipedia summaries and images
        const enrichedLandmarks = await fetchAllLandmarks(buildings)
        setLandmarks(enrichedLandmarks)
      } catch (err) {
        console.error('Failed to load data:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  // Filter landmarks by decade
  const filteredLandmarks = useMemo(() => {
    if (!decadeFilter) return landmarks
    return landmarks.filter(l => {
      const year = parseInt(l.year)
      return !isNaN(year) && year >= decadeFilter && year < decadeFilter + 10
    })
  }, [landmarks, decadeFilter])

  const handleSelectLandmark = (landmark) => {
    setSelectedLandmark(landmark)
    setFlyTo(landmark.coordinates)
  }

  const handleMarkerClick = (landmark) => {
    setSelectedLandmark(landmark)
    setDetailLandmark(landmark)
  }

  const handleCloseDetail = () => {
    setDetailLandmark(null)
  }

  const toggleArchitectMode = () => {
    setArchitectMode((prev) => !prev)
  }

  const handleDecadeFilter = (decade) => {
    setDecadeFilter(decade)
    // Clear selection if filtered landmark is no longer visible
    if (selectedLandmark && decade) {
      const year = parseInt(selectedLandmark.year)
      if (isNaN(year) || year < decade || year >= decade + 10) {
        setSelectedLandmark(null)
      }
    }
  }

  return (
    <div className={`h-screen w-screen flex ${architectMode ? 'architect-mode' : ''}`}>
      {/* Sidebar */}
      <div className="w-80 flex-shrink-0">
        <Sidebar
          landmarks={filteredLandmarks}
          selectedId={selectedLandmark?.id}
          onSelect={handleSelectLandmark}
          loading={loading}
        />
      </div>

      {/* Map */}
      <main className="flex-1 relative">
        <Map
          landmarks={filteredLandmarks}
          selectedId={selectedLandmark?.id}
          onMarkerClick={handleMarkerClick}
          flyTo={flyTo}
        />

        {/* Map overlay header */}
        <div className="absolute top-0 left-0 right-0 p-4 pointer-events-none z-[1000]">
          <div className="flex justify-between items-start">
            <div className="bg-void/90 backdrop-blur-sm border border-gray-800 p-4 pointer-events-auto">
              <h2 className="text-lg font-bold uppercase tracking-brutal text-concrete">
                London
              </h2>
              <p className="text-xs text-gray-500 uppercase tracking-wider">
                {filteredLandmarks.length} Brutalist Landmarks
                {decadeFilter && ` (${decadeFilter}s)`}
              </p>
            </div>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="absolute top-20 left-4 bg-red-900/90 border border-red-500 p-4 text-concrete text-sm">
            Failed to load buildings: {error}
          </div>
        )}

        {/* Timeline Slider */}
        <TimelineSlider
          landmarks={landmarks}
          activeDecade={decadeFilter}
          onFilterChange={handleDecadeFilter}
        />
      </main>

      {/* Detail Modal */}
      <AnimatePresence>
        {detailLandmark && (
          <DetailModal
            landmark={detailLandmark}
            onClose={handleCloseDetail}
          />
        )}
      </AnimatePresence>

      {/* Architect Mode Toggle */}
      <ArchitectModeToggle
        isActive={architectMode}
        onToggle={toggleArchitectMode}
      />
    </div>
  )
}
