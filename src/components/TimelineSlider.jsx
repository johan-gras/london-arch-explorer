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
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[1000]">
      <div className="bg-void/95 backdrop-blur-sm border border-gray-800 p-3">
        <div className="flex items-center gap-1 mb-2">
          <Calendar className="w-3 h-3 text-orange" />
          <span className="text-[10px] uppercase tracking-wider text-gray-500">
            Filter by Decade
          </span>
        </div>

        <div className="flex gap-1">
          {/* ALL button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onFilterChange(null)}
            className={`
              px-3 py-2 text-xs font-bold uppercase tracking-wider
              border transition-colors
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
                  px-3 py-2 text-xs font-bold uppercase tracking-wider
                  border transition-colors relative
                  ${isActive
                    ? 'bg-orange text-void border-orange'
                    : hasBuildings
                      ? 'bg-void text-concrete border-gray-700 hover:border-orange'
                      : 'bg-void text-gray-600 border-gray-800 cursor-not-allowed'
                  }
                `}
              >
                {decade}s
                {hasBuildings && (
                  <span className={`
                    absolute -top-1 -right-1
                    w-4 h-4 text-[9px]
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
