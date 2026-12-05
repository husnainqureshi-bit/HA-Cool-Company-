import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Language } from '../types/booking';
import { playTapSound } from '../utils/soundEffects';
import { Cooling3DLoop } from './Cooling3DLoop';

interface CoolingLoopVisualProps {
  language: Language;
  compact?: boolean;
}

const CYCLE_STAGES: Record<
  Language,
  { name: string; detail: string; temp: string }[]
> = {
  en: [
    { name: 'Evaporator Coil', detail: 'Split AC indoor evaporator coil absorbs room heat cleanly', temp: '16°C' },
    { name: 'Fridge Chamber', detail: 'Double-door refrigerator & freezer chamber hold sub-zero chill', temp: '-18°C' },
    { name: 'Compressor & Brazing', detail: 'Hermetic rotary compressor + leak-free copper taka joints', temp: '65°C' },
    { name: 'Condenser & Gas', detail: 'Condenser fan & copper coil circulating R-410A / R-134a loop', temp: '4°C' },
  ],
  roman: [
    { name: 'Evaporator Coil', detail: 'Split AC indoor evaporator coil garam hawa khench kar thandak deta hai', temp: '16°C' },
    { name: 'Fridge Chamber', detail: 'Double-door fridge aur freezer chamber ki barf-jaisi thandak', temp: '-18°C' },
    { name: 'Compressor & Brazing', detail: 'Compressor pressure aur mazboot copper brazing jor', temp: '65°C' },
    { name: 'Condenser & Gas', detail: 'Condenser fan aur copper coil mein R-410A / R-134a gas ka loop', temp: '4°C' },
  ],
  ur: [
    { name: 'ایواپوریٹر کوائل', detail: 'اسپلٹ اے سی انڈور ایواپوریٹر کوائل سے بہترین ٹھنڈک', temp: '16°C' },
    { name: 'فریج چیمبر', detail: 'ڈبل ڈور فریج اور ڈیپ فریزر کی بہترین کولنگ', temp: '-18°C' },
    { name: 'کمپریسر اور بریزنگ', detail: 'کمپریسر پریشر اور مضبوط کاپر بریزنگ ٹانکے', temp: '65°C' },
    { name: 'کنڈینسر اور گیس', detail: 'کنڈینسر فین اور کاپر کوائل میں گیس کا مسلسل سائیکل', temp: '4°C' },
  ],
};

