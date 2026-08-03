import { memo } from 'react'
import { useCafeDiscoveryStore, type TransportationMode } from '../state/cafeDiscoveryStore'

type FilterPanelProps = {
  radius?: number
  onRadiusChange?: (radius: number) => void
  showSlider?: boolean
}

export const FilterPanel = memo(function FilterPanel({
  radius = 1000,
  onRadiusChange,
  showSlider = true,
}: FilterPanelProps) {
  const { 
    transportMode, 
    setTransportMode,
    showFavoritesOnly,
    setShowFavoritesOnly,
    openNowOnly,
    setOpenNowOnly,
    wifiOnly,
    setWifiOnly,
    outdoorSeatingOnly,
    setOutdoorSeatingOnly,
    favorites,
    resetFilters,
  } = useCafeDiscoveryStore()
  
  const radiusOptions = [
    { label: '500m', value: 500 },
    { label: '1km', value: 1000 },
    { label: '2km', value: 2000 },
    { label: '5km', value: 5000 },
  ]

  const transportModes: Array<{ mode: TransportationMode; label: string; icon: string }> = [
    { mode: 'walk', label: 'Walk', icon: '🚶' },
    { mode: 'bike', label: 'Bike', icon: '🚴' },
    { mode: 'car', label: 'Car', icon: '🚗' },
  ]

  const activeFiltersCount = [showFavoritesOnly, openNowOnly, wifiOnly, outdoorSeatingOnly].filter(Boolean).length
  const radiusKm = radius / 1000

  return (
    <div
      style={{
        padding: '1.25rem',
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-card)',
        border: '1px solid var(--color-border)',
        boxShadow: '0 1px 3px rgba(34, 26, 21, 0.04)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600, fontFamily: 'var(--font-heading)', color: 'var(--color-ink)' }}>
          Filter Options
          {activeFiltersCount > 0 && (
            <span
              style={{
                marginLeft: '0.5rem',
                fontSize: '0.75rem',
                backgroundColor: 'var(--color-crema)',
                color: '#FFFFFF',
                padding: '0.1rem 0.5rem',
                borderRadius: '9999px',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {activeFiltersCount}
            </span>
          )}
        </h4>

        {activeFiltersCount > 0 && (
          <button
            onClick={resetFilters}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-crema)',
              fontSize: '0.75rem',
              fontWeight: 500,
              cursor: 'pointer',
              padding: '0.2rem 0.4rem',
              borderRadius: '4px',
              fontFamily: 'var(--font-body)',
            }}
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Favorites & Amenities Quick Toggles */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.625rem',
            fontSize: '0.875rem',
            color: 'var(--color-ink)',
            cursor: 'pointer',
            fontWeight: 500,
            userSelect: 'none',
          }}
        >
          <input
            type="checkbox"
            className="custom-checkbox"
            checked={showFavoritesOnly}
            onChange={(e) => setShowFavoritesOnly(e.target.checked)}
          />
          <span>❤️ Favorites Only ({favorites.length})</span>
        </label>

        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.625rem',
            fontSize: '0.875rem',
            color: 'var(--color-ink)',
            cursor: 'pointer',
            fontWeight: 500,
            userSelect: 'none',
          }}
        >
          <input
            type="checkbox"
            className="custom-checkbox"
            checked={openNowOnly}
            onChange={(e) => setOpenNowOnly(e.target.checked)}
          />
          <span>🟢 Open Now</span>
        </label>

        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.625rem',
            fontSize: '0.875rem',
            color: 'var(--color-ink)',
            cursor: 'pointer',
            fontWeight: 500,
            userSelect: 'none',
          }}
        >
          <input
            type="checkbox"
            className="custom-checkbox"
            checked={wifiOnly}
            onChange={(e) => setWifiOnly(e.target.checked)}
          />
          <span>📶 Free WiFi</span>
        </label>

        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.625rem',
            fontSize: '0.875rem',
            color: 'var(--color-ink)',
            cursor: 'pointer',
            fontWeight: 500,
            userSelect: 'none',
          }}
        >
          <input
            type="checkbox"
            className="custom-checkbox"
            checked={outdoorSeatingOnly}
            onChange={(e) => setOutdoorSeatingOnly(e.target.checked)}
          />
          <span>🌿 Outdoor Seating</span>
        </label>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '1rem 0' }} />

      {/* Equal-width Transportation Segmented Control */}
      <div style={{ marginBottom: '1.25rem' }}>
        <label
          style={{
            display: 'block',
            fontSize: '0.8125rem',
            color: 'var(--color-muted)',
            marginBottom: '0.5rem',
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}
        >
          Transportation Mode
        </label>
        <div
          style={{
            display: 'flex',
            backgroundColor: 'var(--color-canvas)',
            padding: '3px',
            borderRadius: '9999px',
            border: '1px solid var(--color-border)',
            gap: '2px',
          }}
        >
          {transportModes.map(({ mode, label, icon }) => {
            const isActive = transportMode === mode
            return (
              <button
                key={mode}
                onClick={() => setTransportMode(mode)}
                style={{
                  flex: 1,
                  minHeight: '38px',
                  borderRadius: '9999px',
                  border: 'none',
                  backgroundColor: isActive ? 'var(--color-crema)' : 'transparent',
                  color: isActive ? '#FFFFFF' : 'var(--color-muted)',
                  fontSize: '0.8125rem',
                  fontWeight: isActive ? 600 : 500,
                  fontFamily: 'var(--font-body)',
                  cursor: 'pointer',
                  transition: 'all 150ms ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.375rem',
                }}
              >
                <span>{icon}</span>
                <span>{label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {showSlider && (
        <div style={{ marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <label style={{ fontSize: '0.8125rem', color: 'var(--color-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Search Distance
            </label>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, fontFamily: 'var(--font-mono)', color: 'var(--color-crema)' }}>
              {radiusKm.toFixed(1)} km
            </span>
          </div>

          <input
            type="range"
            min="0.5"
            max="10"
            step="0.1"
            value={radiusKm}
            onChange={(e) => onRadiusChange?.(Number(e.target.value) * 1000)}
            style={{
              width: '100%',
              height: '6px',
              borderRadius: '3px',
              background: `linear-gradient(to right, #AD8027 0%, #AD8027 ${((radiusKm - 0.5) / 9.5) * 100}%, #E1E4DC ${((radiusKm - 0.5) / 9.5) * 100}%, #E1E4DC 100%)`,
              outline: 'none',
              cursor: 'pointer',
              WebkitAppearance: 'none',
              appearance: 'none',
            }}
          />
          <style>
            {`
              input[type="range"]::-webkit-slider-thumb {
                -webkit-appearance: none;
                appearance: none;
                width: 18px;
                height: 18px;
                border-radius: 50%;
                background: #AD8027;
                cursor: pointer;
                border: 2px solid #FFFFFF;
                box-shadow: 0 2px 4px rgba(34, 26, 21, 0.2);
              }
              input[type="range"]::-moz-range-thumb {
                width: 18px;
                height: 18px;
                border-radius: 50%;
                background: #AD8027;
                cursor: pointer;
                border: 2px solid #FFFFFF;
                box-shadow: 0 2px 4px rgba(34, 26, 21, 0.2);
              }
            `}
          </style>
        </div>
      )}

      {/* Radius Preset Chips */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {radiusOptions.map((option) => {
          const isActive = radius === option.value
          return (
            <button
              key={option.value}
              onClick={() => onRadiusChange?.(option.value)}
              style={{
                flex: 1,
                minHeight: '34px',
                borderRadius: '9999px',
                border: `1px solid ${isActive ? 'var(--color-crema)' : 'var(--color-border)'}`,
                backgroundColor: isActive ? 'rgba(173, 128, 39, 0.12)' : 'var(--color-surface)',
                color: isActive ? 'var(--color-crema)' : 'var(--color-muted)',
                fontSize: '0.8125rem',
                fontFamily: 'var(--font-mono)',
                fontWeight: isActive ? 600 : 500,
                cursor: 'pointer',
                transition: 'all 150ms ease',
              }}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
})
