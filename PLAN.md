# London Brutalist Explorer - Improvement Plan

## Audience
- **VAS** (Architect): Judges DESIGN - wants "Awwwards-level" polish, architect-brained features
- **AURELIEN** (Engineer): Judges ENGINEERING - wants production-ready code, proper tests

---

## PHASE 1: UI POLISH (Vas-focused)

### 1.1 Enhanced Loading State
- Replace basic skeleton with a cinematic loading experience
- Animated brutalist grid pattern while loading
- "LOADING BRUTALIST LONDON" text with typewriter effect
- Progress indicator showing data fetch stages

### 1.2 Card Hover Effects
- Subtle Y-axis lift on hover (translateY -4px)
- Orange glow shadow effect
- Image zoom on hover (scale 1.05)
- Staggered animation when cards first appear

### 1.3 Smooth Scroll Integration
- When marker clicked, sidebar scrolls to corresponding card
- Smooth scroll with easing
- Flash highlight on the target card

### 1.4 Modal Shared-Element Polish
- Ensure layoutId transitions work smoothly
- Add backdrop blur animation
- Stagger content reveal inside modal

### 1.5 Parallax Effect on Cards
- Subtle parallax on card images during scroll
- Creates depth and visual interest

---

## PHASE 2: KILLER FEATURES (Vas-focused)

### 2.1 Walking Route Feature
- New component: `WalkingRoute.jsx`
- "Plan Walking Tour" button in map overlay
- Nearest-neighbor algorithm for route optimization
- Leaflet Polyline with custom dashed styling
- Distance calculation using Haversine formula
- Walking time estimate (5 km/h average)
- Collapsible route panel with step-by-step list

### 2.2 Compare Mode
- New component: `CompareMode.jsx`
- Toggle button to enter compare mode
- Select up to 2 buildings
- Side-by-side modal comparison:
  - Images
  - Year built
  - Architect
  - Wikipedia extracts
- Clear visual feedback for selected buildings

### 2.3 Enhanced Detail Modal
- Full-bleed hero image (edge to edge)
- Fetch architect Wikipedia bio
- "View on Wikipedia" button
- "View on Google Maps" button (deep link)
- Photo gallery if multiple images available
- Share button with clipboard copy

---

## PHASE 3: ENGINEERING QUALITY (Aurelien-focused)

### 3.1 Playwright Tests Enhancement
- Already have playwright.config.ts with webServer
- Add more comprehensive tests:
  1. `loads and displays buildings` - verify data loads
  2. `decade filter works correctly` - verify filter reduces count
  3. `walking route calculates` - verify route feature works
  4. `compare mode works` - verify comparison feature
  5. `mobile layout responsive` - test at 375px
  6. `keyboard navigation works` - test arrow keys
- Generate evidence.png screenshot

### 3.2 Error Boundaries
- Create `ErrorBoundary.jsx` component
- Wrap Map and critical components
- Fallback UI with retry button
- Log errors for debugging

### 3.3 Mobile Responsive
- Sidebar collapses to drawer on mobile
- Bottom sheet for detail modal
- Touch-friendly controls
- Test at 375px, 768px breakpoints

### 3.4 Package Scripts
- Add `test:e2e` alias (already have `test`)
- Add `verify` script for full check

---

## PHASE 4: FINAL POLISH

### 4.1 Keyboard Navigation
- Arrow Up/Down to cycle through buildings
- Enter to open detail modal
- Escape to close modal
- Focus management for accessibility

### 4.2 Architect Mode Enhancement
- Show actual grid overlay on map
- Highlight structural elements
- Show building footprints if available
- More dramatic wireframe effect

### 4.3 Share Feature
- "Share this building" button in detail modal
- Copies URL with building ID to clipboard
- Toast notification on copy
- Deep link support in App.jsx

### 4.4 Micro-interactions
- Subtle haptic-like feedback on interactions
- Number counters animate when filtering
- Progress bar on route calculation

---

## Implementation Order

1. Phase 1.1-1.5: UI Polish (60 min)
2. Phase 2.1: Walking Route (45 min)
3. Phase 2.2-2.3: Compare + Modal (45 min)
4. Phase 3: Engineering (30 min)
5. Phase 4: Final Polish (30 min)

Total estimated: ~3.5 hours

---

## Files to Create/Modify

### New Files
- `src/components/WalkingRoute.jsx`
- `src/components/CompareMode.jsx`
- `src/components/ErrorBoundary.jsx`
- `src/components/LoadingScreen.jsx`
- `src/components/Toast.jsx`
- `src/utils/routeCalculator.js`
- `src/utils/distance.js`

### Modified Files
- `src/App.jsx` - Add new state, keyboard handlers, deep linking
- `src/components/Map.jsx` - Add route polyline, compare selection
- `src/components/DetailModal.jsx` - Enhance with new features
- `src/components/Sidebar.jsx` - Add scroll refs, compare mode UI
- `src/components/LandmarkCard.jsx` - Enhanced animations
- `src/index.css` - New animations, responsive styles
- `tests/explorer.spec.ts` - More comprehensive tests
- `package.json` - New scripts

---

## Design Decisions

1. **Color Palette**: Stick with existing brutalist theme (void/concrete/orange)
2. **Animations**: All 200-300ms, ease-out curves, never flashy
3. **Mobile**: Drawer pattern, not tabs (more architectural)
4. **Route**: Dashed line with brutalist square markers
5. **Compare**: Split screen, not overlay
