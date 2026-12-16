import { useState } from 'react';
import { ArrowUpRight, UtensilsCrossed } from 'lucide-react';
import type { ProductItem } from '../data/products';

interface ProductCardProps {
  product: ProductItem;
  onOrderClick: () => void;
}

export function ProductCard({ product, onOrderClick }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);

  const formattedPrice =
    product.price !== null
      ? `${product.price.toFixed(2).replace('.', ',')} €`
      : product.priceLabel;

  return (
    <article className="group flex flex-col bg-[#111114] border border-white/10 rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#17171B]">
        {imageError ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#17171B] to-[#0D0D0F] text-[#B8B3A8] p-6 text-center">
            <UtensilsCrossed className="w-8 h-8 text-[#F5B800]/80" aria-hidden="true" />
            <span className="font-display text-xl font-bold text-[#F5F3EE]">
              {product.name}
            </span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
              product.imagePositionClass ?? 'object-center'
            } ${product.imageScaleClass ?? ''}`}
          />
        )}
      </div>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <p className="text-xs font-medium text-[#B8B3A8] mb-1.5">
          {product.categoryLabel}
        </p>

        <h3 className="font-display text-[26px] leading-tight font-bold text-[#F5F3EE] mb-2.5">
          {product.name}
        </h3>

        <p className="text-sm leading-relaxed text-[#B8B3A8] mb-6 flex-1">
          {product.description}
        </p>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
          <span
            className={`text-sm tabular-nums ${
              product.price !== null
                ? 'font-semibold text-[#F5F3EE]'
                : 'text-[#8C877C]'
            }`}
          >
            {formattedPrice}
          </span>

          <button
            type="button"
            onClick={onOrderClick}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5B800] hover:text-[#FFD13B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Trouver un point de vente</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
