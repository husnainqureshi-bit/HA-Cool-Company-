import { useState } from 'react';
import { Check } from 'lucide-react';
import { CUSTOMER_OUTCOMES, MAINTENANCE_PLANS, formatPKR } from '../data/services';
import { OUTCOME_TEXT, PLAN_TEXT } from '../data/localizedCatalog';
import { SiteCopy } from '../data/translations';
import { Language, MaintenancePlan, PlanAudience } from '../types/booking';

interface MaintenancePlansSectionProps {
  language: Language;
  copy: SiteCopy['plans'];
  selectedPlanId: string;
  onSelectPlan: (plan: MaintenancePlan) => void;
}

export function MaintenancePlansSection({
  language,
  copy,
  selectedPlanId,
  onSelectPlan,
}: MaintenancePlansSectionProps) {
  const [audience, setAudience] = useState<PlanAudience>('residential');

  const filteredPlans = MAINTENANCE_PLANS.filter((plan) => plan.audience === audience);

  return (
    <section id="maintenance-plans" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              {copy.heading}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {copy.subtext}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select maintenance plan audience"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={audience === 'residential'}
              onClick={() => setAudience('residential')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                audience === 'residential'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {copy.residentialTab}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={audience === 'commercial'}
              onClick={() => setAudience('commercial')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                audience === 'commercial'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {copy.commercialTab}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredPlans.map((plan) => {
            const isSelected = selectedPlanId === plan.id;
            const localized = PLAN_TEXT[language]?.[plan.id];
            const name = localized?.name ?? plan.name;
            const coverage = localized?.coverage ?? plan.coverage;
            const responseSla = localized?.responseSla ?? plan.responseSla;
            const features = localized?.features ?? plan.features;

            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                  isSelected
                    ? 'border-sky-700 bg-sky-50/40 ring-1 ring-sky-700'
                    : plan.recommended
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-900'
                }`}
              >
                <div>
                  <div
                    className={`flex items-center justify-between text-xs ${
                      plan.recommended && !isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    <span>{coverage}</span>
                    <span>{plan.recommended ? copy.mostPopular : responseSla}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold">{name}</h3>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-mono tabular-nums text-3xl font-bold">
                      {formatPKR(plan.annualPrice)}
                    </span>
                    <span
                      className={`text-xs ${
                        plan.recommended && !isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {copy.perYear} · {plan.visitsPerYear} {copy.visitsLabel}
                    </span>
                  </div>

                  <p
                    className={`mt-2 text-xs font-medium ${
                      plan.recommended && !isSelected ? 'text-sky-300' : 'text-sky-700'
                    }`}
                  >
                    {copy.slaPrefix} {responseSla}
                  </p>

                  <ul
                    className={`mt-6 pt-5 border-t space-y-3 ${
                      plan.recommended && !isSelected ? 'border-slate-800' : 'border-slate-200'
                    }`}
                  >
                    {features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm leading-snug">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            plan.recommended && !isSelected ? 'text-sky-400' : 'text-sky-700'
                          }`}
                        />
                        <span
                          className={
                            plan.recommended && !isSelected ? 'text-slate-200' : 'text-slate-700'
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan)}
                  className={`mt-8 w-full py-2.5 px-4 text-sm font-semibold rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    isSelected
                      ? 'bg-sky-700 text-white hover:bg-sky-800'
                      : plan.recommended
                        ? 'bg-white text-slate-900 hover:bg-slate-100'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {isSelected ? copy.selectedPlan : copy.selectPlan}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-14 pt-12 border-t border-slate-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CUSTOMER_OUTCOMES.map((item) => {
              const localized = OUTCOME_TEXT[language]?.[item.id];
              const outcome = localized?.outcome ?? item.outcome;
              const quote = localized?.quote ?? item.quote;
              const customerName = localized?.customerName ?? item.customerName;
              const role = localized?.role ?? item.role;
              const location = localized?.location ?? item.location;

              return (
                <blockquote
                  key={item.id}
                  className="p-6 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold text-sky-800">{outcome}</p>
                    <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                      “{quote}”
                    </p>
                  </div>
                  <footer className="mt-5 pt-4 border-t border-slate-200 text-xs text-slate-600">
                    <span className="font-semibold text-slate-900">{customerName}</span>
                    {' · '}
                    <span>{role}</span>
                    {' · '}
                    <span>{location}</span>
                  </footer>
                </blockquote>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
