import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  AC_SERVICES,
  INITIAL_SAMPLE_BOOKINGS,
  MAINTENANCE_PLANS,
  getWhatsAppUrl,
} from './data/services';
import { SITE_COPY } from './data/translations';
import { AcService, BookingRecord, Language, MaintenancePlan } from './types/booking';
import { WelcomeIntro } from './components/WelcomeIntro';
import { Navbar } from './components/Navbar';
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

const STORAGE_KEY = 'hacool_pk_bookings_v2';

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
  const [bookingMode, setBookingMode] = useState<'service' | 'plan'>('service');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(AC_SERVICES[0].id);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(MAINTENANCE_PLANS[1].id);
  const [bookings, setBookings] = useState<BookingRecord[]>(loadInitialBookings);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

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

  const handleLanguagePick = (chosen: Language) => {
    setLanguage(chosen);
    setShowWelcome(false);
  };

  const handleSelectService = (service: AcService) => {
    setBookingMode('service');
    setSelectedServiceId(service.id);
    scrollToSection('book-online');
  };

  const handleSelectPlan = (plan: MaintenancePlan) => {
    setBookingMode('plan');
    setSelectedPlanId(plan.id);
    scrollToSection('book-online');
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

  return (
    <div
      dir={language === 'ur' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-slate-50 text-slate-900"
    >
      <AnimatePresence>
        {showWelcome && <WelcomeIntro onSelectLanguage={handleLanguagePick} />}
      </AnimatePresence>

      <Navbar copy={copy.nav} onBookNowClick={() => scrollToSection('book-online')} />

      <main className="flex-1">
        <HeroSection
          language={language}
          copy={copy.hero}
          languageBar={copy.languageBar}
          onLanguageChange={setLanguage}
          onReplayIntro={() => setShowWelcome(true)}
          onScheduleClick={() => scrollToSection('book-online')}
          onTrackClick={() => scrollToSection('rate-list')}
        />

        <CoolingShowcaseSection copy={copy.coolingShowcase} />

        <ServicesSection
          language={language}
          copy={copy.services}
          selectedServiceId={selectedServiceId}
          onSelectService={handleSelectService}
        />

        <RateListSection language={language} copy={copy.rateList} />

        <MaintenancePlansSection
          language={language}
          copy={copy.plans}
          selectedPlanId={selectedPlanId}
          onSelectPlan={handleSelectPlan}
        />

        <OwnerSection
          copy={copy.owner}
          onBookClick={() => scrollToSection('book-online')}
        />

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
          onViewBookings={() => scrollToSection('my-bookings')}
        />

        <MyBookingsSection
          copy={copy.myBookings}
          bookings={bookings}
          onReschedule={handleReschedule}
          onCancelBooking={handleCancelBooking}
          onCreateNewClick={() => scrollToSection('book-online')}
        />
      </main>

      <Footer copy={copy.footer} navCopy={copy.nav} />

      <a
        href={getWhatsAppUrl('Assalam-o-Alaikum HA Cool, mujhe AC/Fridge service ya original market rates maloom karne hain.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact HA Cool on WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg text-xs font-semibold transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
      >
        <WhatsAppIcon className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>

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
