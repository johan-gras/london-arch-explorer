# London Brutalist Explorer

An interactive map showcasing London's Brutalist architecture. Built with React, Vite, and real data from Wikidata/Wikipedia.

![Screenshot](evidence.png)

## Features

- **13 Brutalist Landmarks** - Live data from Wikidata SPARQL (Barbican, Trellick Tower, National Theatre, etc.)
- **Custom Building Markers** - Angular SVG markers that look like brutalist buildings
- **Timeline Filter** - Filter buildings by decade (1950s-1990s)
- **Architect Mode** - Toggle wireframe outlines to visualize component structure
- **Wikipedia Integration** - Real images and descriptions from Wikipedia API
- **Smooth Animations** - Framer Motion shared element transitions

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
```

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS (zero border-radius, brutalist aesthetic)
- **Maps:** Leaflet via react-leaflet with CartoDB dark tiles
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Data:** Wikidata SPARQL + Wikipedia REST API
- **Testing:** Playwright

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
│   ├── Map.jsx              # Leaflet map with custom markers
│   ├── Sidebar.jsx          # Building list
│   ├── LandmarkCard.jsx     # Individual building card
│   ├── DetailModal.jsx      # Building detail view
│   ├── TimelineSlider.jsx   # Decade filter
│   └── ArchitectModeToggle.jsx
├── services/
│   └── wikidata.js          # Wikidata SPARQL queries
├── hooks/
│   └── useWikipedia.js      # Wikipedia API integration
└── App.jsx                  # Main app state
tests/
└── explorer.spec.ts         # Playwright E2E tests
```

## Data Sources

- **Wikidata** - Building coordinates, architects, construction years
- **Wikipedia** - Summaries, images, and article links

## License

MIT
