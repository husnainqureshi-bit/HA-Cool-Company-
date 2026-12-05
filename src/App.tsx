import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarCheck2, ChevronDown, Layers, ShieldCheck, Users, Wrench, X } from 'lucide-react';
import {
  AC_SERVICES,
  MAINTENANCE_PLANS,
  WHATSAPP_CONTACTS,
  getWhatsAppUrl,
} from './data/services';
import { SITE_COPY } from './data/translations';
import { AcService, BookingRecord, Language, MaintenancePlan } from './types/booking';
import { AssignmentDisclaimer } from './components/AssignmentDisclaimer';
import { WelcomeIntro } from './components/WelcomeIntro';
import { Navbar, NavTarget } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CoolingShowcaseSection } from './components/CoolingShowcaseSection';
import { ServicesSection } from './components/ServicesSection';
import { RateListSection } from './components/RateListSection';
import { MaintenancePlansSection } from './components/MaintenancePlansSection';
import { FoundersDetailsPanel, FoundersPortraitPair } from './components/OwnerSection';
import { PinnedReviewsSection } from './components/PinnedReviewsSection';
import { WorkspaceWaterBackdrop } from './components/WorkspaceWaterBackdrop';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { playSwitchSound, playTapSound } from './utils/soundEffects';

type WorkspaceTab = 'partners' | 'services' | 'rates' | 'plans' | 'booking';

