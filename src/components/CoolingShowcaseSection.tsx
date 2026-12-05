import { useState } from 'react';
import { CalendarDays, Wind } from 'lucide-react';
import { SiteCopy } from '../data/translations';

interface CoolingShowcaseSectionProps {
  copy: SiteCopy['coolingShowcase'];
}

export function CoolingShowcaseSection({ copy }: CoolingShowcaseSectionProps) {
  const [gifFailed, setGifFailed] = useState(false);

  return (
    <div className="mt-8 pt-8 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-6 space-y-5">
        <div>
          <p className="text-xs font-semibold text-sky-700 mb-1.5">
            {copy.kicker}
          </p>
          <h4 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            {copy.heading}
          </h4>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            {copy.subtext}
          </p>
        </div>

        <div className="space-y-3.5 border-t border-slate-200 pt-4">
          {copy.steps.map((step) => (
            <div key={step.num} className="flex items-start gap-3">
              <span className="font-mono tabular-nums text-xs font-bold text-sky-700 pt-0.5 shrink-0">
                {step.num}.
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-slate-900">
                  {step.title}
                </p>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-6 space-y-4">
        <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
          <div className="aspect-[16/9] w-full bg-slate-50 flex items-center justify-center overflow-hidden">
            {!gifFailed ? (
              <img
                src="/assets/images/cooling_cycle_loop.gif"
                alt="Animated looping diagram showing air conditioning and refrigeration cooling cycle"
                referrerPolicy="no-referrer"
                onError={() => setGifFailed(true)}
                className="w-full h-full object-contain bg-white"
              />
            ) : (
              <div className="p-6 text-center text-slate-600 flex flex-col items-center">
                <Wind className="w-8 h-8 text-sky-700 mb-2" />
                <span className="text-xs font-medium">{copy.gifCaption}</span>
              </div>
            )}
          </div>
          <div className="px-4 py-2.5 bg-slate-900 text-slate-200 flex items-center justify-between gap-3 text-xs">
            <span className="font-medium truncate">{copy.gifCaption}</span>
            <span className="font-mono text-sky-400 shrink-0">LOOP</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <CalendarDays className="w-4 h-4 text-sky-700 shrink-0" />
            <span>{copy.scheduleHeading}</span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">{copy.scheduleSubtext}</p>

          <div className="mt-3 divide-y divide-slate-100 text-xs">
            {copy.scheduleRows.map((row) => (
              <div
                key={row.day}
                className="py-2 flex flex-wrap items-center justify-between gap-2"
              >
                <span className="font-semibold text-slate-900">{row.day}</span>
                <span dir="ltr" className="font-mono tabular-nums text-sky-700 font-medium">
                  {row.hours}
                </span>
                <span className="text-slate-500">{row.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
