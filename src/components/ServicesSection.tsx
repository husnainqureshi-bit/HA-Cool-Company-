import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Wind } from 'lucide-react';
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

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7">
        <div className="max-w-2xl">
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            {copy.heading}
          </h3>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            {copy.subtext}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter AC and Refrigerator services by type"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-lg self-start md:self-auto"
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
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleServices.map((service, index) => {
          const isSelected = selectedServiceId === service.id;
          const showImage = Boolean(service.image && !failedImages[service.id]);
          const localized = SERVICE_TEXT[language]?.[service.id];
          const title = localized?.title ?? service.title;
          const categoryLabel = localized?.categoryLabel ?? service.categoryLabel;
          const summary = localized?.summary ?? service.summary;
          const included = localized?.included ?? service.included;

          return (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.24) }}
              whileHover={{ y: -3 }}
              className={`group flex flex-col justify-between bg-white rounded-xl border transition-colors ${
                isSelected
                  ? 'border-sky-600 ring-1 ring-sky-600'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div>
                {service.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-t-xl border-b border-slate-200 bg-slate-100">
                    {showImage ? (
                      <img
                        src={service.image}
                        alt={service.imageAlt || title}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(service.id)}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-100">
                        <Wind className="w-8 h-8 text-sky-700 mb-2" />
                        <span className="text-xs font-medium text-slate-600">{title}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                    <span>
                      {categoryLabel} · {service.durationMins} {copy.minsSuffix}
                    </span>
                    <span className="font-mono tabular-nums">
                      {service.warrantyDays}-{copy.warrantySuffix}
                    </span>
                  </div>

                  <h4 className="mt-2 font-display text-lg font-semibold text-slate-900">
                    {service.code}. {title}
                  </h4>

                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {summary}
                  </p>

                  <ul className="mt-3.5 space-y-1.5 border-t border-slate-100 pt-3.5">
                    {included.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-sky-700 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-slate-50/80 border-t border-slate-200 rounded-b-xl flex items-center justify-between gap-4">
                <div>
                  <span className="block text-[11px] text-slate-500">{copy.startingAt}</span>
                  <span className="font-mono tabular-nums text-lg font-semibold text-slate-900">
                    {formatPKR(service.basePrice)}
                  </span>
                  <span className="text-xs text-slate-500"> {copy.perUnit}</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playTapSound();
                    onSelectService(service);
                  }}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    isSelected
                      ? 'bg-sky-700 text-white hover:bg-sky-800'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {isSelected ? copy.selectedInForm : copy.bookThis}
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
