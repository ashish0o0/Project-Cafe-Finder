import { create } from 'zustand'

export type TransportationMode = 'walk' | 'bike' | 'car'
export type SortOption = 'distance' | 'rating' | 'name'

const FAVORITES_STORAGE_KEY = 'cafe_finder_favorites'

const loadInitialFavorites = (): string[] => {
  try {
    const saved = localStorage.getItem(FAVORITES_STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

type CafeDiscoveryState = {
  selectedCafeId: string | null
  showDirections: boolean
  directionsTo: { lat: number; lng: number } | null
  directionsAddress: string | null
  directionsCafeStatus: boolean | undefined
  transportMode: TransportationMode
  favorites: string[]
  showFavoritesOnly: boolean
  openNowOnly: boolean
  wifiOnly: boolean
  outdoorSeatingOnly: boolean
  sortBy: SortOption
}

type CafeDiscoveryActions = {
  selectCafe: (id: string | null) => void
  showDirectionsTo: (lat: number, lng: number, address?: string, isOpenNow?: boolean) => void
  hideDirections: () => void
  setTransportMode: (mode: TransportationMode) => void
  toggleFavorite: (id: string) => void
  setShowFavoritesOnly: (show: boolean) => void
  setOpenNowOnly: (openNow: boolean) => void
  setWifiOnly: (wifi: boolean) => void
  setOutdoorSeatingOnly: (outdoor: boolean) => void
  setSortBy: (sort: SortOption) => void
  resetFilters: () => void
}

type CafeDiscoveryStore = CafeDiscoveryState & CafeDiscoveryActions

export const useCafeDiscoveryStore = create<CafeDiscoveryStore>((set) => ({
  selectedCafeId: null,
  showDirections: false,
  directionsTo: null,
  directionsAddress: null,
  directionsCafeStatus: undefined,
  transportMode: 'car',
  favorites: loadInitialFavorites(),
  showFavoritesOnly: false,
  openNowOnly: false,
  wifiOnly: false,
  outdoorSeatingOnly: false,
  sortBy: 'distance',

  selectCafe: (id) => set({ selectedCafeId: id }),
  showDirectionsTo: (lat, lng, address, isOpenNow) =>
    set({ 
      showDirections: true, 
      directionsTo: { lat, lng }, 
      directionsAddress: address || null,
      directionsCafeStatus: isOpenNow,
    }),
  hideDirections: () => set({ 
    showDirections: false, 
    directionsTo: null, 
    directionsAddress: null,
    directionsCafeStatus: undefined,
  }),
  setTransportMode: (mode) => set({ transportMode: mode }),
  toggleFavorite: (id) =>
    set((state) => {
      const isFav = state.favorites.includes(id)
      const newFavs = isFav
        ? state.favorites.filter((favId) => favId !== id)
        : [...state.favorites, id]
      try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(newFavs))
      } catch (e) {
        console.error('Failed to save favorites to localStorage', e)
      }
      return { favorites: newFavs }
    }),
  setShowFavoritesOnly: (show) => set({ showFavoritesOnly: show }),
  setOpenNowOnly: (openNow) => set({ openNowOnly: openNow }),
  setWifiOnly: (wifi) => set({ wifiOnly: wifi }),
  setOutdoorSeatingOnly: (outdoor) => set({ outdoorSeatingOnly: outdoor }),
  setSortBy: (sort) => set({ sortBy: sort }),
  resetFilters: () =>
    set({
      showFavoritesOnly: false,
      openNowOnly: false,
      wifiOnly: false,
      outdoorSeatingOnly: false,
      sortBy: 'distance',
    }),
}))
