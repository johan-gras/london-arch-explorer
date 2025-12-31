import { Building2 } from 'lucide-react'
import LandmarkCard from './LandmarkCard'

export default function Sidebar({ landmarks, selectedId, onSelect, loading }) {
  return (
    <aside className="h-full flex flex-col bg-void border-r border-gray-800">
      {/* Header */}
      <header className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3 mb-2">
          <Building2 className="w-6 h-6 text-orange" />
          <h1 className="text-xl font-bold uppercase tracking-brutal text-concrete">
            Brutalist
          </h1>
        </div>
        <p className="text-xs text-gray-500 uppercase tracking-wider">
          London Architecture Explorer
        </p>
      </header>

      {/* Landmark List */}
      <div className="flex-1 overflow-y-auto p-4">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-gray-900 animate-pulse border border-gray-800" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {landmarks.map((landmark) => (
              <LandmarkCard
                key={landmark.id}
                landmark={landmark}
                isSelected={selectedId === landmark.id}
                onClick={() => onSelect(landmark)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="p-4 border-t border-gray-800">
        <p className="text-[10px] text-gray-600 uppercase tracking-wider text-center">
          Data from Wikipedia • {new Date().getFullYear()}
        </p>
      </footer>
    </aside>
  )
}
