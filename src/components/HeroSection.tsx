import { useState } from 'react';
import { ArrowRight, Globe, Wind } from 'lucide-react';
import { SUPPORTED_BRANDS } from '../data/services';
import { SiteCopy } from '../data/translations';
import { Language } from '../types/booking';

interface HeroSectionProps {
  language: Language;
  copy: SiteCopy['hero'];
  languageBar: SiteCopy['languageBar'];
  onLanguageChange: (lang: Language) => void;
  onReplayIntro: () => void;
  onScheduleClick: () => void;
  onTrackClick: () => void;
}

const LANG_OPTIONS: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'roman', label: 'Roman Urdu' },
  { id: 'ur', label: 'اردو' },
];

export function HeroSection({
  language,
  copy,
  languageBar,
  onLanguageChange,
  onReplayIntro,
  onScheduleClick,
  onTrackClick,
}: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <Globe className="w-3.5 h-3.5 text-sky-700" />
              {languageBar.label}
            </span>
            <div className="inline-flex items-center gap-1 p-0.5 bg-slate-200/70 rounded-lg">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onLanguageChange(opt.id)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === opt.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onReplayIntro}
            className="text-xs font-medium text-sky-700 hover:text-sky-900 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
          >
            {languageBar.replayIntro}
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-medium tracking-wide text-sky-700 mb-4">
                {copy.kicker}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]">
                {copy.headline}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {copy.subtext}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onScheduleClick}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 cursor-pointer"
                >
                  {copy.ctaPrimary}
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onTrackClick}
                  className="inline-flex items-center px-5 py-3 text-sm font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 cursor-pointer"
                >
                  {copy.ctaSecondary}
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200">
              <p className="text-xs font-medium text-slate-500 mb-2">
                {copy.brandsLabel}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {SUPPORTED_BRANDS.join(' · ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!heroImgFailed ? (
                <img
                  src="/assets/images/split_ac_hotel.jpg"
                  alt="Wall-mounted DC inverter split air conditioner unit operating cleanly at 17 degrees"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-sky-50">
                  <Wind className="w-10 h-10 text-sky-700 mb-3" />
                  <p className="font-display text-lg font-semibold text-slate-800">
                    HA Cool — A/C Regeneration
                  </p>
                  <p className="text-sm text-slate-500 mt-1 max-w-xs">
                    {copy.imageCaption}
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-5 sm:p-6">
                <p className="text-sm font-medium text-white">
                  {copy.imageCaption}
                </p>
                <p className="text-xs text-slate-200 mt-1">
                  {copy.imageSubcaption}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-slate-200 pt-8">
          {copy.metrics.map((item) => (
            <div key={item.label} className="px-2">
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-slate-900">
                {item.value}
              </p>
              <p className="text-sm font-semibold text-slate-800 mt-1">{item.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
