import { motion } from 'motion/react';
import { ArrowRight, Globe } from 'lucide-react';
import { BRAND_LOGO_PATH } from '../data/translations';
import { Language } from '../types/booking';
import { playWelcomeChime } from '../utils/soundEffects';

interface WelcomeIntroProps {
  onSelectLanguage: (lang: Language) => void;
}

const LANGUAGE_CHOICES: {
  id: Language;
  name: string;
  nativeLabel: string;
  description: string;
  dir?: 'rtl' | 'ltr';
}[] = [
  {
    id: 'en',
    name: 'English',
    nativeLabel: 'English',
    description: 'Browse services, fixed PKR rates & book online in English',
  },
  {
    id: 'roman',
    name: 'Roman Urdu',
    nativeLabel: 'Roman Urdu',
    description: 'Asaan Roman Urdu mein AC & Fridge service aur booking dekhein',
  },
  {
    id: 'ur',
    name: 'Urdu',
    nativeLabel: 'اردو',
    description: 'اے سی اور فریج سروس اور آن لائن بُکنگ مکمل اردو میں دیکھیں',
    dir: 'rtl',
  },
];

const GREETING_WORDS = ['Welcome', 'to', 'HA', 'Cool'];

export function WelcomeIntro({ onSelectLanguage }: WelcomeIntroProps) {
  const handlePick = (lang: Language) => {
    playWelcomeChime();
    onSelectLanguage(lang);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-heading"
    >
      <div className="relative w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 text-white shadow-2xl p-6 sm:p-10 text-center my-auto overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-sky-500/15 blur-3xl"
        />

        <div className="relative mx-auto w-36 h-36 flex items-center justify-center">
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-dashed border-sky-400/35"
          />
          <motion.div
            aria-hidden="true"
            animate={{ rotate: -360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2 rounded-full border border-sky-300/20"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.78, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-sky-400/40 shadow-xl bg-slate-800"
          >
            <img
              src={BRAND_LOGO_PATH}
              alt="HA Cool A/C Regeneration Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-110"
            />
          </motion.div>
        </div>

        <div className="relative mt-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="text-sm font-semibold tracking-wide text-sky-400"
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
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: 0.18 + idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.42 }}
            className="mt-2.5 text-sm sm:text-base text-slate-300 max-w-lg mx-auto leading-relaxed"
          >
            AC &amp; Refrigerator Regeneration, Jet-Wash Servicing &amp; Maintenance across Pakistan.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-8 pt-6 border-t border-slate-800"
        >
          <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 mb-4">
            <Globe className="w-4 h-4 text-sky-400" />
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
                onClick={() => handlePick(choice.id)}
                className="group flex flex-col justify-between p-4 rounded-xl border border-slate-800 bg-slate-950/70 hover:bg-sky-950/50 hover:border-sky-500 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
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
        </motion.div>
      </div>
    </motion.div>
  );
}
