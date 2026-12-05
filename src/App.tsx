import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarCheck2, Layers, ShieldCheck, Users, Wrench, X } from 'lucide-react';
import {
  AC_SERVICES,
  INITIAL_SAMPLE_BOOKINGS,
  MAINTENANCE_PLANS,
  WHATSAPP_CONTACTS,
  getWhatsAppUrl,
} from './data/services';
import { SITE_COPY } from './data/translations';
import { AcService, BookingRecord, Language, MaintenancePlan } from './types/booking';
import { WelcomeIntro } from './components/WelcomeIntro';
import { Navbar, NavTarget } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CoolingShowcaseSection } from './components/CoolingShowcaseSection';
import { ServicesSection } from './components/ServicesSection';
import { RateListSection } from './components/RateListSection';
import { MaintenancePlansSection } from './components/MaintenancePlansSection';
import { OwnerSection } from './components/OwnerSection';
import { BookingSection } from './components/BookingSection';
import { MyBookingsSection } from './components/MyBookingsSection';
import { Footer } from './components/Footer';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import {
  isSoundEnabled,
  playSwitchSound,
  playTapSound,
  setSoundEnabled as persistSoundEnabled,
} from './utils/soundEffects';

const STORAGE_KEY = 'hacool_pk_bookings_v2';

type HubTab = 'services' | 'rates' | 'plans' | 'partners';
type DeskTab = 'schedule' | 'track';

function loadInitialBookings(): BookingRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_SAMPLE_BOOKINGS;
    const parsed = JSON.parse(raw) as BookingRecord[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_SAMPLE_BOOKINGS;
  } catch {
    return INITIAL_SAMPLE_BOOKINGS;
  }
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

