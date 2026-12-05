import { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, User } from 'lucide-react';
import { WHATSAPP_CONTACTS, getWhatsAppUrl } from '../data/services';
import { BRAND_LOGO_PATH, SiteCopy } from '../data/translations';
import { WhatsAppIcon } from './WhatsAppIcon';
import { playTapSound } from '../utils/soundEffects';

interface OwnerSectionProps {
  copy: SiteCopy['owner'];
  onBookClick: () => void;
}

const OWNER_IMAGE_PATH = '/assets/brand/founder-portrait.png';
const PARTNER_IMAGE_PATH = '/assets/brand/partner-portrait.jpg';

export function OwnerSection({ copy, onBookClick }: OwnerSectionProps) {
  const [ownerImgFailed, setOwnerImgFailed] = useState(false);
  const [partnerImgFailed, setPartnerImgFailed] = useState(false);

  const husnainPrimary = WHATSAPP_CONTACTS[0];
  const husnainSecondary = WHATSAPP_CONTACTS[1];
  const partnerContact = WHATSAPP_CONTACTS[2];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      <div className="lg:col-span-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-slate-100 border border-slate-200">
              {!ownerImgFailed ? (
                <img
                  src={OWNER_IMAGE_PATH}
                  alt="Husnain, Founder and Managing Partner of HA Cool"
                  referrerPolicy="no-referrer"
                  onError={() => setOwnerImgFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-slate-100">
                  <User className="w-9 h-9 text-slate-400 mb-2" />
                  <span className="text-xs font-medium text-slate-600">
                    Husnain · HA Cool
                  </span>
                </div>
              )}

              <img
                src={BRAND_LOGO_PATH}
                alt="HA Cool Emblem"
                referrerPolicy="no-referrer"
                className="absolute bottom-2 right-2 w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
              />
            </div>

            <div className="mt-3.5 pt-3 border-t border-slate-100 space-y-2.5">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Husnain
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                  {copy.role}
                </p>
              </div>

              <div className="space-y-1.5">
                <a
                  href={getWhatsAppUrl('Assalam-o-Alaikum Husnain, mujhe HA Cool AC/Fridge service ya market rate confirm karna hai.', husnainPrimary.raw)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playTapSound()}
                  dir="ltr"
                  className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-mono font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-700" />
                    {husnainPrimary.display}
                  </span>
                  <Phone className="w-3 h-3 text-emerald-700" />
                </a>
                <a
                  href={getWhatsAppUrl('Assalam-o-Alaikum Husnain, mujhe HA Cool AC/Fridge service ya market rate confirm karna hai.', husnainSecondary.raw)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playTapSound()}
                  dir="ltr"
                  className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-emerald-50 text-slate-800 hover:text-emerald-900 border border-slate-200 hover:border-emerald-200 text-xs font-mono font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-700" />
                    {husnainSecondary.display}
                  </span>
                  <Phone className="w-3 h-3 text-slate-500" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-slate-100 border border-slate-200">
              {!partnerImgFailed ? (
                <img
                  src={PARTNER_IMAGE_PATH}
                  alt="HA Cool Co-Founder and Operations Partner"
                  referrerPolicy="no-referrer"
                  onError={() => setPartnerImgFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-slate-100">
                  <User className="w-9 h-9 text-slate-400 mb-2" />
                  <span className="text-xs font-medium text-slate-600">
                    {copy.partnerName} · HA Cool
                  </span>
                </div>
              )}

              <img
                src={BRAND_LOGO_PATH}
                alt="HA Cool Emblem"
                referrerPolicy="no-referrer"
                className="absolute bottom-2 right-2 w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
              />
            </div>

            <div className="mt-3.5 pt-3 border-t border-slate-100 space-y-2.5">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  {copy.partnerName}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                  {copy.partnerRole}
                </p>
              </div>

              <div className="space-y-1.5">
                <a
                  href={getWhatsAppUrl('Assalam-o-Alaikum, mujhe HA Cool AC/Fridge service ya market rate confirm karna hai.', partnerContact.raw)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playTapSound()}
                  dir="ltr"
                  className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-mono font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-700" />
                    {partnerContact.display}
                  </span>
                  <Phone className="w-3 h-3 text-emerald-700" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="lg:col-span-6">
        <p className="text-xs font-semibold text-sky-700 mb-2">
          {copy.kicker}
        </p>
        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          {copy.heading}
        </h3>

        <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
          {copy.bio}
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-slate-200">
          {copy.points.map((pt) => (
            <div key={pt.title}>
              <p className="font-display text-sm font-semibold text-slate-900">
                {pt.title}
              </p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {pt.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              playTapSound();
              onBookClick();
            }}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            {copy.cta}
          </button>

          <a
            href={getWhatsAppUrl('Assalam-o-Alaikum HA Cool team, mujhe AC/Fridge service ya rate confirm karna hai.', husnainPrimary.raw)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playTapSound()}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>{copy.whatsappBtn}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
