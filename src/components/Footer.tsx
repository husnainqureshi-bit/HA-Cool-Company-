import { getWhatsAppUrl } from '../data/services';
import { BRAND_LOGO_PATH, SiteCopy } from '../data/translations';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  copy: SiteCopy['footer'];
  navCopy: SiteCopy['nav'];
}

export function Footer({ copy, navCopy }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3 font-display text-xl font-bold tracking-tight text-white">
              <img
                src={BRAND_LOGO_PATH}
                alt="HA Cool Logo"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-slate-700"
              />
              <span>HA Cool</span>
            </a>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-sm">
              {copy.tagline}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-white">{copy.navHeading}</p>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {navCopy.services}
                </a>
              </li>
              <li>
                <a href="#rate-list" className="hover:text-white transition-colors">
                  {navCopy.rates}
                </a>
              </li>
              <li>
                <a href="#maintenance-plans" className="hover:text-white transition-colors">
                  {navCopy.plans}
                </a>
              </li>
              <li>
                <a href="#about-owner" className="hover:text-white transition-colors">
                  {navCopy.about}
                </a>
              </li>
              <li>
                <a href="#my-bookings" className="hover:text-white transition-colors">
                  {navCopy.myBookings}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="font-semibold text-white">{copy.deskHeading}</p>
            <p className="text-slate-400">{copy.cities}</p>
            <p className="text-slate-400">{copy.hours}</p>
            <p className="text-slate-400 font-mono tabular-nums">{copy.hotline}</p>
            <p className="text-slate-400">{copy.support}</p>
            <div className="pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{copy.whatsappLabel}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>{copy.copyright}</p>
          <p>{copy.warrantyTag}</p>
        </div>
      </div>
    </footer>
  );
}
