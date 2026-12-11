import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageRoute } from '../types/florist';
import { LotusEmblem } from './IndianMotifs';

const NAV_LINKS: Array<{ page: PageRoute; label: string }> = [
  { page: 'home', label: 'Home' },
  { page: 'products', label: 'Products' },
  { page: 'partners', label: 'Partners' },
  { page: 'about', label: 'About' },
  { page: 'contact', label: 'Contact' },
];

export function Header() {
  const { currentPage, navigate, cartItems, setIsCartOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantityPerDay, 0);

  const handleNav = (page: PageRoute) => {
    navigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-rice-canvas border-b border-rice-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Lotus emblem + Phlowers wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2 text-2xl font-display font-semibold tracking-tight text-plum-ink hover:text-plum-deep transition-colors whitespace-nowrap shrink-0"
        >
          <LotusEmblem className="w-7 h-6 shrink-0" />
          <span>Phlowers</span>
        </button>

        {/* Zone 2: 5 single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-plum-muted"
        >
          {NAV_LINKS.map((link) => {
            const active = currentPage === link.page;
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => handleNav(link.page)}
                aria-current={active ? 'page' : undefined}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  active
                    ? 'text-plum-deep border-plum-deep font-semibold'
                    : 'border-transparent hover:text-plum-ink hover:border-lavender-soft'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (Bag drawer) + mobile menu button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-plum-deep text-white text-sm font-medium hover:bg-plum-hover transition-colors whitespace-nowrap shrink-0"
            aria-label={`Open shopping bag with ${totalBagCount} scheduled items`}
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">Bag ({totalBagCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-lg border border-rice-border text-plum-ink hover:bg-rice-bran transition-colors"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-rice-border bg-rice-paper px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((link) => {
            const active = currentPage === link.page;
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => handleNav(link.page)}
                className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-lavender-tint text-plum-deep font-semibold'
                    : 'text-plum-ink hover:bg-rice-bran'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNav('account')}
            className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
              currentPage === 'account'
                ? 'bg-lavender-tint text-plum-deep font-semibold'
                : 'text-plum-muted hover:bg-rice-bran hover:text-plum-ink'
            }`}
          >
            Account & Order History
          </button>
        </nav>
      )}
    </header>
  );
}
