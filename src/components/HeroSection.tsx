import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Globe, Volume2, VolumeX, Wind } from 'lucide-react';
import { SUPPORTED_BRANDS } from '../data/services';
import { SiteCopy } from '../data/translations';
import { Language } from '../types/booking';
import { CoolingLoopVisual } from './CoolingLoopVisual';
import { playSwitchSound, playTapSound } from '../utils/soundEffects';

interface HeroSectionProps {
  language: Language;
  soundEnabled: boolean;
  copy: SiteCopy['hero'];
  languageBar: SiteCopy['languageBar'];
  onLanguageChange: (lang: Language) => void;
  onToggleSound: () => void;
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
    alt: 'Wall-mounted DC inverter split air conditioner cooling cleanly',
    caption: 'DC Inverter & Split AC Service',
  },
  {
    src: '/assets/images/fridge_service.jpg',
    alt: 'Double-door refrigerator coils, thermostat, and gasket service',
    caption: 'Refrigerator & Deep Freezer Care',
  },
  {
    src: '/assets/images/ac_outdoor_service.jpg',
    alt: 'Outdoor compressor unit and copper brazing inspection',
    caption: 'Copper Brazing (PKR 500/Taka) & Gas',
  },
  {
    src: '/assets/images/gree_ac.jpg',
    alt: 'Outdoor inverter condenser washed and pressure tested',
    caption: 'High-Pressure Jet Wash · PKR 5,000',
  },
];

export function HeroSection({
  language,
  soundEnabled,
  copy,
  languageBar,
  onLanguageChange,
  onToggleSound,
  onReplayIntro,
  onScheduleClick,
  onCheckRatesClick,
}: HeroSectionProps) {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [visualMode, setVisualMode] = useState<'loop' | 'reel'>('loop');
  const [reelIndex, setReelIndex] = useState(0);
  const [failedReel, setFailedReel] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const tickerTimer = window.setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % copy.kineticTags.length);
    }, 3000);
    return () => window.clearInterval(tickerTimer);
  }, [copy.kineticTags.length]);

  useEffect(() => {
    const reelTimer = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % REEL_IMAGES.length);
    }, 3600);
    return () => window.clearInterval(reelTimer);
  }, []);

  return (
    <section id="top" className="bg-slate-950 text-white border-b border-slate-800 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="bg-slate-900/90 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              {languageBar.label}
            </span>
            <div className="inline-flex items-center gap-1 p-0.5 bg-slate-950 rounded-lg border border-slate-800">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    playSwitchSound();
                    onLanguageChange(opt.id);
                  }}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === opt.id
                      ? 'bg-sky-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-sky-400" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-slate-500" />
              )}
              <span>{soundEnabled ? languageBar.soundOn : languageBar.soundOff}</span>
            </button>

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

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-10 lg:pt-12 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-medium tracking-wide text-sky-400 mb-3">
                {copy.kicker}
              </p>

              <motion.h1
                key={`${language}-headline`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12] [text-wrap:balance]"
              >
                {copy.headline}
              </motion.h1>

              <div className="mt-4 h-7 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${language}-${tickerIndex}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="font-mono text-xs sm:text-sm font-medium text-sky-300 truncate"
                  >
                    {copy.kineticTags[tickerIndex % copy.kineticTags.length]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                {copy.subtext}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    playTapSound();
                    onScheduleClick();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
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
                  className="inline-flex items-center px-5 py-3 text-sm font-medium text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 cursor-pointer"
                >
                  {copy.ctaSecondary}
                </button>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-800">
              <p className="text-xs font-medium text-slate-400 mb-1.5">
                {copy.brandsLabel}
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                {SUPPORTED_BRANDS.join(' · ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="inline-flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    playSwitchSound();
                    setVisualMode('loop');
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    visualMode === 'loop'
                      ? 'bg-sky-500 text-slate-950'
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
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    visualMode === 'reel'
                      ? 'bg-sky-500 text-slate-950'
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

            <div className="flex-1 min-h-[320px]">
              <AnimatePresence mode="wait">
                {visualMode === 'loop' ? (
                  <motion.div
                    key="cooling-loop"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="h-full"
                  >
                    <CoolingLoopVisual language={language} compact />
                  </motion.div>
                ) : (
                  <motion.div
                    key="unit-reel"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="relative w-full h-full min-h-[320px] rounded-xl overflow-hidden border border-slate-800 bg-slate-900"
                  >
                    <AnimatePresence mode="wait">
                      {!failedReel[reelIndex] ? (
                        <motion.img
                          key={REEL_IMAGES[reelIndex].src}
                          src={REEL_IMAGES[reelIndex].src}
                          alt={REEL_IMAGES[reelIndex].alt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedReel((prev) => ({ ...prev, [reelIndex]: true }))
                          }
                          initial={{ opacity: 0.25, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0.25 }}
                          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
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

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-5 flex items-end justify-between gap-4">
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

        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-slate-800 pt-7">
          {copy.metrics.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 + idx * 0.06 }}
              className="px-2"
            >
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-white">
                {item.value}
              </p>
              <p className="text-sm font-semibold text-sky-300 mt-1">{item.label}</p>
              <p className="text-xs text-slate-400 mt-0.5">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
