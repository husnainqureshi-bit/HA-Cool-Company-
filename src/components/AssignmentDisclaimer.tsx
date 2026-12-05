import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpenCheck, Globe, ShieldAlert, User } from 'lucide-react';
import { Language } from '../types/booking';
import { playSwitchSound, playWelcomeChime } from '../utils/soundEffects';

interface AssignmentDisclaimerProps {
  onContinue: (chosenLanguage: Language) => void;
}

const SIR_IMAGE_PATH = '/assets/brand/sir-adil-sheikhani.png';

const LANG_BUTTONS: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'roman', label: 'Roman Urdu' },
  { id: 'ur', label: 'اردو' },
];

const DISCLAIMER_COPY: Record<
  Language,
  {
    badge: string;
    heading: string;
    sirLabel: string;
    sirName: string;
    sirRole: string;
    intro: string;
    points: { title: string; text: string }[];
    readNote: string;
    continueBtn: string;
  }
> = {
  en: {
    badge: 'Academic Assignment Disclaimer',
    heading: 'Please Read Before Entering',
    sirLabel: 'Assigned & Mentored By',
    sirName: 'Sir Adil Ahmed Sheikhani',
    sirRole: 'Course Instructor & Mentor',
    intro:
      'This web application ("HA Cool — AC & Refrigerator Services, Karachi") has been created strictly as an academic assignment project assigned by our respected teacher, Sir Adil Ahmed Sheikhani, and published live for project evaluation and demonstration.',
    points: [
      {
        title: 'Assignment Demonstration Scope',
        text: 'Service metrics (5000+, 10+ years, 24/7, 30+ areas) and the Top 3 Pinned sample reviews are included to demonstrate a complete real-world service layout.',
      },
      {
        title: 'Reference Pricing Only',
        text: 'Any rates or estimates shown inside expandable sections are reference benchmarks only and are not confirmed final pricing.',
      },
      {
        title: 'Submitted By',
        text: 'Husnain & Aleesh Khan · HA Cool Assignment Build · Saddar Karachi, Near Jahangir Park.',
      },
    ],
    readNote: 'Select your comfortable language above, read carefully, and click Continue to proceed.',
    continueBtn: 'I Have Read · Continue',
  },
  roman: {
    badge: 'Assignment Work Disclaimer',
    heading: 'Website Dekhne Se Pehle Parh Lein',
    sirLabel: 'Assignment Diya Gaya Hai',
    sirName: 'Sir Adil Ahmed Sheikhani',
    sirRole: 'Mohtaram Teacher & Mentor',
    intro:
      'Yeh website ("HA Cool — AC & Refrigerator Services, Karachi") ek academic assignment project ke taur par banayi gayi hai jo hamein hamare mohtaram teacher Sir Adil Ahmed Sheikhani ki taraf se mila hai, aur isay live assignment showcase ke liye deploy kiya gaya hai.',
    points: [
      {
        title: 'Assignment Project Ka Maqsad',
        text: 'Website mein dikhaye gaye stats (5000+, 10+ saal, 24/7, 30+ areas) aur Top 3 Pinned sample reviews complete commercial layout aur trust showcase dikhane ke liye add kiye gaye hain.',
      },
      {
        title: 'Qeematein Sirf Andaazan Hain',
        text: 'Andar sections mein dikhaye gaye rates sirf reference ke liye hain — yeh confirm final prices nahi hain.',
      },
      {
        title: 'Assignment Tayyar Kunindagan',
        text: 'Husnain & Aleesh Khan · HA Cool Assignment Project · Saddar Karachi, Near Jahangir Park.',
      },
    ],
    readNote: 'Upar apni pasandeeda zaban chunein, tafseel se parhein aur phir Continue par click karein.',
    continueBtn: 'Parh Liya Hai · Continue Karein',
  },
  ur: {
    badge: 'اسائنمنٹ پروجیکٹ ڈسکلیمر',
    heading: 'ویب سائٹ دیکھنے سے پہلے ضرور پڑھیں',
    sirLabel: 'اسائنمنٹ نگران اور استاد',
    sirName: 'سر عادل احمد شیخانی',
    sirRole: 'محترم استاد اور مینٹور',
    intro:
      'یہ ویب سائٹ ("ایچ اے کول — اے سی اور فریج سروسز، کراچی") ایک تعلیمی اسائنمنٹ پروجیکٹ کے طور پر تیار کی گئی ہے جو ہمیں ہمارے محترم استاد سر عادل احمد شیخانی کی طرف سے دیا گیا ہے، اور اسے پروجیکٹ پریزنٹیشن کے لیے لائیو شائع کیا گیا ہے۔',
    points: [
      {
        title: 'اسائنمنٹ ڈیمو کی وضاحت',
        text: 'ویب سائٹ میں شامل اعداد و شمار (5000+، 10+ سال، 24/7، 30+ علاقے) اور ٹاپ 3 پن سیمپل ریویوز ایک مکمل پروفیشنل لے آؤٹ دکھانے کے لیے شامل کیے گئے ہیں۔',
      },
      {
        title: 'قیمتوں کی وضاحت',
        text: 'سروس اور ریٹ سیکشنز میں دیے گئے ریٹس صرف ریفرنس اور اندازے کے لیے ہیں، یہ حتمی کنفرم قیمتیں نہیں ہیں۔',
      },
      {
        title: 'تیار کنندگان',
        text: 'حسنین اور علیش خان · ایچ اے کول اسائنمنٹ پروجیکٹ · صدر کراچی، نزدیک جہانگیر پارک۔',
      },
    ],
    readNote: 'اوپر اپنی آسان زبان منتخب کریں، مکمل پڑھیں اور آگے بڑھنے کے لیے Continue پر کلک کریں۔',
    continueBtn: 'میں نے پڑھ لیا ہے · Continue',
  },
};

