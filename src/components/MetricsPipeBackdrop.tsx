import { motion } from 'motion/react';

const VERTICAL_PIPES = [
  { left: '12.5%', delay: 0, duration: 2.8, width: 'w-[3px]' },
  { left: '37.5%', delay: 0.7, duration: 3.1, width: 'w-[3px]' },
  { left: '62.5%', delay: 1.3, duration: 2.9, width: 'w-[3px]' },
  { left: '87.5%', delay: 0.4, duration: 3.3, width: 'w-[3px]' },
];

export function MetricsPipeBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-2xl"
      style={{
        WebkitMaskImage:
          'radial-gradient(ellipse 92% 92% at 50% 50%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.55) 76%, rgba(0,0,0,0) 100%)',
        maskImage:
          'radial-gradient(ellipse 92% 92% at 50% 50%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.55) 76%, rgba(0,0,0,0) 100%)',
      }}
    >
      {/* Centered Soft-Edge Rotating World Globe behind Metrics */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] opacity-[0.34]">
        <svg viewBox="0 0 360 360" className="w-full h-full">
          <defs>
            <radialGradient id="metricsWorldGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#0284c7" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0B1324" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="metricsWorldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.25" />
            </linearGradient>
          </defs>

          <circle cx="180" cy="180" r="154" fill="url(#metricsWorldGlow)" />

          {/* Rotating Latitude & Meridian Rings */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '180px', originY: '180px' }}
          >
            <circle
              cx="180"
              cy="180"
              r="138"
              fill="none"
              stroke="url(#metricsWorldStroke)"
              strokeWidth="1.2"
              strokeDasharray="5 6"
            />
            <ellipse
              cx="180"
              cy="180"
              rx="138"
              ry="52"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="1"
              opacity="0.7"
            />
            <ellipse
              cx="180"
              cy="180"
              rx="138"
              ry="96"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="0.9"
              opacity="0.5"
            />
          </motion.g>

          {/* Counter-Rotating Longitude Curves */}
          <motion.g
            animate={{ rotate: -360 }}
            transition={{ duration: 58, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '180px', originY: '180px' }}
          >
            <ellipse
              cx="180"
              cy="180"
              rx="46"
              ry="138"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="1"
              opacity="0.75"
            />
            <ellipse
              cx="180"
              cy="180"
              rx="96"
              ry="138"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="0.9"
              opacity="0.55"
            />
            <line
              x1="42"
              y1="180"
              x2="318"
              y2="180"
              stroke="#bae6fd"
              strokeWidth="0.9"
              strokeDasharray="4 6"
              opacity="0.6"
            />
          </motion.g>
        </svg>
      </div>

      {/* Curved Top-to-Bottom Soft Pipe Conduits */}
      <svg
        viewBox="0 0 1000 180"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-75"
      >
        <defs>
          <linearGradient id="softPipeShell" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {[
          'M 140 -8 C 140 52, 125 110, 125 188',
          'M 390 -8 C 390 58, 375 112, 375 188',
          'M 610 -8 C 610 58, 625 112, 625 188',
          'M 860 -8 C 860 52, 875 110, 875 188',
        ].map((d, idx) => (
          <g key={d}>
            {/* Translucent Soft Glass Pipe */}
            <path
              d={d}
              fill="none"
              stroke="url(#softPipeShell)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            {/* Descending Light Pulse Stream Inside Pipe (Top -> Bottom) */}
            <motion.path
              d={d}
              fill="none"
              stroke="#bae6fd"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray="34 110"
              animate={{ strokeDashoffset: [144, 0] }}
              transition={{
                duration: 2.3 + idx * 0.25,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </g>
        ))}
      </svg>

      {/* Direct Vertical Soft Pipe Channels with Top-to-Bottom Flowing Light Beads */}
      {VERTICAL_PIPES.map((pipe, idx) => (
        <div
          key={pipe.left}
          style={{ left: pipe.left }}
          className="absolute top-0 bottom-0 -translate-x-1/2 w-3 flex justify-center"
        >
          {/* Soft Pipe Tube */}
          <div className="h-full w-1.5 rounded-full bg-gradient-to-b from-sky-400/20 via-sky-500/10 to-transparent border-x border-sky-300/10" />

          {/* Descending Luminous Light Capsule (Top -> Bottom) */}
          <motion.span
            initial={{ top: '-28%', opacity: 0.2 }}
            animate={{
              top: ['-28%', '112%'],
              opacity: [0.15, 0.95, 0.95, 0.15],
            }}
            transition={{
              duration: pipe.duration,
              delay: pipe.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className={`absolute ${pipe.width} h-10 rounded-full bg-gradient-to-b from-transparent via-sky-300 to-cyan-100 shadow-[0_0_12px_rgba(56,189,248,0.8)]`}
          />

          {/* Secondary Trailing Pulse */}
          <motion.span
            initial={{ top: '-28%', opacity: 0.1 }}
            animate={{
              top: ['-28%', '112%'],
              opacity: [0.1, 0.75, 0.75, 0.1],
            }}
            transition={{
              duration: pipe.duration,
              delay: pipe.delay + pipe.duration * 0.5,
              repeat: Infinity,
              ease: 'linear',
            }}
            className={`absolute ${pipe.width} h-7 rounded-full bg-gradient-to-b from-transparent via-cyan-300 to-white shadow-[0_0_10px_rgba(125,211,252,0.75)] ${
              idx % 2 === 0 ? 'opacity-90' : 'opacity-75'
            }`}
          />
        </div>
      ))}
    </div>
  );
}
