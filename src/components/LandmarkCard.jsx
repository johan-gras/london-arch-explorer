import { motion } from 'framer-motion'
import { MapPin, Calendar, User } from 'lucide-react'

export default function LandmarkCard({ landmark, isSelected, onClick }) {
  return (
    <motion.article
      layoutId={`card-${landmark.id}`}
      onClick={onClick}
      className={`
        landmark-card relative cursor-pointer overflow-hidden
        border transition-colors duration-200
        ${isSelected
          ? 'border-orange bg-gray-900'
          : 'border-gray-800 hover:border-gray-600 bg-void'
        }
      `}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Image */}
      {landmark.wiki?.thumbnail && (
        <div className="relative h-24 overflow-hidden">
          <img
            src={landmark.wiki.thumbnail}
            alt={landmark.name}
            className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        <h3 className="text-sm font-bold uppercase tracking-brutal text-concrete mb-2">
          {landmark.name}
        </h3>

        <div className="flex flex-wrap gap-3 text-[10px] text-gray-500 uppercase tracking-wider">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {landmark.year}
          </span>
          <span className="flex items-center gap-1">
            <User className="w-3 h-3" />
            {landmark.architects.split(',')[0]}
          </span>
        </div>

        {landmark.wiki?.extract && (
          <p className="mt-3 text-xs text-gray-400 line-clamp-2 leading-relaxed">
            {landmark.wiki.extract}
          </p>
        )}
      </div>

      {/* Selection indicator */}
      {isSelected && (
        <motion.div
          layoutId="selector"
          className="absolute left-0 top-0 bottom-0 w-1 bg-orange"
          initial={false}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      )}
    </motion.article>
  )
}
