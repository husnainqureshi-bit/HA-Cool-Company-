import { motion } from 'motion/react';
import { ArrowRight, Globe } from 'lucide-react';
import { BRAND_LOGO_PATH } from '../data/translations';
import { Language } from '../types/booking';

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
    description: 'Asaan Roman Urdu mein AC service aur booking dekhein',
  },
  {
    id: 'ur',
    name: 'Urdu',
    nativeLabel: 'اردو',
    description: 'اے سی سروس اور آن لائن بُکنگ مکمل اردو میں دیکھیں',
    dir: 'rtl',
  },
];

export function WelcomeIntro({ onSelectLanguage }: WelcomeIntroProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-heading"
    >
      <div className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 sm:p-10 text-center my-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.82, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-sky-700/20 shadow-lg bg-slate-100"
        >
          <img
            src={BRAND_LOGO_PATH}
            alt="HA Cool A/C Regeneration Logo"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-110"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6"
        >
          <p className="text-sm font-semibold text-sky-700">
            Assalam-o-Alaikum · السلام علیکم
          </p>

          <h1
            id="welcome-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]"
          >
            Welcome to HA Cool
          </h1>

          <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
            A/C Regeneration, Jet-Wash Servicing &amp; Maintenance across Pakistan.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 pt-6 border-t border-slate-200"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 mb-4">
            <Globe className="w-4 h-4 text-sky-700" />
            <span>
              Choose your comfortable language · Apni pasandeeda zaban chunein
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            {LANGUAGE_CHOICES.map((choice) => (
              <button
                key={choice.id}
                type="button"
                dir={choice.dir ?? 'ltr'}
                onClick={() => onSelectLanguage(choice.id)}
                className="group flex flex-col justify-between p-4 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-sky-50 hover:border-sky-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-bold text-slate-900 group-hover:text-sky-800">
                      {choice.nativeLabel}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-700 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {choice.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
