import { type FormEvent, type RefObject } from 'react';
import {
  AlertCircle,
  Loader2,
  LocateFixed,
  MapPin,
  RotateCcw,
  Search,
} from 'lucide-react';
import { useRestaurantLocator } from '../hooks/useRestaurantLocator';
import { QUICK_SEARCH_POINTS } from '../services/geocoding';
import { formatDistance } from '../utils/distance';
import { RestaurantCard } from './RestaurantCard';

interface RestaurantLocatorProps {
  inputRef: RefObject<HTMLInputElement | null>;
}

export function RestaurantLocator({ inputRef }: RestaurantLocatorProps) {
  const {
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
  } = useRestaurantLocator();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void searchByQuery();
  };

  return (
    <section
      id="restaurants"
      className="py-20 lg:py-28 border-t border-white/10 bg-[#0D0D10]"
      aria-labelledby="restaurants-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#F5B800] tracking-wide mb-2">
              Localisateur intelligent
            </p>
            <h2
              id="restaurants-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[0.98] font-extrabold text-[#F5F3EE]"
            >
              Trouvez le restaurant le plus proche
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#B8B3A8] max-w-md leading-relaxed">
            Saisissez votre ville, code postal ou adresse complète, ou activez la
            géolocalisation. Les distances sont calculées en temps réel grâce à la
            formule géographique de Haversine.
          </p>
        </div>

        <div className="bg-[#111114] border border-white/10 rounded-lg p-5 sm:p-6 mb-8">
          <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1">
              <label htmlFor="restaurant-search" className="sr-only">
                Ville, code postal ou adresse complète
              </label>
              <Search
                className="w-4 h-4 text-[#8C877C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id="restaurant-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex. Lyon Part-Dieu, 69003, Place Bellecour…"
                autoComplete="street-address"
                className="w-full h-12 pl-11 pr-4 rounded-md bg-[#09090B] border border-white/15 focus:border-[#F5B800] text-[#F5F3EE] placeholder:text-[#8C877C] text-sm transition-colors"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="h-12 px-6 rounded-md bg-[#F5B800] hover:bg-[#FFD13B] disabled:opacity-60 text-[#09090B] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Recherche…</span>
                  </>
                ) : (
                  <span>Rechercher</span>
                )}
              </button>

              <button
                type="button"
                onClick={locateAutomatically}
                disabled={status === 'loading'}
                className="h-12 px-5 rounded-md border border-white/15 hover:border-[#F5B800] text-[#F5F3EE] hover:text-[#F5B800] disabled:opacity-60 font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LocateFixed className="w-4 h-4" aria-hidden="true" />
                <span>Me localiser automatiquement</span>
              </button>
            </div>
          </form>

          <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#8C877C] mr-1">Exemples rapides :</span>
              {QUICK_SEARCH_POINTS.map((point) => (
                <button
                  key={point.label}
                  type="button"
                  onClick={() => selectQuickPoint(point.label)}
                  className="px-3 py-1.5 rounded-md bg-[#17171B] hover:bg-[#F5B800] hover:text-[#09090B] text-[#B8B3A8] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {point.label}
                </button>
              ))}
            </div>

            {activeLocation && (
              <button
                type="button"
                onClick={resetSearch}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8B3A8] hover:text-[#F5F3EE] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Réinitialiser</span>
              </button>
            )}
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-3 rounded-md bg-amber-500/10 border border-amber-500/30 p-4 text-sm text-[#F5F3EE]"
            >
              <AlertCircle
                className="w-4 h-4 text-[#F5B800] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="leading-relaxed">{errorMessage}</p>
            </div>
          )}

          {activeLocation && (
            <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#B8B3A8]">
              <MapPin className="w-3.5 h-3.5 text-[#F5B800]" aria-hidden="true" />
              <span>Position analysée :</span>
              <span className="text-[#F5F3EE] font-medium">{activeLocation.label}</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="font-mono tabular-nums text-[#8C877C]">
                {activeLocation.coordinates.latitude.toFixed(4)},{' '}
                {activeLocation.coordinates.longitude.toFixed(4)}
              </span>
            </div>
          )}

          {isFarFromNearest && closestDistanceKm !== null && (
            <div className="mt-3 flex items-start gap-2.5 text-xs text-amber-300">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                L’établissement enregistré le plus proche se situe à{' '}
                <strong className="tabular-nums">
                  {formatDistance(closestDistanceKm)}
                </strong>
                . Vérifiez votre zone de livraison directement sur Uber Eats.
              </p>
            </div>
          )}
        </div>

        <p className="text-xs text-[#8C877C] mb-6 leading-relaxed">
          Transparence des données : les {catalog.length} établissements affichés
          actuellement autour de Lyon sont des fiches de démonstration positionnées
          sur des repères géographiques réels afin de tester le tri par distance.
          Aucun lien Uber Eats, numéro officiel ni horaire n’a été inventé.
        </p>

        {catalog.length === 0 ? (
          <div className="bg-[#111114] border border-white/10 rounded-lg p-10 text-center">
            <p className="text-base font-medium text-[#F5F3EE] mb-2">
              Aucun établissement enregistré pour le moment.
            </p>
            <p className="text-sm text-[#B8B3A8]">
              Ajoutez vos restaurants vérifiés dans le fichier{' '}
              <code className="font-mono text-[#F5B800]">src/data/restaurants.js</code>.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div
              className="lg:col-span-5 flex flex-col gap-3"
              role="listbox"
              aria-label="Liste des restaurants classés par proximité"
            >
              {rankedRestaurants.map((restaurant, index) => {
                const isSelected = selectedRestaurant?.id === restaurant.id;
                const isClosest = Boolean(activeLocation) && index === 0;

                return (
                  <button
                    key={restaurant.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(restaurant.id)}
                    className={`w-full text-left p-5 rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#17171B] border-[#F5B800]'
                        : 'bg-[#111114] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs mb-1">
                          {isClosest ? (
                            <span className="font-semibold text-[#F5B800]">
                              Le plus proche
                            </span>
                          ) : (
                            <span className="text-[#8C877C] tabular-nums">
                              {restaurant.postalCode} {restaurant.city}
                            </span>
                          )}
                          {isClosest && (
                            <>
                              <span aria-hidden="true" className="text-white/25">
                                ·
                              </span>
                              <span className="text-[#8C877C] tabular-nums">
                                {restaurant.postalCode} {restaurant.city}
                              </span>
                            </>
                          )}
                        </div>

                        <p className="font-display text-2xl font-bold text-[#F5F3EE] leading-tight">
                          {restaurant.name}
                        </p>
                        <p className="text-xs text-[#B8B3A8] mt-1 truncate">
                          {restaurant.address}
                        </p>
                      </div>

                      {activeLocation && restaurant.distanceKm >= 0 && (
                        <span
                          className={`text-sm font-semibold tabular-nums whitespace-nowrap shrink-0 mt-1 ${
                            isSelected || isClosest
                              ? 'text-[#F5B800]'
                              : 'text-[#F5F3EE]'
                          }`}
                        >
                          {formatDistance(restaurant.distanceKm)}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              {selectedRestaurant && (
                <RestaurantCard
                  restaurant={selectedRestaurant}
                  isClosest={
                    Boolean(activeLocation) &&
                    rankedRestaurants[0]?.id === selectedRestaurant.id
                  }
                  hasActiveLocation={Boolean(activeLocation)}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
