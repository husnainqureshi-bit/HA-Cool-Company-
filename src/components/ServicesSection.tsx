import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Info, Wind, X } from 'lucide-react';
import { AC_SERVICES, formatPKR } from '../data/services';
import { SERVICE_TEXT } from '../data/localizedCatalog';
import { SiteCopy } from '../data/translations';
import { AcService, Language, ServiceCategory } from '../types/booking';
import { playSwitchSound, playTapSound } from '../utils/soundEffects';

interface ServicesSectionProps {
  language: Language;
  copy: SiteCopy['services'];
  selectedServiceId: string;
  onSelectService: (service: AcService) => void;
}

export function ServicesSection({
  language,
  copy,
  selectedServiceId,
  onSelectService,
}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');
  const [detailService, setDetailService] = useState<AcService | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filterTabs: { id: ServiceCategory; label: string }[] = [
    { id: 'all', label: copy.filters.all },
    { id: 'split', label: copy.filters.split },
    { id: 'refrigerator', label: copy.filters.refrigerator },
    { id: 'diagnostics', label: copy.filters.diagnostics },
    { id: 'central', label: copy.filters.central },
  ];

  const visibleServices =
    activeFilter === 'all'
      ? AC_SERVICES
      : AC_SERVICES.filter((service) => service.category === activeFilter);

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-xl">
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            {copy.heading}
          </h3>
          <p className="mt-1 text-sm text-slate-600 leading-relaxed">{copy.subtext}</p>
        </div>

        <div
          role="tablist"
          aria-label="Filter AC and Refrigerator services by type"
          className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl shadow-xs"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  playSwitchSound();
                  setActiveFilter(tab.id);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact All Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleServices.map((service) => {
          const localized = SERVICE_TEXT[language]?.[service.id];
          const title = localized?.title ?? service.title;
          const cat = localized?.categoryLabel ?? service.categoryLabel;
          const summary = localized?.summary ?? service.summary;
          const isBookedSelected = selectedServiceId === service.id;
          const showImage = Boolean(service.image && !failedImages[service.id]);

          return (
            <motion.article
              key={service.id}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className={`bg-white rounded-2xl border overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-sm ${
                isBookedSelected ? 'border-sky-600 ring-1 ring-sky-600/20' : 'border-slate-200/90'
              }`}
            >
              <div>
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                  {showImage ? (
                    <img
                      src={service.image}
                      alt={service.imageAlt || title}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                      }
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-slate-100">
                      <Wind className="w-8 h-8 text-sky-700 mb-1.5" />
                      <span className="text-xs font-medium text-slate-600">{title}</span>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                    <span className="truncate">
                      {cat} · {service.durationMins} {copy.minsSuffix}
                    </span>
                    <span className="font-mono tabular-nums shrink-0">
                      {service.warrantyDays}-{copy.warrantySuffix}
                    </span>
                  </div>

                  <h4 className="mt-1.5 font-display text-base font-bold text-slate-900 leading-snug">
                    {service.code}. {title}
                  </h4>

                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {summary}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <span className="block text-[10px] text-slate-500">{copy.startingAt}</span>
                  <span dir="ltr" className="font-mono tabular-nums text-base font-bold text-slate-900">
                    {formatPKR(service.basePrice)}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      playTapSound();
                      setDetailService(service);
                    }}
                    aria-label={`View details for ${title}`}
                    className="p-2 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    <Info className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playTapSound();
                      onSelectService(service);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isBookedSelected
                        ? 'bg-sky-700 text-white hover:bg-sky-800'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    <span>{isBookedSelected ? copy.selectedInForm : copy.bookThis}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* On-demand Service Details Modal */}
      <AnimatePresence>
        {detailService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setDetailService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
            >
              {(() => {
                const localized = SERVICE_TEXT[language]?.[detailService.id];
                const title = localized?.title ?? detailService.title;
                const cat = localized?.categoryLabel ?? detailService.categoryLabel;
                const summary = localized?.summary ?? detailService.summary;
                const included = localized?.included ?? detailService.included;
                const showImg = Boolean(detailService.image && !failedImages[detailService.id]);

                return (
                  <>
                    <div className="relative aspect-[16/9] w-full bg-slate-100 border-b border-slate-200">
                      {showImg ? (
                        <img
                          src={detailService.image}
                          alt={detailService.imageAlt || title}
                          className="w-full h-full object-cover object-center"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Wind className="w-10 h-10 text-sky-700" />
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          playTapSound();
                          setDetailService(null);
                        }}
                        aria-label="Close service details"
                        className="absolute top-3 right-3 p-1.5 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-5 sm:p-6 space-y-4">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span>
                          {cat} · {detailService.durationMins} {copy.minsSuffix}
                        </span>
                        <span className="font-mono tabular-nums">
                          {detailService.warrantyDays}-{copy.warrantySuffix}
                        </span>
                      </div>

                      <h4 className="font-display text-xl font-bold text-slate-900">
                        {detailService.code}. {title}
                      </h4>

                      <p className="text-sm text-slate-600 leading-relaxed">{summary}</p>

                      <ul className="space-y-2 pt-3 border-t border-slate-100">
                        {included.map((point) => (
                          <li key={point} className="flex items-start gap-2 text-xs text-slate-700">
                            <Check className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                        <div>
                          <span className="block text-xs text-slate-500">{copy.startingAt}</span>
                          <span dir="ltr" className="font-mono tabular-nums text-2xl font-bold text-slate-900">
                            {formatPKR(detailService.basePrice)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            playTapSound();
                            const chosen = detailService;
                            setDetailService(null);
                            onSelectService(chosen);
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer"
                        >
                          <span>{copy.bookThis}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
