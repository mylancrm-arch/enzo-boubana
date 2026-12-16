import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

const CONCEPT_PILLARS = [
  {
    number: '01.',
    title: 'Le croustillant maîtrisé',
    description:
      'Des morceaux de poulet et des tenders travaillés pour offrir une texture dorée à l’extérieur et tendre à cœur.',
  },
  {
    number: '02.',
    title: 'La barquette complète',
    description:
      'Du riz chaud parfumé, une protéine généreuse et le nappage de sauces qui signe chaque commande.',
  },
  {
    number: '03.',
    title: 'Un accès direct au bon restaurant',
    description:
      'Chaque commande est orientée vers l’établissement le plus proche de votre position géographique réelle.',
  },
];

export function BrandConcept() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="concept"
      className="py-20 lg:py-28 border-t border-white/10"
      aria-labelledby="concept-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div>
              <p className="text-xs font-semibold text-[#F5B800] tracking-wide mb-2">
                Notre concept
              </p>
              <h2
                id="concept-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[0.98] font-extrabold text-[#F5F3EE] mb-6"
              >
                La street-food croustillante pensée sans détour
              </h2>
              <p className="text-base sm:text-lg text-[#B8B3A8] leading-relaxed max-w-xl">
                Tasty Crousty imagine une restauration rapide urbaine centrée sur
                l’essentiel : le contraste entre une panure croustillante, un riz
                fondant et des sauces généreuses, dans un format pratique à déguster
                partout.
              </p>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {CONCEPT_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-5 sm:py-6 flex items-start gap-4 sm:gap-6"
                >
                  <span className="font-mono text-sm font-medium text-[#F5B800] tabular-nums shrink-0 mt-0.5">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#F5F3EE] leading-tight mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#B8B3A8]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] lg:min-h-[520px] rounded-lg overflow-hidden border border-white/10 bg-[#111114]">
              {imageError ? (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-[#B8B3A8] p-8">
                  <UtensilsCrossed className="w-10 h-10 text-[#F5B800]" />
                  <p className="font-display text-2xl font-bold text-[#F5F3EE]">
                    Tasty Crousty
                  </p>
                </div>
              ) : (
                <img
                  src="/src/assets/images/product_crousty_mixte_1797356994732.jpg"
                  alt="Assortiment Tasty Crousty : poulet croustillant, tenders dorés, riz parfumé et deux sauces"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/35 to-transparent p-6">
                <p className="text-xs text-[#D9D4C8]">
                  Visuel illustratif — les recettes et présentations exactes peuvent
                  varier selon l’établissement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
