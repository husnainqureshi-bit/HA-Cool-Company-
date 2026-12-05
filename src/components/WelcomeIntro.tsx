import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Globe, Sparkles, User } from 'lucide-react';
import { BRAND_LOGO_PATH } from '../data/translations';
import { Language } from '../types/booking';
import { playSwitchSound, playTapSound, playWelcomeChime } from '../utils/soundEffects';

interface WelcomeIntroProps {
  initialName?: string;
  onComplete: (lang: Language, visitorName: string) => void;
}

type IntroStep = 'name' | 'celebrate' | 'language' | 'entering';

const LANGUAGE_CHOICES: {
  id: Language;
  nativeLabel: string;
  description: string;
  dir?: 'rtl' | 'ltr';
}[] = [
  {
    id: 'en',
    nativeLabel: 'English',
    description: 'Browse services, gas & part benchmarks & book online in English',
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

const BURST_PARTICLES = [
  { angle: 0, dist: 72, color: 'bg-sky-300' },
  { angle: 45, dist: 84, color: 'bg-emerald-300' },
  { angle: 90, dist: 70, color: 'bg-cyan-200' },
  { angle: 135, dist: 82, color: 'bg-sky-400' },
  { angle: 180, dist: 74, color: 'bg-emerald-300' },
  { angle: 225, dist: 84, color: 'bg-sky-200' },
  { angle: 270, dist: 72, color: 'bg-cyan-300' },
  { angle: 315, dist: 80, color: 'bg-emerald-400' },
];

const ENTER_COPY: Record<
  Language,
  {
    title: (name: string) => string;
    subtitle: string;
    btn: string;
  }
> = {
  en: {
    title: (name) => `Thank you for visiting, ${name}!`,
    subtitle: 'Opening HA Cool Karachi — luxury AC & Refrigerator care on your schedule.',
    btn: 'Enter HA Cool',
  },
  roman: {
    title: (name) => `Tashreef laane ka shukriya, ${name}!`,
    subtitle: 'HA Cool Karachi khul raha hai — aapke AC aur Fridge ki premium service.',
    btn: 'Website Open Karein',
  },
  ur: {
    title: (name) => `تشریف لانے کا شکریہ، ${name}!`,
    subtitle: 'ایچ اے کول کراچی کھل رہا ہے — آپ کے اے سی اور فریج کی بہترین سروس۔',
    btn: 'ویب سائٹ کھولیں',
  },
};

export function WelcomeIntro({ initialName = '', onComplete }: WelcomeIntroProps) {
  const [step, setStep] = useState<IntroStep>('name');
  const [visitorName, setVisitorName] = useState<string>(initialName);
  const [nameError, setNameError] = useState<string | null>(null);
  const [shakeCount, setShakeCount] = useState<number>(0);
  const [pickedLang, setPickedLang] = useState<Language>('en');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const trimmedName = visitorName.trim();

  // Auto-advance from post-name celebration into language selection
  useEffect(() => {
    if (step !== 'celebrate') return;
    const timer = window.setTimeout(() => {
      playSwitchSound();
      setStep('language');
    }, 1750);
    return () => window.clearTimeout(timer);
  }, [step]);

  // Auto-enter website smoothly after choosing comfortable language
  useEffect(() => {
    if (step !== 'entering') return;
    const timer = window.setTimeout(() => {
      onComplete(pickedLang, trimmedName);
    }, 1350);
    return () => window.clearTimeout(timer);
  }, [step, pickedLang, trimmedName, onComplete]);

  const handleNameSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (trimmedName.length < 2) {
      playTapSound();
      setNameError('Please enter your name first · Baraye meharbani apna naam zaroor likhein');
      setShakeCount((prev) => prev + 1);
      nameInputRef.current?.focus();
      return;
    }
    setNameError(null);
    playWelcomeChime();
    setStep('celebrate');
  };

  const handleLanguagePick = (lang: Language) => {
    playWelcomeChime();
    setPickedLang(lang);
    setStep('entering');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 bg-slate-950/96 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-heading"
    >
      <div
        className="relative w-full max-w-2xl max-h-[94vh] overflow-y-auto rounded-2xl border border-slate-800/90 bg-slate-900 text-white shadow-2xl p-5 sm:p-9 text-center my-auto overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 0%, rgba(14, 165, 233, 0.2), transparent 60%)',
        }}
      >
        {/* Soft-Edge Ambient Continuous Loop Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 88% 88% at 50% 45%, rgba(0,0,0,1) 30%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0) 100%)',
            maskImage:
              'radial-gradient(ellipse 88% 88% at 50% 45%, rgba(0,0,0,1) 30%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0) 100%)',
          }}
        >
          <svg
            viewBox="0 0 600 420"
            preserveAspectRatio="none"
            className="w-full h-full opacity-[0.26]"
          >
            <path
              d="M -40 120 C 120 40, 260 220, 420 90 C 500 30, 560 110, 640 70"
              fill="none"
              stroke="#0ea5e9"
              strokeWidth="1.6"
            />
            <path
              d="M -40 310 C 110 380, 280 200, 450 320 C 520 365, 580 270, 640 310"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.5"
            />
            <motion.path
              d="M -40 120 C 120 40, 260 220, 420 90 C 500 30, 560 110, 640 70"
              fill="none"
              stroke="#bae6fd"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="48 170"
              animate={{ strokeDashoffset: [0, -436] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
            />
            <motion.path
              d="M -40 310 C 110 380, 280 200, 450 320 C 520 365, 580 270, 640 310"
              fill="none"
              stroke="#6ee7b7"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="36 160"
              animate={{ strokeDashoffset: [0, 392] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'linear' }}
            />
          </svg>
        </div>

        {/* Center Logo Emblem with Continuous Orbital Rings */}
        <div className="relative z-10 mx-auto w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-dashed border-sky-400/55"
          />
          <motion.div
            aria-hidden="true"
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2 rounded-full border border-emerald-300/30"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.84 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-sky-400/50 shadow-xl bg-slate-800"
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
          {/* STEP 1: Mandatory Name Popup with Loop Animations */}
          {step === 'name' && (
            <motion.div
              key="step-name"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mt-4"
            >
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-sky-400">
                Assalam-o-Alaikum · السلام علیکم
              </p>

              <h1
                id="welcome-heading"
                className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance] flex flex-wrap items-center justify-center gap-x-2"
              >
                {GREETING_WORDS.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.1 + idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              <p className="mt-1.5 text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
                Only For Karachi · AC &amp; Refrigerator Regeneration, Servicing &amp; Maintenance.
              </p>

              {/* Glowing Loop Card for Mandatory Visitor Name */}
              <form onSubmit={handleNameSubmit} className="mt-6 max-w-md mx-auto">
                <motion.div
                  key={shakeCount}
                  animate={shakeCount > 0 ? { x: [0, -7, 7, -5, 5, 0] } : undefined}
                  transition={{ duration: 0.35 }}
                  className="relative p-[1.5px] rounded-2xl overflow-hidden bg-slate-800 shadow-lg"
                >
                  {/* Continuous Looping Halo Sweep Around Name Input Box */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
                    className="absolute -inset-[90%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(56,189,248,0.85)_70deg,rgba(52,211,153,0.75)_130deg,transparent_210deg)]"
                  />

                  <div className="relative rounded-[15px] bg-[#0B1324] p-4 sm:p-5 text-left space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="visitor-name-input"
                        className="text-xs sm:text-sm font-semibold text-sky-300"
                      >
                        What is your name? · Aapka naam kia hai?
                      </label>
                      <span className="text-[11px] font-medium text-emerald-300 shrink-0">
                        Required *
                      </span>
                    </div>

                    <div className="relative flex items-center">
                      <User className="w-4 h-4 text-sky-400 absolute left-3.5 pointer-events-none" />
                      <input
                        ref={nameInputRef}
                        id="visitor-name-input"
                        type="text"
                        autoFocus
                        maxLength={40}
                        value={visitorName}
                        onChange={(e) => {
                          setVisitorName(e.target.value);
                          if (nameError && e.target.value.trim().length >= 2) {
                            setNameError(null);
                          }
                        }}
                        placeholder="Apna naam likhein (e.g. Ali, Hamza, Ayesha)..."
                        className="w-full pl-10 pr-4 py-3 text-sm bg-slate-950 border border-slate-700/90 focus:border-sky-400 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/40 transition-colors"
                      />
                    </div>

                    {nameError && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs font-medium text-amber-300"
                      >
                        {nameError}
                      </motion.p>
                    )}

                    <motion.button
                      type="submit"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 hover:from-sky-300 hover:to-cyan-200 text-slate-950 text-sm font-bold shadow-md transition-all cursor-pointer"
                    >
                      <span>Confirm Name &amp; Continue · Naam Confirm Karein</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </motion.button>
                  </div>
                </motion.div>
              </form>
            </motion.div>
          )}

          {/* STEP 2: Beautiful Animated Celebration Effect Immediately After Name Submit */}
          {step === 'celebrate' && (
            <motion.div
              key="step-celebrate"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mt-6 py-6 space-y-4"
            >
              {/* Expanding Luminous Rings & Radiating Sparkle Particles */}
              <div className="relative h-20 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.4, opacity: 0.9 }}
                  animate={{ scale: 2.2, opacity: 0 }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                  className="absolute w-16 h-16 rounded-full border-2 border-sky-400/70"
                />
                <motion.div
                  initial={{ scale: 0.4, opacity: 0.8 }}
                  animate={{ scale: 1.85, opacity: 0 }}
                  transition={{ duration: 1.4, delay: 0.35, repeat: Infinity, ease: 'easeOut' }}
                  className="absolute w-16 h-16 rounded-full border border-emerald-400/70"
                />

                {BURST_PARTICLES.map((p) => {
                  const rad = (p.angle * Math.PI) / 180;
                  return (
                    <motion.span
                      key={p.angle}
                      initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                      animate={{
                        x: Math.cos(rad) * p.dist,
                        y: Math.sin(rad) * p.dist,
                        scale: [0, 1.2, 0],
                        opacity: [1, 0.95, 0],
                      }}
                      transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute w-2 h-2 rounded-full ${p.color}`}
                    />
                  );
                })}

                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                  className="relative w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center text-emerald-300 shadow-lg"
                >
                  <CheckCircle2 className="w-7 h-7" />
                </motion.div>
              </div>

              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.35 }}
                className="font-display text-2xl sm:text-4xl font-bold bg-gradient-to-r from-white via-sky-200 to-emerald-200 bg-clip-text text-transparent"
              >
                Assalam-o-Alaikum, {trimmedName}!
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.24, duration: 0.35 }}
                className="text-sm text-slate-300 max-w-md mx-auto"
              >
                Thank you for visiting HA Cool Karachi · Tashreef laane ka shukriya!
              </motion.p>

              <div className="max-w-xs mx-auto pt-1">
                <div className="h-1 w-full rounded-full bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.65, ease: 'linear' }}
                    style={{ originX: 0 }}
                    className="h-full w-full bg-gradient-to-r from-sky-400 to-emerald-400"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Comfortable Language Selection (Only Shown AFTER Name Submit & Celebration) */}
          {step === 'language' && (
            <motion.div
              key="step-language"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mt-5 space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Welcome, {trimmedName} · Only For Karachi</span>
              </div>

              <div>
                <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-sky-300">
                  <Globe className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>
                    Choose your comfortable language · Apni pasandeeda zaban chunein
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                {LANGUAGE_CHOICES.map((choice, idx) => (
                  <motion.button
                    key={choice.id}
                    type="button"
                    dir={choice.dir ?? 'ltr'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: 0.06 * idx }}
                    whileHover={{ y: -3, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleLanguagePick(choice.id)}
                    className="group flex flex-col justify-between p-4 rounded-xl border border-slate-800 bg-slate-950/80 hover:bg-sky-950/60 hover:border-sky-400 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 shadow-xs"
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

              <button
                type="button"
                onClick={() => {
                  playTapSound();
                  setStep('name');
                }}
                className="text-xs text-slate-400 hover:text-sky-300 underline underline-offset-4 cursor-pointer"
              >
                Change Name ({trimmedName})
              </button>
            </motion.div>
          )}

          {/* STEP 4: Smooth Animated Entry Into HA Cool Website */}
          {step === 'entering' && (
            <motion.div
              key="step-entering"
              dir={pickedLang === 'ur' ? 'rtl' : 'ltr'}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mt-6 py-5 space-y-4"
            >
              <motion.div
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 240, damping: 18 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-xs font-semibold"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>HA Cool · Only For Karachi</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.3 }}
                className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight [text-wrap:balance]"
              >
                {ENTER_COPY[pickedLang].title(trimmedName)}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.16, duration: 0.3 }}
                className="text-sm sm:text-base text-slate-300 max-w-md mx-auto leading-relaxed"
              >
                {ENTER_COPY[pickedLang].subtitle}
              </motion.p>

              <div className="max-w-xs mx-auto pt-2">
                <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.25, ease: 'linear' }}
                    style={{ originX: pickedLang === 'ur' ? 1 : 0 }}
                    className="h-full w-full bg-gradient-to-r from-sky-400 to-emerald-400"
                  />
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    playTapSound();
                    onComplete(pickedLang, trimmedName);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors cursor-pointer"
                >
                  <span>{ENTER_COPY[pickedLang].btn}</span>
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
