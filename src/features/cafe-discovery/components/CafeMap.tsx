import { useEffect, useMemo, memo, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import type { Cafe } from '../types'
import { DirectionsPanel } from './DirectionsPanel'
import { useCafeDiscoveryStore } from '../state/cafeDiscoveryStore'
import 'leaflet/dist/leaflet.css'

type MapInitializerProps = {
  userLocation: { lat: number; lng: number } | null
}

function MapInitializer({ userLocation }: MapInitializerProps) {
  const map = useMap()
  const initializedRef = useRef(false)

  useEffect(() => {
    if (userLocation && !initializedRef.current) {
      map.setView([userLocation.lat, userLocation.lng], 15)
      initializedRef.current = true
    }
  }, [map, userLocation])

  return null
}

type FlyToCafeProps = {
  cafe: Cafe | null
}

function FlyToCafe({ cafe }: FlyToCafeProps) {
  const map = useMap()

  useEffect(() => {
    if (cafe) {
      map.flyTo([cafe.lat, cafe.lng], 17, {
        duration: 0.6,
      })
    }
  }, [cafe, map])

  return null
}

type CafeMapProps = {
  userLocation: { lat: number; lng: number } | null
  cafes: Cafe[]
  selectedCafeId?: string | null
  selectedCafe?: Cafe | null
  onCafeClick?: (cafe: Cafe) => void
}

// Custom Crema Gold coffee cup marker pins
const createCafeMarkerIcon = (isSelected: boolean) =>
  L.divIcon({
    className: 'cafe-marker-icon',
    html: `
      <div style="
        width: ${isSelected ? '38px' : '32px'};
        height: ${isSelected ? '38px' : '32px'};
        border-radius: 50%;
        background-color: ${isSelected ? '#221A15' : '#AD8027'};
        border: 2px solid #FFFFFF;
        box-shadow: 0 3px 8px rgba(34, 26, 21, 0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: ${isSelected ? '18px' : '15px'};
        transition: all 150ms ease;
      ">☕</div>
    `,
    iconSize: [isSelected ? 38 : 32, isSelected ? 38 : 32],
    iconAnchor: [isSelected ? 19 : 16, isSelected ? 19 : 16],
    popupAnchor: [0, isSelected ? -20 : -16],
  })

// Custom user location pin
const userIcon = L.divIcon({
  className: 'user-location-icon',
  html: `
    <div style="
      position: relative;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
    ">
      <div style="
        position: absolute;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background-color: rgba(173, 128, 39, 0.2);
        border: 2px solid rgba(173, 128, 39, 0.4);
      "></div>
      <div style="
        position: absolute;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background-color: #221A15;
        border: 2px solid #FFFFFF;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        z-index: 1;
      "></div>
    </div>
  `,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -18],
})

type CafeMarkerProps = {
  cafe: Cafe
  isSelected: boolean
  onCafeClick?: (cafe: Cafe) => void
}

const CafeMarker = memo(function CafeMarker({ cafe, isSelected, onCafeClick }: CafeMarkerProps) {
  return (
    <Marker
      position={[cafe.lat, cafe.lng]}
      icon={createCafeMarkerIcon(isSelected)}
      eventHandlers={{
        click: () => {
          onCafeClick?.(cafe)
        },
      }}
    >
      <Popup>
        <div style={{ fontFamily: 'var(--font-body)', padding: '0.25rem' }}>
          <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', color: '#221A15' }}>{cafe.name}</strong>
          {cafe.address && <p style={{ margin: '0.25rem 0', fontSize: '0.8125rem', color: '#756D63' }}>📍 {cafe.address}</p>}
          {cafe.rating && <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.8125rem', fontWeight: 600, color: '#AD8027' }}>⭐ {cafe.rating.toFixed(1)}</p>}
        </div>
      </Popup>
    </Marker>
  )
})

export const CafeMap = memo(function CafeMap({
  userLocation,
  cafes,
  selectedCafeId,
  selectedCafe,
  onCafeClick,
}: CafeMapProps) {
  const defaultCenter: [number, number] = [28.6139, 77.209]
  const center: [number, number] = userLocation ? [userLocation.lat, userLocation.lng] : defaultCenter
  const { showDirections, directionsTo, directionsAddress, directionsCafeStatus } = useCafeDiscoveryStore()

  const markers = useMemo(
    () =>
      cafes.map((cafe) => (
        <CafeMarker
          key={cafe.id}
          cafe={cafe}
          isSelected={selectedCafeId === cafe.id}
          onCafeClick={onCafeClick}
        />
      )),
    [cafes, selectedCafeId, onCafeClick]
  )

  return (
    <MapContainer
      center={center}
      zoom={15}
      style={{ height: '100%', width: '100%' }}
      scrollWheelZoom={true}
    >
      {/* CARTO Positron Muted Map Tiles */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />
      <MapInitializer userLocation={userLocation} />
      <FlyToCafe cafe={selectedCafe || null} />

      {userLocation && (
        <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
          <Popup>Your Location</Popup>
        </Marker>
      )}

      {markers}

      {showDirections && directionsTo && userLocation && (
        <DirectionsPanel 
          from={userLocation} 
          to={directionsTo} 
          destinationAddress={directionsAddress || undefined}
          isOpenNow={directionsCafeStatus}
        />
      )}
    </MapContainer>
  )
})
