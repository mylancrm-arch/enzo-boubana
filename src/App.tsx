import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './sections/Hero';
import { BrandConcept } from './sections/BrandConcept';
import { MenuSection } from './sections/MenuSection';
import { UniverseSection } from './sections/UniverseSection';
import { RestaurantLocator } from './components/RestaurantLocator';
import { FAQ } from './components/FAQ';
import { OrderBanner } from './sections/OrderBanner';
import { Footer } from './components/Footer';
import { LegalModal, type LegalModalType } from './components/LegalModal';

export default function App() {
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  const navigateToLocator = useCallback(() => {
    const section = document.getElementById('restaurants');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      searchInputRef.current?.focus({ preventScroll: true });
    }, 450);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] text-[#F5F3EE]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#F5B800] focus:text-[#09090B] focus:rounded-md focus:font-semibold"
        >
          Aller au contenu principal
        </a>

        <Header onNavigateToLocator={navigateToLocator} />

        <main id="main-content">
          <Hero onFindRestaurant={navigateToLocator} />
          <BrandConcept />
          <MenuSection onOrderClick={navigateToLocator} />
          <UniverseSection />
          <RestaurantLocator inputRef={searchInputRef} />
          <FAQ />
          <OrderBanner onFindRestaurant={navigateToLocator} />
        </main>

        <Footer
          onOpenLegal={(type) => setLegalModal(type)}
          onNavigateToLocator={navigateToLocator}
        />

        <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
      </div>
    </MotionConfig>
  );
}
