import { useState, useMemo, useCallback, Suspense, lazy } from 'react'
import { Header } from '../../components/Header/Header'
import { Sidebar } from '../../components/Sidebar/Sidebar'
import { MapView } from '../../components/MapView/MapView'
import { LoadingSpinner } from '../../components/LoadingSpinner/LoadingSpinner'
import { useGeolocation } from '../../hooks/useGeolocation'
import { useDebounce } from '../../hooks/useDebounce'
import { useNearbyCafes } from './hooks/useNearbyCafes'
import { useCafeDiscoveryStore } from './state/cafeDiscoveryStore'
import { calculateDistance } from '../../utils/distance'
import { SearchBar } from './components/SearchBar'
import { CafeList } from './components/CafeList'
import { FilterPanel } from './components/FilterPanel'
import { CafeCardSkeleton } from './components/CafeCardSkeleton'
import type { Cafe } from './types'
import '../../styles/layout.css'
import '../../styles/global.css'

const CafeMap = lazy(() =>
  import('./components/CafeMap').then((module) => ({
    default: module.CafeMap,
  }))
)

export function CafeDiscoveryPage() {
  const { location, error: locationError, loading: locationLoading, refetch: refetchLocation } = useGeolocation()
  const [searchQuery, setSearchQuery] = useState('')
  const debouncedSearchQuery = useDebounce(searchQuery, 300)
  const [radiusMeters, setRadiusMeters] = useState(1000)
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list')
  const { 
    selectedCafeId, 
    selectCafe, 
    favorites, 
    showFavoritesOnly, 
    openNowOnly, 
    wifiOnly, 
    outdoorSeatingOnly,
    sortBy,
    resetFilters,
  } = useCafeDiscoveryStore()

  const { cafes, isLoading: cafesLoading, error: cafesError } = useNearbyCafes({
    lat: location?.lat ?? null,
    lng: location?.lng ?? null,
    radiusMeters,
    enabled: !locationLoading && location !== null,
  })

  const cafesWithDistance = useMemo(() => {
    if (!location) return cafes

    return cafes.map((cafe) => ({
      ...cafe,
      distance: calculateDistance(location.lat, location.lng, cafe.lat, cafe.lng),
    }))
  }, [cafes, location])

  const filteredCafes = useMemo(() => {
    if (!location) return []

    // Filter by distance
    let result = cafesWithDistance.filter((cafe) => {
      return cafe.distance !== undefined && cafe.distance <= radiusMeters
    })

    // Filter by search query
    if (debouncedSearchQuery.trim()) {
      const query = debouncedSearchQuery.toLowerCase()
      result = result.filter(
        (cafe) =>
          cafe.name.toLowerCase().includes(query) ||
          cafe.address?.toLowerCase().includes(query)
      )
    }

    // Filter by Favorites Only
    if (showFavoritesOnly) {
      result = result.filter((cafe) => favorites.includes(cafe.id))
    }

    // Filter by Open Now
    if (openNowOnly) {
      result = result.filter((cafe) => cafe.isOpenNow === true)
    }

    // Filter by WiFi
    if (wifiOnly) {
      result = result.filter((cafe) => cafe.hasWifi === true)
    }

    // Filter by Outdoor Seating
    if (outdoorSeatingOnly) {
      result = result.filter((cafe) => cafe.hasOutdoorSeating === true)
    }

    // Apply Sorting (distance, rating, name)
    return result.sort((a, b) => {
      if (sortBy === 'rating') {
        return (b.rating || 0) - (a.rating || 0)
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name)
      }
      // Default: distance nearest first
      if (a.distance !== undefined && b.distance !== undefined) {
        return a.distance - b.distance
      }
      return 0
    })
  }, [
    cafesWithDistance, 
    radiusMeters, 
    debouncedSearchQuery, 
    showFavoritesOnly, 
    favorites, 
    openNowOnly, 
    wifiOnly, 
    outdoorSeatingOnly, 
    sortBy
  ])

  const selectedCafe = useMemo(() => {
    return filteredCafes.find((cafe) => cafe.id === selectedCafeId) || null
  }, [filteredCafes, selectedCafeId])

  const handleCafeClick = useCallback(
    (cafe: Cafe) => {
      selectCafe(cafe.id)
    },
    [selectCafe]
  )

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value)
  }, [])

  const handleSearch = useCallback(() => {}, [])

  const handleRadiusChange = useCallback((radius: number) => {
    setRadiusMeters(radius)
  }, [])

  if (locationLoading) {
    return (
      <div className="app-container">
        <Header />
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', backgroundColor: 'var(--color-canvas)' }}>
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <LoadingSpinner size="large" />
            <p style={{ marginTop: '1rem', color: 'var(--color-muted)', fontFamily: 'var(--font-body)', fontWeight: 500 }}>
              📍 Locating nearby cafés...
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (locationError) {
    return (
      <div className="app-container">
        <Header />
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', backgroundColor: 'var(--color-canvas)' }}>
          <div style={{ textAlign: 'center', padding: '2rem', maxWidth: '400px' }}>
            <p style={{ color: 'var(--color-red)', marginBottom: '1rem', fontWeight: 600, fontSize: '1.1rem' }}>❌ {locationError}</p>
            <p style={{ color: 'var(--color-muted)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
              Please enable location access to find nearby cafés on the map.
            </p>
            <button
              onClick={refetchLocation}
              style={{
                padding: '0.75rem 1.5rem',
                borderRadius: 'var(--radius-button)',
                border: 'none',
                backgroundColor: 'var(--color-crema)',
                color: '#ffffff',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: 600,
                boxShadow: '0 2px 6px rgba(173, 128, 39, 0.3)',
              }}
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <Header>
        <SearchBar value={searchQuery} onChange={handleSearchChange} onSearch={handleSearch} />
        
        {/* Segmented List/Map Toggle */}
        <div
          style={{
            display: 'flex',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            padding: '3px',
            borderRadius: '9999px',
            border: '1px solid rgba(225, 228, 220, 0.25)',
            gap: '2px',
          }}
        >
          <button
            onClick={() => setViewMode('list')}
            style={{
              padding: '0.4rem 1rem',
              backgroundColor: viewMode === 'list' ? 'var(--color-crema)' : 'transparent',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '9999px',
              cursor: 'pointer',
              fontSize: '0.8125rem',
              fontWeight: viewMode === 'list' ? 600 : 500,
              fontFamily: 'var(--font-body)',
              transition: 'all 150ms ease',
            }}
          >
            📋 List
          </button>
          <button
            onClick={() => setViewMode('map')}
            style={{
              padding: '0.4rem 1rem',
              backgroundColor: viewMode === 'map' ? 'var(--color-crema)' : 'transparent',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '9999px',
              cursor: 'pointer',
              fontSize: '0.8125rem',
              fontWeight: viewMode === 'map' ? 600 : 500,
              fontFamily: 'var(--font-body)',
              transition: 'all 150ms ease',
            }}
          >
            🗺️ Map
          </button>
        </div>
      </Header>

      {viewMode === 'list' ? (
        <div className="list-view-container">
          <div className="list-view-sidebar">
            <div className="filter-panel-wrapper">
              <FilterPanel radius={radiusMeters} onRadiusChange={handleRadiusChange} />
            </div>
          </div>
          <div className="list-view-main">
            <div className="list-view-content">
              {cafesLoading ? (
                <div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div className="skeleton" style={{ width: '200px', height: '28px', marginBottom: '0.5rem' }} />
                    <div className="skeleton" style={{ width: '140px', height: '18px' }} />
                  </div>
                  <CafeCardSkeleton viewMode="list" />
                  <CafeCardSkeleton viewMode="list" />
                  <CafeCardSkeleton viewMode="list" />
                </div>
              ) : cafesError ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <p style={{ color: 'var(--color-red)', fontWeight: 600 }}>Error loading cafés: {cafesError}</p>
                </div>
              ) : filteredCafes.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem 1rem', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-card)', border: '1px solid var(--color-border)' }}>
                  <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}>☕</span>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontFamily: 'var(--font-heading)', color: 'var(--color-ink)' }}>No Cafés Found</h3>
                  <p style={{ margin: '0 0 1.5rem 0', color: 'var(--color-muted)', fontSize: '0.875rem' }}>
                    Try expanding your search radius or clearing filter options.
                  </p>
                  <button
                    onClick={resetFilters}
                    style={{
                      padding: '0.625rem 1.25rem',
                      borderRadius: 'var(--radius-button)',
                      border: 'none',
                      backgroundColor: 'var(--color-crema)',
                      color: '#ffffff',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div>
                  <div style={{ marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <div>
                      <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--color-ink)' }}>
                        Nearby Cafés
                      </h2>
                      <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: 'var(--color-muted)' }}>
                        Found <span className="font-mono" style={{ fontWeight: 600, color: 'var(--color-crema)' }}>{filteredCafes.length}</span> spots within {(radiusMeters / 1000).toFixed(1)} km
                      </p>
                    </div>
                  </div>
                  <CafeList
                    cafes={filteredCafes}
                    onCafeClick={handleCafeClick}
                    selectedCafeId={selectedCafeId}
                    userLocation={location}
                    viewMode="list"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="content">
          <div className="sidebar">
            <FilterPanel radius={radiusMeters} onRadiusChange={handleRadiusChange} showSlider={true} />
            {cafesLoading ? (
              <>
                <CafeCardSkeleton viewMode="sidebar" />
                <CafeCardSkeleton viewMode="sidebar" />
              </>
            ) : (
              <CafeList
                cafes={filteredCafes}
                onCafeClick={handleCafeClick}
                selectedCafeId={selectedCafeId}
                userLocation={location}
                viewMode="sidebar"
              />
            )}
          </div>
          <MapView>
            <Suspense fallback={<LoadingSpinner />}>
              <CafeMap
                userLocation={location}
                cafes={filteredCafes}
                selectedCafeId={selectedCafeId}
                selectedCafe={selectedCafe}
                onCafeClick={handleCafeClick}
              />
            </Suspense>
          </MapView>
        </div>
      )}
    </div>
  )
}
