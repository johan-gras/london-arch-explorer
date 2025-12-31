import { motion } from 'framer-motion'
import { Grid3X3, Eye } from 'lucide-react'

export default function ArchitectModeToggle({ isActive, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={`
        fixed bottom-6 right-6 z-[1000]
        flex items-center gap-2 px-4 py-3
        border transition-all duration-200
        ${isActive
          ? 'bg-orange text-void border-orange'
          : 'bg-void text-concrete border-2 border-orange hover:bg-orange/10'
        }
      `}
    >
      <motion.div
        initial={false}
        animate={{ rotate: isActive ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {isActive ? (
          <Eye className="w-4 h-4" />
        ) : (
          <Grid3X3 className="w-4 h-4" />
        )}
      </motion.div>
      <span className="text-xs font-bold uppercase tracking-wider">
        {isActive ? 'Normal' : 'Architect'} Mode
      </span>
    </button>
  )
}
