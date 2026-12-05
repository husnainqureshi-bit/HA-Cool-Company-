import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Calendar, Clock, Globe, Wind } from 'lucide-react';
import { SUPPORTED_BRANDS } from '../data/services';
import { SiteCopy } from '../data/translations';
import { Language } from '../types/booking';
import { CoolingLoopVisual } from './CoolingLoopVisual';
import { HeroAmbientBackdrop } from './HeroAmbientBackdrop';
import { MetricsPipeBackdrop } from './MetricsPipeBackdrop';
import { playSwitchSound, playTapSound } from '../utils/soundEffects';

interface HeroSectionProps {
  language: Language;
  visitorName?: string;
  copy: SiteCopy['hero'];
  languageBar: SiteCopy['languageBar'];
  onLanguageChange: (lang: Language) => void;
  onReplayIntro: () => void;
  onScheduleClick: () => void;
  onCheckRatesClick: () => void;
}

const LANG_OPTIONS: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'roman', label: 'Roman Urdu' },
  { id: 'ur', label: 'اردو' },
];

const REEL_IMAGES = [
  {
    src: '/assets/images/split_ac_hotel.jpg',
    alt: 'Wall-mounted DC inverter & split air conditioner cooling cleanly',
    caption: 'DC Inverter, Split & All AC Service',
  },
  {
    src: '/assets/images/fridge_service.jpg',
    alt: 'Double-door refrigerator coils, thermostat, and gasket service',
    caption: 'Refrigerator & Deep Freezer Care',
  },
  {
    src: '/assets/images/ac_outdoor_service.jpg',
    alt: 'Outdoor compressor unit and copper brazing inspection',
    caption: 'Copper Brazing, Leak Test & Gas Refill',
  },
  {
    src: '/assets/images/gree_ac.jpg',
    alt: 'Outdoor inverter condenser washed and pressure tested',
    caption: 'High-Pressure Jet Wash & Coil Care',
  },
];

