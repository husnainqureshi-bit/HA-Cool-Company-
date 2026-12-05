import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO_PATH, SiteCopy } from '../data/translations';
import { playTapSound } from '../utils/soundEffects';

export type NavTarget = 'services' | 'rates' | 'plans' | 'partners' | 'my-bookings';

interface NavbarProps {
  copy: SiteCopy['nav'];
  onNavigateTarget: (target: NavTarget) => void;
  onBookNowClick: () => void;
}

export function Navbar({ copy, onNavigateTarget, onBookNowClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (target: NavTarget) => {
    playTapSound();
    setMobileMenuOpen(false);
    onNavigateTarget(target);
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          onClick={() => playTapSound()}
          className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
        >
          <img
            src={BRAND_LOGO_PATH}
            alt="HA Cool logo"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-cover border border-slate-700 shrink-0"
          />
          <span>HA Cool</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('services')}
            className="hover:text-white hover:underline underline-offset-4 decoration-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.services}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('rates')}
            className="hover:text-white hover:underline underline-offset-4 decoration-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.rates}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('plans')}
            className="hover:text-white hover:underline underline-offset-4 decoration-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.plans}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('partners')}
            className="hover:text-white hover:underline underline-offset-4 decoration-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.about}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('my-bookings')}
            className="hover:text-white hover:underline underline-offset-4 decoration-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.myBookings}
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              playTapSound();
              onBookNowClick();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
          >
            {copy.bookService}
          </button>

          <button
            type="button"
            onClick={() => {
              playTapSound();
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-200 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950 px-4 py-4 space-y-3">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1 text-sm font-medium text-slate-200">
            <button
              type="button"
              onClick={() => handleLinkClick('services')}
              className="py-2 px-2 rounded-md text-left hover:bg-slate-900 hover:text-white cursor-pointer"
            >
              {copy.services}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('rates')}
              className="py-2 px-2 rounded-md text-left hover:bg-slate-900 hover:text-white cursor-pointer"
            >
              {copy.rates}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('plans')}
              className="py-2 px-2 rounded-md text-left hover:bg-slate-900 hover:text-white cursor-pointer"
            >
              {copy.plans}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('partners')}
              className="py-2 px-2 rounded-md text-left hover:bg-slate-900 hover:text-white cursor-pointer"
            >
              {copy.about}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('my-bookings')}
              className="py-2 px-2 rounded-md text-left hover:bg-slate-900 hover:text-white cursor-pointer"
            >
              {copy.myBookings}
            </button>
          </nav>
          <button
            type="button"
            onClick={() => {
              playTapSound();
              setMobileMenuOpen(false);
              onBookNowClick();
            }}
            className="w-full py-2.5 px-4 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors"
          >
            {copy.bookService}
          </button>
        </div>
      )}
    </header>
  );
}
