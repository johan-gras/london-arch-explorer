import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Route, X, MapPin, Clock, Footprints, ChevronDown, ChevronUp } from 'lucide-react'
import { Polyline, CircleMarker, Tooltip } from 'react-leaflet'
import { calculateWalkingRoute, getRoutePolyline } from '../utils/routeCalculator'
import { formatDistance, formatWalkingTime, calculateWalkingTime } from '../utils/distance'

export function WalkingRouteButton({ onClick, isActive }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        flex items-center gap-2 px-4 py-3 border transition-all duration-200
        ${isActive
          ? 'bg-orange text-void border-orange'
          : 'bg-void/90 backdrop-blur-sm text-concrete border-gray-700 hover:border-orange'
        }
      `}
    >
      <Route className="w-4 h-4" />
      <span className="text-xs font-bold uppercase tracking-wider">
        {isActive ? 'Hide Route' : 'Walking Tour'}
      </span>
    </motion.button>
  )
}

export function WalkingRoutePanel({ landmarks, isVisible, onClose }) {
  const [isExpanded, setIsExpanded] = useState(true)

  const routeInfo = useMemo(() => {
    if (!landmarks || landmarks.length === 0) return null
    return calculateWalkingRoute(landmarks)
  }, [landmarks])

  if (!isVisible || !routeInfo) return null

  const totalTime = calculateWalkingTime(routeInfo.totalDistance)

  return (
    <motion.div
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '100%', opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="absolute top-4 right-4 z-[1000] w-72 bg-void/95 backdrop-blur-sm border border-gray-800"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <Footprints className="w-4 h-4 text-orange" />
          <span className="text-sm font-bold uppercase tracking-brutal text-concrete">
            Walking Tour
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 hover:text-orange transition-colors"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          <button
            onClick={onClose}
            className="p-1 hover:text-orange transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-4 p-4 border-b border-gray-800">
        <div className="text-center">
          <p className="text-2xl font-bold text-orange">
            {formatDistance(routeInfo.totalDistance)}
          </p>
          <p className="text-[10px] uppercase tracking-wider text-gray-500">Total Distance</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-concrete">
            {formatWalkingTime(totalTime)}
          </p>
          <p className="text-[10px] uppercase tracking-wider text-gray-500">Est. Time</p>
        </div>
      </div>

      {/* Route steps */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="max-h-64 overflow-y-auto"
          >
            <div className="p-4 space-y-3">
              {routeInfo.route.map((landmark, index) => (
                <div key={landmark.id} className="flex items-start gap-3">
                  {/* Step number */}
                  <div className="flex-shrink-0 w-6 h-6 bg-orange text-void flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </div>

                  {/* Step content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-concrete truncate">
                      {landmark.name}
                    </p>
                    {index < routeInfo.segments.length && (
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-gray-500">
                        <span>{formatDistance(routeInfo.segments[index].distance)}</span>
                        <span>•</span>
                        <span>{formatWalkingTime(calculateWalkingTime(routeInfo.segments[index].distance))}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="p-3 border-t border-gray-800 bg-gray-900/50">
        <p className="text-[10px] text-gray-500 text-center uppercase tracking-wider">
          {routeInfo.route.length} buildings • Nearest neighbor route
        </p>
      </div>
    </motion.div>
  )
}

export function WalkingRouteOverlay({ landmarks, isVisible }) {
  const routeInfo = useMemo(() => {
    if (!landmarks || landmarks.length === 0) return null
    return calculateWalkingRoute(landmarks)
  }, [landmarks])

  if (!isVisible || !routeInfo || routeInfo.route.length < 2) return null

  const polylinePositions = getRoutePolyline(routeInfo.route)

  return (
    <>
      {/* Main route line */}
      <Polyline
        positions={polylinePositions}
        pathOptions={{
          color: '#FF3300',
          weight: 3,
          opacity: 0.8,
          dashArray: '12, 8',
          lineCap: 'square',
        }}
      />

      {/* Route markers with numbers */}
      {routeInfo.route.map((landmark, index) => (
        <CircleMarker
          key={`route-marker-${landmark.id}`}
          center={landmark.coordinates}
          radius={12}
          pathOptions={{
            color: '#FF3300',
            fillColor: index === 0 ? '#FF3300' : '#111111',
            fillOpacity: 1,
            weight: 2,
          }}
        >
          <Tooltip permanent direction="center" className="route-number-tooltip">
            <span className="text-xs font-bold">{index + 1}</span>
          </Tooltip>
        </CircleMarker>
      ))}

      {/* Segment distance labels */}
      {routeInfo.segments.map((segment, index) => {
        const midpoint = [
          (segment.from.coordinates[0] + segment.to.coordinates[0]) / 2,
          (segment.from.coordinates[1] + segment.to.coordinates[1]) / 2,
        ]
        return (
          <CircleMarker
            key={`distance-${index}`}
            center={midpoint}
            radius={0}
            pathOptions={{ opacity: 0 }}
          >
            <Tooltip permanent direction="center" className="distance-tooltip">
              <span className="text-[10px] font-bold text-orange bg-void/90 px-1">
                {formatDistance(segment.distance)}
              </span>
            </Tooltip>
          </CircleMarker>
        )
      })}
    </>
  )
}
