import type { Coordinates } from '../utils/distance';

export interface GeocodingResult {
  coordinates: Coordinates;
  label: string;
  source: 'nominatim' | 'reference';
}

export type GeocodingErrorCode = 'EMPTY_QUERY' | 'NOT_FOUND' | 'RATE_LIMITED' | 'NETWORK_ERROR';

export class GeocodingError extends Error {
  code: GeocodingErrorCode;

  constructor(code: GeocodingErrorCode, message: string) {
    super(message);
    this.name = 'GeocodingError';
    this.code = code;
  }
}

export interface GeocodingProvider {
  geocode(query: string): Promise<GeocodingResult>;
}

interface NominatimItem {
  lat: string;
  lon: string;
  display_name: string;
}

/**
 * Points de repère géographiques réels proposés en accès rapide
 * ou en secours manuel si le service externe Nominatim est indisponible.
 */
export const QUICK_SEARCH_POINTS: { label: string; query: string; coordinates: Coordinates }[] = [
  {
    label: 'Lyon Part-Dieu',
    query: 'Lyon Part-Dieu',
    coordinates: { latitude: 45.7604, longitude: 4.8599 },
  },
  {
    label: 'Lyon Bellecour',
    query: 'Place Bellecour, Lyon',
    coordinates: { latitude: 45.7578, longitude: 4.8321 },
  },
  {
    label: 'Villeurbanne',
    query: 'Villeurbanne',
    coordinates: { latitude: 45.7666, longitude: 4.8795 },
  },
  {
    label: 'Lyon Jean Macé',
    query: 'Jean Macé, Lyon',
    coordinates: { latitude: 45.7458, longitude: 4.8424 },
  },
];

const MIN_REQUEST_INTERVAL_MS = 1100;
let lastRequestTimestamp = 0;
const queryCache = new Map<string, GeocodingResult>();

function normalizeQuery(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Fournisseur de géocodage OpenStreetMap Nominatim.
 * Respecte les bonnes pratiques :
 * - Aucun appel en frappe temps réel (uniquement à la validation).
 * - Mise en cache en mémoire pour éviter les requêtes dupliquées.
 * - Délai minimal d'au moins 1,1 s entre deux appels externes.
 * - Architecture modulaire permettant de remplacer Nominatim par un autre fournisseur.
 */
export const nominatimProvider: GeocodingProvider = {
  async geocode(rawQuery: string): Promise<GeocodingResult> {
    const cleaned = rawQuery.trim();
    if (cleaned.length < 2) {
      throw new GeocodingError(
        'EMPTY_QUERY',
        'Veuillez saisir une ville, un code postal ou une adresse complète.'
      );
    }

    const cacheKey = normalizeQuery(cleaned);
    const cached = queryCache.get(cacheKey);
    if (cached) {
      return cached;
    }

    const now = Date.now();
    const waitMs = Math.max(0, MIN_REQUEST_INTERVAL_MS - (now - lastRequestTimestamp));
    if (waitMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }
    lastRequestTimestamp = Date.now();

    const params = new URLSearchParams({
      format: 'jsonv2',
      q: cleaned,
      countrycodes: 'fr',
      limit: '1',
      'accept-language': 'fr',
    });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`, {
        signal: controller.signal,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.status === 429) {
        throw new GeocodingError(
          'RATE_LIMITED',
          'Le service de géocodage est momentanément sollicité. Patientez quelques secondes ou choisissez un repère rapide.'
        );
      }

      if (!response.ok) {
        throw new GeocodingError(
          'NETWORK_ERROR',
          'Le service de recherche d’adresse est temporairement indisponible. Vous pouvez réessayer ou sélectionner un quartier manuellement.'
        );
      }

      const data = (await response.json()) as NominatimItem[];
      if (!Array.isArray(data) || data.length === 0) {
        throw new GeocodingError(
          'NOT_FOUND',
          `Aucun lieu trouvé en France pour « ${cleaned} ». Essayez un code postal (ex. 69003) ou une adresse plus précise.`
        );
      }

      const first = data[0];
      const latitude = Number.parseFloat(first.lat);
      const longitude = Number.parseFloat(first.lon);

      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
        throw new GeocodingError(
          'NOT_FOUND',
          'Les coordonnées renvoyées pour cette recherche sont invalides.'
        );
      }

      const result: GeocodingResult = {
        coordinates: { latitude, longitude },
        label: first.display_name,
        source: 'nominatim',
      };

      queryCache.set(cacheKey, result);
      return result;
    } catch (error) {
      if (error instanceof GeocodingError) {
        throw error;
      }
      throw new GeocodingError(
        'NETWORK_ERROR',
        'Impossible de contacter le service de géocodage OpenStreetMap pour le moment. Vérifiez votre connexion ou sélectionnez un repère ci-dessous.'
      );
    } finally {
      clearTimeout(timeoutId);
    }
  },
};

export async function geocodeAddress(
  query: string,
  provider: GeocodingProvider = nominatimProvider
): Promise<GeocodingResult> {
  return provider.geocode(query);
}
