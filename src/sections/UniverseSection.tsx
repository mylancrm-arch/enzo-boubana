import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { UNIVERSE_MEDIA } from '../data/products';

export function UniverseSection() {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  return (
    <section
      id="univers"
      className="py-20 lg:py-28 border-t border-white/10"
      aria-labelledby="univers-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div>
            <p className="text-xs font-semibold text-[#F5B800] tracking-wide mb-2">
              Univers Tasty Crousty
            </p>
            <h2
              id="univers-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[0.98] font-extrabold text-[#F5F3EE]"
            >
              Textures chaudes, format urbain
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#B8B3A8] max-w-md leading-relaxed">
            Noir profond, dorure ambrée et contrastes gourmands : une identité visuelle
            directe, taillée pour donner envie dès le premier regard.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {UNIVERSE_MEDIA.map((item, index) => {
            const isHeroTile = index === 0;
            const hasFailed = Boolean(failedIds[item.id]);

            return (
              <figure
                key={item.id}
                className={`relative rounded-lg overflow-hidden border border-white/10 bg-[#111114] min-h-[280px] sm:min-h-[340px] ${
                  isHeroTile ? 'lg:col-span-6 lg:min-h-[420px]' : 'lg:col-span-3'
                }`}
              >
                {hasFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-[#B8B3A8] p-6">
                    <UtensilsCrossed className="w-8 h-8 text-[#F5B800]" />
                    <span className="font-display text-xl font-bold text-[#F5F3EE]">
                      {item.title}
                    </span>
                  </div>
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedIds((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                  />
                )}

                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/25 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                <figcaption className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-6">
                  <h3 className="font-display text-2xl sm:text-[28px] font-bold text-[#F5F3EE] leading-tight mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#D9D4C8] leading-snug max-w-sm">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
