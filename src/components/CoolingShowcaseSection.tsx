import { useState } from 'react';
import { motion } from 'motion/react';
import { CalendarDays, Wind } from 'lucide-react';
import { SiteCopy } from '../data/translations';

interface CoolingShowcaseSectionProps {
  copy: SiteCopy['coolingShowcase'];
}

export function CoolingShowcaseSection({ copy }: CoolingShowcaseSectionProps) {
  const [gifFailed, setGifFailed] = useState(false);

  return (
    <section className="py-16 lg:py-20 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-sky-400 mb-3">
              {copy.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              {copy.heading}
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              {copy.subtext}
            </p>

            <div className="mt-8 space-y-5 border-t border-slate-800 pt-6">
              {copy.steps.map((step) => (
                <div key={step.num} className="flex items-start gap-4">
                  <span className="font-mono tabular-nums text-sm font-semibold text-sky-400 pt-0.5 shrink-0">
                    {step.num}.
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-0.5 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl overflow-hidden border border-slate-700 bg-white"
            >
              <div className="aspect-[4/3] w-full bg-slate-100 flex items-center justify-center overflow-hidden">
                {!gifFailed ? (
                  <img
                    src="/assets/images/cooling_cycle_loop.gif"
                    alt="Animated looping diagram showing air conditioning and refrigeration cooling cycle"
                    referrerPolicy="no-referrer"
                    onError={() => setGifFailed(true)}
                    className="w-full h-full object-contain bg-white"
                  />
                ) : (
                  <div className="p-8 text-center text-slate-600 flex flex-col items-center">
                    <Wind className="w-10 h-10 text-sky-700 mb-2" />
                    <span className="text-sm font-medium">{copy.gifCaption}</span>
                  </div>
                )}
              </div>
              <div className="px-4 py-3 bg-slate-800 border-t border-slate-700 flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-200">
                  {copy.gifCaption}
                </span>
                <motion.span
                  animate={{ opacity: [0.55, 1, 0.55] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-xs font-mono text-sky-400 shrink-0"
                >
                  LOOP ACTIVE
                </motion.span>
              </div>
            </motion.div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <CalendarDays className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{copy.scheduleHeading}</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {copy.scheduleSubtext}
              </p>

              <div className="mt-4 divide-y divide-slate-800 text-xs">
                {copy.scheduleRows.map((row) => (
                  <div
                    key={row.day}
                    className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                  >
                    <span className="font-semibold text-slate-200">{row.day}</span>
                    <span dir="ltr" className="font-mono tabular-nums text-sky-300">
                      {row.hours}
                    </span>
                    <span className="text-slate-400">{row.note}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
