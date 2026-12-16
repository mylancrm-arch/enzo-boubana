import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigateToLocator: () => void;
}

const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#concept', label: 'Notre concept' },
  { href: '#carte', label: 'La carte' },
  { href: '#restaurants', label: 'Nos restaurants' },
  { href: '#faq', label: 'FAQ' },
];

export function Header({ onNavigateToLocator }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    if (mobileMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleOrderClick = () => {
    setMobileMenuOpen(false);
    onNavigateToLocator();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#09090B]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#09090B]/90 via-[#09090B]/55 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 h-16 lg:h-[76px] flex items-center justify-between gap-8">
        <a
          href="#accueil"
          className="font-display text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#F5F3EE] whitespace-nowrap shrink-0"
          aria-label="Tasty Crousty — Retour à l'accueil"
        >
          Tasty <span className="text-[#F5B800]">Crousty</span>
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#B8B3A8]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F5F3EE] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#F5B800]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleOrderClick}
            className="hidden sm:inline-flex items-center justify-center bg-[#F5B800] hover:bg-[#FFD13B] text-[#09090B] font-semibold text-sm px-5 py-2.5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Commander
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#F5F3EE] hover:bg-white/10 transition-colors cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="lg:hidden border-t border-white/10 bg-[#09090B] px-4 py-4"
        >
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-medium text-[#F5F3EE] border-b border-white/5 hover:text-[#F5B800] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleOrderClick}
              className="mt-4 w-full inline-flex items-center justify-center bg-[#F5B800] hover:bg-[#FFD13B] text-[#09090B] font-semibold text-sm px-5 py-3.5 rounded-md transition-colors cursor-pointer"
            >
              Commander
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