function scrollToFolder(target: WorkspaceTab) {
  window.setTimeout(() => {
    const el = document.getElementById(`folder-${target}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 80);
}

export default function App() {
  const [showDisclaimer, setShowDisclaimer] = useState<boolean>(true);
  const [showWelcome, setShowWelcome] = useState<boolean>(false);
  const [visitorName, setVisitorName] = useState<string>('');
  const [language, setLanguage] = useState<Language>('en');
  const [openFolder, setOpenFolder] = useState<WorkspaceTab | null>(null);
  const [bookingMode, setBookingMode] = useState<'service' | 'plan'>('service');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(AC_SERVICES[0].id);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(MAINTENANCE_PLANS[1].id);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [waMenuOpen, setWaMenuOpen] = useState<boolean>(false);

  const copy = SITE_COPY[language];
  const isRtl = language === 'ur';

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleWelcomeComplete = (chosen: Language, name: string) => {
    setLanguage(chosen);
    if (name.trim()) {
      setVisitorName(name.trim());
    }
    setShowWelcome(false);
  };

  const openAndScrollTo = (target: WorkspaceTab) => {
    setOpenFolder(target);
    scrollToFolder(target);
  };

  const handleNavigateTarget = (target: NavTarget) => {
    openAndScrollTo(target);
  };

  const handleSelectService = (service: AcService) => {
    setBookingMode('service');
    setSelectedServiceId(service.id);
    openAndScrollTo('booking');
  };

  const handleSelectPlan = (plan: MaintenancePlan) => {
    setBookingMode('plan');
    setSelectedPlanId(plan.id);
    openAndScrollTo('booking');
  };

  const handleCreateBooking = (booking: BookingRecord) => {
    setToastMessage(`HA Cool: ${booking.id} (${booking.preferredDate})`);
  };

  const verticalFolders: { id: WorkspaceTab; label: string; icon: typeof Wrench }[] = [
    { id: 'partners', label: copy.hub.partnersTab, icon: Users },
    { id: 'services', label: copy.hub.servicesTab, icon: Wrench },
    { id: 'rates', label: copy.hub.ratesTab, icon: Layers },
    { id: 'plans', label: copy.hub.plansTab, icon: ShieldCheck },
    { id: 'booking', label: copy.bookingDesk.scheduleTab, icon: CalendarCheck2 },
  ];

  const handleDisclaimerContinue = (chosenLanguage: Language) => {
    setLanguage(chosenLanguage);
    setShowDisclaimer(false);
    setShowWelcome(true);
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-[#0B1324] text-white overflow-x-hidden"
    >
      <AnimatePresence mode="wait">
        {showDisclaimer && (
          <AssignmentDisclaimer key="disclaimer-gate" onContinue={handleDisclaimerContinue} />
        )}
        {!showDisclaimer && showWelcome && (
          <WelcomeIntro
            key="welcome-gate"
            initialName={visitorName}
            onComplete={handleWelcomeComplete}
          />
        )}
      </AnimatePresence>

      <motion.div
        key={showDisclaimer || showWelcome ? 'intro-behind' : 'site-entered'}
        initial={!showDisclaimer && !showWelcome ? { opacity: 0, y: 14, scale: 0.992 } : false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 flex flex-col"
      >
        <Navbar
          copy={copy.nav}
          onNavigateTarget={handleNavigateTarget}
          onBookNowClick={() => openAndScrollTo('booking')}
        />

        <main className="flex-1">
        <HeroSection
          language={language}
          visitorName={visitorName}
          copy={copy.hero}
          languageBar={copy.languageBar}
          onLanguageChange={setLanguage}
          onReplayIntro={() => setShowWelcome(true)}
          onScheduleClick={() => openAndScrollTo('booking')}
          onCheckRatesClick={() => openAndScrollTo('rates')}
        />

          <section id="workspace" className="relative py-8 sm:py-12 bg-[#0B1324] text-white overflow-hidden">
            <WorkspaceWaterBackdrop />

            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
              {/* Upper: Clean Side-by-Side Medium Portraits (Husnain & Aleesh Khan) */}
              <FoundersPortraitPair
                copy={copy.owner}
                onBookClick={() => openAndScrollTo('booking')}
              />

              {/* Top 3 Pinned Customer Reviews (Karachi) */}
              <PinnedReviewsSection language={language} />

              {/* Lower (Last Mein): Connected Vertical Line Folder Stack */}
              <div className="max-w-4xl mx-auto pt-6 border-t border-sky-400/15">
                <div className="mb-4">
                  <p className="text-xs font-semibold text-sky-300">{copy.hub.kicker}</p>
                </div>

                <div
                  className={`relative flex flex-col space-y-3 ${
                    isRtl
                      ? 'border-r-2 border-sky-400/35 pr-5 sm:pr-7'
                      : 'border-l-2 border-sky-400/35 pl-5 sm:pl-7'
                  }`}
                >
                  {/* Animated Water-Light Pulse Traveling Down the Vertical Rail */}
                  <motion.span
                    aria-hidden="true"
                    animate={{ top: ['-10%', '100%'], opacity: [0, 0.9, 0.9, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                    className={`absolute w-[3px] h-16 rounded-full bg-gradient-to-b from-transparent via-sky-300 to-cyan-100 shadow-[0_0_12px_rgba(56,189,248,0.8)] pointer-events-none ${
                      isRtl ? '-right-[2.5px]' : '-left-[2.5px]'
                    }`}
                  />

                  {verticalFolders.map((item, idx) => {
                    const Icon = item.icon;
                    const isOpen = openFolder === item.id;

                    return (
                      <motion.div
                        key={item.id}
                        id={`folder-${item.id}`}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.25, delay: idx * 0.04 }}
                        className="relative scroll-mt-20"
                      >
                        {/* Vertical track node marker */}
                        <span
                          aria-hidden="true"
                          className={`absolute top-5 w-3 h-3 rounded-full border-2 transition-colors ${
                            isRtl ? '-right-[27px] sm:-right-[35px]' : '-left-[27px] sm:-left-[35px]'
                          } ${
                            isOpen
                              ? 'bg-sky-400 border-white shadow-[0_0_0_4px_rgba(56,189,248,0.28)]'
                              : 'bg-[#0E1E3B] border-sky-400/75'
                          }`}
                        />

                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => {
                            playSwitchSound();
                            setOpenFolder((prev) => (prev === item.id ? null : item.id));
                          }}
                          className={`w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl border transition-all cursor-pointer backdrop-blur-md ${
                            isOpen
                              ? 'bg-gradient-to-r from-[#122B54] to-[#0E2144] text-white border-sky-400/65 shadow-[0_0_26px_rgba(56,189,248,0.22)]'
                              : 'bg-[#0F1F3E]/82 hover:bg-[#132952]/90 text-white border-sky-400/25 hover:border-sky-300/50 shadow-xs'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {item.id === 'partners' ? (
                              <span className="inline-flex -space-x-1.5 shrink-0" aria-hidden="true">
                                <img
                                  src="/assets/brand/founder-portrait.jpg"
                                  alt=""
                                  loading="eager"
                                  decoding="async"
                                  referrerPolicy="no-referrer"
                                  className="w-6 h-6 rounded-full object-cover object-top ring-1 ring-sky-300/80"
                                />
                                <img
                                  src="/assets/brand/partner-portrait.jpg"
                                  alt=""
                                  loading="eager"
                                  decoding="async"
                                  referrerPolicy="no-referrer"
                                  className="w-6 h-6 rounded-full object-cover object-top ring-1 ring-sky-300/80"
                                />
                              </span>
                            ) : (
                              <span
                                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                  isOpen
                                    ? 'bg-sky-400/25 text-sky-200'
                                    : 'bg-sky-500/15 text-sky-300'
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                              </span>
                            )}
                            <span className="font-display text-sm sm:text-base font-semibold truncate">
                              {item.label}
                            </span>
                          </div>

                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-sky-300' : 'text-sky-300/70'
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="pt-3 pb-2">
                                {item.id === 'partners' && (
                                  <FoundersDetailsPanel
                                    copy={copy.owner}
                                    onBookClick={() => openAndScrollTo('booking')}
                                  />
                                )}

                                {item.id === 'services' && (
                                  <div className="rounded-2xl bg-[#EEF6FF] border border-sky-300/40 p-4 sm:p-6 text-slate-900 shadow-2xl">
                                    <ServicesSection
                                      language={language}
                                      copy={copy.services}
                                      selectedServiceId={selectedServiceId}
                                      onSelectService={handleSelectService}
                                    />
                                  </div>
                                )}

                                {item.id === 'rates' && (
                                  <div className="rounded-2xl bg-[#EEF6FF] border border-sky-300/40 p-4 sm:p-6 text-slate-900 shadow-2xl">
                                    <RateListSection language={language} copy={copy.rateList} />
                                  </div>
                                )}

                                {item.id === 'plans' && (
                                  <div className="rounded-2xl bg-[#EEF6FF] border border-sky-300/40 p-4 sm:p-6 text-slate-900 shadow-2xl">
                                    <MaintenancePlansSection
                                      language={language}
                                      copy={copy.plans}
                                      selectedPlanId={selectedPlanId}
                                      onSelectPlan={handleSelectPlan}
                                    />
                                    <CoolingShowcaseSection
                                      language={language}
                                      copy={copy.coolingShowcase}
                                    />
                                  </div>
                                )}

                                {item.id === 'booking' && (
                                  <div className="bg-[#EEF6FF] rounded-2xl border border-sky-300/40 p-5 sm:p-7 text-slate-900 shadow-2xl">
                                    <BookingSection
                                      language={language}
                                      initialCustomerName={visitorName}
                                      copy={copy.booking}
                                      bookingMode={bookingMode}
                                      selectedServiceId={selectedServiceId}
                                      selectedPlanId={selectedPlanId}
                                      onModeChange={setBookingMode}
                                      onServiceChange={setSelectedServiceId}
                                      onPlanChange={setSelectedPlanId}
                                      onCreateBooking={handleCreateBooking}
                                    />
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </main>

      <Footer
        copy={copy.footer}
        navCopy={copy.nav}
        onNavigateTarget={handleNavigateTarget}
        onBookNowClick={() => openAndScrollTo('booking')}
      />
      </motion.div>

      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
        <AnimatePresence>
          {waMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.97 }}
              transition={{ duration: 0.16 }}
              className="w-72 rounded-xl bg-[#0B1324] text-white border border-slate-800 shadow-2xl p-3.5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
                <span className="text-xs font-semibold text-sky-300">
                  HA Cool · Direct WhatsApp
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playTapSound();
                    setWaMenuOpen(false);
                  }}
                  aria-label="Close WhatsApp contacts"
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1.5" dir="ltr">
                {WHATSAPP_CONTACTS.map((contact) => {
                  const name =
                    language === 'ur'
                      ? contact.nameUr
                      : language === 'roman'
                        ? contact.nameRoman
                        : contact.nameEn;
                  return (
                    <a
                      key={contact.id}
                      href={getWhatsAppUrl(
                        'Assalam-o-Alaikum HA Cool, mujhe AC/Fridge service ya market rate confirm karna hai.',
                        contact.raw
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playTapSound()}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#101A2F] hover:bg-emerald-950 border border-slate-800 hover:border-emerald-500 transition-colors"
                    >
                      <div>
                        <p className="text-xs font-semibold text-white">{name}</p>
                        <p className="font-mono text-xs text-emerald-400 mt-0.5">
                          {contact.display}
                        </p>
                      </div>
                      <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            playTapSound();
            setWaMenuOpen((prev) => !prev);
          }}
          aria-expanded={waMenuOpen}
          aria-label="Contact HA Cool on WhatsApp"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>WhatsApp</span>
        </motion.button>
      </div>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 right-4 z-50 max-w-sm bg-slate-900 text-white px-4 py-3 rounded-lg shadow-lg border border-slate-700 text-sm font-medium"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
