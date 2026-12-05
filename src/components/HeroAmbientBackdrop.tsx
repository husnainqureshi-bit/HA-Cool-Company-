import { motion } from 'motion/react';

export function HeroAmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      style={{
        WebkitMaskImage:
          'radial-gradient(ellipse 75% 75% at 28% 48%, rgba(0,0,0,1) 25%, rgba(0,0,0,0.45) 62%, rgba(0,0,0,0) 94%)',
        maskImage:
          'radial-gradient(ellipse 75% 75% at 28% 48%, rgba(0,0,0,1) 25%, rgba(0,0,0,0.45) 62%, rgba(0,0,0,0) 94%)',
      }}
    >
      {/* Left Hero Ambient Blue World Globe Wireframe */}
      <div className="absolute -left-16 sm:-left-10 lg:left-2 top-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] opacity-[0.26]">
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <defs>
            <radialGradient id="globeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
              <stop offset="65%" stopColor="#0284c7" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#0B1324" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="globeStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
          </defs>

          <circle cx="200" cy="200" r="168" fill="url(#globeGlow)" />

          {/* Outer Rotating Meridian Orbital Ring */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '200px', originY: '200px' }}
          >
            <circle
              cx="200"
              cy="200"
              r="156"
              fill="none"
              stroke="url(#globeStroke)"
              strokeWidth="1.2"
              strokeDasharray="6 6"
            />
            <ellipse
              cx="200"
              cy="200"
              rx="156"
              ry="62"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1"
              opacity="0.7"
            />
            <ellipse
              cx="200"
              cy="200"
              rx="156"
              ry="112"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="0.9"
              opacity="0.55"
            />
          </motion.g>

          {/* Counter-Rotating Longitude Grid */}
          <motion.g
            animate={{ rotate: -360 }}
            transition={{ duration: 56, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '200px', originY: '200px' }}
          >
            <ellipse
              cx="200"
              cy="200"
              rx="52"
              ry="156"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="1"
              opacity="0.75"
            />
            <ellipse
              cx="200"
              cy="200"
              rx="108"
              ry="156"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="0.9"
              opacity="0.55"
            />
            <line
              x1="44"
              y1="200"
              x2="356"
              y2="200"
              stroke="#7dd3fc"
              strokeWidth="0.9"
              strokeDasharray="4 5"
              opacity="0.65"
            />
            <line
              x1="200"
              y1="44"
              x2="200"
              y2="356"
              stroke="#7dd3fc"
              strokeWidth="0.9"
              strokeDasharray="4 5"
              opacity="0.65"
            />
          </motion.g>

          {/* Flowing Global Cooling Signal Arcs */}
          <motion.circle
            cx="200"
            cy="200"
            r="134"
            fill="none"
            stroke="#bae6fd"
            strokeWidth="1.6"
            strokeDasharray="24 96"
            strokeLinecap="round"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '200px', originY: '200px' }}
          />
        </svg>
      </div>

      {/* Twin Glowing Blue DNA Helix Light Lines on Hero Backdrop */}
      <div className="absolute left-6 sm:left-24 lg:left-32 top-0 bottom-0 w-[340px] sm:w-[460px] opacity-[0.28]">
        <svg viewBox="0 0 460 380" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id="dnaStrandA" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0" />
              <stop offset="25%" stopColor="#38bdf8" stopOpacity="0.95" />
              <stop offset="75%" stopColor="#7dd3fc" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="dnaStrandB" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
              <stop offset="30%" stopColor="#0ea5e9" stopOpacity="0.85" />
              <stop offset="75%" stopColor="#bae6fd" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Base Helix Curves */}
          <path
            d="M -20 40 C 70 110, 150 20, 230 120 C 310 220, 390 130, 480 230"
            fill="none"
            stroke="url(#dnaStrandA)"
            strokeWidth="2.2"
          />
          <path
            d="M -20 140 C 70 50, 150 180, 230 90 C 310 0, 390 210, 480 120"
            fill="none"
            stroke="url(#dnaStrandB)"
            strokeWidth="2.2"
          />

          {/* Flowing Luminous DNA Light Pulses */}
          <motion.path
            d="M -20 40 C 70 110, 150 20, 230 120 C 310 220, 390 130, 480 230"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeDasharray="36 160"
            animate={{ strokeDashoffset: [0, -392] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M -20 140 C 70 50, 150 180, 230 90 C 310 0, 390 210, 480 120"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="28 150"
            animate={{ strokeDashoffset: [0, 356] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: 'linear' }}
          />

          {/* Subtle DNA Cross-Rung Light Bridges */}
          {[
            { x1: 62, y1: 86, x2: 62, y2: 76 },
            { x1: 118, y1: 68, x2: 118, y2: 122 },
            { x1: 186, y1: 72, x2: 186, y2: 128 },
            { x1: 266, y1: 155, x2: 266, y2: 74 },
            { x1: 332, y1: 176, x2: 332, y2: 114 },
            { x1: 398, y1: 164, x2: 398, y2: 174 },
          ].map((rung, idx) => (
            <motion.line
              key={idx}
              x1={rung.x1}
              y1={rung.y1}
              x2={rung.x2}
              y2={rung.y2}
              stroke="#38bdf8"
              strokeWidth="1.2"
              strokeDasharray="3 4"
              animate={{ opacity: [0.18, 0.72, 0.18] }}
              transition={{
                duration: 2.8,
                delay: idx * 0.35,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
