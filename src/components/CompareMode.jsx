import { motion, AnimatePresence } from 'framer-motion'
import { X, GitCompare, Calendar, User, Building, MapPin, ExternalLink } from 'lucide-react'

export function CompareModeButton({ onClick, isActive, selectedCount }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        flex items-center gap-2 px-4 py-3 border transition-all duration-200 relative
        ${isActive
          ? 'bg-orange text-void border-orange'
          : 'bg-void/90 backdrop-blur-sm text-concrete border-gray-700 hover:border-orange'
        }
      `}
    >
      <GitCompare className="w-4 h-4" />
      <span className="text-xs font-bold uppercase tracking-wider">
        {isActive ? 'Exit Compare' : 'Compare'}
      </span>
      {isActive && selectedCount > 0 && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-2 -right-2 w-5 h-5 bg-void text-orange text-xs font-bold flex items-center justify-center border border-orange"
        >
          {selectedCount}
        </motion.span>
      )}
    </motion.button>
  )
}

export function CompareModal({ buildings, onClose }) {
  if (!buildings || buildings.length !== 2) return null

  const [building1, building2] = buildings

  const getGoogleMapsUrl = (coords) =>
    `https://www.google.com/maps?q=${coords[0]},${coords[1]}`

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl max-h-[90vh] overflow-hidden bg-void border border-gray-800"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <div className="flex items-center gap-3">
              <GitCompare className="w-5 h-5 text-orange" />
              <h2 className="text-lg font-bold uppercase tracking-brutal text-concrete">
                Compare Buildings
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Comparison grid */}
          <div className="grid grid-cols-2 divide-x divide-gray-800 max-h-[calc(90vh-60px)] overflow-y-auto">
            {[building1, building2].map((building, idx) => (
              <div key={building.id} className="flex flex-col">
                {/* Hero image */}
                <div className="relative h-48 overflow-hidden">
                  {building.wiki?.originalImage || building.wiki?.thumbnail ? (
                    <img
                      src={building.wiki.originalImage || building.wiki.thumbnail}
                      alt={building.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                      <Building className="w-12 h-12 text-gray-700" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />

                  {/* Building number indicator */}
                  <div className="absolute top-4 left-4 w-8 h-8 bg-orange text-void flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                </div>

                {/* Title */}
                <div className="p-4 border-b border-gray-800">
                  <h3 className="text-lg font-bold uppercase tracking-brutal text-concrete">
                    {building.name}
                  </h3>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 divide-x divide-gray-800 border-b border-gray-800">
                  <div className="p-4 text-center">
                    <Calendar className="w-5 h-5 mx-auto mb-2 text-orange" />
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Year</p>
                    <p className="text-xl font-bold text-concrete">{building.year || '—'}</p>
                  </div>
                  <div className="p-4 text-center">
                    <User className="w-5 h-5 mx-auto mb-2 text-orange" />
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Architect</p>
                    <p className="text-sm font-bold text-concrete truncate">{building.architects}</p>
                  </div>
                </div>

                {/* Description */}
                <div className="p-4 flex-1">
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">About</p>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {building.wiki?.extract || 'No description available.'}
                  </p>
                </div>

                {/* Location */}
                <div className="p-4 border-t border-gray-800 bg-gray-900/30">
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin className="w-4 h-4 text-orange" />
                    <span className="text-xs">
                      {building.coordinates[0].toFixed(4)}°N,{' '}
                      {building.coordinates[1] < 0
                        ? `${Math.abs(building.coordinates[1]).toFixed(4)}°W`
                        : `${building.coordinates[1].toFixed(4)}°E`}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="p-4 border-t border-gray-800 flex gap-2">
                  {building.wiki?.url && (
                    <a
                      href={building.wiki.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2 bg-gray-800 text-concrete text-xs font-bold uppercase tracking-wider hover:bg-gray-700 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Wikipedia
                    </a>
                  )}
                  <a
                    href={getGoogleMapsUrl(building.coordinates)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-gray-800 text-concrete text-xs font-bold uppercase tracking-wider hover:bg-gray-700 transition-colors"
                  >
                    <MapPin className="w-3 h-3" />
                    Maps
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Footer comparison summary */}
          <div className="p-4 border-t border-gray-800 bg-gray-900/50">
            <div className="flex justify-center gap-8 text-sm">
              <div className="text-center">
                <span className="text-gray-500">Year Difference</span>
                <span className="ml-2 font-bold text-orange">
                  {building1.year && building2.year
                    ? `${Math.abs(parseInt(building1.year) - parseInt(building2.year))} years`
                    : '—'}
                </span>
              </div>
              <div className="text-center">
                <span className="text-gray-500">Same Architect</span>
                <span className="ml-2 font-bold text-concrete">
                  {building1.architects === building2.architects ? 'Yes' : 'No'}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
