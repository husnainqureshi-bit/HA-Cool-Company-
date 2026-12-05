import { WHATSAPP_CONTACTS, getWhatsAppUrl } from '../data/services';
import { BRAND_LOGO_PATH, SiteCopy } from '../data/translations';
import { NavTarget } from './Navbar';
import { WhatsAppIcon } from './WhatsAppIcon';
import { playTapSound } from '../utils/soundEffects';

interface FooterProps {
  copy: SiteCopy['footer'];
  navCopy: SiteCopy['nav'];
  onNavigateTarget: (target: NavTarget) => void;
  onBookNowClick: () => void;
}

export function Footer({ copy, navCopy, onNavigateTarget, onBookNowClick }: FooterProps) {
  return (
    <footer className="bg-[#0B1324] text-slate-300 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-4">
            <a
              href="#top"
              onClick={() => playTapSound()}
              className="inline-flex items-center gap-3 font-display text-xl font-bold tracking-tight text-white"
            >
              <img
                src={BRAND_LOGO_PATH}
                alt="HA Cool Logo"
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-slate-700"
              />
              <span>HA Cool</span>
            </a>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-sm">
              {copy.tagline}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="font-semibold text-white">{copy.navHeading}</p>
            <ul className="space-y-1.5 text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    playTapSound();
                    onNavigateTarget('services');
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {navCopy.services}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    playTapSound();
                    onNavigateTarget('rates');
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {navCopy.rates}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    playTapSound();
                    onNavigateTarget('plans');
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {navCopy.plans}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    playTapSound();
                    onNavigateTarget('partners');
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {navCopy.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    playTapSound();
                    onBookNowClick();
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {navCopy.bookService}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-5 space-y-2.5 text-sm">
            <p className="font-semibold text-white">{copy.deskHeading}</p>
            <p className="text-slate-300 text-xs font-medium">{copy.officeLocation}</p>
            <p className="text-slate-400 text-xs">{copy.cities} · {copy.hours}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1" dir="ltr">
              {WHATSAPP_CONTACTS.map((contact) => (
                <a
                  key={contact.id}
                  href={getWhatsAppUrl('Assalam-o-Alaikum HA Cool, mujhe AC/Fridge service ya rate confirm karna hai.', contact.raw)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playTapSound()}
                  className="flex flex-col p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500 transition-colors"
                >
                  <span className="text-[11px] text-slate-400 truncate">{contact.nameEn}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-400 mt-0.5 whitespace-nowrap">
                    <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                    {contact.display}
                  </span>
                </a>
              ))}
            </div>

            <a
              href="mailto:hacoolofficial20277@gmail.com"
              onClick={() => playTapSound()}
              className="inline-block text-sky-300 hover:text-sky-200 text-xs font-medium underline underline-offset-4"
            >
              {copy.support}
            </a>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>{copy.copyright}</p>
          <p>{copy.warrantyTag}</p>
        </div>
      </div>
    </footer>
  );
}
