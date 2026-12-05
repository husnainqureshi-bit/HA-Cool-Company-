import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Phone, User } from 'lucide-react';
import { WHATSAPP_CONTACTS, getWhatsAppUrl } from '../data/services';
import { BRAND_LOGO_PATH, SiteCopy } from '../data/translations';
import { WhatsAppIcon } from './WhatsAppIcon';
import { playTapSound } from '../utils/soundEffects';

interface FoundersPortraitPairProps {
  copy: SiteCopy['owner'];
  onBookClick: () => void;
}

interface FoundersDetailsPanelProps {
  copy: SiteCopy['owner'];
  onBookClick: () => void;
}

const OWNER_IMAGE_PATH = '/assets/brand/founder-portrait.jpg';
const PARTNER_IMAGE_PATH = '/assets/brand/partner-portrait.jpg';

export function FoundersPortraitPair({ copy, onBookClick }: FoundersPortraitPairProps) {
  const [ownerImgFailed, setOwnerImgFailed] = useState(false);
  const [partnerImgFailed, setPartnerImgFailed] = useState(false);

  const husnainPrimary = WHATSAPP_CONTACTS[0];
  const husnainSecondary = WHATSAPP_CONTACTS[1];
  const partnerContact = WHATSAPP_CONTACTS[2];

  return (
    <div className="grid grid-cols-2 gap-3.5 sm:gap-6 max-w-2xl mx-auto items-stretch">
      {/* Owner: Husnain */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -3 }}
        className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-4 shadow-xs flex flex-col justify-between"
      >
        <div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-slate-100 border border-slate-200">
            {!ownerImgFailed ? (
              <motion.img
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                src={OWNER_IMAGE_PATH}
                alt="Husnain, Owner and Managing Partner of HA Cool"
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setOwnerImgFailed(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-slate-100">
                <User className="w-8 h-8 text-slate-400 mb-1.5" />
                <span className="text-xs font-medium text-slate-600">Husnain · HA Cool</span>
              </div>
            )}

            <img
              src={BRAND_LOGO_PATH}
              alt="HA Cool Emblem"
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute bottom-2 right-2 w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border-2 border-white shadow-sm"
            />
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-100">
            <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">Husnain</h3>
            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug line-clamp-2">
              {copy.role}
            </p>
          </div>
        </div>

        <div className="mt-2.5 space-y-1.5">
          <a
            href={getWhatsAppUrl(
              'Assalam-o-Alaikum Husnain, mujhe HA Cool AC/Fridge service ya market rate confirm karna hai.',
              husnainPrimary.raw
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playTapSound()}
            dir="ltr"
            className="flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-[11px] sm:text-xs font-mono font-semibold transition-colors"
          >
            <span className="inline-flex items-center gap-1 truncate">
              <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span className="truncate">{husnainPrimary.display}</span>
            </span>
            <Phone className="w-3 h-3 text-emerald-700 shrink-0 hidden sm:inline" />
          </a>
          <a
            href={getWhatsAppUrl(
              'Assalam-o-Alaikum Husnain, mujhe HA Cool AC/Fridge service ya market rate confirm karna hai.',
              husnainSecondary.raw
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playTapSound()}
            dir="ltr"
            className="flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-emerald-50 text-slate-800 hover:text-emerald-900 border border-slate-200 hover:border-emerald-200 text-[11px] sm:text-xs font-mono font-semibold transition-colors"
          >
            <span className="inline-flex items-center gap-1 truncate">
              <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span className="truncate">{husnainSecondary.display}</span>
            </span>
            <Phone className="w-3 h-3 text-slate-500 shrink-0 hidden sm:inline" />
          </a>
          <button
            type="button"
            onClick={() => {
              playTapSound();
              onBookClick();
            }}
            className="w-full flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>{copy.cta}</span>
            <ArrowRight className="w-3 h-3 shrink-0" />
          </button>
        </div>
      </motion.div>

      {/* Partner: Aleesh Khan */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -3 }}
        className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-4 shadow-xs flex flex-col justify-between"
      >
        <div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-slate-100 border border-slate-200">
            {!partnerImgFailed ? (
              <motion.img
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                src={PARTNER_IMAGE_PATH}
                alt="Aleesh Khan, HA Cool Operations and Technical Partner"
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setPartnerImgFailed(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-slate-100">
                <User className="w-8 h-8 text-slate-400 mb-1.5" />
                <span className="text-xs font-medium text-slate-600">
                  {copy.partnerName} · HA Cool
                </span>
              </div>
            )}

            <img
              src={BRAND_LOGO_PATH}
              alt="HA Cool Emblem"
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute bottom-2 right-2 w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border-2 border-white shadow-sm"
            />
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-100">
            <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
              {copy.partnerName}
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug line-clamp-2">
              {copy.partnerRole}
            </p>
          </div>
        </div>

        <div className="mt-2.5 space-y-1.5">
          <a
            href={getWhatsAppUrl(
              'Assalam-o-Alaikum Aleesh Khan, mujhe HA Cool AC/Fridge service ya market rate confirm karna hai.',
              partnerContact.raw
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playTapSound()}
            dir="ltr"
            className="flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-[11px] sm:text-xs font-mono font-semibold transition-colors"
          >
            <span className="inline-flex items-center gap-1 truncate">
              <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span className="truncate">{partnerContact.display}</span>
            </span>
            <Phone className="w-3 h-3 text-emerald-700 shrink-0 hidden sm:inline" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export function FoundersDetailsPanel({ copy, onBookClick }: FoundersDetailsPanelProps) {
  const husnainPrimary = WHATSAPP_CONTACTS[0];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-5">
      <div>
        <p className="text-xs font-semibold text-sky-700 mb-1.5">{copy.kicker}</p>
        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          {copy.heading}
        </h3>
        <div className="mt-2.5 h-0.5 w-16 rounded-full bg-gradient-to-r from-sky-600 to-emerald-500" />
        <p className="mt-3 text-sm text-slate-600 leading-relaxed">{copy.bio}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-200">
        {copy.points.map((pt) => (
          <div
            key={pt.title}
            className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80"
          >
            <p className="font-display text-sm font-semibold text-slate-900">{pt.title}</p>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{pt.detail}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2.5">
        <span>
          <strong className="text-slate-900">Office &amp; Workshop:</strong> Saddar Karachi, Near Jahangir Park (جہانگیر پارک)
        </span>
        <a
          href="mailto:hacoolofficial20277@gmail.com"
          onClick={() => playTapSound()}
          className="font-mono font-semibold text-sky-700 hover:text-sky-800 underline underline-offset-4"
        >
          hacoolofficial20277@gmail.com
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          onClick={() => {
            playTapSound();
            onBookClick();
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{copy.cta}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <a
          href={getWhatsAppUrl(
            'Assalam-o-Alaikum HA Cool team, mujhe AC/Fridge service ya rate confirm karna hai.',
            husnainPrimary.raw
          )}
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
  );
}
