import type { Cafe } from '../types'
import { reverseGeocode } from '../../../utils/geocoding'
import { parseOpeningHours } from '../../../utils/openingHours'

type OverpassElement = {
  id: number
  lat: number
  lon: number
  tags?: {
    name?: string
    amenity?: string
    'addr:full'?: string
    'addr:street'?: string
    'addr:housenumber'?: string
    'addr:city'?: string
    'addr:postcode'?: string
    'opening_hours'?: string
    wifi?: string
    takeaway?: string
    'outdoor_seating'?: string
    internet_access?: string
    wheelchair?: string
    smoking?: string
  }
}

type OverpassResponse = {
  elements: OverpassElement[]
}

export async function fetchNearbyCafes(lat: number, lng: number, radiusMeters = 1000): Promise<Cafe[]> {
  const query = `
    [out:json];
    (
      node["amenity"="cafe"](around:${radiusMeters},${lat},${lng});
      way["amenity"="cafe"](around:${radiusMeters},${lat},${lng});
      relation["amenity"="cafe"](around:${radiusMeters},${lat},${lng});
    );
    out center meta;
  `

  try {
    const response = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `data=${encodeURIComponent(query)}`,
    })

    if (!response.ok) {
      throw new Error(`Overpass API error: ${response.statusText}`)
    }

    const data: OverpassResponse = await response.json()

    // First, extract basic cafe data
    const cafes = data.elements
      .map((element) => {
        const elementLat = element.lat || (element as any).center?.lat
        const elementLng = element.lon || (element as any).center?.lon

        if (!elementLat || !elementLng) {
          return null
        }

        const name = element.tags?.name || 'Unnamed Cafe'
        const addressParts = [
          element.tags?.['addr:housenumber'],
          element.tags?.['addr:street'],
          element.tags?.['addr:city'],
        ].filter(Boolean)

        const tags: string[] = []
        if (element.tags?.wifi === 'yes' || element.tags?.internet_access === 'wlan') {
          tags.push('WiFi')
        }
        if (element.tags?.takeaway === 'yes') {
          tags.push('Takeaway')
        }
        if (element.tags?.['outdoor_seating'] === 'yes') {
          tags.push('Outdoor Seating')
        }
        if (element.tags?.wheelchair === 'yes') {
          tags.push('Wheelchair Accessible')
        }
        if (element.tags?.smoking === 'yes') {
          tags.push('Smoking Allowed')
        }

        // Parse opening hours to determine if cafe is open
        const openingHours = element.tags?.['opening_hours']
        const isOpenNow = parseOpeningHours(openingHours)

        const hasWifi = element.tags?.wifi === 'yes' || element.tags?.wifi === 'free' || element.tags?.internet_access === 'wlan'
        const hasOutdoorSeating = element.tags?.['outdoor_seating'] === 'yes'

        return {
          id: `osm-${element.id}`,
          name,
          address: element.tags?.['addr:full'] || addressParts.join(' ') || undefined,
          addressDetails: {
            street: element.tags?.['addr:street'],
            city: element.tags?.['addr:city'],
            postcode: element.tags?.['addr:postcode'],
          },
          lat: elementLat,
          lng: elementLng,
          hasWifi,
          hasOutdoorSeating,
          openingHours,
          tags: tags.length > 0 ? tags : undefined,
          isOpenNow: isOpenNow !== null ? isOpenNow : undefined,
        } as Cafe
      })
      .filter((cafe): cafe is Cafe => cafe !== null)

    return cafes
  } catch (error) {
    console.error('Error fetching cafes from Overpass API:', error)
    throw error
  }
}


