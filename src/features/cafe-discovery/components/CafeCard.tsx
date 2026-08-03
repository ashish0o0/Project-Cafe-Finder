import { memo, useState } from 'react'
import type { Cafe } from '../types'
import { RatingDisplay } from '../../../components/RatingDisplay/RatingDisplay'
import { formatDistance, getDisplayAddress } from '../../../utils/distance'
import { DirectionsButton } from './DirectionsButton'
import { useCafeDiscoveryStore } from '../state/cafeDiscoveryStore'

type CafeCardProps = {
  cafe: Cafe
  onClick?: () => void
  isSelected?: boolean
  userLocation?: { lat: number; lng: number } | null
  viewMode?: 'list' | 'sidebar'
}

const CAFE_IMAGES = [
  'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80',
]

const DESIGNED_CUP_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23F7F3EB'/%3E%3Cpath d='M160 110h60v50c0 16.5-13.5 30-30 30s-30-13.5-30-30v-50zm60 10h15c8.3 0 15 6.7 15 15s-6.7 15-15 15h-15v-30z' fill='none' stroke='%23AD8027' stroke-width='8' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M170 85c0-5 5-10 5-15s-5-10-5-15M190 85c0-5 5-10 5-15s-5-10-5-15M210 85c0-5 5-10 5-15s-5-10-5-15' fill='none' stroke='%23756D63' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E"

