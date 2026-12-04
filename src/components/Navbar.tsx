import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO_PATH, SiteCopy } from '../data/translations';

interface NavbarProps {
  copy: SiteCopy['nav'];
  onBookNowClick: () => void;
}

export function Navbar({ copy, onBookNowClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded"
        >
          <img
            src={BRAND_LOGO_PATH}
            alt="HA Cool logo"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
          />
          <span>HA Cool</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#services"
            className="hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.services}
          </a>
          <a
            href="#rate-list"
            className="hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.rates}
          </a>
          <a
            href="#maintenance-plans"
            className="hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.plans}
          </a>
          <a
            href="#about-owner"
            className="hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.about}
          </a>
          <a
            href="#my-bookings"
            className="hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.myBookings}
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookNowClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 cursor-pointer"
          >
            {copy.bookService}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-2 text-sm font-medium text-slate-700">
            <a
              href="#services"
              onClick={handleNavClick}
              className="py-2 px-2 rounded-md hover:bg-slate-50 hover:text-slate-900"
            >
              {copy.services}
            </a>
            <a
              href="#rate-list"
              onClick={handleNavClick}
              className="py-2 px-2 rounded-md hover:bg-slate-50 hover:text-slate-900"
            >
              {copy.rates}
            </a>
            <a
              href="#maintenance-plans"
              onClick={handleNavClick}
              className="py-2 px-2 rounded-md hover:bg-slate-50 hover:text-slate-900"
            >
              {copy.plans}
            </a>
            <a
              href="#about-owner"
              onClick={handleNavClick}
              className="py-2 px-2 rounded-md hover:bg-slate-50 hover:text-slate-900"
            >
              {copy.about}
            </a>
            <a
              href="#my-bookings"
              onClick={handleNavClick}
              className="py-2 px-2 rounded-md hover:bg-slate-50 hover:text-slate-900"
            >
              {copy.myBookings}
            </a>
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookNowClick();
            }}
            className="w-full py-2.5 px-4 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors"
          >
            {copy.bookService}
          </button>
        </div>
      )}
    </header>
  );
}