export function CoolingLoopVisual({ language, compact = false }: CoolingLoopVisualProps) {
  const [activeStage, setActiveStage] = useState(0);
  const [useSvgFallback, setUseSvgFallback] = useState(false);
  const stages = CYCLE_STAGES[language];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % 4);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col justify-between bg-[#0B1324] text-white rounded-xl overflow-hidden border border-slate-700/70 touch-pan-y">
      {/* Top Bar: Dynamic changing °C readout (fixed 16°C on HA COOL AC removed) */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between gap-3 bg-[#101A2F] border-b border-slate-800/80">
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-sky-400 truncate">
            HA Cool · AC, Fridge, Compressor &amp; Evaporator Loop
          </p>
          <p className="font-display text-sm font-semibold text-white truncate">
            {stages[activeStage].name}
          </p>
        </div>
        <div className="shrink-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={stages[activeStage].temp}
              dir="ltr"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="inline-block font-mono tabular-nums text-sm font-bold text-sky-300 bg-[#09101E] px-2.5 py-1 rounded-md border border-slate-800"
            >
              {stages[activeStage].temp}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Non-touchable compact 3D Rotating AC, Refrigerator, Compressor & Evaporator Coil Loop */}
      {!useSvgFallback ? (
        <div className="relative w-full pointer-events-none select-none">
          <Cooling3DLoop
            language={language}
            activeStage={activeStage}
            compact={compact}
            onWebGLError={() => setUseSvgFallback(true)}
          />
        </div>
      ) : (
        <div
          className={`relative w-full ${
            compact ? 'h-52 sm:h-60' : 'h-60 sm:h-72'
          } flex items-center justify-center px-3 py-2 pointer-events-none select-none bg-[#0B1324]`}
        >
          <svg
            viewBox="0 0 460 215"
            className="w-full h-full max-w-[460px]"
            aria-label="AC, Refrigerator, Compressor, and Evaporator Coil cooling cycle"
          >
            <defs>
              <linearGradient id="copperWarm" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#fb923c" />
              </linearGradient>
              <linearGradient id="iceFlow" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
            </defs>

            <path
              d="M 104 166 L 222 166 L 222 58 L 270 58"
              fill="none"
              stroke="url(#copperWarm)"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.55"
            />
            <path
              d="M 270 74 L 166 74 L 166 106 L 104 106"
              fill="none"
              stroke="url(#iceFlow)"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            <motion.path
              d="M 104 166 L 222 166 L 222 58 L 270 58 L 270 74 L 166 74 L 166 106 L 104 106 Z"
              fill="none"
              stroke="#bae6fd"
              strokeWidth="2.5"
              strokeDasharray="10 24"
              strokeLinecap="round"
              animate={{ strokeDashoffset: [0, -136] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
            />

            {/* Left: Double-Door Refrigerator */}
            <g transform="translate(22, 22)">
              <rect
                x="0"
                y="0"
                width="82"
                height="164"
                rx="10"
                fill={activeStage === 1 ? '#0c4a6e' : '#0f172a'}
                stroke={activeStage === 1 ? '#7dd3fc' : '#334155'}
                strokeWidth="2"
              />
              <rect x="6" y="7" width="70" height="52" rx="6" fill="#1e293b" stroke="#38bdf8" strokeOpacity="0.4" />
              <rect x="6" y="65" width="70" height="72" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1" />
              <text x="41" y="106" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                FRIDGE
              </text>
              <circle cx="41" cy="148" r="10" fill={activeStage === 2 ? '#ea580c' : '#1e293b'} stroke="#fb923c" strokeWidth="2" />
            </g>

            {/* Center: Condenser Fan */}
            <g transform="translate(194, 132)">
              <rect x="-32" y="-32" width="64" height="64" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="2" />
              <motion.g animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}>
                <path d="M0,-20 C7,-14 7,-4 0,0 C-7,-4 -7,-14 0,-20 Z" fill="#38bdf8" />
                <path d="M20,0 C14,7 4,7 0,0 C4,-7 14,-7 20,0 Z" fill="#38bdf8" />
                <path d="M0,20 C-7,14 -7,4 0,0 C7,4 7,14 0,20 Z" fill="#38bdf8" />
                <path d="M-20,0 C-14,-7 -4,-7 0,0 C-4,7 -14,7 -20,0 Z" fill="#38bdf8" />
              </motion.g>
              <circle r="4" fill="#e0f2fe" />
            </g>

            {/* Right Top: Split AC without fixed temperature badge */}
            <g transform="translate(270, 22)">
              <rect
                x="0"
                y="0"
                width="172"
                height="58"
                rx="10"
                fill={activeStage === 0 ? '#0c4a6e' : '#1e293b'}
                stroke={activeStage === 0 ? '#7dd3fc' : '#475569'}
                strokeWidth="2"
              />
              <line x1="14" y1="42" x2="158" y2="42" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
              <text x="86" y="27" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700" fontFamily="Outfit, sans-serif">
                HA COOL · AC &amp; INVERTER
              </text>
            </g>
          </svg>
        </div>
      )}

      {/* Stage Selector Strip */}
      <div className="px-4 py-2.5 bg-[#09101E] border-t border-slate-800">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-1.5">
          {stages.map((st, idx) => (
            <button
              key={st.name}
              type="button"
              onClick={() => {
                playTapSound();
                setActiveStage(idx);
              }}
              className={`py-1.5 px-2 rounded text-[11px] font-medium transition-colors truncate cursor-pointer ${
                activeStage === idx
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              {st.name}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-300 truncate">{stages[activeStage].detail}</p>
      </div>
    </div>
  );
}
