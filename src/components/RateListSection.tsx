import { useState } from 'react';
import { motion } from 'motion/react';
import { Info } from 'lucide-react';
import {
  FRIDGE_AND_LABOR_RATES,
  GAS_RATES,
  WHATSAPP_CONTACTS,
  getWhatsAppUrl,
} from '../data/services';
import { SiteCopy } from '../data/translations';
import { Language } from '../types/booking';
import { WhatsAppIcon } from './WhatsAppIcon';
import { playSwitchSound, playTapSound } from '../utils/soundEffects';

interface RateListSectionProps {
  language: Language;
  copy: SiteCopy['rateList'];
}

export function RateListSection({ language, copy }: RateListSectionProps) {
  const [activeTab, setActiveTab] = useState<'gas' | 'parts'>('gas');

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6">
        <div className="max-w-2xl">
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            {copy.heading}
          </h3>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            {copy.subtext}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Rate list category"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-lg self-start md:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'gas'}
            onClick={() => {
              playSwitchSound();
              setActiveTab('gas');
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'gas'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {copy.gasTab}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'parts'}
            onClick={() => {
              playSwitchSound();
              setActiveTab('parts');
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'parts'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {copy.partsTab}
          </button>
        </div>
      </div>

      <div className="mb-5 rounded-xl border border-slate-200 bg-white p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-semibold text-slate-900">
              {copy.gasPolicyTitle}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              {copy.gasPolicyDesc}
            </p>
          </div>
        </div>

        <a
          href={getWhatsAppUrl('Assalam-o-Alaikum HA Cool, mujhe aaj ke gas aur AC/Fridge parts ke original rates confirm karne hain.')}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playTapSound()}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>{copy.whatsappBtn}</span>
        </a>
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="overflow-x-auto rounded-xl border border-slate-200 bg-white"
      >
        {activeTab === 'gas' ? (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-5">{copy.colGasType}</th>
                <th className="py-3 px-5">{copy.colPackaging}</th>
                <th className="py-3 px-5">{copy.colMarketRate}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {GAS_RATES.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-5 font-mono font-semibold text-slate-900 whitespace-nowrap">
                    {row.gasType}
                  </td>
                  <td className="py-3 px-5 text-slate-700">{row.packaging}</td>
                  <td className="py-3 px-5 font-mono tabular-nums font-semibold text-slate-900">
                    {row.priceLabel}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-5">{copy.colPartItem}</th>
                <th className="py-3 px-5">{copy.colCategory}</th>
                <th className="py-3 px-5">{copy.colApproxRate}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {FRIDGE_AND_LABOR_RATES.map((row) => {
                const itemLabel =
                  language === 'ur'
                    ? row.itemUr
                    : language === 'roman'
                      ? row.itemRoman
                      : row.itemEn;
                const catLabel =
                  language === 'ur'
                    ? row.categoryUr
                    : language === 'roman'
                      ? row.categoryRoman
                      : row.categoryEn;

                return (
                  <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-5 font-medium text-slate-900">
                      {itemLabel}
                    </td>
                    <td className="py-3 px-5 text-xs text-slate-500 whitespace-nowrap">
                      {catLabel}
                    </td>
                    <td className="py-3 px-5 font-mono tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                      {row.priceLabel}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </motion.div>

      <div className="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs text-slate-600">
        <p>{copy.marketFluctuationNote}</p>
        <div className="flex flex-wrap items-center gap-3 shrink-0" dir="ltr">
          {WHATSAPP_CONTACTS.map((contact) => (
            <a
              key={contact.id}
              href={getWhatsAppUrl('Assalam-o-Alaikum HA Cool, mujhe aaj ka original market rate confirm karna hai.', contact.raw)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playTapSound()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200 hover:border-emerald-400 font-mono font-semibold text-emerald-800 transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-700" />
              <span>{contact.display}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
