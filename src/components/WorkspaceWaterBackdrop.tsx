import { motion } from 'motion/react';

const CONNECTED_PIPES = [
  { left: '12.5%', delay: 0.2, duration: 5.2 },
  { left: '37.5%', delay: 1.4, duration: 5.8 },
  { left: '62.5%', delay: 0.8, duration: 5.4 },
  { left: '87.5%', delay: 2.0, duration: 6.0 },
];

const WATER_RIPPLES = [
  { top: '8%', duration: 9, delay: 0, width: '78%' },
  { top: '28%', duration: 11, delay: 1.5, width: '88%' },
  { top: '52%', duration: 10, delay: 0.8, width: '82%' },
  { top: '76%', duration: 12, delay: 2.2, width: '90%' },
  { top: '92%', duration: 9.5, delay: 1.1, width: '76%' },
];

export function WorkspaceWaterBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Seamless Deep-to-Soft Blue Water Gradient Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #0B1324 0%, #0E1F3E 22%, #112A54 54%, #0E2040 82%, #0B1324 100%)',
        }}
      />

      {/* Soft Glowing Aqua-Blue Caustic Pools */}
      <motion.div
        animate={{
          opacity: [0.45, 0.72, 0.45],
          scale: [1, 1.06, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[92%] max-w-5xl h-[420px]"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 35%, rgba(56, 189, 248, 0.22), rgba(14, 165, 233, 0.08) 55%, transparent 80%)',
        }}
      />

      <motion.div
        animate={{
          opacity: [0.35, 0.65, 0.35],
          x: ['-3%', '3%', '-3%'],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[42%] left-1/2 -translate-x-1/2 w-[96%] max-w-6xl h-[480px]"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(34, 211, 238, 0.16), rgba(2, 132, 199, 0.08) 55%, transparent 82%)',
        }}
      />

      {/* Connected Top-to-Bottom Light Conduits (Continuing From Hero Metrics Pipes) */}
      {CONNECTED_PIPES.map((pipe, idx) => (
        <div
          key={pipe.left}
          style={{ left: pipe.left }}
          className="hidden sm:flex absolute top-0 bottom-0 -translate-x-1/2 w-4 justify-center opacity-55"
        >
          <div className="h-full w-px bg-gradient-to-b from-sky-400/30 via-cyan-300/15 to-sky-400/20" />
          <motion.span
            initial={{ top: '-12%', opacity: 0 }}
            animate={{
              top: ['-12%', '108%'],
              opacity: [0, 0.85, 0.85, 0],
            }}
            transition={{
              duration: pipe.duration,
              delay: pipe.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute w-[3px] h-20 rounded-full bg-gradient-to-b from-transparent via-sky-300 to-cyan-100 shadow-[0_0_12px_rgba(56,189,248,0.65)]"
          />
          <motion.span
            initial={{ top: '-12%', opacity: 0 }}
            animate={{
              top: ['-12%', '108%'],
              opacity: [0, 0.65, 0.65, 0],
            }}
            transition={{
              duration: pipe.duration,
              delay: pipe.delay + pipe.duration * 0.5,
              repeat: Infinity,
              ease: 'linear',
            }}
            className={`absolute w-[2px] h-14 rounded-full bg-gradient-to-b from-transparent via-cyan-200 to-white ${
              idx % 2 === 0 ? 'opacity-85' : 'opacity-65'
            }`}
          />
        </div>
      ))}

      {/* Flowing Water Reflection Wave Ribbons (Soft Caustic Shimmer) */}
      <svg
        viewBox="0 0 1200 900"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-[0.34]"
      >
        <defs>
          <linearGradient id="waterWaveGradA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="30%" stopColor="#7dd3fc" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#38bdf8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="waterWaveGradB" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="35%" stopColor="#bae6fd" stopOpacity="0.55" />
            <stop offset="70%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[
          { d: 'M -60 110 Q 300 55, 600 110 T 1260 110', grad: 'url(#waterWaveGradA)', dash: '140 240', dur: 11, dir: -380 },
          { d: 'M -60 270 Q 280 325, 620 265 T 1260 275', grad: 'url(#waterWaveGradB)', dash: '120 260', dur: 13, dir: 380 },
          { d: 'M -60 470 Q 320 415, 600 475 T 1260 465', grad: 'url(#waterWaveGradA)', dash: '160 240', dur: 10.5, dir: -400 },
          { d: 'M -60 660 Q 290 715, 610 655 T 1260 665', grad: 'url(#waterWaveGradB)', dash: '130 250', dur: 12.5, dir: 380 },
          { d: 'M -60 820 Q 310 775, 620 820 T 1260 815', grad: 'url(#waterWaveGradA)', dash: '150 250', dur: 11.5, dir: -400 },
        ].map((wave, idx) => (
          <g key={idx}>
            <path d={wave.d} fill="none" stroke={wave.grad} strokeWidth="1.4" opacity="0.45" />
            <motion.path
              d={wave.d}
              fill="none"
              stroke="#bae6fd"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={wave.dash}
              animate={{ strokeDashoffset: [0, wave.dir] }}
              transition={{ duration: wave.dur, repeat: Infinity, ease: 'linear' }}
              opacity="0.65"
            />
          </g>
        ))}
      </svg>

      {/* Soft Horizontal Water Reflection Light Bands */}
      {WATER_RIPPLES.map((r) => (
        <motion.div
          key={r.top}
          style={{ top: r.top, width: r.width }}
          animate={{
            x: ['-6%', '6%', '-6%'],
            opacity: [0.14, 0.34, 0.14],
          }}
          transition={{
            duration: r.duration,
            delay: r.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent via-sky-300/70 to-transparent"
        />
      ))}
    </div>
  );
}
