# 📄 Comprehensive Technical Report: Café Finder

---

## 1. Executive Summary & Project Overview

**Café Finder** is a modern, mobile-first, zero-login web application engineered for instant location-based coffee discovery and street-level wayfinding.

Unlike traditional review platforms that force user registration, login forms, or ad tracking, Café Finder is built around an immediate core loop:
1. **Detect Location**: Acquire current user coordinates via W3C Geolocation API.
2. **Discover Nearby Cafés**: Query OpenStreetMap spatial data within a customizable radius (500m to 10km).
3. **Filter & Sort**: Filter by amenities (Free WiFi, Outdoor Seating, Open Now, Saved Favorites) and sort by distance, rating, or venue name.
4. **Navigate**: Calculate real-time turn-by-turn directions for **Walking 🚶**, **Cycling 🚴**, or **Driving 🚗**.

---

## 2. Technology Stack & Programming Languages

### **A. Core Languages**
- **TypeScript 5.7**: Strict type checking across data models, state stores, Leaflet events, and API payloads.
- **HTML5**: Semantic document structure with Google Fonts preconnections and meta viewport tags.
- **CSS3 (Vanilla with Custom Properties)**: Design tokens, keyframe animations, custom checkboxes, and responsive media queries.

### **B. Frontend Framework & Libraries**
- **React 19.0**: Modern UI library utilizing functional components, custom hooks, `useMemo`, `useCallback`, `lazy`, and `Suspense`.
- **Vite 7.3**: Lightning-fast ES module dev server and production builder with Rollup manual vendor chunk splitting (`leaflet`, `vendor`).
- **Zustand 5.0**: Lightweight global state management for selected café state, view modes, transport preferences, active filters, and `localStorage` favorite persistence.
- **TanStack Query (React Query v5)**: Asynchronous data fetching, status tracking, and caching layer.
- **Leaflet 1.9 & React-Leaflet**: Interactive map rendering, marker handling, custom SVG icons, and popup bounds.
- **Leaflet Routing Machine**: OSRM routing integration with turn-by-turn instructions and distance/time calculations.

---

## 3. External Web APIs & Data Pipeline

Café Finder integrates **four key external Web APIs & services**:

| API / Service | Endpoint / URL | Purpose |
|---|---|---|
| **OpenStreetMap / Overpass API** | `https://overpass-api.de/api/interpreter`<br>`https://overpass.kumi.systems/api/interpreter`<br>`https://overpass.private.coffee/api/interpreter` | Fetches spatial nodes & ways tagged with `amenity=cafe`, tags (wifi, outdoor seating), and opening hours within the specified radius. |
| **OSRM (Open Source Routing Machine)** | `https://router.project-osrm.org/route/v1` | Computes turn-by-turn directions, waypoints, geometry polyline coordinates, and route metrics. |
| **Nominatim Reverse Geocoding API** | `https://nominatim.openstreetmap.org/reverse` | Converts latitude/longitude coordinates into human-readable street addresses and city names. |
| **CARTO Positron Tile Server** | `https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png` | Muted, light-themed map tile layer that matches the app's aesthetic without visual clutter. |

---

## 4. Design System & Aesthetics

Grounding the UI in the **coffee supply chain** (*cherry → roast → crema*):

### **Color System Tokens**
- **Canvas (`#F2F4EF`)**: Cool pale sage background across all page views.
- **Dark Roast Ink (`#221A15`)**: Header background, primary titles, and high-contrast text.
- **Crema Gold Accent (`#AD8027`)**: Primary accent for active buttons, segmented controls, range sliders, focus rings, and Leaflet marker pins.
- **Muted (`#756D63`)**: Secondary text, resting icons, and subtle borders.
- **Open Status (`#3B8B5C`)**: Conventional green status badge.
- **Closed Status & Favorited Heart (`#B33A3A`)**: Conventional red status badge and favorited heart icon.

