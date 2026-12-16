import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { formatDistance, type RestaurantWithDistance } from '../utils/distance';

interface RestaurantCardProps {
  restaurant: RestaurantWithDistance;
  isClosest: boolean;
  hasActiveLocation: boolean;
}

function buildOpenStreetMapEmbedUrl(lat: number, lon: number): string {
  const deltaLat = 0.008;
  const deltaLon = 0.012;
  const bbox = `${(lon - deltaLon).toFixed(5)},${(lat - deltaLat).toFixed(5)},${(
    lon + deltaLon
  ).toFixed(5)},${(lat + deltaLat).toFixed(5)}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
    bbox
  )}&layer=mapnik&marker=${lat.toFixed(5)}%2C${lon.toFixed(5)}`;
}

export function RestaurantCard({
  restaurant,
  isClosest,
  hasActiveLocation,
}: RestaurantCardProps) {
  const hasPhone = restaurant.phone.trim().length > 0;
  const hasHours = restaurant.openingHours.trim().length > 0;
  const hasUberEats = restaurant.uberEatsUrl.trim().length > 0;
  const safeTel = restaurant.phone.replace(/[^\d+]/g, '');
  const directionsUrl =
    restaurant.mapsUrl.trim().length > 0
      ? restaurant.mapsUrl
      : `https://www.openstreetmap.org/directions?to=${restaurant.latitude}%2C${restaurant.longitude}`;

  return (
    <article
      className="bg-[#111114] border border-white/10 rounded-lg overflow-hidden flex flex-col h-full"
      aria-live="polite"
    >
      <div className="p-6 sm:p-8 flex flex-col gap-6 flex-1">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium">
            {hasActiveLocation && isClosest && (
              <>
                <span className="text-[#F5B800]">Restaurant le plus proche</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
              </>
            )}
            {hasActiveLocation && restaurant.distanceKm >= 0 && (
              <>
                <span className="text-[#F5F3EE] tabular-nums">
                  {formatDistance(restaurant.distanceKm)} à vol d’oiseau
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
              </>
            )}
            {restaurant.isDemo && (
              <span className="text-[#B8B3A8]">Données de démonstration</span>
            )}
          </div>

          <h3 className="font-display text-3xl sm:text-[34px] leading-none font-bold text-[#F5F3EE]">
            {restaurant.name}
          </h3>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 pt-5 border-t border-white/10 text-sm">
          <div className="flex items-start gap-3">
            <MapPin
              className="w-4 h-4 text-[#F5B800] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <dt className="text-xs text-[#8C877C] mb-0.5">Adresse</dt>
              <dd className="text-[#F5F3EE] leading-snug">
                {restaurant.address}
                <br />
                <span className="tabular-nums">
                  {restaurant.postalCode} {restaurant.city}
                </span>
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone
              className="w-4 h-4 text-[#F5B800] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <dt className="text-xs text-[#8C877C] mb-0.5">Téléphone</dt>
              <dd className={hasPhone ? 'text-[#F5F3EE] tabular-nums' : 'text-[#8C877C]'}>
                {hasPhone ? restaurant.phone : 'Numéro non renseigné'}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:col-span-2">
            <Clock
              className="w-4 h-4 text-[#F5B800] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <dt className="text-xs text-[#8C877C] mb-0.5">Horaires d’ouverture</dt>
              <dd className={hasHours ? 'text-[#F5F3EE]' : 'text-[#8C877C]'}>
                {hasHours
                  ? restaurant.openingHours
                  : 'Horaires non confirmés — à renseigner dans src/data/restaurants.js'}
              </dd>
            </div>
          </div>
        </dl>

        <div className="relative w-full h-52 sm:h-60 rounded-md overflow-hidden border border-white/10 bg-[#17171B]">
          <iframe
            title={`Carte OpenStreetMap de ${restaurant.name}`}
            src={buildOpenStreetMapEmbedUrl(restaurant.latitude, restaurant.longitude)}
            loading="lazy"
            className="w-full h-full border-0 grayscale contrast-125 invert-[0.88] hue-rotate-180"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/40 to-transparent px-3 py-2 flex items-center justify-between text-[11px] text-[#B8B3A8]">
            <span className="font-mono tabular-nums">
              {restaurant.latitude.toFixed(4)}, {restaurant.longitude.toFixed(4)}
            </span>
            <span>OpenStreetMap</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 mt-auto pt-2">
          {hasUberEats ? (
            <a
              href={restaurant.uberEatsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#F5B800] hover:bg-[#FFD13B] text-[#09090B] font-semibold text-sm px-6 py-3.5 rounded-md transition-colors"
            >
              <span>Commander sur Uber Eats</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="w-full inline-flex items-center justify-center gap-2 bg-white/5 text-[#8C877C] border border-white/10 font-semibold text-sm px-6 py-3.5 rounded-md cursor-not-allowed"
              >
                <span>Commander sur Uber Eats</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </button>
              <p className="text-xs text-[#8C877C] text-center">
                Lien Uber Eats non renseigné pour cette fiche. Ajoutez l’URL vérifiée dans{' '}
                <code className="font-mono text-[#B8B3A8]">src/data/restaurants.js</code>.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {hasPhone ? (
              <a
                href={`tel:${safeTel}`}
                className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-[#F5B800] text-[#F5F3EE] hover:text-[#F5B800] font-medium text-sm px-5 py-3 rounded-md transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Appeler</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex items-center justify-center gap-2 border border-white/10 text-[#8C877C] font-medium text-sm px-5 py-3 rounded-md cursor-not-allowed"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Téléphone indisponible</span>
              </button>
            )}

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-[#F5B800] text-[#F5F3EE] hover:text-[#F5B800] font-medium text-sm px-5 py-3 rounded-md transition-colors"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Itinéraire</span>
            </a>
          </div>

          <p className="text-xs text-[#8C877C] leading-relaxed">
            La disponibilité effective de la livraison et des horaires est confirmée
            directement sur Uber Eats selon votre adresse.
          </p>
        </div>
      </div>
    </article>
  );
}
