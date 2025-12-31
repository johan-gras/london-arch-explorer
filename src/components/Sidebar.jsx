import { Building2, ChevronUp, ChevronDown } from 'lucide-react'
import { useRef, useEffect, useState, createRef, useMemo } from 'react'
import LandmarkCard from './LandmarkCard'

export default function Sidebar({
  landmarks,
  selectedId,
  onSelect,
  loading,
  highlightId,
  compareMode = false,
  compareSelected = [],
  onCompareSelect,
  isMobile = false,
}) {
  const scrollContainerRef = useRef(null)
  const [isCollapsed, setIsCollapsed] = useState(false)

  // Create refs for each landmark card
  const cardRefs = useMemo(() => {
    const refs = {}
    landmarks.forEach(l => {
      refs[l.id] = createRef()
    })
    return refs
  }, [landmarks])

  // Scroll to highlighted card when highlightId changes
  useEffect(() => {
    if (highlightId && cardRefs[highlightId]?.current && scrollContainerRef.current) {
      const card = cardRefs[highlightId].current
      const container = scrollContainerRef.current

      const cardRect = card.getBoundingClientRect()
      const containerRect = container.getBoundingClientRect()

      // Check if card is outside visible area
      if (cardRect.top < containerRect.top || cardRect.bottom > containerRect.bottom) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }

      // Add flash highlight class
      card.classList.add('flash-highlight')
      setTimeout(() => card.classList.remove('flash-highlight'), 1000)
    }
  }, [highlightId, cardRefs])

  const sidebarClasses = isMobile
    ? `fixed bottom-0 left-0 right-0 z-[1000] bg-void border-t border-gray-800 transition-all duration-300 ${
        isCollapsed ? 'h-16' : 'h-[50vh]'
      }`
    : 'h-full flex flex-col bg-void border-r border-gray-800'

  return (
    <aside className={sidebarClasses}>
      {/* Header */}
      <header className={`p-4 md:p-6 border-b border-gray-800 ${isMobile ? 'flex items-center justify-between' : ''}`}>
        <div>
          <div className="flex items-center gap-3 mb-1 md:mb-2">
            <Building2 className="w-5 h-5 md:w-6 md:h-6 text-orange" />
            <h1 className="text-lg md:text-xl font-bold uppercase tracking-brutal text-concrete">
              Brutalist
            </h1>
          </div>
          <p className="text-[10px] md:text-xs text-gray-500 uppercase tracking-wider">
            London Architecture Explorer
          </p>
        </div>

        {/* Mobile collapse toggle */}
        {isMobile && (
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 border border-gray-700 hover:border-orange transition-colors"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
        )}
      </header>

      {/* Compare mode banner */}
      {compareMode && !isCollapsed && (
        <div className="px-4 py-2 bg-orange/10 border-b border-orange/30">
          <p className="text-[10px] uppercase tracking-wider text-orange text-center">
            Select 2 buildings to compare • {compareSelected.length}/2 selected
          </p>
        </div>
      )}

      {/* Landmark List */}
      {!isCollapsed && (
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto p-3 md:p-4 smooth-scroll"
        >
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-32 bg-gray-900 animate-pulse border border-gray-800"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          ) : landmarks.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 text-sm uppercase tracking-wider">
                No buildings match this filter
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:gap-4">
              {landmarks.map((landmark, index) => (
                <LandmarkCard
                  key={landmark.id}
                  ref={cardRefs[landmark.id]}
                  landmark={landmark}
                  isSelected={selectedId === landmark.id}
                  onClick={() => onSelect(landmark)}
                  index={index}
                  compareMode={compareMode}
                  isCompareSelected={compareSelected.some(c => c.id === landmark.id)}
                  onCompareSelect={onCompareSelect}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      {!isMobile && (
        <footer className="p-4 border-t border-gray-800">
          <p className="text-[10px] text-gray-600 uppercase tracking-wider text-center">
            Data from Wikidata & Wikipedia • {new Date().getFullYear()}
          </p>
        </footer>
      )}
    </aside>
  )
}
