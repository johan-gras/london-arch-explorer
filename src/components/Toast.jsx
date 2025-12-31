import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, AlertCircle, Info } from 'lucide-react'

const icons = {
  success: Check,
  error: X,
  warning: AlertCircle,
  info: Info,
}

const colors = {
  success: 'bg-green-900 border-green-500',
  error: 'bg-red-900 border-red-500',
  warning: 'bg-yellow-900 border-yellow-500',
  info: 'bg-gray-900 border-gray-500',
}

export default function Toast({ message, type = 'info', isVisible, onClose }) {
  const Icon = icons[type]

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 50, x: '-50%' }}
          className={`fixed bottom-24 left-1/2 z-[2000] px-4 py-3 border ${colors[type]} flex items-center gap-3`}
        >
          <Icon className="w-4 h-4 text-concrete" />
          <span className="text-sm text-concrete uppercase tracking-wider">
            {message}
          </span>
          <button
            onClick={onClose}
            className="ml-2 text-gray-500 hover:text-concrete transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