export function AssignmentDisclaimer({ onContinue }: AssignmentDisclaimerProps) {
  const [lang, setLang] = useState<Language>('en');
  const [imgFailed, setImgFailed] = useState(false);

  const copy = DISCLAIMER_COPY[lang];
  const isRtl = lang === 'ur';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[60] bg-slate-950/97 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assignment-disclaimer-heading"
    >
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        dir={isRtl ? 'rtl' : 'ltr'}
        className="relative w-full max-w-2xl max-h-[94vh] overflow-y-auto rounded-2xl border border-slate-800 bg-[#0B1324] text-white shadow-2xl p-5 sm:p-8 my-auto"
        style={{
          backgroundImage:
            'radial-gradient(circle at 85% 10%, rgba(56, 189, 248, 0.16), transparent 52%)',
        }}
      >
        {/* Top Bar: Notice Badge + 3-Language Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/90">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-semibold">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            <span>{copy.badge}</span>
          </span>

          <div className="inline-flex items-center gap-1 p-1 bg-[#070D19] rounded-lg border border-slate-800" dir="ltr">
            <Globe className="w-3.5 h-3.5 text-sky-400 mx-1.5 shrink-0" aria-hidden="true" />
            {LANG_BUTTONS.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => {
                  playSwitchSound();
                  setLang(btn.id);
                }}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  lang === btn.id
                    ? 'bg-sky-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mentor Credit Card with Sir Adil Ahmed Sheikhani's Photo */}
        <div className="mt-5 flex flex-col sm:flex-row items-center gap-4 sm:gap-5 p-4 rounded-xl bg-[#101A2F]/90 border border-slate-800">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border-2 border-sky-400/50 shadow-lg bg-slate-900 shrink-0">
            {!imgFailed ? (
              <img
                src={SIR_IMAGE_PATH}
                alt="Sir Adil Ahmed Sheikhani"
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-400">
                <User className="w-9 h-9" />
              </div>
            )}
          </div>

          <div className={`text-center ${isRtl ? 'sm:text-right' : 'sm:text-left'} min-w-0`}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
              {copy.sirLabel}
            </p>
            <h2 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
              {copy.sirName}
            </h2>
            <p className="text-xs text-emerald-300 font-medium mt-0.5">{copy.sirRole}</p>
            <h1
              id="assignment-disclaimer-heading"
              className="mt-2 font-display text-sm sm:text-base font-semibold text-slate-200"
            >
              {copy.heading}
            </h1>
          </div>
        </div>

        {/* Full Readable Disclaimer Body */}
        <div className="mt-4 space-y-3">
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{copy.intro}</p>

          <div className="grid grid-cols-1 gap-2.5 pt-1">
            {copy.points.map((pt) => (
              <div
                key={pt.title}
                className="p-3 rounded-xl bg-[#09101E]/85 border border-slate-800/90 flex items-start gap-2.5"
              >
                <BookOpenCheck className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-white">{pt.title}</p>
                  <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{pt.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Instruction & Continue Button */}
        <div className="mt-5 pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed">{copy.readNote}</p>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              playWelcomeChime();
              onContinue(lang);
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 hover:from-sky-300 hover:to-cyan-200 text-slate-950 text-xs sm:text-sm font-bold shadow-lg transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.continueBtn}</span>
            <ArrowRight className={`w-4 h-4 shrink-0 ${isRtl ? 'rotate-180' : ''}`} />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
