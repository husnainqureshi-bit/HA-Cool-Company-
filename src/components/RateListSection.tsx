import { useState } from 'react';
import { Info } from 'lucide-react';
import {
  FRIDGE_AND_LABOR_RATES,
  GAS_RATES,
  WHATSAPP_DISPLAY,
  getWhatsAppUrl,
} from '../data/services';
import { SiteCopy } from '../data/translations';
import { Language } from '../types/booking';
import { WhatsAppIcon } from './WhatsAppIcon';

interface RateListSectionProps {
  language: Language;
  copy: SiteCopy['rateList'];
}

export function RateListSection({ language, copy }: RateListSectionProps) {
  const [activeTab, setActiveTab] = useState<'gas' | 'parts'>('gas');

  return (
    <section id="rate-list" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              {copy.heading}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {copy.subtext}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Rate list category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'gas'}
              onClick={() => setActiveTab('gas')}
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
              onClick={() => setActiveTab('parts')}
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

        <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                {copy.gasPolicyTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                {copy.gasPolicyDesc}
              </p>
            </div>
          </div>

          <a
            href={getWhatsAppUrl('Assalam-o-Alaikum HA Cool, mujhe aaj ke gas aur AC/Fridge parts ke original rates confirm karne hain.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>{copy.whatsappBtn}</span>
          </a>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          {activeTab === 'gas' ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-5">{copy.colGasType}</th>
                  <th className="py-3.5 px-5">{copy.colPackaging}</th>
                  <th className="py-3.5 px-5">{copy.colMarketRate}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {GAS_RATES.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-5 font-mono font-semibold text-slate-900 whitespace-nowrap">
                      {row.gasType}
                    </td>
                    <td className="py-3.5 px-5 text-slate-700">{row.packaging}</td>
                    <td className="py-3.5 px-5 font-mono tabular-nums font-semibold text-slate-900">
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
                  <th className="py-3.5 px-5">{copy.colPartItem}</th>
                  <th className="py-3.5 px-5">{copy.colCategory}</th>
                  <th className="py-3.5 px-5">{copy.colApproxRate}</th>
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
                      <td className="py-3.5 px-5 font-medium text-slate-900">
                        {itemLabel}
                      </td>
                      <td className="py-3.5 px-5 text-xs text-slate-500 whitespace-nowrap">
                        {catLabel}
                      </td>
                      <td className="py-3.5 px-5 font-mono tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                        {row.priceLabel}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>{copy.marketFluctuationNote}</p>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="inline-flex items-center gap-1.5 font-mono font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
