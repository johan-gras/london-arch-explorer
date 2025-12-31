import { useState, useEffect, useMemo, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import Map from './components/Map'
import Sidebar from './components/Sidebar'
import DetailModal from './components/DetailModal'
import ArchitectModeToggle from './components/ArchitectModeToggle'
import TimelineSlider from './components/TimelineSlider'
import LoadingScreen from './components/LoadingScreen'
import ErrorBoundary from './components/ErrorBoundary'
import Toast from './components/Toast'
import { WalkingRouteButton, WalkingRoutePanel } from './components/WalkingRoute'
import { CompareModeButton, CompareModal } from './components/CompareMode'
import { fetchBrutalistBuildings } from './services/wikidata'
import { fetchAllLandmarks } from './hooks/useWikipedia'

export default function App() {
  // Core state
  const [landmarks, setLandmarks] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingStage, setLoadingStage] = useState('wikidata')
  const [error, setError] = useState(null)

  // Selection state
  const [selectedLandmark, setSelectedLandmark] = useState(null)
  const [detailLandmark, setDetailLandmark] = useState(null)
  const [highlightId, setHighlightId] = useState(null)

  // UI modes
  const [architectMode, setArchitectMode] = useState(false)
  const [flyTo, setFlyTo] = useState(null)
  const [decadeFilter, setDecadeFilter] = useState(null)

  // Walking route
  const [showRoute, setShowRoute] = useState(false)

  // Compare mode
  const [compareMode, setCompareMode] = useState(false)
  const [compareSelected, setCompareSelected] = useState([])
  const [showCompareModal, setShowCompareModal] = useState(false)

  // Toast
  const [toast, setToast] = useState({ message: '', type: 'info', visible: false })

  // Mobile detection
  const [isMobile, setIsMobile] = useState(false)

  // Check for mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Fetch data on mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      setError(null)

      try {
        setLoadingStage('wikidata')
        const buildings = await fetchBrutalistBuildings()

        setLoadingStage('wikipedia')
        const enrichedLandmarks = await fetchAllLandmarks(buildings)

        setLoadingStage('complete')
        setLandmarks(enrichedLandmarks)

        // Check for deep link
        const params = new URLSearchParams(window.location.search)
        const buildingId = params.get('building')
        if (buildingId) {
          const linkedBuilding = enrichedLandmarks.find(l => l.id === buildingId)
          if (linkedBuilding) {
            setTimeout(() => {
              setSelectedLandmark(linkedBuilding)
              setDetailLandmark(linkedBuilding)
              setFlyTo(linkedBuilding.coordinates)
            }, 500)
          }
        }
      } catch (err) {
        console.error('Failed to load data:', err)
        setError(err.message)
      } finally {
        // Small delay for smooth transition
        setTimeout(() => setLoading(false), 300)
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

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Escape closes modal
      if (e.key === 'Escape') {
        if (detailLandmark) {
          setDetailLandmark(null)
        } else if (showCompareModal) {
          setShowCompareModal(false)
        } else if (compareMode) {
          setCompareMode(false)
          setCompareSelected([])
        }
        return
      }

      // Don't handle if typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return

      // Arrow keys for navigation
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        const currentIndex = selectedLandmark
          ? filteredLandmarks.findIndex(l => l.id === selectedLandmark.id)
          : -1

        let newIndex
        if (e.key === 'ArrowDown') {
          newIndex = currentIndex < filteredLandmarks.length - 1 ? currentIndex + 1 : 0
        } else {
          newIndex = currentIndex > 0 ? currentIndex - 1 : filteredLandmarks.length - 1
        }

        const newLandmark = filteredLandmarks[newIndex]
        if (newLandmark) {
          setSelectedLandmark(newLandmark)
          setFlyTo(newLandmark.coordinates)
          setHighlightId(newLandmark.id)
        }
      }

      // Enter opens detail
      if (e.key === 'Enter' && selectedLandmark) {
        e.preventDefault()
        setDetailLandmark(selectedLandmark)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedLandmark, detailLandmark, filteredLandmarks, compareMode, showCompareModal])

  // Event handlers
  const handleSelectLandmark = useCallback((landmark) => {
    setSelectedLandmark(landmark)
    setFlyTo(landmark.coordinates)
  }, [])

  const handleMarkerClick = useCallback((landmark) => {
    setSelectedLandmark(landmark)
    setHighlightId(landmark.id)
    if (!compareMode) {
      setDetailLandmark(landmark)
    }
  }, [compareMode])

  const handleCloseDetail = useCallback(() => {
    setDetailLandmark(null)
  }, [])

  const toggleArchitectMode = useCallback(() => {
    setArchitectMode(prev => !prev)
    showToast(architectMode ? 'Normal mode' : 'Architect mode enabled', 'info')
  }, [architectMode])

  const handleDecadeFilter = useCallback((decade) => {
    setDecadeFilter(decade)
    if (selectedLandmark && decade) {
      const year = parseInt(selectedLandmark.year)
      if (isNaN(year) || year < decade || year >= decade + 10) {
        setSelectedLandmark(null)
      }
    }
    // Hide route when filtering changes
    if (showRoute) setShowRoute(false)
  }, [selectedLandmark, showRoute])

  const toggleRoute = useCallback(() => {
    setShowRoute(prev => !prev)
    if (!showRoute) {
      showToast(`Walking tour: ${filteredLandmarks.length} stops`, 'success')
    }
  }, [showRoute, filteredLandmarks.length])

  const toggleCompareMode = useCallback(() => {
    if (compareMode) {
      setCompareMode(false)
      setCompareSelected([])
    } else {
      setCompareMode(true)
      showToast('Select 2 buildings to compare', 'info')
    }
  }, [compareMode])

  const handleCompareSelect = useCallback((landmark) => {
    setCompareSelected(prev => {
      const isSelected = prev.some(l => l.id === landmark.id)
      if (isSelected) {
        return prev.filter(l => l.id !== landmark.id)
      }
      if (prev.length >= 2) {
        return [prev[1], landmark] // Replace oldest
      }
      const newSelection = [...prev, landmark]
      if (newSelection.length === 2) {
        setTimeout(() => setShowCompareModal(true), 300)
      }
      return newSelection
    })
  }, [])

  const handleCloseCompare = useCallback(() => {
    setShowCompareModal(false)
    setCompareMode(false)
    setCompareSelected([])
  }, [])

  const showToast = (message, type = 'info') => {
    setToast({ message, type, visible: true })
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 3000)
  }

  const handleRetry = () => {
    window.location.reload()
  }

  // Show loading screen
  if (loading) {
    return <LoadingScreen stage={loadingStage} />
  }

  return (
    <ErrorBoundary onRetry={handleRetry}>
      <div className={`h-screen w-screen flex flex-col md:flex-row ${architectMode ? 'architect-mode' : ''}`}>
        {/* Skip link for accessibility */}
        <a href="#main-map" className="skip-link">
          Skip to map
        </a>

        {/* Sidebar - responsive */}
        <div className={isMobile ? '' : 'w-80 flex-shrink-0'}>
          <Sidebar
            landmarks={filteredLandmarks}
            selectedId={selectedLandmark?.id}
            onSelect={handleSelectLandmark}
            loading={false}
            highlightId={highlightId}
            compareMode={compareMode}
            compareSelected={compareSelected}
            onCompareSelect={handleCompareSelect}
            isMobile={isMobile}
          />
        </div>

        {/* Map */}
        <main id="main-map" className="flex-1 relative">
          <ErrorBoundary fallbackMessage="Failed to load map. Please refresh.">
            <Map
              landmarks={filteredLandmarks}
              selectedId={selectedLandmark?.id}
              onMarkerClick={handleMarkerClick}
              flyTo={flyTo}
              showRoute={showRoute}
              compareMode={compareMode}
              compareSelected={compareSelected}
            />
          </ErrorBoundary>

          {/* Map overlay header */}
          <div className="absolute top-0 left-0 right-0 p-4 pointer-events-none z-[1000]">
            <div className="flex justify-between items-start gap-4">
              <div className="bg-void/90 backdrop-blur-sm border border-gray-800 p-4 pointer-events-auto">
                <h2 className="text-lg font-bold uppercase tracking-brutal text-concrete">
                  London
                </h2>
                <p className="text-xs text-gray-500 uppercase tracking-wider">
                  <span key={filteredLandmarks.length} className="number-animate inline-block">
                    {filteredLandmarks.length}
                  </span>
                  {' '}Brutalist Landmarks
                  {decadeFilter && ` (${decadeFilter}s)`}
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col gap-2 pointer-events-auto">
                <WalkingRouteButton onClick={toggleRoute} isActive={showRoute} />
                <CompareModeButton
                  onClick={toggleCompareMode}
                  isActive={compareMode}
                  selectedCount={compareSelected.length}
                />
              </div>
            </div>
          </div>

          {/* Walking route panel */}
          <AnimatePresence>
            {showRoute && (
              <WalkingRoutePanel
                landmarks={filteredLandmarks}
                isVisible={showRoute}
                onClose={() => setShowRoute(false)}
              />
            )}
          </AnimatePresence>

          {/* Error message */}
          {error && (
            <div className="absolute top-20 left-4 bg-red-900/90 border border-red-500 p-4 text-concrete text-sm z-[1000]">
              <p className="font-bold mb-1">Failed to load buildings</p>
              <p className="text-xs text-red-300">{error}</p>
              <button
                onClick={handleRetry}
                className="mt-2 px-3 py-1 bg-red-800 hover:bg-red-700 text-xs uppercase tracking-wider"
              >
                Retry
              </button>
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

        {/* Compare Modal */}
        <AnimatePresence>
          {showCompareModal && compareSelected.length === 2 && (
            <CompareModal
              buildings={compareSelected}
              onClose={handleCloseCompare}
            />
          )}
        </AnimatePresence>

        {/* Architect Mode Toggle */}
        <ArchitectModeToggle
          isActive={architectMode}
          onToggle={toggleArchitectMode}
        />

        {/* Toast */}
        <Toast
          message={toast.message}
          type={toast.type}
          isVisible={toast.visible}
          onClose={() => setToast(t => ({ ...t, visible: false }))}
        />
      </div>
    </ErrorBoundary>
  )
}