function formatLiveDateTime(date: Date): { dateText: string; timeText: string } {
  const dateText = date.toLocaleDateString('en-PK', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const timeText = date.toLocaleTimeString('en-PK', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
  return { dateText, timeText };
}

export function HeroSection({
  language,
  visitorName,
  copy,
  languageBar,
  onLanguageChange,
  onReplayIntro,
  onScheduleClick,
  onCheckRatesClick,
}: HeroSectionProps) {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [visualMode, setVisualMode] = useState<'loop' | 'reel'>('loop');
  const [reelIndex, setReelIndex] = useState(0);
  const [failedReel, setFailedReel] = useState<Record<number, boolean>>({});
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const clockTimer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(clockTimer);
  }, []);

  useEffect(() => {
    const tickerTimer = window.setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % copy.kineticTags.length);
    }, 2800);
    return () => window.clearInterval(tickerTimer);
  }, [copy.kineticTags.length]);

  useEffect(() => {
    const reelTimer = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % REEL_IMAGES.length);
    }, 3400);
    return () => window.clearInterval(reelTimer);
  }, []);

  const { dateText, timeText } = formatLiveDateTime(now);

  return (
    <section
      id="top"
      className="bg-[#0B1324] text-white relative overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle at 82% 18%, rgba(56, 189, 248, 0.11), transparent 45%)',
      }}
    >
      <div className="bg-[#0F1930] border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              {languageBar.label}
            </span>
            <div className="inline-flex items-center gap-1 p-0.5 bg-[#09101E] rounded-lg border border-slate-800">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    playSwitchSound();
                    onLanguageChange(opt.id);
                  }}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === opt.id
                      ? 'bg-sky-400 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              dir="ltr"
              className="inline-flex items-center gap-2.5 px-3 py-1 rounded-lg bg-[#09101E] border border-slate-800 text-[11px] sm:text-xs font-mono tabular-nums"
            >
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Calendar className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>{dateText}</span>
              </span>
              <span className="text-slate-700" aria-hidden="true">|</span>
              <span className="inline-flex items-center gap-1.5 text-sky-300 font-semibold">
                <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>{timeText}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                playTapSound();
                onReplayIntro();
              }}
              className="text-xs font-medium text-sky-400 hover:text-sky-300 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
            >
              {languageBar.replayIntro}
            </button>
          </div>
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-7 pb-8 lg:pt-9 lg:pb-10">
        <HeroAmbientBackdrop />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              {visitorName && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs font-semibold text-emerald-300 mb-1.5"
                >
                  {language === 'ur'
                    ? `خوش آمدید، ${visitorName} — السلام علیکم`
                    : language === 'roman'
                      ? `Khush Amdeed, ${visitorName} — Assalam-o-Alaikum`
                      : `Welcome, ${visitorName} — Assalam-o-Alaikum`}
                </motion.p>
              )}

              <motion.p
                key={`${language}-kicker`}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className="text-xs font-medium tracking-wide text-sky-400 mb-2.5"
              >
                {copy.kicker}
              </motion.p>

              <motion.h1
                key={`${language}-headline`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white leading-[1.12] [text-wrap:balance]"
              >
                {copy.headline}
              </motion.h1>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                style={{ originX: 0 }}
                className="mt-2.5 h-0.5 w-24 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400"
              />

              <div className="mt-3 h-6 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${language}-${tickerIndex}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="font-mono text-xs sm:text-sm font-medium text-sky-300 truncate"
                  >
                    {copy.kineticTags[tickerIndex % copy.kineticTags.length]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <motion.p
                key={`${language}-subtext`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: 0.08 }}
                className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl"
              >
                {copy.subtext}
              </motion.p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    playTapSound();
                    onScheduleClick();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
                >
                  {copy.ctaPrimary}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <button
                  type="button"
                  onClick={() => {
                    playSwitchSound();
                    onCheckRatesClick();
                  }}
                  className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-slate-200 hover:text-white bg-[#101A2F] hover:bg-slate-800 border border-slate-700/80 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 cursor-pointer"
                >
                  {copy.ctaSecondary}
                </button>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80">
              <p className="text-[11px] font-medium text-slate-400 mb-1">
                {copy.brandsLabel}
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                {SUPPORTED_BRANDS.join(' · ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="inline-flex items-center gap-1 p-1 bg-[#101A2F] rounded-lg border border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    playSwitchSound();
                    setVisualMode('loop');
                  }}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    visualMode === 'loop'
                      ? 'bg-sky-400 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {copy.modeCycleBtn}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSwitchSound();
                    setVisualMode('reel');
                  }}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    visualMode === 'reel'
                      ? 'bg-sky-400 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {copy.modeUnitsBtn}
                </button>
              </div>
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                AC &amp; Refrigerator
              </span>
            </div>

            <div className="flex-1 min-h-[280px]">
              <AnimatePresence mode="wait">
                {visualMode === 'loop' ? (
                  <motion.div
                    key="cooling-loop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="h-full"
                  >
                    <CoolingLoopVisual language={language} compact />
                  </motion.div>
                ) : (
                  <motion.div
                    key="unit-reel"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="relative w-full h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-700/70 bg-[#101A2F]"
                  >
                    <AnimatePresence mode="wait">
                      {!failedReel[reelIndex] ? (
                        <motion.img
                          key={REEL_IMAGES[reelIndex].src}
                          src={REEL_IMAGES[reelIndex].src}
                          alt={REEL_IMAGES[reelIndex].alt}
                          loading="eager"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedReel((prev) => ({ ...prev, [reelIndex]: true }))
                          }
                          initial={{ opacity: 0.35, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0.35, scale: 0.99 }}
                          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                          className="w-full h-full object-cover object-center"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                          <Wind className="w-10 h-10 text-sky-400 mb-3" />
                          <p className="font-display text-lg font-semibold text-white">
                            HA Cool — AC &amp; Refrigerator
                          </p>
                        </div>
                      )}
                    </AnimatePresence>

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-4 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {REEL_IMAGES[reelIndex].caption}
                        </p>
                        <p className="text-xs text-slate-300 mt-0.5">
                          {copy.imageSubcaption}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {REEL_IMAGES.map((item, idx) => (
                          <button
                            key={item.src}
                            type="button"
                            aria-label={`Show slide ${idx + 1}`}
                            onClick={() => {
                              playTapSound();
                              setReelIndex(idx);
                            }}
                            className={`h-1.5 rounded-full transition-all cursor-pointer ${
                              reelIndex === idx ? 'w-6 bg-sky-400' : 'w-2 bg-slate-600'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="relative mt-6 border-t border-sky-400/15 pt-6 pb-4 px-2.5 sm:px-4 rounded-2xl overflow-hidden bg-[#0B162C]/70 shadow-[0_10px_36px_rgba(14,165,233,0.12)]">
          <MetricsPipeBackdrop />

          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {copy.metrics.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.06 * idx }}
                whileHover={{ y: -2 }}
                className="relative px-3 py-2.5 sm:px-3.5 sm:py-3 rounded-xl bg-[#0F1930]/75 border border-sky-400/15 hover:border-sky-400/40 shadow-xs transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="block w-8 h-0.5 rounded-full bg-gradient-to-r from-sky-400/80 to-cyan-200/40 mb-2"
                />
                <p className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-white">
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-sky-300 mt-0.5">
                  {item.label}
                </p>
                <p className="text-xs text-slate-300/90">{item.detail}</p>
              </motion.div>
            ))}
          </div>

          {/* 3 Clean Trust Highlights */}
          <div className="relative z-10 mt-3.5 pt-3 border-t border-slate-800/70 flex flex-wrap items-center justify-center sm:justify-between gap-2.5 text-xs font-medium text-sky-200/95">
            {copy.trustHighlights.map((highlight) => (
              <span
                key={highlight}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#0F1930]/80 border border-sky-400/20"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
                <span>{highlight}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