export default function App() {
  const [showWelcome, setShowWelcome] = useState<boolean>(true);
  const [language, setLanguage] = useState<Language>('en');
  const [soundOn, setSoundOn] = useState<boolean>(isSoundEnabled);
  const [activeHubTab, setActiveHubTab] = useState<HubTab>('services');
  const [activeDeskTab, setActiveDeskTab] = useState<DeskTab>('schedule');
  const [bookingMode, setBookingMode] = useState<'service' | 'plan'>('service');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(AC_SERVICES[0].id);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(MAINTENANCE_PLANS[1].id);
  const [bookings, setBookings] = useState<BookingRecord[]>(loadInitialBookings);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [waMenuOpen, setWaMenuOpen] = useState<boolean>(false);

  const copy = SITE_COPY[language];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors in private browsing modes
    }
  }, [bookings]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    persistSoundEnabled(next);
  };

  const handleLanguagePick = (chosen: Language) => {
    setLanguage(chosen);
    setShowWelcome(false);
  };

  const handleNavigateTarget = (target: NavTarget) => {
    if (target === 'my-bookings') {
      setActiveDeskTab('track');
      scrollToSection('booking-desk');
      return;
    }
    setActiveHubTab(target);
    scrollToSection('studio-hub');
  };

  const handleSelectService = (service: AcService) => {
    setBookingMode('service');
    setSelectedServiceId(service.id);
    setActiveDeskTab('schedule');
    scrollToSection('booking-desk');
  };

  const handleSelectPlan = (plan: MaintenancePlan) => {
    setBookingMode('plan');
    setSelectedPlanId(plan.id);
    setActiveDeskTab('schedule');
    scrollToSection('booking-desk');
  };

  const handleCreateBooking = (booking: BookingRecord) => {
    setBookings((prev) => [booking, ...prev]);
    setToastMessage(`HA Cool: ${booking.id} (${booking.preferredDate})`);
  };

  const handleReschedule = (bookingId: string, newDate: string, newSlot: string) => {
    setBookings((prev) =>
      prev.map((item) =>
        item.id === bookingId
          ? { ...item, preferredDate: newDate, timeSlot: newSlot }
          : item
      )
    );
    setToastMessage(`${bookingId} → ${newDate}`);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((item) =>
        item.id === bookingId ? { ...item, status: 'Cancelled' } : item
      )
    );
    setToastMessage(`${bookingId} cancelled`);
  };

  const hubTabs: { id: HubTab; label: string; icon: typeof Wrench }[] = [
    { id: 'services', label: copy.hub.servicesTab, icon: Wrench },
    { id: 'rates', label: copy.hub.ratesTab, icon: Layers },
    { id: 'plans', label: copy.hub.plansTab, icon: ShieldCheck },
    { id: 'partners', label: copy.hub.partnersTab, icon: Users },
  ];

  return (
    <div
      dir={language === 'ur' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-slate-50 text-slate-900"
    >
      <AnimatePresence>
        {showWelcome && <WelcomeIntro onSelectLanguage={handleLanguagePick} />}
      </AnimatePresence>

      <Navbar
        copy={copy.nav}
        onNavigateTarget={handleNavigateTarget}
        onBookNowClick={() => {
          setActiveDeskTab('schedule');
          scrollToSection('booking-desk');
        }}
      />

      <main className="flex-1">
        <HeroSection
          language={language}
          soundEnabled={soundOn}
          copy={copy.hero}
          languageBar={copy.languageBar}
          onLanguageChange={setLanguage}
          onToggleSound={handleToggleSound}
          onReplayIntro={() => setShowWelcome(true)}
          onScheduleClick={() => {
            setActiveDeskTab('schedule');
            scrollToSection('booking-desk');
          }}
          onCheckRatesClick={() => {
            setActiveHubTab('rates');
            scrollToSection('studio-hub');
          }}
        />

        <section id="studio-hub" className="py-12 lg:py-16 bg-slate-100/70 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
              <div>
                <p className="text-xs font-semibold text-sky-700 mb-1.5">
                  {copy.hub.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                  {copy.hub.heading}
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="HA Cool interactive studio sections"
                className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl shadow-xs self-start lg:self-auto"
              >
                {hubTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeHubTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        playSwitchSound();
                        setActiveHubTab(tab.id);
                      }}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeHubTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                {activeHubTab === 'services' && (
                  <ServicesSection
                    language={language}
                    copy={copy.services}
                    selectedServiceId={selectedServiceId}
                    onSelectService={handleSelectService}
                  />
                )}

                {activeHubTab === 'rates' && (
                  <RateListSection language={language} copy={copy.rateList} />
                )}

                {activeHubTab === 'plans' && (
                  <div>
                    <MaintenancePlansSection
                      language={language}
                      copy={copy.plans}
                      selectedPlanId={selectedPlanId}
                      onSelectPlan={handleSelectPlan}
                    />
                    <CoolingShowcaseSection copy={copy.coolingShowcase} />
                  </div>
                )}

                {activeHubTab === 'partners' && (
                  <OwnerSection
                    copy={copy.owner}
                    onBookClick={() => {
                      setActiveDeskTab('schedule');
                      scrollToSection('booking-desk');
                    }}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section id="booking-desk" className="py-12 lg:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div
                role="tablist"
                aria-label="Booking and appointment management"
                className="inline-flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDeskTab === 'schedule'}
                  onClick={() => {
                    playSwitchSound();
                    setActiveDeskTab('schedule');
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeDeskTab === 'schedule'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <CalendarCheck2 className="w-4 h-4 shrink-0" />
                  <span>{copy.bookingDesk.scheduleTab}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDeskTab === 'track'}
                  onClick={() => {
                    playSwitchSound();
                    setActiveDeskTab('track');
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeDeskTab === 'track'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{copy.bookingDesk.trackTab}</span>
                  <span className="font-mono tabular-nums text-xs opacity-80">
                    ({bookings.length})
                  </span>
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeDeskTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                {activeDeskTab === 'schedule' ? (
                  <BookingSection
                    language={language}
                    copy={copy.booking}
                    bookingMode={bookingMode}
                    selectedServiceId={selectedServiceId}
                    selectedPlanId={selectedPlanId}
                    onModeChange={setBookingMode}
                    onServiceChange={setSelectedServiceId}
                    onPlanChange={setSelectedPlanId}
                    onCreateBooking={handleCreateBooking}
                    onViewBookings={() => setActiveDeskTab('track')}
                  />
                ) : (
                  <MyBookingsSection
                    copy={copy.myBookings}
                    bookings={bookings}
                    onReschedule={handleReschedule}
                    onCancelBooking={handleCancelBooking}
                    onCreateNewClick={() => setActiveDeskTab('schedule')}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>

      <Footer
        copy={copy.footer}
        navCopy={copy.nav}
        onNavigateTarget={handleNavigateTarget}
      />

      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
        <AnimatePresence>
          {waMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="w-72 rounded-xl bg-slate-950 text-white border border-slate-800 shadow-2xl p-3.5 space-y-2"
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
                      href={getWhatsAppUrl('Assalam-o-Alaikum HA Cool, mujhe AC/Fridge service ya market rate confirm karna hai.', contact.raw)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playTapSound()}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-900 hover:bg-emerald-950 border border-slate-800 hover:border-emerald-500 transition-colors"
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
          <span>WhatsApp (3)</span>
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
