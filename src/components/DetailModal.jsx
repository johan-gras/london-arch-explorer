import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, MapPin, Calendar, User, Building } from 'lucide-react'

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', damping: 25, stiffness: 300 }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: { duration: 0.2 }
  },
}

export default function DetailModal({ landmark, onClose }) {
  if (!landmark) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial="hidden"
        animate="visible"
        exit="hidden"
      >
        {/* Backdrop */}
        <motion.div
          variants={overlayVariants}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          variants={modalVariants}
          layoutId={`card-${landmark.id}`}
          data-testid="detail-modal"
          className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden bg-void border border-gray-800"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-void border border-gray-700 hover:border-orange hover:text-orange transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Hero image */}
          {landmark.wiki?.originalImage && (
            <div className="relative h-64 overflow-hidden">
              <img
                src={landmark.wiki.originalImage}
                alt={landmark.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-transparent" />
            </div>
          )}

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[50vh]">
            {/* Title */}
            <h2 className="text-2xl font-bold uppercase tracking-brutal text-concrete mb-4">
              {landmark.name}
            </h2>

            {/* Meta grid */}
            <div className="grid grid-cols-3 gap-4 mb-6 p-4 border border-gray-800 bg-gray-900/50">
              <div className="text-center">
                <Calendar className="w-5 h-5 mx-auto mb-2 text-orange" />
                <p className="text-xs text-gray-500 uppercase tracking-wider">Year</p>
                <p className="text-sm font-bold text-concrete">{landmark.year}</p>
              </div>
              <div className="text-center border-x border-gray-800">
                <User className="w-5 h-5 mx-auto mb-2 text-orange" />
                <p className="text-xs text-gray-500 uppercase tracking-wider">Architect</p>
                <p className="text-sm font-bold text-concrete">{landmark.architects}</p>
              </div>
              <div className="text-center">
                <Building className="w-5 h-5 mx-auto mb-2 text-orange" />
                <p className="text-xs text-gray-500 uppercase tracking-wider">Style</p>
                <p className="text-sm font-bold text-concrete">Brutalist</p>
              </div>
            </div>

            {/* Description */}
            {landmark.wiki?.extract && (
              <div className="mb-6">
                <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-3">About</h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {landmark.wiki.extract}
                </p>
              </div>
            )}

            {/* Location */}
            <div className="mb-6 p-4 border border-gray-800 bg-gray-900/50">
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4 text-orange" />
                <span className="text-xs uppercase tracking-wider">
                  {landmark.coordinates[0].toFixed(4)}°N, {Math.abs(landmark.coordinates[1]).toFixed(4)}°W
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              {landmark.wiki?.url && (
                <a
                  href={landmark.wiki.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-orange text-void font-bold uppercase text-sm tracking-wider hover:bg-orange/90 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Read More
                </a>
              )}
              <button
                onClick={onClose}
                className="flex-1 py-3 border border-gray-700 text-concrete font-bold uppercase text-sm tracking-wider hover:border-concrete transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
