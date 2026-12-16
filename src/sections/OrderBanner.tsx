import { MapPin } from 'lucide-react';

interface OrderBannerProps {
  onFindRestaurant: () => void;
}

export function OrderBanner({ onFindRestaurant }: OrderBannerProps) {
  return (
    <section
      id="commander"
      className="py-16 lg:py-24 bg-[#F5B800] text-[#09090B]"
      aria-labelledby="order-banner-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h2
            id="order-banner-heading"
            className="font-display text-5xl sm:text-6xl lg:text-[72px] font-extrabold uppercase leading-[0.92] tracking-tight mb-4"
          >
            ENVIE DE CROUSTILLANT ?
          </h2>
          <p className="text-base sm:text-lg font-medium text-[#09090B]/85 leading-relaxed max-w-xl">
            Localisez le restaurant Tasty Crousty le plus proche de votre adresse et
            accédez directement à sa fiche Uber Eats lorsqu’elle est disponible.
          </p>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onFindRestaurant}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#09090B] hover:bg-[#1C1C21] text-[#F5F3EE] font-semibold text-sm sm:text-base px-8 py-4 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-[#F5B800]" aria-hidden="true" />
            <span>TROUVER MON RESTAURANT</span>
          </button>
        </div>
      </div>
    </section>
  );
}
