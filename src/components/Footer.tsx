import { restaurants } from '../data/restaurants.js';
import type { LegalModalType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (type: Exclude<LegalModalType, null>) => void;
  onNavigateToLocator: () => void;
}

export function Footer({ onOpenLegal, onNavigateToLocator }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#09090B]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-3">
            <a
              href="#accueil"
              className="font-display text-3xl font-extrabold tracking-tight text-[#F5F3EE] inline-block"
            >
              Tasty <span className="text-[#F5B800]">Crousty</span>
            </a>
            <p className="text-sm text-[#8C877C] leading-relaxed max-w-xs">
              Poulet croustillant, barquettes de riz, tenders et sauces gourmandes en
              France.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#F5F3EE] mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-[#B8B3A8]">
              <li>
                <a href="#accueil" className="hover:text-[#F5B800] transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#concept" className="hover:text-[#F5B800] transition-colors">
                  Notre concept
                </a>
              </li>
              <li>
                <a href="#carte" className="hover:text-[#F5B800] transition-colors">
                  La carte
                </a>
              </li>
              <li>
                <a href="#restaurants" className="hover:text-[#F5B800] transition-colors">
                  Nos restaurants
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#F5B800] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#F5F3EE] mb-4">
              Points de vente (démo)
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B8B3A8]">
              {restaurants.slice(0, 4).map((store) => (
                <li key={store.id}>
                  <button
                    type="button"
                    onClick={onNavigateToLocator}
                    className="hover:text-[#F5B800] transition-colors text-left cursor-pointer"
                  >
                    {store.name.replace('Tasty Crousty — ', '')}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#F5F3EE] mb-4">
              Contact &amp; Réseaux
            </h3>
            <div className="space-y-2.5 text-sm text-[#8C877C] leading-relaxed">
              <p>
                Coordonnées siège et liens réseaux sociaux officiels à renseigner
                après validation.
              </p>
              <button
                type="button"
                onClick={onNavigateToLocator}
                className="text-[#F5B800] hover:text-[#FFD13B] font-medium transition-colors cursor-pointer"
              >
                Trouver mon restaurant
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8C877C]">
          <p>© {currentYear} Tasty Crousty. Tous droits réservés.</p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('mentions')}
              className="hover:text-[#F5F3EE] transition-colors cursor-pointer"
            >
              Mentions légales
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('confidentialite')}
              className="hover:text-[#F5F3EE] transition-colors cursor-pointer"
            >
              Politique de confidentialité
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
