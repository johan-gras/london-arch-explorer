import { motion } from 'framer-motion'
import { Building2 } from 'lucide-react'

const containerVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.02,
    },
  },
}

const cellVariants = {
  initial: { opacity: 0, scale: 0 },
  animate: {
    opacity: [0, 1, 1, 0],
    scale: [0, 1, 1, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

const textVariants = {
  animate: {
    opacity: [0.3, 1, 0.3],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

export default function LoadingScreen({ stage = 'wikidata' }) {
  const stages = {
    wikidata: 'FETCHING BUILDING DATA',
    wikipedia: 'LOADING PHOTOGRAPHS',
    complete: 'RENDERING MAP',
  }

  return (
    <div className="fixed inset-0 z-50 bg-void flex flex-col items-center justify-center">
      {/* Brutalist Grid Animation */}
      <motion.div
        className="grid grid-cols-8 gap-1 mb-12"
        variants={containerVariants}
        initial="initial"
        animate="animate"
      >
        {Array.from({ length: 64 }).map((_, i) => (
          <motion.div
            key={i}
            variants={cellVariants}
            className="w-3 h-3 bg-orange"
          />
        ))}
      </motion.div>

      {/* Icon */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        className="mb-8"
      >
        <Building2 className="w-12 h-12 text-orange" />
      </motion.div>

      {/* Title */}
      <motion.h1
        variants={textVariants}
        animate="animate"
        className="text-2xl font-bold uppercase tracking-brutal text-concrete mb-4"
      >
        BRUTALIST LONDON
      </motion.h1>

      {/* Stage indicator */}
      <div className="flex flex-col items-center gap-2">
        <motion.p
          key={stage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-widest text-gray-500"
        >
          {stages[stage] || stage}
        </motion.p>

        {/* Progress dots */}
        <div className="flex gap-2 mt-4">
          {Object.keys(stages).map((s, i) => (
            <motion.div
              key={s}
              className={`w-2 h-2 ${
                Object.keys(stages).indexOf(stage) >= i
                  ? 'bg-orange'
                  : 'bg-gray-700'
              }`}
              animate={
                s === stage
                  ? { scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }
                  : {}
              }
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          ))}
        </div>
      </div>

      {/* Bottom text */}
      <motion.p
        className="absolute bottom-8 text-[10px] uppercase tracking-widest text-gray-600"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        Celebrating concrete poetry since 1951
      </motion.p>
    </div>
  )
}