### **Typography Scale**
- **Headings**: `Bricolage Grotesque` (Semibold 600/700, tight tracking) — carries brand personality.
- **Body & UI**: `Work Sans` (Regular 400, Medium 500, Semibold 600) — clean, readable interface typography.
- **Wayfinding & Metrics**: `JetBrains Mono` with `tabular-nums` — receipt-like, precise display of distances, ETAs, ratings, and turn instructions.

---

## 5. Architectural High-Availability & Performance Features

1. **Multi-Server Mirror Failover**: Sequentially tries multiple Overpass mirror endpoints (`overpass-api.de`, `kumi.systems`, `private.coffee`) if a server times out or fails.
2. **Request Timeout Controller (`AbortController`)**: Enforces a 6-second HTTP request timeout per mirror so server delays never freeze the client UI.
3. **In-Memory Caching**: Caches spatial query results in memory (`5-minute TTL`) to eliminate duplicate network calls during filter or radius adjustments.
4. **Designed SVG Fallback Graphics**: Embedded inline SVG coffee cup artwork (`#F7F3EB` tile + `#AD8027` cup) as a fallback if remote imagery is blocked.
5. **Mobile-First Responsive Layout**: Sidebar converts to a smooth bottom-sheet drawer on mobile screens (`< 768px`) with zero horizontal overflow.
6. **Code-Split Bundling**: Custom Rollup chunking splits heavy mapping dependencies into isolated vendor bundles.

---

## 6. Directory Structure Overview

```
Cafe-Finder/
├── public/
├── src/
│   ├── app/
│   │   ├── App.tsx                     # Main React root layout
│   │   └── providers.tsx               # QueryClientProvider wrapper
│   ├── components/
│   │   ├── Header/Header.tsx           # Dark roast header bar
│   │   ├── MapView/MapView.tsx         # Map container wrapper
│   │   ├── RatingDisplay/RatingDisplay.tsx # Crema gold star rating component
│   │   └── Sidebar/Sidebar.tsx         # Sidebar container
│   ├── features/
│   │   └── cafe-discovery/
│   │       ├── components/
│   │       │   ├── CafeCard.tsx         # Card with photo, badges, fixed top-right cluster, share link
│   │       │   ├── CafeCardSkeleton.tsx # Shimmer loading placeholder
│   │       │   ├── CafeList.tsx         # Scrollable list container
│   │       │   ├── CafeMap.tsx          # CARTO map with custom Crema markers
│   │       │   ├── DirectionsButton.tsx # Crema gold button & ghost active toggle
│   │       │   ├── DirectionsPanel.tsx  # OSRM turn-by-turn routing panel
│   │       │   ├── FilterPanel.tsx      # Custom checkboxes & equal-width flex controls
│   │       │   └── SearchBar.tsx        # Search input with Sort dropdown
│   │       ├── hooks/
│   │       │   └── useNearbyCafes.ts   # React Query hook for fetching cafes
│   │       ├── services/
│   │       │   └── placesApi.ts         # Overpass API parser with failover & caching
│   │       ├── state/
│   │       │   └── cafeDiscoveryStore.ts # Zustand store with localStorage sync
│   │       ├── CafeDiscoveryPage.tsx    # Main discovery view controller
│   │       └── types.ts                 # TypeScript type interfaces
│   ├── hooks/
│   │   ├── useDebounce.ts              # Search query debouncing
│   │   └── useGeolocation.ts           # W3C Geolocation hook
│   ├── styles/
│   │   ├── global.css                  # Design tokens, typography, custom checkboxes, skeletons
│   │   └── layout.css                  # Grid layout & mobile bottom sheet media queries
│   └── utils/
│       ├── distance.ts                 # Haversine formula distance calculator
│       ├── geocoding.ts                # Nominatim reverse geocode helper
│       ├── navigation.ts               # Navigation helpers
│       └── openingHours.ts             # Opening hours parser
├── index.html                          # HTML5 template with Google Fonts
├── vite.config.ts                      # Rollup manual chunking setup
├── package.json
├── PROJECT_REPORT.md                   # Detailed technical report
└── README.md                           # GitHub README documentation
```
