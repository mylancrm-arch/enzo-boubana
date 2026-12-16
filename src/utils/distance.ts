export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface RestaurantRecord {
  id: string;
  name: string;
  address: string;
  city: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  phone: string;
  openingHours: string;
  uberEatsUrl: string;
  mapsUrl: string;
  isDemo?: boolean;
}

export interface RestaurantWithDistance extends RestaurantRecord {
  distanceKm: number;
}

const EARTH_RADIUS_KM = 6371;

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Calcule la distance orthodromique (formule de Haversine) en kilomètres
 * entre deux points géographiques WGS84.
 */
export function calculateDistanceKm(origin: Coordinates, destination: Coordinates): number {
  const dLat = toRadians(destination.latitude - origin.latitude);
  const dLon = toRadians(destination.longitude - origin.longitude);

  const lat1 = toRadians(origin.latitude);
  const lat2 = toRadians(destination.latitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

/**
 * Formate une distance en mètres (< 1 km) ou en kilomètres (>= 1 km)
 * selon les conventions françaises.
 */
export function formatDistance(distanceKm: number): string {
  if (!Number.isFinite(distanceKm) || distanceKm < 0) {
    return 'Distance indisponible';
  }
  if (distanceKm < 1) {
    const meters = Math.max(10, Math.round((distanceKm * 1000) / 10) * 10);
    return `${meters} m`;
  }
  return `${distanceKm.toFixed(1).replace('.', ',')} km`;
}

/**
 * Trie l'ensemble des établissements par distance réelle croissante
 * depuis les coordonnées de référence. Ne filtre jamais uniquement par nom de ville.
 */
export function sortRestaurantsByProximity(
  origin: Coordinates,
  list: RestaurantRecord[]
): RestaurantWithDistance[] {
  return list
    .map((restaurant) => ({
      ...restaurant,
      distanceKm: calculateDistanceKm(origin, {
        latitude: restaurant.latitude,
        longitude: restaurant.longitude,
      }),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm);
}
