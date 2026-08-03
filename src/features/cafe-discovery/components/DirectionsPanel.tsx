import { useEffect, useRef } from 'react'
import { useMap } from 'react-leaflet'
import L from 'leaflet'
// @ts-ignore
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css'
// @ts-ignore
import 'leaflet-routing-machine'
import { useCafeDiscoveryStore, type TransportationMode } from '../state/cafeDiscoveryStore'

type DirectionsPanelProps = {
  from: { lat: number; lng: number } | null
  to: { lat: number; lng: number } | null
  destinationAddress?: string
  isOpenNow?: boolean
}

export function DirectionsPanel({ from, to, destinationAddress, isOpenNow }: DirectionsPanelProps) {
  const map = useMap()
  // @ts-ignore
  const routingControlRef = useRef<L.Routing.Control | null>(null)
  const { transportMode } = useCafeDiscoveryStore()

  useEffect(() => {
    if (!from || !to) {
      if (routingControlRef.current) {
        map.removeControl(routingControlRef.current)
        routingControlRef.current = null
      }
      return
    }

    if (routingControlRef.current) {
      map.removeControl(routingControlRef.current)
    }

    const calculateTimeForMode = (distanceMeters: number, mode: TransportationMode): number => {
      const distanceKm = distanceMeters / 1000
      let speedKmh: number
      
      switch (mode) {
        case 'walk':
          speedKmh = 5
          break
        case 'bike':
          speedKmh = 15
          break
        case 'car':
        default:
          speedKmh = 45
          break
      }
      
      return (distanceKm / speedKmh) * 3600
    }

    const formatTime = (seconds: number): string => {
      const hours = Math.floor(seconds / 3600)
      const minutes = Math.floor((seconds % 3600) / 60)
      const secs = Math.floor(seconds % 60)
      
      if (hours > 0) {
        return `${hours} h ${minutes} min`
      } else if (minutes > 0) {
        return `${minutes} min`
      } else {
        return `${secs} s`
      }
    }

    // @ts-ignore
    const routingControl = L.Routing.control({
      waypoints: [L.latLng(from.lat, from.lng), L.latLng(to.lat, to.lng)],
      // @ts-ignore
      router: L.Routing.osrmv1({
        serviceUrl: 'https://router.project-osrm.org/route/v1',
        profile: 'driving',
      }),
      routeWhileDragging: false,
      showAlternatives: true,
      lineOptions: {
        styles: [
          {
            color: '#221A15',
            opacity: 0.25,
            weight: 10,
          },
          {
            color: '#FFFFFF',
            opacity: 0.9,
            weight: 7,
          },
          {
            color: '#AD8027', // Primary Crema Gold Route Line
            opacity: 1,
            weight: 5,
          },
        ],
      },
      // @ts-ignore
      altLineOptions: {
        styles: [
          {
            color: '#756D63',
            opacity: 0.4,
            weight: 4,
          },
        ],
      },
      // @ts-ignore
      createMarker: (i: number, waypoint: any) => {
        if (i === 0) {
          // User origin location pin
          return L.marker(waypoint.latLng, {
            icon: L.divIcon({
              className: 'user-location-pin',
              html: `
                <div style="
                  width: 28px;
                  height: 28px;
                  border-radius: 50%;
                  background-color: #221A15;
                  border: 3px solid #FFFFFF;
                  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  color: #FFFFFF;
                  font-size: 12px;
                ">📍</div>
              `,
              iconSize: [28, 28],
              iconAnchor: [14, 14],
            }),
          })
        }
        // Destination Cafe Pin
        return L.marker(waypoint.latLng, {
          icon: L.divIcon({
            className: 'cafe-destination-pin',
            html: `
              <div style="
                width: 36px;
                height: 36px;
                border-radius: 50%;
                background-color: #AD8027;
                border: 3px solid #FFFFFF;
                box-shadow: 0 4px 10px rgba(173, 128, 39, 0.4);
                display: flex;
                align-items: center;
                justify-content: center;
                color: #FFFFFF;
                font-size: 16px;
              ">☕</div>
            `,
            iconSize: [36, 36],
            iconAnchor: [18, 18],
          }),
        })
      },
    })

    const addRoutingControl = () => {
      if (map && map.getContainer()) {
        try {
          routingControl.addTo(map)
          routingControlRef.current = routingControl
        } catch (error) {
          console.error('Error adding routing control:', error)
        }
      }
    }

    if (map && map.getContainer()) {
      addRoutingControl()
    }

    // Inject supply-chain themed routing container styles
    const style = document.createElement('style')
    style.setAttribute('data-routing-styles', 'true')
    style.textContent = `
      .leaflet-routing-container {
        background: #FFFFFF !important;
        border-radius: 10px !important;
        border: 1px solid #E1E4DC !important;
        box-shadow: 0 4px 12px rgba(34, 26, 21, 0.08) !important;
        font-family: 'Work Sans', sans-serif !important;
        min-width: 280px !important;
        color: #221A15 !important;
      }
      .leaflet-routing-container h3 {
        color: #221A15 !important;
        font-family: 'Bricolage Grotesque', sans-serif !important;
        font-weight: 700 !important;
        font-size: 1.1rem !important;
        margin: 0.5rem 0 !important;
      }
      .leaflet-routing-instruction {
        color: #221A15 !important;
        font-size: 0.875rem !important;
        padding: 0.5rem 0 !important;
        border-bottom: 1px solid #E1E4DC !important;
      }
      .leaflet-routing-instruction-distance {
        font-family: 'JetBrains Mono', monospace !important;
        font-variant-numeric: tabular-nums !important;
        color: #AD8027 !important;
        font-weight: 600 !important;
      }
      .leaflet-routing-instruction-icon {
        background-color: #AD8027 !important;
        color: #ffffff !important;
        border-radius: 4px !important;
      }
      .custom-collapse-header {
        display: flex !important;
        justify-content: space-between !important;
        align-items: center !important;
        padding: 0.75rem 1rem !important;
        border-bottom: 1px solid #E1E4DC !important;
        cursor: pointer !important;
        background: #FFFFFF !important;
        border-radius: 10px 10px 0 0 !important;
      }
      .custom-collapse-address {
        color: #221A15 !important;
        font-weight: 600 !important;
        font-size: 0.875rem !important;
      }
      .cafe-status-badge {
        display: inline-block !important;
        font-size: 0.75rem !important;
        padding: 0.2rem 0.5rem !important;
        border-radius: 9999px !important;
        font-weight: 600 !important;
      }
      .cafe-status-badge.open {
        background-color: #3B8B5C !important;
        color: #ffffff !important;
      }
      .cafe-status-badge.closed {
        background-color: #B33A3A !important;
        color: #ffffff !important;
      }
    `
    document.head.appendChild(style)

    const overrideRouteTime = (routes: any[]) => {
      routes.forEach((route) => {
        if (route.summary && route.summary.totalDistance) {
          const correctTimeSeconds = calculateTimeForMode(route.summary.totalDistance, transportMode)
          route.summary.totalTime = correctTimeSeconds
        }
      })
      
      setTimeout(() => {
        const container = document.querySelector('.leaflet-routing-container')
        if (!container) return
        
        const routeHeaders = container.querySelectorAll('h3')
        routeHeaders.forEach((header) => {
          const text = header.textContent || ''
          const match = text.match(/([\d.]+)\s*(km|m)\s*,\s*([\d\s]+(?:min|h|s)?)/i)
          if (match) {
            const distanceStr = match[1]
            const unit = match[2].toLowerCase()
            const distanceMeters = unit === 'km' ? parseFloat(distanceStr) * 1000 : parseFloat(distanceStr)
            
            const correctTimeSeconds = calculateTimeForMode(distanceMeters, transportMode)
            const formattedTime = formatTime(correctTimeSeconds)
            const formattedDistance = unit === 'km' ? `${distanceStr} km` : `${distanceStr}m`
            
            header.textContent = `${formattedDistance}, ${formattedTime}`
            header.classList.add('font-mono')
          }
        })
      }, 300)
    }

    let isCollapsed = false
    // Ensure destination display address ONLY shows venue name/address, NOT intermediate street names
    let displayAddress = destinationAddress || 'Destination Café'

    const setupCollapse = (address: string) => {
      const container = document.querySelector('.leaflet-routing-container')
      if (!container) return

      const existingHeader = container.querySelector('.custom-collapse-header')
      if (existingHeader) existingHeader.remove()

      const collapseHeader = document.createElement('div')
      collapseHeader.className = 'custom-collapse-header'
      
      const statusBadgeHtml = isOpenNow !== undefined 
        ? `<span class="cafe-status-badge ${isOpenNow ? 'open' : 'closed'}">${isOpenNow ? 'Open' : 'Closed'}</span>`
        : ''
      
      collapseHeader.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 0.25rem;">
          <div class="custom-collapse-address">📍 ${address}</div>
          ${statusBadgeHtml}
        </div>
        <button style="background: none; border: none; font-size: 1rem; color: #756D63; cursor: pointer;">▼</button>
      `
      
      container.insertBefore(collapseHeader, container.firstChild)
    }

    routingControl.on('routesfound', (e: any) => {
      const routes = e.routes
      if (routes && routes.length > 0) {
        overrideRouteTime(routes)
        setTimeout(() => {
          setupCollapse(displayAddress)
        }, 200)
      }
    })

    return () => {
      style.remove()
      if (routingControlRef.current) {
        try {
          map.removeControl(routingControlRef.current)
        } catch {
          // ignore cleanup errors
        }
        routingControlRef.current = null
      }
    }
  }, [from, to, transportMode, map, destinationAddress, isOpenNow])

  return null
}
