import { motion } from 'motion/react';
import { ArrowDown, MapPin } from 'lucide-react';
import { HERO_MEDIA } from '../data/products';

interface HeroProps {
  onFindRestaurant: () => void;
}

export function Hero({ onFindRestaurant }: HeroProps) {
  return (
    <section
      id="accueil"
      className="relative min-h-[600px] lg:min-h-[760px] h-[92svh] max-h-[900px] flex items-end overflow-hidden bg-[#09090B]"
      aria-labelledby="hero-heading"
    >
      <img
        src={HERO_MEDIA.src}
        alt={HERO_MEDIA.alt}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div
        className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/65 to-[#09090B]/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#09090B]/90 via-[#09090B]/45 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20 lg:pb-24 pt-28">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm font-semibold text-[#F5B800] tracking-wide mb-3 sm:mb-4"
          >
            Poulet croustillant · Barquettes de riz · France
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-extrabold text-[#F5F3EE] uppercase leading-[0.93] tracking-tight text-[clamp(3.1rem,7.2vw,6.1rem)] mb-5 sm:mb-6"
          >
            DU CRUNCH.
            <br />
            <span className="text-[#F5B800]">DU GOÛT.</span>
            <br />
            DU PLAISIR.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-[#D9D4C8] leading-relaxed max-w-xl mb-8 sm:mb-9"
          >
            Tasty Crousty réunit le poulet croustillant doré, les barquettes de riz
            généreuses, les tenders et les sauces gourmandes. Repérez en quelques
            secondes le restaurant le plus proche de vous.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={onFindRestaurant}
              className="inline-flex items-center justify-center gap-2 bg-[#F5B800] hover:bg-[#FFD13B] text-[#09090B] font-semibold text-sm sm:text-base px-7 py-3.5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Trouver mon restaurant</span>
            </button>

            <a
              href="#carte"
              className="inline-flex items-center justify-center gap-2 border border-white/25 hover:border-[#F5B800] text-[#F5F3EE] hover:text-[#F5B800] font-semibold text-sm sm:text-base px-7 py-3.5 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Découvrir la carte</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
