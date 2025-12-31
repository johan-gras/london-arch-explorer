# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:5173)
npm run build    # Build for production
npm run preview  # Preview production build
npm test         # Run Playwright E2E tests
npm run test:ui  # Run Playwright tests with UI
npm run test:e2e # Alias for npm test
npm run verify   # Build + test (CI validation)
```

## Architecture

React + Vite app displaying London's Brutalist architecture on an interactive map.

**Data Flow:**
- `src/services/wikidata.js` → fetches building data from Wikidata SPARQL (14 curated IDs)
- `src/hooks/useWikipedia.js` → enriches with Wikipedia summaries/images via REST API
- `src/App.jsx` → orchestrates all state (landmarks, selection, modal, modes, routing)

**Core Components:**
- `Map.jsx` - react-leaflet with CartoDB dark tiles, custom SVG markers, route overlay
- `Sidebar.jsx` + `LandmarkCard.jsx` - landmark list with selection, compare mode, scroll-to-card
- `DetailModal.jsx` - framer-motion detail view with share button, Google Maps links
- `TimelineSlider.jsx` - decade filter (1950s-1990s) with count badges, responsive
- `ArchitectModeToggle.jsx` - toggles wireframe mode (`.architect-mode` class)

**Feature Components:**
- `WalkingRoute.jsx` - walking tour button, route panel, map polyline overlay
- `CompareMode.jsx` - compare button and side-by-side comparison modal
- `LoadingScreen.jsx` - animated loading with progress stages
- `Toast.jsx` - toast notification system
- `ErrorBoundary.jsx` - React error boundary with retry

**Utilities:**
- `src/utils/distance.js` - Haversine distance, walking time calculations
- `src/utils/routeCalculator.js` - Nearest-neighbor route optimization

## Design System ("Brutalist/Swiss")

Tailwind is configured with zero border-radius globally. Use these custom values:
- Colors: `void` (#111111), `concrete` (#EEEEEE), `orange` (#FF3300)
- Typography: `tracking-brutal` (-0.05em), uppercase headers
- All corners must remain sharp (0px radius enforced in tailwind.config.js)

## Z-Index Layering

Leaflet map controls use z-indices in the 400-1000 range. Custom overlays must use `z-[1000]` or higher:
- Map header overlay: `z-[1000]`
- TimelineSlider: `z-[1000]`
- ArchitectModeToggle: `z-[1000]`
- WalkingRoutePanel: `z-[1000]`
- Modals: `z-50` (above everything)
- Toast: `z-[2000]`

## State Management

All state in `App.jsx`:
- `landmarks` - Full building data from APIs
- `filteredLandmarks` - Memoized decade-filtered list
- `selectedLandmark` / `detailLandmark` - Selection state
- `compareMode` / `compareSelected` - Compare feature state
- `showRoute` - Walking tour visibility
- `architectMode` - Wireframe mode toggle
- `decadeFilter` - Active decade (null = all)
- `isMobile` - Responsive breakpoint detection

## Keyboard Navigation

Implemented in `App.jsx` useEffect:
- `ArrowUp/Down` - Navigate through buildings
- `Enter` - Open detail modal
- `Escape` - Close modal/exit compare mode

## Deep Linking

URL parameter `?building=Q653858` opens specific building on load.
Share button copies URL with building ID to clipboard.

## External APIs

**Wikidata SPARQL:** `https://query.wikidata.org/sparql`
- Curated list of 14 building IDs in `src/services/wikidata.js`
- Returns coordinates, architects, inception dates, images

**Wikipedia REST:** `https://en.wikipedia.org/api/rest_v1/page/summary/{title}`
- Returns `extract`, `thumbnail.source`, `originalimage.source`, `content_urls`

## Testing

13 Playwright E2E tests in `tests/explorer.spec.ts`:
1. `loads buildings from Wikidata`
2. `displays map with markers`
3. `clicking marker opens detail modal`
4. `clicking sidebar card flies to location`
5. `timeline filter reduces visible buildings`
6. `timeline ALL button shows all buildings`
7. `architect mode toggle works`
8. `walking tour feature works`
9. `compare mode allows building selection`
10. `keyboard navigation works`
11. `mobile responsive layout`
12. `detail modal has share functionality`
13. `takes evidence screenshot`

Config in `playwright.config.ts` with automatic `webServer` startup.

**Important Testing Lesson:**
Automated tests verify **functionality**, not **visual correctness**. Playwright's `toBeVisible()` checks DOM presence and CSS display/visibility, but does NOT detect z-index occlusion.

**Always manually verify UI changes** by running `npm run dev` and checking in a browser, especially for:
- Z-index and layering changes
- Absolute/fixed positioning
- Overlays on top of maps or complex components
- Any change involving stacking contexts

## Mobile Responsiveness

- Sidebar: Collapses to bottom drawer on mobile (`isMobile` state)
- TimelineSlider: Compact buttons, shortened labels ("50s" vs "1950s")
- DetailModal: Full-width on mobile
- Touch-friendly button sizes

## Adding New Buildings

1. Find Wikidata Q-number (e.g., `Q653858` for Barbican Centre)
2. Add to `BRUTALIST_BUILDING_IDS` array in `src/services/wikidata.js`
3. Ensure building has P625 (coordinates) property in Wikidata
