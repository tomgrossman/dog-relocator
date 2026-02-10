# Quickstart: Core Checklist MVP

**Branch**: `001-core-checklist-mvp` | **Date**: 2026-02-10

## Prerequisites

- Node.js 20+ (LTS)
- npm 10+

## Setup

```bash
# Clone and checkout feature branch
git clone <repo-url>
cd dog-relocator
git checkout 001-core-checklist-mvp

# Create Vite project (first time only)
npm create vite@latest . -- --template react-ts

# Install dependencies
npm install

# Install PWA plugin (runtime dependency)
npm install vite-plugin-pwa

# Install test dependencies (dev only)
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

## Development

```bash
# Start dev server (hot reload)
npm run dev

# Open in browser
open http://localhost:5173
```

## Build & Preview

```bash
# Production build (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

## Testing

```bash
# Run all tests
npx vitest run

# Run tests in watch mode
npx vitest
```

## Project Structure

```
src/
├── App.tsx                  # Root component
├── main.tsx                 # Entry point
├── data/checklist.ts        # Static checklist data (12 steps)
├── components/              # UI components
├── hooks/                   # Custom React hooks
└── types/index.ts           # Shared TypeScript types
```

## Key Files

| File | Purpose |
|------|---------|
| `src/data/checklist.ts` | All 12 checklist steps with guidance and source URLs |
| `src/hooks/useChecklistState.ts` | localStorage persistence for progress |
| `src/hooks/useTravelDate.ts` | Travel date + deadline calculations |
| `src/components/ChecklistView.tsx` | Main checklist grouped by phase |
| `src/components/ChecklistItem.tsx` | Single step with checkbox + expandable detail |

## Configuration

### Vite + PWA (`vite.config.ts`)

The PWA plugin is configured with:
- `registerType: 'autoUpdate'` — service worker updates silently.
- `workbox.globPatterns` — precaches all static assets for offline.
- `manifest` — enables "Add to Home Screen" on mobile.

### TypeScript (`tsconfig.json`)

- `strict: true` (per constitution).
- `target: ES2020`, `module: ESNext`.

## Validation Checklist

After setup, verify:

- [ ] `npm run dev` starts without errors
- [ ] App loads at `http://localhost:5173`
- [ ] `npm run build` completes without errors
- [ ] `npx vitest run` passes (once tests are written)
- [ ] Production build works offline (test via Preview + DevTools
      Network → Offline)
