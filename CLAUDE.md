# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:5173)
npm run build    # Build for production
npm run preview  # Preview production build
npm test         # Run Playwright E2E tests
npm run test:ui  # Run Playwright tests with UI
```

## Architecture

React + Vite app displaying London's Brutalist architecture on an interactive map.

**Data Flow:**
- `src/services/wikidata.js` → fetches building data from Wikidata SPARQL (curated IDs)
- `src/hooks/useWikipedia.js` → enriches with Wikipedia summaries/images via REST API
- `src/App.jsx` → orchestrates state (landmarks, selection, modal, architect mode, decade filter)

**Components:**
- `Map.jsx` - react-leaflet with CartoDB dark tiles, custom building-shaped SVG markers
- `Sidebar.jsx` + `LandmarkCard.jsx` - landmark list with selection state
- `DetailModal.jsx` - framer-motion animated detail view
- `ArchitectModeToggle.jsx` - toggles CSS wireframe outlines (`.architect-mode`)
- `TimelineSlider.jsx` - decade filter (1950s-1990s) with count badges

## Design System ("Brutalist/Swiss")

Tailwind is configured with zero border-radius globally. Use these custom values:
- Colors: `void` (#111111), `concrete` (#EEEEEE), `orange` (#FF3300)
- Typography: `tracking-brutal` (-0.05em), uppercase headers
- All corners must remain sharp (0px radius enforced in tailwind.config.js)

## Z-Index Layering

Leaflet map controls use z-indices in the 400-1000 range. Custom overlays must use `z-[1000]` or higher to appear above the map:
- Map header overlay: `z-[1000]`
- TimelineSlider: `z-[1000]`
- ArchitectModeToggle: `z-[1000]`

## External APIs

**Wikidata SPARQL:** `https://query.wikidata.org/sparql`
- Curated list of building IDs in `src/services/wikidata.js`
- Returns coordinates, architects, inception dates, images

**Wikipedia REST:** `https://en.wikipedia.org/api/rest_v1/page/summary/{title}`
- Returns `extract`, `thumbnail.source`, `originalimage.source`, `content_urls`

## Testing

Playwright E2E tests in `tests/explorer.spec.ts`. Config in `playwright.config.ts` with automatic `webServer` startup.

**Important Testing Lesson:**
Automated tests verify **functionality**, not **visual correctness**. Playwright's `toBeVisible()` checks DOM presence and CSS display/visibility, but does NOT detect z-index occlusion. Elements can pass visibility tests while being visually hidden under other layers.

**Always manually verify UI changes** by running `npm run dev` and checking in a browser, especially for:
- Z-index and layering changes
- Absolute/fixed positioning
- Overlays on top of maps or complex components
- Any change involving stacking contexts

Don't trust "all tests passed" for visual correctness.
