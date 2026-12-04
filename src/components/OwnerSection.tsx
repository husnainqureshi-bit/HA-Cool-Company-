import { useState } from 'react';
import { User } from 'lucide-react';
import { WHATSAPP_DISPLAY, getWhatsAppUrl } from '../data/services';
import { BRAND_LOGO_PATH, SiteCopy } from '../data/translations';
import { WhatsAppIcon } from './WhatsAppIcon';

interface OwnerSectionProps {
  copy: SiteCopy['owner'];
  onBookClick: () => void;
}

const OWNER_IMAGE_PATH =
  '/assets/aistudio/file_0000000004988211a1743f7807a0ebf3_e8221b30.png';

export function OwnerSection({ copy, onBookClick }: OwnerSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about-owner" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-4">
            <div className="max-w-xs mx-auto lg:max-w-none bg-white rounded-xl border border-slate-200 p-4">
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-slate-100 border border-slate-200">
                {!imgFailed ? (
                  <img
                    src={OWNER_IMAGE_PATH}
                    alt="Husnain, Founder and Owner of HA Cool"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-100">
                    <User className="w-10 h-10 text-slate-400 mb-2" />
                    <span className="text-xs font-medium text-slate-600">
                      Husnain · HA Cool
                    </span>
                  </div>
                )}

                <img
                  src={BRAND_LOGO_PATH}
                  alt="HA Cool Emblem"
                  referrerPolicy="no-referrer"
                  className="absolute bottom-2.5 right-2.5 w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                />
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Husnain
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {copy.role}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xs font-semibold text-sky-700 mb-2">
              {copy.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              {copy.heading}
            </h2>

            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {copy.bio}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-200">
              {copy.points.map((pt) => (
                <div key={pt.title}>
                  <p className="font-display text-base font-semibold text-slate-900">
                    {pt.title}
                  </p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {pt.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBookClick}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                {copy.cta}
              </button>

              <a
                href={getWhatsAppUrl('Assalam-o-Alaikum Husnain bhai, mujhe HA Cool se AC/Fridge service ya rate confirm karna hai.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{copy.whatsappBtn}</span>
              </a>

              <span className="text-xs text-slate-500">
                {copy.directDesk}{' '}
                <span dir="ltr" className="font-mono tabular-nums text-slate-700">
                  {WHATSAPP_DISPLAY}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
