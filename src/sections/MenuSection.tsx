import { useMemo, useState } from 'react';
import {
  PRODUCTS,
  PRODUCT_FILTERS,
  type ProductCategory,
} from '../data/products';
import { ProductCard } from '../components/ProductCard';

interface MenuSectionProps {
  onOrderClick: () => void;
}

export function MenuSection({ onOrderClick }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');

  const visibleProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="carte"
      className="py-20 lg:py-28 border-t border-white/10 bg-[#0D0D10]"
      aria-labelledby="carte-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#F5B800] tracking-wide mb-2">
              La carte
            </p>
            <h2
              id="carte-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[0.98] font-extrabold text-[#F5F3EE]"
            >
              Nos spécialités croustillantes
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer la carte par catégorie"
            className="flex items-center gap-1 p-1 bg-[#111114] border border-white/10 rounded-lg overflow-x-auto max-w-full"
          >
            {PRODUCT_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#F5B800] text-[#09090B]'
                      : 'text-[#B8B3A8] hover:text-[#F5F3EE]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-sm text-[#8C877C] mb-8 max-w-3xl leading-relaxed">
          Les tarifs et compositions officielles varient selon chaque point de vente
          et ne sont pas affichés tant qu’ils ne sont pas confirmés par l’établissement.
          Les photographies présentées sont illustratives.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOrderClick={onOrderClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
