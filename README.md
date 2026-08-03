# ☕ Café Finder

> A lightweight, mobile-first, no-login web application for discovering nearby cafés, filtering by amenities and distance, and getting turn-by-turn walking, cycling, or driving directions.

![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?logo=vite&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900?logo=leaflet&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🎨 Design Concept & Aesthetic

Ground in the coffee supply chain (*cherry → roast → crema*):
- **Canvas (`#F2F4EF`)**: Cool pale sage background.
- **Dark Roast Ink (`#221A15`)**: Header background and high-contrast typography.
- **Crema Gold (`#AD8027`)**: Primary accent for active controls, buttons, sliders, markers, and focus rings.
- **Typography**: `Bricolage Grotesque` (Personality Headings), `Work Sans` (Body & UI), and `JetBrains Mono` (Receipt-like tabular wayfinding data).

---

## ✨ Features

- 📍 **Instant Geolocation & Search**: Automatically centers on your coordinates and queries real-time OpenStreetMap data via Overpass API.
- 🗺️ **CARTO Positron Muted Map**: Custom Leaflet integration with non-distracting map tiles, Crema Gold marker pins, and route polyline overlay.
- 🧭 **Turn-by-Turn Wayfinding**: OSRM routing machine for **Walking 🚶**, **Cycling 🚴**, and **Driving 🚗** transport modes with ETAs and turn instructions.
- ❤️ **Favorites & Local Persistence**: Save favorite spots locally to `localStorage` without needing accounts or login forms.
- 🎛️ **Amenity & Status Filters**: Filter instantly by **Open Now**, **Free WiFi**, **Outdoor Seating**, or **Favorites Only**.
- 🔤 **Sort Controls**: Sort cafés dynamically by **Nearest First**, **Highest Rated**, or **Name (A-Z)**.
- 🔗 **Share Café**: One-click link copying to share café locations with friends.
- 📱 **Mobile-First Responsiveness**: Equal-width flex controls and a mobile bottom sheet drawer for thumb-friendly outdoor use on viewports `< 768px`.
- ⚡ **Resilient Failover**: Automatic multi-server mirror failover (`overpass-api.de`, `kumi.systems`, `private.coffee`), short 6s request timeouts, and in-memory caching for instant page loads.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 + TypeScript |
| **Build Tool** | Vite 7.3 |
| **State Management** | Zustand (with `localStorage` sync) |
| **Data Fetching** | TanStack Query (React Query) |
| **Map & Routing** | Leaflet + Leaflet Routing Machine + CARTO Positron Tiles |
| **Styling** | Vanilla CSS Design System with CSS Custom Properties |
| **Typography** | Google Fonts (`Bricolage Grotesque`, `Work Sans`, `JetBrains Mono`) |

---

## 🏃 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- npm or yarn

### Installation & Execution

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ashish0o0/Cafe-Finder.git
   cd Cafe-Finder
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local dev server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:5173/`

---

## 📁 Repository Structure

```
Cafe-Finder/
├── public/
├── src/
│   ├── app/                    # App entrypoint & Providers
│   ├── components/             # Reusable Header, MapView, RatingDisplay
│   ├── features/
│   │   └── cafe-discovery/
│   │       ├── components/     # CafeCard, CafeList, CafeMap, FilterPanel, SearchBar, DirectionsPanel
│   │       ├── hooks/          # useNearbyCafes query hook
│   │       ├── services/       # Overpass API fetcher with multi-mirror failover
│   │       ├── state/          # Zustand discovery store (favorites, filters, sort)
│   │       ├── CafeDiscoveryPage.tsx
│   │       └── types.ts        # Cafe TypeScript interface definitions
│   ├── hooks/                  # Geolocation & Debounce custom hooks
│   ├── styles/                 # global.css design tokens & layout.css
│   └── utils/                  # Haversine distance, Geocoding, & Opening hours parsers
├── index.html
├── vite.config.ts              # Vite config with Rollup manual chunking
└── package.json
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
