# London Brutalist Explorer

An interactive map showcasing London's Brutalist architecture. Built with React, Vite, and real data from Wikidata/Wikipedia.

**Live Demo:** [london-arch-explorer.vercel.app](https://london-arch-explorer.vercel.app)

![Screenshot](evidence.png)

## Features

### Core
- **14 Brutalist Landmarks** - Live data from Wikidata SPARQL (Barbican, Trellick Tower, National Theatre, etc.)
- **Custom Building Markers** - Angular SVG markers that look like brutalist buildings
- **Timeline Filter** - Filter buildings by decade (1950s-1990s) with live counts
- **Wikipedia Integration** - Real images and descriptions from Wikipedia API
- **Dark CartoDB Map** - Desaturated map tiles for brutalist aesthetic

### Walking Tour
- **Route Planning** - Calculates optimal walking route through visible buildings
- **Nearest-Neighbor Algorithm** - Efficient route optimization
- **Distance & Time Estimates** - Haversine distance calculation, 5km/h walking speed
- **Interactive Route Panel** - Step-by-step directions with segment distances

### Compare Mode
- **Side-by-Side Comparison** - Select 2 buildings to compare
- **Visual Diff** - See year, architect, and descriptions together
- **Quick Stats** - Year difference, same architect detection

### Detail Modal
- **Full-Bleed Hero Images** - Edge-to-edge photography
- **Share Button** - Copy deep link to clipboard
- **Google Maps Integration** - "View on Map" and "Get Directions" links
- **Staggered Animations** - Smooth content reveal

### Architect Mode
- **Wireframe Overlay** - Toggle to see component structure
- **Desaturated Map** - Map turns grayscale in architect mode
- **Outlined Markers** - Building markers become wireframe

### Accessibility & UX
- **Keyboard Navigation** - ↑↓ to navigate, Enter to open, Escape to close
- **Mobile Responsive** - Collapsible sidebar drawer on mobile
- **Deep Linking** - Share specific buildings via URL (`?building=Q653858`)
- **Toast Notifications** - Feedback for user actions
- **Skip Link** - Accessibility skip navigation

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm test         # Run Playwright E2E tests
npm run test:ui  # Run tests with Playwright UI
npm run test:e2e # Alias for npm test
npm run verify   # Build + test (CI check)
```

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS (zero border-radius, brutalist aesthetic)
- **Maps:** Leaflet via react-leaflet with CartoDB dark tiles
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Data:** Wikidata SPARQL + Wikipedia REST API
- **Testing:** Playwright (13 E2E tests)

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| `void` | #111111 | Background |
| `concrete` | #EEEEEE | Text |
| `orange` | #FF3300 | Accent |
| `tracking-brutal` | -0.05em | Tight letter spacing |

All corners are sharp (0px border-radius enforced globally).

## Project Structure

```
src/
├── components/
│   ├── Map.jsx              # Leaflet map with custom markers & route overlay
│   ├── Sidebar.jsx          # Building list with scroll-to-card
│   ├── LandmarkCard.jsx     # Individual building card with hover effects
│   ├── DetailModal.jsx      # Building detail with share/directions
│   ├── TimelineSlider.jsx   # Decade filter (responsive)
│   ├── ArchitectModeToggle.jsx
│   ├── WalkingRoute.jsx     # Route button, panel, and map overlay
│   ├── CompareMode.jsx      # Compare button and modal
│   ├── LoadingScreen.jsx    # Animated loading with progress
│   ├── Toast.jsx            # Toast notifications
│   └── ErrorBoundary.jsx    # Error handling with retry
├── utils/
│   ├── distance.js          # Haversine formula, walking time
│   └── routeCalculator.js   # Nearest-neighbor route optimization
├── services/
│   └── wikidata.js          # Wikidata SPARQL queries
├── hooks/
│   └── useWikipedia.js      # Wikipedia API integration
└── App.jsx                  # Main app state & keyboard handling
tests/
└── explorer.spec.ts         # 13 Playwright E2E tests
```

## Data Sources

- **Wikidata** - Building coordinates, architects, construction years
- **Wikipedia** - Summaries, images, and article links

## Deployment

```bash
npm run build && npx vercel --prod
```

## License

MIT
