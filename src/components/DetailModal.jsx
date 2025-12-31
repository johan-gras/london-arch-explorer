import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, MapPin, Calendar, User, Building, Share2, Navigation, Copy, Check } from 'lucide-react'
import { useState } from 'react'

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

const contentVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
}

export default function DetailModal({ landmark, onClose }) {
  const [copied, setCopied] = useState(false)

  if (!landmark) return null

  const getGoogleMapsUrl = () =>
    `https://www.google.com/maps/search/?api=1&query=${landmark.coordinates[0]},${landmark.coordinates[1]}`

  const getDirectionsUrl = () =>
    `https://www.google.com/maps/dir/?api=1&destination=${landmark.coordinates[0]},${landmark.coordinates[1]}`

  const handleShare = async () => {
    const url = `${window.location.origin}?building=${landmark.id}`
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for older browsers
      const input = document.createElement('input')
      input.value = url
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // Determine longitude direction
  const lonDirection = landmark.coordinates[1] < 0 ? 'W' : 'E'

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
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
            className="absolute top-4 right-4 z-10 p-2 bg-void/80 backdrop-blur-sm border border-gray-700 hover:border-orange hover:text-orange transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Share button */}
          <button
            onClick={handleShare}
            className="absolute top-4 right-16 z-10 p-2 bg-void/80 backdrop-blur-sm border border-gray-700 hover:border-orange hover:text-orange transition-colors"
            aria-label="Share building"
          >
            {copied ? <Check className="w-5 h-5 text-green-500" /> : <Share2 className="w-5 h-5" />}
          </button>

          {/* Hero image - full bleed */}
          <div className="relative h-64 md:h-72 overflow-hidden">
            {landmark.wiki?.originalImage || landmark.wiki?.thumbnail ? (
              <motion.img
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6 }}
                src={landmark.wiki.originalImage || landmark.wiki.thumbnail}
                alt={landmark.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                <Building className="w-16 h-16 text-gray-700" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-transparent" />

            {/* Title overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <motion.h2
                variants={itemVariants}
                className="text-2xl md:text-3xl font-bold uppercase tracking-brutal text-concrete"
              >
                {landmark.name}
              </motion.h2>
            </div>
          </div>

          {/* Content */}
          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            className="p-6 overflow-y-auto max-h-[50vh]"
          >
            {/* Meta grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 mb-6 p-4 border border-gray-800 bg-gray-900/50"
            >
              <div className="text-center">
                <Calendar className="w-5 h-5 mx-auto mb-2 text-orange" />
                <p className="text-[10px] text-gray-500 uppercase tracking-wider">Year</p>
                <p className="text-lg font-bold text-concrete">{landmark.year || '—'}</p>
              </div>
              <div className="text-center border-x border-gray-800">
                <User className="w-5 h-5 mx-auto mb-2 text-orange" />
                <p className="text-[10px] text-gray-500 uppercase tracking-wider">Architect</p>
                <p className="text-sm font-bold text-concrete truncate px-2">{landmark.architects}</p>
              </div>
              <div className="text-center">
                <Building className="w-5 h-5 mx-auto mb-2 text-orange" />
                <p className="text-[10px] text-gray-500 uppercase tracking-wider">Style</p>
                <p className="text-lg font-bold text-concrete">Brutalist</p>
              </div>
            </motion.div>

            {/* Description */}
            {landmark.wiki?.extract && (
              <motion.div variants={itemVariants} className="mb-6">
                <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-3">About</h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {landmark.wiki.extract}
                </p>
              </motion.div>
            )}

            {/* Location with map link */}
            <motion.div
              variants={itemVariants}
              className="mb-6 p-4 border border-gray-800 bg-gray-900/50"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin className="w-4 h-4 text-orange" />
                  <span className="text-xs uppercase tracking-wider">
                    {landmark.coordinates[0].toFixed(4)}°N, {Math.abs(landmark.coordinates[1]).toFixed(4)}°{lonDirection}
                  </span>
                </div>
                <a
                  href={getGoogleMapsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-orange hover:underline uppercase tracking-wider"
                >
                  View on Map →
                </a>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
              {landmark.wiki?.url && (
                <a
                  href={landmark.wiki.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 bg-orange text-void font-bold uppercase text-sm tracking-wider hover:bg-orange/90 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Wikipedia
                </a>
              )}
              <a
                href={getDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 border border-gray-700 text-concrete font-bold uppercase text-sm tracking-wider hover:border-orange hover:text-orange transition-colors"
              >
                <Navigation className="w-4 h-4" />
                Directions
              </a>
            </motion.div>

            {/* Close button at bottom */}
            <motion.button
              variants={itemVariants}
              onClick={onClose}
              className="w-full mt-4 py-3 border border-gray-800 text-gray-500 font-bold uppercase text-xs tracking-wider hover:border-gray-600 hover:text-concrete transition-colors"
            >
              Close
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
