import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Calendar } from 'lucide-react'

const DECADES = [1950, 1960, 1970, 1980, 1990]

export default function TimelineSlider({ landmarks, activeDecade, onFilterChange }) {
  // Calculate counts per decade
  const decadeCounts = useMemo(() => {
    const counts = {}
    DECADES.forEach(d => { counts[d] = 0 })

    landmarks.forEach(l => {
      const year = parseInt(l.year)
      if (!isNaN(year)) {
        const decade = Math.floor(year / 10) * 10
        if (counts[decade] !== undefined) {
          counts[decade]++
        }
      }
    })

    return counts
  }, [landmarks])

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[1000] max-w-[calc(100vw-2rem)] md:max-w-none">
      <div className="bg-void/95 backdrop-blur-sm border border-gray-800 p-2 md:p-3">
        <div className="flex items-center gap-1 mb-2">
          <Calendar className="w-3 h-3 text-orange flex-shrink-0" />
          <span className="text-[10px] uppercase tracking-wider text-gray-500 hidden sm:inline">
            Filter by Decade
          </span>
          <span className="text-[10px] uppercase tracking-wider text-gray-500 sm:hidden">
            Decade
          </span>
        </div>

        <div className="flex gap-1 overflow-x-auto scrollbar-hide">
          {/* ALL button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onFilterChange(null)}
            className={`
              px-2 md:px-3 py-1.5 md:py-2 text-[10px] md:text-xs font-bold uppercase tracking-wider
              border transition-colors flex-shrink-0
              ${!activeDecade
                ? 'bg-orange text-void border-orange'
                : 'bg-void text-concrete border-gray-700 hover:border-orange'
              }
            `}
          >
            All
          </motion.button>

          {/* Decade buttons */}
          {DECADES.map(decade => {
            const count = decadeCounts[decade]
            const isActive = activeDecade === decade
            const hasBuildings = count > 0

            return (
              <motion.button
                key={decade}
                whileHover={hasBuildings ? { scale: 1.05 } : {}}
                whileTap={hasBuildings ? { scale: 0.95 } : {}}
                onClick={() => hasBuildings && onFilterChange(decade)}
                disabled={!hasBuildings}
                className={`
                  px-2 md:px-3 py-1.5 md:py-2 text-[10px] md:text-xs font-bold uppercase tracking-wider
                  border transition-colors relative flex-shrink-0
                  ${isActive
                    ? 'bg-orange text-void border-orange'
                    : hasBuildings
                      ? 'bg-void text-concrete border-gray-700 hover:border-orange'
                      : 'bg-void text-gray-600 border-gray-800 cursor-not-allowed'
                  }
                `}
              >
                <span className="hidden sm:inline">{decade}s</span>
                <span className="sm:hidden">{String(decade).slice(2)}s</span>
                {hasBuildings && (
                  <span className={`
                    absolute -top-1 -right-1
                    w-3.5 h-3.5 md:w-4 md:h-4 text-[8px] md:text-[9px]
                    flex items-center justify-center
                    ${isActive ? 'bg-void text-orange' : 'bg-orange text-void'}
                  `}>
                    {count}
                  </span>
                )}
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
