import { motion } from 'framer-motion'
import { MapPin, Calendar, User, Check } from 'lucide-react'
import { forwardRef } from 'react'

const LandmarkCard = forwardRef(function LandmarkCard(
  { landmark, isSelected, onClick, index = 0, compareMode = false, isCompareSelected = false, onCompareSelect },
  ref
) {
  const handleClick = () => {
    if (compareMode && onCompareSelect) {
      onCompareSelect(landmark)
    } else {
      onClick()
    }
  }

  return (
    <motion.article
      ref={ref}
      layoutId={`card-${landmark.id}`}
      onClick={handleClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className={`
        landmark-card landmark-card-enhanced relative cursor-pointer overflow-hidden
        border transition-colors duration-200 focus-brutal
        ${isSelected
          ? 'border-orange bg-gray-900'
          : 'border-gray-800 hover:border-gray-600 bg-void'
        }
        ${isCompareSelected ? 'compare-selected' : ''}
      `}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      tabIndex={0}
      role="button"
      aria-pressed={isSelected}
      aria-label={`${landmark.name}, built ${landmark.year} by ${landmark.architects}`}
    >
      {/* Compare mode checkbox */}
      {compareMode && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`absolute top-2 right-2 z-10 w-6 h-6 border-2 flex items-center justify-center
            ${isCompareSelected
              ? 'bg-orange border-orange'
              : 'bg-void/80 border-gray-600 hover:border-orange'
            }`}
        >
          {isCompareSelected && <Check className="w-4 h-4 text-void" />}
        </motion.div>
      )}

      {/* Image with parallax */}
      {landmark.wiki?.thumbnail && (
        <div className="relative h-24 overflow-hidden group">
          <motion.img
            src={landmark.wiki.thumbnail}
            alt={landmark.name}
            className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void to-transparent" />

          {/* Year badge overlay */}
          <div className="absolute bottom-2 left-2 bg-void/80 backdrop-blur-sm px-2 py-1 border border-gray-700">
            <span className="text-[10px] font-bold text-orange uppercase tracking-wider">
              {landmark.year || 'Unknown'}
            </span>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        <h3 className="text-sm font-bold uppercase tracking-brutal text-concrete mb-2 line-clamp-1">
          {landmark.name}
        </h3>

        <div className="flex flex-wrap gap-3 text-[10px] text-gray-500 uppercase tracking-wider">
          <span className="flex items-center gap-1">
            <User className="w-3 h-3" />
            <span className="line-clamp-1">{landmark.architects.split(',')[0]}</span>
          </span>
        </div>

        {landmark.wiki?.extract && (
          <p className="mt-3 text-xs text-gray-400 line-clamp-2 leading-relaxed">
            {landmark.wiki.extract}
          </p>
        )}
      </div>

      {/* Selection indicator */}
      {isSelected && !compareMode && (
        <motion.div
          layoutId="selector"
          className="absolute left-0 top-0 bottom-0 w-1 bg-orange"
          initial={false}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      )}

      {/* Hover glow effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,51,0,0.1) 0%, transparent 70%)',
        }}
      />
    </motion.article>
  )
})

export default LandmarkCard
