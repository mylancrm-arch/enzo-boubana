import { useCallback, useMemo, useState } from 'react';
import { restaurants as rawRestaurants } from '../data/restaurants.js';
import {
  GeocodingError,
  QUICK_SEARCH_POINTS,
  geocodeAddress,
} from '../services/geocoding';
import {
  type Coordinates,
  type RestaurantRecord,
  type RestaurantWithDistance,
  sortRestaurantsByProximity,
} from '../utils/distance';

export type LocatorStatus = 'idle' | 'loading' | 'success' | 'error';

export interface ActiveLocation {
  coordinates: Coordinates;
  label: string;
  method: 'gps' | 'address' | 'quick';
}

const DEFAULT_MAX_SUGGESTED_KM = 50;

export function useRestaurantLocator() {
  const catalog = rawRestaurants as RestaurantRecord[];
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<LocatorStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeLocation, setActiveLocation] = useState<ActiveLocation | null>(null);
  const [selectedId, setSelectedId] = useState<string>(catalog[0]?.id ?? '');

  const rankedRestaurants = useMemo<RestaurantWithDistance[]>(() => {
    if (!activeLocation) {
      return catalog.map((item) => ({ ...item, distanceKm: -1 }));
    }
    return sortRestaurantsByProximity(activeLocation.coordinates, catalog);
  }, [activeLocation, catalog]);

  const selectedRestaurant = useMemo<RestaurantWithDistance | null>(() => {
    if (rankedRestaurants.length === 0) return null;
    return rankedRestaurants.find((r) => r.id === selectedId) ?? rankedRestaurants[0];
  }, [rankedRestaurants, selectedId]);

  const closestDistanceKm = activeLocation && rankedRestaurants.length > 0
    ? rankedRestaurants[0].distanceKm
    : null;

  const isFarFromNearest =
    closestDistanceKm !== null && closestDistanceKm > DEFAULT_MAX_SUGGESTED_KM;

  const applyLocation = useCallback(
    (location: ActiveLocation) => {
      setActiveLocation(location);
      const sorted = sortRestaurantsByProximity(location.coordinates, catalog);
      if (sorted.length > 0) {
        setSelectedId(sorted[0].id);
      }
      setStatus('success');
      setErrorMessage(null);
    },
    [catalog]
  );

  const searchByQuery = useCallback(
    async (customQuery?: string) => {
      const targetQuery = (customQuery ?? query).trim();
      if (!targetQuery) {
        setStatus('error');
        setErrorMessage('Saisissez une ville, un code postal ou une adresse complète.');
        return;
      }

      if (customQuery !== undefined) {
        setQuery(customQuery);
      }

      setStatus('loading');
      setErrorMessage(null);

      try {
        const result = await geocodeAddress(targetQuery);
        applyLocation({
          coordinates: result.coordinates,
          label: result.label,
          method: 'address',
        });
      } catch (error) {
        // Si le service externe est inaccessible et que la requête correspond
        // exactement à un repère rapide connu, on propose une information claire.
        if (error instanceof GeocodingError) {
          setStatus('error');
          setErrorMessage(error.message);
        } else {
          setStatus('error');
          setErrorMessage('Une erreur inattendue est survenue lors de la recherche.');
        }
      }
    },
    [applyLocation, query]
  );

  const selectQuickPoint = useCallback(
    (label: string) => {
      const match = QUICK_SEARCH_POINTS.find((point) => point.label === label);
      if (!match) return;
      setQuery(match.query);
      applyLocation({
        coordinates: match.coordinates,
        label: `${match.label} (repère géographique)`,
        method: 'quick',
      });
    },
    [applyLocation]
  );

  const locateAutomatically = useCallback(() => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setStatus('error');
      setErrorMessage(
        'La géolocalisation n’est pas prise en charge par ce navigateur. Utilisez la recherche par ville ou adresse.'
      );
      return;
    }

    setStatus('loading');
    setErrorMessage(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        applyLocation({
          coordinates: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
          label: 'Votre position GPS actuelle',
          method: 'gps',
        });
      },
      (geoError) => {
        setStatus('error');
        switch (geoError.code) {
          case geoError.PERMISSION_DENIED:
            setErrorMessage(
              'Autorisation de géolocalisation refusée. Saisissez votre ville, code postal ou adresse manuellement.'
            );
            break;
          case geoError.POSITION_UNAVAILABLE:
            setErrorMessage(
              'Position GPS indisponible pour le moment. Essayez la recherche manuelle par adresse.'
            );
            break;
          case geoError.TIMEOUT:
            setErrorMessage(
              'La recherche GPS a pris trop de temps. Saisissez votre adresse ou choisissez un repère rapide.'
            );
            break;
          default:
            setErrorMessage(
              'Impossible de récupérer votre position. Utilisez la recherche manuelle ci-dessus.'
            );
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  }, [applyLocation]);

  const resetSearch = useCallback(() => {
    setQuery('');
    setActiveLocation(null);
    setStatus('idle');
    setErrorMessage(null);
    setSelectedId(catalog[0]?.id ?? '');
  }, [catalog]);

  return {
    catalog,
    query,
    setQuery,
    status,
    errorMessage,
    activeLocation,
    rankedRestaurants,
    selectedRestaurant,
    setSelectedId,
    isFarFromNearest,
    closestDistanceKm,
    searchByQuery,
    selectQuickPoint,
    locateAutomatically,
    resetSearch,
  };
}