export const CafeCard = memo(function CafeCard({ cafe, onClick, isSelected, userLocation, viewMode = 'sidebar' }: CafeCardProps) {
  const isListView = viewMode === 'list'
  const { favorites, toggleFavorite } = useCafeDiscoveryStore()
  const isFav = favorites.includes(cafe.id)
  const [copied, setCopied] = useState(false)
  const [imgSrc, setImgSrc] = useState<string>(() => {
    const charCodeSum = cafe.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return CAFE_IMAGES[charCodeSum % CAFE_IMAGES.length]
  })

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleFavorite(cafe.id)
  }

  const handleShareClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    const shareUrl = `${window.location.origin}?cafe=${cafe.id}`
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  // Top-right cluster (Heart + Status Badge in fixed-width right-aligned container)
  const renderTopRightCluster = () => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: '0.5rem',
        width: '130px',
        flexShrink: 0,
      }}
    >
      <button
        onClick={handleFavoriteClick}
        title={isFav ? 'Remove from favorites' : 'Add to favorites'}
        style={{
          background: 'none',
          border: 'none',
          fontSize: '1.15rem',
          cursor: 'pointer',
          padding: '0.25rem',
          color: isFav ? 'var(--color-red)' : 'var(--color-muted)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: '32px',
          minHeight: '32px',
          transition: 'transform 150ms ease, color 150ms ease',
        }}
      >
        {isFav ? '❤️' : '🤍'}
      </button>
      {cafe.isOpenNow !== undefined && (
        <span
          style={{
            fontSize: '0.75rem',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            padding: '0.25rem 0.625rem',
            borderRadius: 'var(--radius-pill)',
            backgroundColor: cafe.isOpenNow ? 'var(--color-green)' : 'var(--color-red)',
            color: '#FFFFFF',
            whiteSpace: 'nowrap',
            boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
          }}
        >
          {cafe.isOpenNow ? 'Open' : 'Closed'}
        </span>
      )}
    </div>
  )

  if (isListView) {
    return (
      <div
        onClick={onClick}
        style={{
          display: 'flex',
          gap: '1.5rem',
          padding: '1.25rem',
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-card)',
          border: `1.5px solid ${isSelected ? 'var(--color-crema)' : 'var(--color-border)'}`,
          cursor: 'pointer',
          transition: 'all 150ms ease',
          boxShadow: isSelected ? '0 4px 12px rgba(173, 128, 39, 0.15)' : '0 1px 3px rgba(34, 26, 21, 0.04)',
          marginBottom: '1.25rem',
          position: 'relative',
        }}
      >
        <img
          src={imgSrc}
          alt={cafe.name}
          onError={() => setImgSrc(DESIGNED_CUP_SVG)}
          style={{
            width: '220px',
            height: '160px',
            objectFit: 'cover',
            borderRadius: 'var(--radius-button)',
            flexShrink: 0,
            backgroundColor: '#F7F3EB',
          }}
        />

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
            <h3
              style={{
                margin: 0,
                fontSize: '1.2rem',
                fontWeight: 600,
                fontFamily: 'var(--font-heading)',
                color: 'var(--color-ink)',
                lineHeight: 1.3,
              }}
            >
              {cafe.name}
            </h3>
            {renderTopRightCluster()}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <RatingDisplay rating={cafe.rating} />
            <span className="font-mono" style={{ fontSize: '0.8125rem', color: 'var(--color-muted)', fontWeight: 500 }}>
              📏 {formatDistance(cafe.distance)}
            </span>
          </div>

          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-muted)', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
            <span>📍</span>
            <span>{getDisplayAddress(cafe)}</span>
          </p>

          {/* Clean Amenity Badges */}
          <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
            {cafe.hasWifi && (
              <span style={{ fontSize: '0.75rem', backgroundColor: 'var(--color-canvas)', color: 'var(--color-ink)', border: '1px solid var(--color-border)', padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-pill)', fontWeight: 500 }}>
                📶 WiFi
              </span>
            )}
            {cafe.hasOutdoorSeating && (
              <span style={{ fontSize: '0.75rem', backgroundColor: 'var(--color-canvas)', color: 'var(--color-ink)', border: '1px solid var(--color-border)', padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-pill)', fontWeight: 500 }}>
                🌿 Outdoor Seating
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '0.5rem' }}>
            <DirectionsButton lat={cafe.lat} lng={cafe.lng} userLocation={userLocation || null} cafe={cafe} />
            <button
              onClick={handleShareClick}
              style={{
                background: 'none',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-button)',
                padding: '0.375rem 0.75rem',
                fontSize: '0.75rem',
                color: 'var(--color-muted)',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                transition: 'all 150ms ease',
              }}
            >
              🔗 {copied ? 'Copied!' : 'Share'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Sidebar Compact View
  return (
    <div
      onClick={onClick}
      style={{
        padding: '1rem',
        marginBottom: '0.75rem',
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-card)',
        border: `1.5px solid ${isSelected ? 'var(--color-crema)' : 'var(--color-border)'}`,
        cursor: 'pointer',
        transition: 'all 150ms ease',
        boxShadow: isSelected ? '0 4px 12px rgba(173, 128, 39, 0.15)' : '0 1px 3px rgba(34, 26, 21, 0.04)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.5rem' }}>
        <h3
          style={{
            margin: 0,
            fontSize: '1rem',
            fontWeight: 600,
            fontFamily: 'var(--font-heading)',
            color: 'var(--color-ink)',
            lineHeight: 1.3,
          }}
        >
          {cafe.name}
        </h3>
        {renderTopRightCluster()}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <RatingDisplay rating={cafe.rating} />
        <span className="font-mono" style={{ fontSize: '0.8125rem', color: 'var(--color-muted)', fontWeight: 500 }}>
          📏 {formatDistance(cafe.distance)}
        </span>
      </div>

      <p style={{ margin: '0 0 0.625rem 0', fontSize: '0.8125rem', color: 'var(--color-muted)', lineHeight: 1.4 }}>
        📍 {getDisplayAddress(cafe)}
      </p>

      {/* Clean Amenity Pills */}
      <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        {cafe.hasWifi && (
          <span style={{ fontSize: '0.75rem', backgroundColor: 'var(--color-canvas)', color: 'var(--color-ink)', border: '1px solid var(--color-border)', padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-pill)', fontWeight: 500 }}>
            📶 WiFi
          </span>
        )}
        {cafe.hasOutdoorSeating && (
          <span style={{ fontSize: '0.75rem', backgroundColor: 'var(--color-canvas)', color: 'var(--color-ink)', border: '1px solid var(--color-border)', padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-pill)', fontWeight: 500 }}>
            🌿 Outdoor
          </span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <DirectionsButton lat={cafe.lat} lng={cafe.lng} userLocation={userLocation || null} cafe={cafe} />
        <button
          onClick={handleShareClick}
          style={{
            background: 'none',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-button)',
            padding: '0.375rem 0.625rem',
            fontSize: '0.75rem',
            color: 'var(--color-muted)',
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            transition: 'all 150ms ease',
          }}
        >
          🔗 {copied ? 'Copied!' : 'Share'}
        </button>
      </div>
    </div>
  )
})
