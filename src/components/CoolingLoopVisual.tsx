import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Language } from '../types/booking';

interface CoolingLoopVisualProps {
  language: Language;
  compact?: boolean;
}

const CYCLE_STAGES: Record<
  Language,
  { name: string; detail: string; temp: string }[]
> = {
  en: [
    { name: 'Compression', detail: 'Compressor pressurizes refrigerant gas', temp: '65°C' },
    { name: 'Condensation', detail: 'Outdoor fan & coil release indoor heat', temp: '42°C' },
    { name: 'Expansion', detail: 'Capillary tube drops refrigerant pressure', temp: '4°C' },
    { name: 'Evaporation', detail: 'Indoor coil absorbs heat for chilled air', temp: '16°C' },
  ],
  roman: [
    { name: 'Compression', detail: 'Compressor gas ko high pressure par chalata hai', temp: '65°C' },
    { name: 'Condensation', detail: 'Outdoor fan aur coil garmi bahar nikalte hain', temp: '42°C' },
    { name: 'Expansion', detail: 'Capillary tube pressure kam karke thandak banati hai', temp: '4°C' },
    { name: 'Evaporation', detail: 'Indoor coil kamray ya fridge ko thanda karta hai', temp: '16°C' },
  ],
  ur: [
    { name: 'کمپریشن', detail: 'کمپریسر گیس کو ہائی پریشر پر آگے بھیجتا ہے', temp: '65°C' },
    { name: 'کنڈینسیشن', detail: 'آؤٹ ڈور فین اور کوائل گرمی باہر خارج کرتے ہیں', temp: '42°C' },
    { name: 'ایکسپینشن', detail: 'کیپلری ٹیوب پریشر کم کر کے ٹھنڈک بناتی ہے', temp: '4°C' },
    { name: 'ایویپوریشن', detail: 'انڈور کوائل کمرے یا فریج کو ٹھنڈا کرتا ہے', temp: '16°C' },
  ],
};

export function CoolingLoopVisual({ language, compact = false }: CoolingLoopVisualProps) {
  const [activeStage, setActiveStage] = useState(0);
  const stages = CYCLE_STAGES[language];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % 4);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col justify-between bg-slate-950 text-white rounded-xl overflow-hidden border border-slate-800">
      <div className="px-4 pt-4 pb-2 flex items-center justify-between gap-3 border-b border-slate-800/80">
        <div>
          <p className="text-[11px] font-medium text-sky-400">
            HA Cool · AC &amp; Refrigerator Cycle
          </p>
          <p className="font-display text-sm font-semibold text-white">
            {stages[activeStage].name}
          </p>
        </div>
        <span dir="ltr" className="font-mono tabular-nums text-xs font-semibold text-sky-300">
          {stages[activeStage].temp}
        </span>
      </div>

      <div className={`relative w-full ${compact ? 'h-56 sm:h-64' : 'h-64 sm:h-72'} flex items-center justify-center p-4`}>
        <svg
          viewBox="0 0 420 230"
          className="w-full h-full max-w-[420px]"
          aria-label="Animated closed-loop AC and refrigerator cooling circuit"
        >
          <defs>
            <linearGradient id="warmLine" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#fb923c" />
            </linearGradient>
            <linearGradient id="coolLine" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>

          <rect
            x="44"
            y="42"
            width="332"
            height="146"
            rx="28"
            fill="none"
            stroke="#1e293b"
            strokeWidth="12"
          />

          <path
            d="M 210 188 L 72 188 Q 44 188 44 160 L 44 70 Q 44 42 72 42 L 210 42"
            fill="none"
            stroke="url(#warmLine)"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.7"
          />

          <path
            d="M 210 42 L 348 42 Q 376 42 376 70 L 376 160 Q 376 188 348 188 L 210 188"
            fill="none"
            stroke="url(#coolLine)"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.85"
          />

          <motion.path
            d="M 72 42 L 348 42 Q 376 42 376 70 L 376 160 Q 376 188 348 188 L 72 188 Q 44 188 44 160 L 44 70 Q 44 42 72 42 Z"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="3"
            strokeDasharray="10 26"
            strokeLinecap="round"
            animate={{ strokeDashoffset: [0, -144] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          />

          {/* Compressor node (bottom center) */}
          <g transform="translate(210, 188)">
            <motion.circle
              r="22"
              fill={activeStage === 0 ? '#ea580c' : '#0f172a'}
              stroke={activeStage === 0 ? '#fdba74' : '#fb923c'}
              strokeWidth="2.5"
              animate={{ scale: activeStage === 0 ? [1, 1.07, 1] : 1 }}
              transition={{ duration: 0.9, repeat: activeStage === 0 ? Infinity : 0 }}
            />
            <text
              textAnchor="middle"
              y="4"
              fill="#ffffff"
              fontSize="10"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              COMP
            </text>
          </g>

          {/* Condenser fan node (left) */}
          <g transform="translate(44, 115)">
            <circle
              r="26"
              fill={activeStage === 1 ? '#1e293b' : '#0f172a'}
              stroke={activeStage === 1 ? '#fdba74' : '#475569'}
              strokeWidth="2.5"
            />
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
            >
              <path d="M0,-16 C6,-12 6,-3 0,0 C-6,-3 -6,-12 0,-16 Z" fill="#fb923c" />
              <path d="M16,0 C12,6 3,6 0,0 C3,-6 12,-6 16,0 Z" fill="#fb923c" />
              <path d="M0,16 C-6,12 -6,3 0,0 C6,3 6,12 0,16 Z" fill="#fb923c" />
              <path d="M-16,0 C-12,-6 -3,-6 0,0 C-3,6 -12,6 -16,0 Z" fill="#fb923c" />
            </motion.g>
            <circle r="3.5" fill="#fff7ed" />
          </g>

          {/* Capillary / Expansion valve (top center) */}
          <g transform="translate(210, 42)">
            <rect
              x="-28"
              y="-15"
              width="56"
              height="30"
              rx="8"
              fill={activeStage === 2 ? '#0369a1' : '#0f172a'}
              stroke={activeStage === 2 ? '#7dd3fc' : '#38bdf8'}
              strokeWidth="2.5"
            />
            <text
              textAnchor="middle"
              y="4"
              fill="#e0f2fe"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              VALVE
            </text>
          </g>

          {/* Evaporator / Cooling Coil (right) */}
          <g transform="translate(376, 115)">
            <circle
              r="26"
              fill={activeStage === 3 ? '#0c4a6e' : '#0f172a'}
              stroke={activeStage === 3 ? '#bae6fd' : '#38bdf8'}
              strokeWidth="2.5"
            />
            <motion.g
              animate={{ opacity: [0.45, 1, 0.45], x: [-2, 3, -2] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path d="M-10,-8 Q-3,-13 4,-8 T12,-8" fill="none" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M-10,0 Q-3,-5 4,0 T12,0" fill="none" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M-10,8 Q-3,3 4,8 T12,8" fill="none" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" />
            </motion.g>
          </g>
        </svg>
      </div>

      <div className="px-4 py-3 bg-slate-900/90 border-t border-slate-800">
        <div className="grid grid-cols-4 gap-1.5 mb-2">
          {stages.map((st, idx) => (
            <button
              key={st.name}
              type="button"
              onClick={() => setActiveStage(idx)}
              className={`py-1.5 px-2 rounded text-[11px] font-medium transition-colors truncate cursor-pointer ${
                activeStage === idx
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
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
