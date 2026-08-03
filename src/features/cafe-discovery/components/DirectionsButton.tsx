import { memo } from 'react'
import { useCafeDiscoveryStore } from '../state/cafeDiscoveryStore'
import type { Cafe } from '../types'

type DirectionsButtonProps = {
  lat: number
  lng: number
  userLocation: { lat: number; lng: number } | null
  cafe?: Cafe
}

export const DirectionsButton = memo(function DirectionsButton({
  lat,
  lng,
  userLocation,
  cafe,
}: DirectionsButtonProps) {
  const { showDirectionsTo, hideDirections, showDirections, directionsTo } = useCafeDiscoveryStore()

  if (!lat || !lng) return null

  const isActive = showDirections && directionsTo?.lat === lat && directionsTo?.lng === lng

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (isActive) {
      hideDirections()
    } else if (userLocation) {
      const address = cafe?.address || (cafe?.addressDetails 
        ? `${cafe.addressDetails?.street || ''}${cafe.addressDetails?.street && cafe.addressDetails?.city ? ', ' : ''}${cafe.addressDetails?.city || ''}`.trim() || cafe.address || null
        : null)
      showDirectionsTo(lat, lng, address, cafe?.isOpenNow)
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={!userLocation}
      style={{
        minHeight: '40px',
        padding: '0.5rem 1rem',
        backgroundColor: isActive ? 'transparent' : 'var(--color-crema)',
        color: isActive ? 'var(--color-ink)' : '#FFFFFF',
        borderRadius: 'var(--radius-button)',
        border: isActive ? '1.5px solid var(--color-border)' : 'none',
        fontSize: '0.875rem',
        fontWeight: 600,
        fontFamily: 'var(--font-body)',
        cursor: userLocation ? 'pointer' : 'not-allowed',
        opacity: userLocation ? 1 : 0.6,
        transition: 'all 150ms ease',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.375rem',
        boxShadow: isActive ? 'none' : '0 2px 4px rgba(173, 128, 39, 0.2)',
      }}
    >
      {isActive ? (
        <>
          <span style={{ color: 'var(--color-red)', fontWeight: 700 }}>✕</span>
          <span>Hide Directions</span>
        </>
      ) : (
        <>
          <span style={{ fontSize: '1rem' }}>🧭</span>
          <span>Get Directions</span>
        </>
      )}
    </button>
  )
})
