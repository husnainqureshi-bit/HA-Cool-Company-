import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Globe, Sparkles, User } from 'lucide-react';
import { BRAND_LOGO_PATH } from '../data/translations';
import { Language } from '../types/booking';
import { playTapSound, playWelcomeChime } from '../utils/soundEffects';

interface WelcomeIntroProps {
  initialName?: string;
  onComplete: (lang: Language, visitorName: string) => void;
}

const LANGUAGE_CHOICES: {
  id: Language;
  nativeLabel: string;
  description: string;
  dir?: 'rtl' | 'ltr';
}[] = [
  {
    id: 'en',
    nativeLabel: 'English',
    description: 'Browse services, fixed PKR rates & book online in English',
  },
  {
    id: 'roman',
    nativeLabel: 'Roman Urdu',
    description: 'Asaan Roman Urdu mein AC & Fridge service aur booking dekhein',
  },
  {
    id: 'ur',
    nativeLabel: 'اردو',
    description: 'اے سی اور فریج سروس اور آن لائن بُکنگ مکمل اردو میں دیکھیں',
    dir: 'rtl',
  },
];

const GREETING_WORDS = ['Welcome', 'to', 'HA', 'Cool'];

const PERSONAL_THANK_YOU: Record<
  Language,
  {
    withName: (name: string) => string;
    noName: string;
    subtext: string;
    enterBtn: string;
  }
> = {
  en: {
    withName: (name) => `Thank you for visiting, ${name}!`,
    noName: 'Thank you for visiting HA Cool!',
    subtext:
      'We truly appreciate your time — preparing your luxury AC & Refrigerator experience now.',
    enterBtn: 'Enter HA Cool',
  },
  roman: {
    withName: (name) => `Tashreef laane ka shukriya, ${name}!`,
    noName: 'HA Cool par tashreef laane ka shukriya!',
    subtext:
      'Aapke qeemti waqt ka behad shukriya — aapke AC aur Fridge ki behtareen service ke liye hum hazir hain.',
    enterBtn: 'Website Open Karein',
  },
  ur: {
    withName: (name) => `تشریف لانے کا شکریہ، ${name}!`,
    noName: 'ایچ اے کول تشریف لانے کا شکریہ!',
    subtext:
      'آپ کے قیمتی وقت کا بے حد شکریہ — آپ کے اے سی اور فریج کی بہترین دیکھ بھال ہماری ذمہ داری ہے۔',
    enterBtn: 'ویب سائٹ کھولیں',
  },
};

export function WelcomeIntro({ initialName = '', onComplete }: WelcomeIntroProps) {
  const [visitorName, setVisitorName] = useState<string>(initialName);
  const [pickedLang, setPickedLang] = useState<Language | null>(null);

  const trimmedName = visitorName.trim();

  useEffect(() => {
    if (!pickedLang) return;
    const timer = window.setTimeout(() => {
      onComplete(pickedLang, trimmedName);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [pickedLang, trimmedName, onComplete]);

  const handleLanguagePick = (lang: Language) => {
    playWelcomeChime();
    setPickedLang(lang);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.01 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 bg-slate-950/95 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-heading"
    >
      <div
        className="relative w-full max-w-2xl max-h-[94vh] overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 text-white shadow-2xl p-5 sm:p-9 text-center my-auto"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 0%, rgba(14, 165, 233, 0.18), transparent 58%)',
        }}
      >
        <div className="relative mx-auto w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-dashed border-sky-400/45"
          />
          <motion.div
            aria-hidden="true"
            animate={{ rotate: -360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2 rounded-full border border-sky-300/25"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-sky-400/45 shadow-xl bg-slate-800"
          >
            <img
              src={BRAND_LOGO_PATH}
              alt="HA Cool A/C Regeneration Logo"
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-110"
            />
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          {!pickedLang ? (
            <motion.div
              key="welcome-step-choose"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="relative mt-5"
            >
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.08 }}
                className="text-xs sm:text-sm font-semibold tracking-wide text-sky-400"
              >
                Assalam-o-Alaikum · السلام علیکم
              </motion.p>

              <h1
                id="welcome-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance] flex flex-wrap items-center justify-center gap-x-2.5"
              >
                {GREETING_WORDS.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.38,
                      delay: 0.14 + idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
                AC &amp; Refrigerator Regeneration, Servicing, Copper Brazing &amp; Maintenance across Pakistan.
              </p>

              {/* Personalized Visitor Name Prompt */}
              <div className="mt-5 max-w-md mx-auto text-left">
                <label
                  htmlFor="visitor-name-input"
                  className="block text-xs font-medium text-sky-300 mb-1.5 text-center"
                >
                  What is your name? · Aapka naam kia hai?
                </label>
                <div className="relative flex items-center">
                  <User className="w-4 h-4 text-sky-400 absolute left-3.5 pointer-events-none" />
                  <input
                    id="visitor-name-input"
                    type="text"
                    maxLength={40}
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="Enter your name (e.g. Ali, Hamza, Ayesha)..."
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-950/90 border border-slate-700 focus:border-sky-400 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/40 transition-colors"
                  />
                </div>
              </div>

              <div className="relative mt-6 pt-5 border-t border-slate-800">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 mb-3.5">
                  <Globe className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>
                    Choose your comfortable language · Apni pasandeeda zaban chunein
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                  {LANGUAGE_CHOICES.map((choice) => (
                    <motion.button
                      key={choice.id}
                      type="button"
                      dir={choice.dir ?? 'ltr'}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleLanguagePick(choice.id)}
                      className="group flex flex-col justify-between p-3.5 sm:p-4 rounded-xl border border-slate-800 bg-slate-950/75 hover:bg-sky-950/50 hover:border-sky-500 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-base font-bold text-white group-hover:text-sky-300">
                            {choice.nativeLabel}
                          </span>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-400 shrink-0 transition-transform group-hover:translate-x-0.5" />
                        </div>
                        <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                          {choice.description}
                        </p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="welcome-step-greet"
              dir={pickedLang === 'ur' ? 'rtl' : 'ltr'}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative mt-6 py-4 space-y-4"
            >
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 240, damping: 16 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-xs font-semibold"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>HA Cool · Pakistan</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight [text-wrap:balance]"
              >
                {trimmedName
                  ? PERSONAL_THANK_YOU[pickedLang].withName(trimmedName)
                  : PERSONAL_THANK_YOU[pickedLang].noName}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="text-sm sm:text-base text-slate-300 max-w-md mx-auto leading-relaxed"
              >
                {PERSONAL_THANK_YOU[pickedLang].subtext}
              </motion.p>

              {/* Smooth auto-progress bar */}
              <div className="max-w-xs mx-auto pt-2">
                <div className="h-1 w-full rounded-full bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 2.1, ease: 'linear' }}
                    style={{ originX: pickedLang === 'ur' ? 1 : 0 }}
                    className="h-full w-full bg-gradient-to-r from-sky-400 to-emerald-400"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    playTapSound();
                    onComplete(pickedLang, trimmedName);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors cursor-pointer"
                >
                  <span>{PERSONAL_THANK_YOU[pickedLang].enterBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
