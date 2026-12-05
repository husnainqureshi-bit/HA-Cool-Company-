import { FormEvent, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  AC_SERVICES,
  AC_UNIT_TYPES,
  BRAZING_RATE_PER_JOINT,
  MAINTENANCE_PLANS,
  TIME_SLOTS,
  formatOrderWhatsAppMessage,
  formatPKR,
  getOrderWhatsAppUrl,
} from '../data/services';
import { PLAN_TEXT, SERVICE_TEXT } from '../data/localizedCatalog';
import { SiteCopy } from '../data/translations';
import { AcUnitType, BookingRecord, Language } from '../types/booking';
import { playSuccessChime, playSwitchSound, playTapSound } from '../utils/soundEffects';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingSectionProps {
  language: Language;
  initialCustomerName?: string;
  copy: SiteCopy['booking'];
  bookingMode: 'service' | 'plan';
  selectedServiceId: string;
  selectedPlanId: string;
  onModeChange: (mode: 'service' | 'plan') => void;
  onServiceChange: (serviceId: string) => void;
  onPlanChange: (planId: string) => void;
  onCreateBooking: (booking: BookingRecord) => void;
}

interface FormErrors {
  customerName?: string;
  phone?: string;
  email?: string;
  address?: string;
  preferredDate?: string;
  notes?: string;
}

function getTomorrowIso(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
}

function getTodayIso(): string {
  return new Date().toISOString().split('T')[0];
}

export function BookingSection({
  language,
  initialCustomerName = '',
  copy,
  bookingMode,
  selectedServiceId,
  selectedPlanId,
  onModeChange,
  onServiceChange,
  onPlanChange,
  onCreateBooking,
}: BookingSectionProps) {
  const [acType, setAcType] = useState<AcUnitType>('DC Inverter AC');
  const [unitCount, setUnitCount] = useState<number>(1);
  const [brazingJoints, setBrazingJoints] = useState<number>(0);
  const [preferredDate, setPreferredDate] = useState<string>(getTomorrowIso());
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[0]);
  const [customerName, setCustomerName] = useState<string>(initialCustomerName);
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);
  const [showWaPopup, setShowWaPopup] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<boolean>(false);

  useEffect(() => {
    if (initialCustomerName && !customerName) {
      setCustomerName(initialCustomerName);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCustomerName]);

  useEffect(() => {
    if (selectedServiceId === 'refrigerator-full-service') {
      setAcType('Refrigerator / Deep Freezer');
    } else if (selectedServiceId === 'ducted-cassette-overhaul') {
      setAcType('Cassette / Central');
    } else if (acType === 'Refrigerator / Deep Freezer') {
      setAcType('DC Inverter AC');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedServiceId]);

  const selectedService = useMemo(
    () => AC_SERVICES.find((s) => s.id === selectedServiceId) ?? AC_SERVICES[0],
    [selectedServiceId]
  );

  const selectedPlan = useMemo(
    () => MAINTENANCE_PLANS.find((p) => p.id === selectedPlanId) ?? MAINTENANCE_PLANS[0],
    [selectedPlanId]
  );

  const unitConfig = useMemo(
    () => AC_UNIT_TYPES.find((u) => u.label === acType) ?? AC_UNIT_TYPES[0],
    [acType]
  );

  const localizedServiceTitle =
    SERVICE_TEXT[language]?.[selectedService.id]?.title ?? selectedService.title;
  const localizedPlanName =
    PLAN_TEXT[language]?.[selectedPlan.id]?.name ?? selectedPlan.name;

  const brazingCost = bookingMode === 'service' ? brazingJoints * BRAZING_RATE_PER_JOINT : 0;

  const estimatedTotal = useMemo(() => {
    if (bookingMode === 'plan') {
      return selectedPlan.annualPrice;
    }
    const base = selectedService.basePrice * unitConfig.multiplier * unitCount;
    const multiUnitDiscount = unitCount >= 3 ? 0.9 : 1;
    return Math.round(base * multiUnitDiscount) + brazingCost;
  }, [bookingMode, selectedPlan, selectedService, unitConfig, unitCount, brazingCost]);

  const formattedWhatsAppText = useMemo(() => {
    if (!confirmedBooking) return '';
    return formatOrderWhatsAppMessage(confirmedBooking);
  }, [confirmedBooking]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (customerName.trim().length < 2) {
      nextErrors.customerName = copy.errors.name;
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (cleanPhone.length < 8 || !/^\+?\d{8,15}$/.test(cleanPhone)) {
      nextErrors.phone = copy.errors.phone;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = copy.errors.email;
    }
    if (address.trim().length < 8) {
      nextErrors.address = copy.errors.address;
    }
    if (!preferredDate || preferredDate < getTodayIso()) {
      nextErrors.preferredDate = copy.errors.date;
    }
    if (notes.trim().length < 5) {
      nextErrors.notes = copy.errors.notes;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const newBooking: BookingRecord = {
      id: `HA-2026-${randomDigits}`,
      itemType: bookingMode,
      itemId: bookingMode === 'service' ? selectedService.id : selectedPlan.id,
      itemName: bookingMode === 'service' ? localizedServiceTitle : localizedPlanName,
      acType,
      unitCount: bookingMode === 'service' ? unitCount : 1,
      brazingJoints: bookingMode === 'service' ? brazingJoints : 0,
      preferredDate,
      timeSlot,
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      notes: notes.trim(),
      estimatedTotal,
      status: 'Scheduled',
      createdAt: new Date().toISOString(),
    };

    playSuccessChime();
    onCreateBooking(newBooking);
    setConfirmedBooking(newBooking);
    setShowWaPopup(true);
    setCopiedText(false);
    setCustomerName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setNotes('');
    setBrazingJoints(0);
    setErrors({});
  };

  const handleCopyMessage = async () => {
    if (!formattedWhatsAppText) return;
    playTapSound();
    try {
      await navigator.clipboard.writeText(formattedWhatsAppText);
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 2500);
    } catch {
      setCopiedText(false);
    }
  };

  return (
    <div>
      <div className="max-w-2xl mb-7">
        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          {copy.heading}
        </h3>
        <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
          {copy.subtext}
        </p>
      </div>

      {confirmedBooking ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden bg-gradient-to-br from-emerald-50/70 via-white to-sky-50/60 rounded-2xl border border-emerald-200/90 p-5 sm:p-8 max-w-3xl shadow-sm"
        >
          {/* Subtle decorative celebratory particles */}
          <div className="pointer-events-none absolute top-4 right-5 flex items-center gap-2 opacity-80" aria-hidden="true">
            <motion.span
              animate={{ scale: [1, 1.35, 1], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-2 h-2 rounded-full bg-emerald-500"
            />
            <motion.span
              animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.9, 0.3] }}
              transition={{ duration: 2.8, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 rounded-full bg-sky-500"
            />
            <Sparkles className="w-4 h-4 text-emerald-600" />
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
            {/* Animated checkmark celebration ring */}
            <div className="relative flex items-center justify-center w-14 h-14 shrink-0">
              <motion.span
                initial={{ scale: 0.7, opacity: 0.7 }}
                animate={{ scale: [1, 1.45], opacity: [0.55, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full bg-emerald-400/35"
              />
              <motion.div
                initial={{ scale: 0.5, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                className="relative w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md"
              >
                <CheckCircle2 className="w-7 h-7" />
              </motion.div>
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                {copy.confirmedLabel}
              </p>
              <motion.h3
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.25 }}
                className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1"
              >
                {copy.congratsTitle}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14, duration: 0.25 }}
                className="text-sm text-slate-700 mt-1.5 leading-relaxed"
              >
                {copy.congratsBody}
              </motion.p>

              <p className="text-xs sm:text-sm text-slate-600 mt-3">
                {copy.refIdLabel}{' '}
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {confirmedBooking.id}
                </span>
                {' · '}
                <span>{copy.confirmedPrefix}</span>{' '}
                <span dir="ltr" className="font-mono tabular-nums font-medium text-slate-900">
                  {confirmedBooking.preferredDate}
                </span>
                {' · '}
                <span dir="ltr" className="font-mono text-slate-800">{confirmedBooking.timeSlot}</span>
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-slate-200/80 text-sm">
                <div>
                  <span className="block text-xs text-slate-500">{copy.bookedPackageLabel}</span>
                  <span className="font-semibold text-slate-900">{confirmedBooking.itemName}</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">{copy.equipmentLabel}</span>
                  <span className="font-medium text-slate-800">
                    {confirmedBooking.acType} · {confirmedBooking.unitCount}
                    {confirmedBooking.brazingJoints ? ` · ${confirmedBooking.brazingJoints} taka` : ''}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">{copy.serviceAddressLabel}</span>
                  <span className="font-medium text-slate-800">{confirmedBooking.address}</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">{copy.payAfterLabel}</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    {formatPKR(confirmedBooking.estimatedTotal)}
                  </span>
                </div>
                <div className="sm:col-span-2">
                  <span className="block text-xs text-slate-500">{copy.complaintSummaryLabel}</span>
                  <span className="font-medium text-slate-800">{confirmedBooking.notes}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playTapSound();
                    setShowWaPopup(true);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{copy.waReopenBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTapSound();
                    setShowWaPopup(false);
                    setConfirmedBooking(null);
                  }}
                  className="px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors cursor-pointer"
                >
                  {copy.bookAnotherBtn}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-8 bg-slate-50/70 rounded-xl border border-slate-200 p-5 sm:p-8 space-y-7"
          >
            <div>
              <span className="block text-xs font-semibold text-slate-500 mb-2.5">
                {copy.bookingTypeLabel}
              </span>
              <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    playSwitchSound();
                    onModeChange('service');
                  }}
                  className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    bookingMode === 'service'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {copy.singleVisit}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSwitchSound();
                    onModeChange('plan');
                  }}
                  className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    bookingMode === 'plan'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {copy.annualPlan}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {bookingMode === 'service' ? (
                <div className="sm:col-span-2">
                  <label htmlFor="service-select" className="block text-sm font-medium text-slate-800 mb-1.5">
                    {copy.selectService}
                  </label>
                  <select
                    id="service-select"
                    value={selectedService.id}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                  >
                    {AC_SERVICES.map((service) => {
                      const title =
                        SERVICE_TEXT[language]?.[service.id]?.title ?? service.title;
                      return (
                        <option key={service.id} value={service.id}>
                          {service.code}. {title} — {formatPKR(service.basePrice)}
                        </option>
                      );
                    })}
                  </select>
                </div>
              ) : (
                <div className="sm:col-span-2">
                  <label htmlFor="plan-select" className="block text-sm font-medium text-slate-800 mb-1.5">
                    {copy.selectPlan}
                  </label>
                  <select
                    id="plan-select"
                    value={selectedPlan.id}
                    onChange={(e) => onPlanChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                  >
                    {MAINTENANCE_PLANS.map((plan) => {
                      const name = PLAN_TEXT[language]?.[plan.id]?.name ?? plan.name;
                      const coverage =
                        PLAN_TEXT[language]?.[plan.id]?.coverage ?? plan.coverage;
                      return (
                        <option key={plan.id} value={plan.id}>
                          {name} ({coverage}) — {formatPKR(plan.annualPrice)}
                        </option>
                      );
                    })}
                  </select>
                </div>
              )}

              <div>
                <label htmlFor="ac-type" className="block text-sm font-medium text-slate-800 mb-1.5">
                  {copy.acType}
                </label>
                <select
                  id="ac-type"
                  value={acType}
                  onChange={(e) => setAcType(e.target.value as AcUnitType)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                >
                  {AC_UNIT_TYPES.map((type) => (
                    <option key={type.label} value={type.label}>
                      {type.label} ({type.hint})
                    </option>
                  ))}
                </select>
              </div>

              {bookingMode === 'service' && (
                <div>
                  <label htmlFor="unit-count" className="block text-sm font-medium text-slate-800 mb-1.5">
                    {copy.unitCount}
                  </label>
                  <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white">
                    <button
                      type="button"
                      onClick={() => {
                        playTapSound();
                        setUnitCount((prev) => Math.max(1, prev - 1));
                      }}
                      aria-label="Decrease unit count"
                      className="px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      −
                    </button>
                    <input
                      id="unit-count"
                      type="number"
                      min={1}
                      max={20}
                      value={unitCount}
                      onChange={(e) => {
                        const parsed = parseInt(e.target.value, 10);
                        setUnitCount(Number.isNaN(parsed) ? 1 : Math.min(20, Math.max(1, parsed)));
                      }}
                      className="w-full text-center font-mono tabular-nums text-sm font-semibold text-slate-900 py-2.5 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        playTapSound();
                        setUnitCount((prev) => Math.min(20, prev + 1));
                      }}
                      aria-label="Increase unit count"
                      className="px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {bookingMode === 'service' && (
                <div>
                  <label htmlFor="brazing-joints" className="block text-sm font-medium text-slate-800 mb-1.5">
                    {copy.brazingJointsLabel}
                  </label>
                  <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white">
                    <button
                      type="button"
                      onClick={() => {
                        playTapSound();
                        setBrazingJoints((prev) => Math.max(0, prev - 1));
                      }}
                      aria-label="Decrease brazing joints"
                      className="px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      −
                    </button>
                    <input
                      id="brazing-joints"
                      type="number"
                      min={0}
                      max={20}
                      value={brazingJoints}
                      onChange={(e) => {
                        const parsed = parseInt(e.target.value, 10);
                        setBrazingJoints(Number.isNaN(parsed) ? 0 : Math.min(20, Math.max(0, parsed)));
                      }}
                      className="w-full text-center font-mono tabular-nums text-sm font-semibold text-slate-900 py-2.5 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        playTapSound();
                        setBrazingJoints((prev) => Math.min(20, prev + 1));
                      }}
                      aria-label="Increase brazing joints"
                      className="px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{copy.brazingHint}</p>
                </div>
              )}

              <div>
                <label htmlFor="preferred-date" className="block text-sm font-medium text-slate-800 mb-1.5">
                  {copy.preferredDate}
                </label>
                <input
                  id="preferred-date"
                  type="date"
                  min={getTodayIso()}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                />
                {errors.preferredDate && (
                  <p className="mt-1 text-xs text-red-700">{errors.preferredDate}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <span className="block text-sm font-medium text-slate-800 mb-2">
                  {copy.arrivalWindow}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const active = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          playTapSound();
                          setTimeSlot(slot);
                        }}
                        className={`flex items-center justify-between px-3.5 py-2.5 text-xs font-mono tabular-nums rounded-lg border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-sky-700 bg-sky-50 text-sky-900 font-semibold'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        <span dir="ltr">{slot}</span>
                        <Clock className="w-3.5 h-3.5 shrink-0 opacity-70" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="customer-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                  {copy.fullName}
                </label>
                <input
                  id="customer-name"
                  type="text"
                  placeholder="e.g. Hamza Tariq"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs text-red-700">{errors.customerName}</p>
                )}
              </div>

              <div>
                <label htmlFor="customer-phone" className="block text-sm font-medium text-slate-800 mb-1.5">
                  {copy.phone}
                </label>
                <input
                  id="customer-phone"
                  type="tel"
                  dir="ltr"
                  placeholder="03XX-XXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="customer-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                  {copy.email}
                </label>
                <input
                  id="customer-email"
                  type="email"
                  dir="ltr"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="service-address" className="block text-sm font-medium text-slate-800 mb-1.5">
                  {copy.address}
                </label>
                <input
                  id="service-address"
                  type="text"
                  placeholder={copy.addressPlaceholder}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-red-700">{errors.address}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="issue-notes" className="block text-sm font-medium text-slate-800 mb-1.5">
                  {copy.notes} <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="issue-notes"
                  rows={3}
                  placeholder={copy.notesPlaceholder}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                />
                {errors.notes && (
                  <p className="mt-1 text-xs text-red-700">{errors.notes}</p>
                )}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-slate-500">
                {copy.cancelNote}
              </p>
              <button
                type="submit"
                className="px-6 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
              >
                {copy.confirmBtn}
              </button>
            </div>
          </form>

          <aside className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-6 space-y-5 lg:sticky lg:top-24">
            <div>
              <p className="text-xs font-semibold text-slate-500">{copy.summaryTitle}</p>
              <h3 className="font-display text-xl font-bold text-slate-900 mt-1">
                {bookingMode === 'service' ? localizedServiceTitle : localizedPlanName}
              </h3>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-200 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-600">{copy.systemTypeLabel}</span>
                <span className="font-medium text-slate-900">{acType}</span>
              </div>
              {bookingMode === 'service' && (
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-600">{copy.unitCountLabel}</span>
                  <span className="font-mono tabular-nums font-medium text-slate-900">
                    {unitCount}
                  </span>
                </div>
              )}
              {bookingMode === 'service' && brazingJoints > 0 && (
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-600">
                    {copy.brazingRowLabel} ({brazingJoints} × {formatPKR(BRAZING_RATE_PER_JOINT)})
                  </span>
                  <span className="font-mono tabular-nums font-medium text-slate-900">
                    {formatPKR(brazingCost)}
                  </span>
                </div>
              )}
              {bookingMode === 'service' && unitCount >= 3 && (
                <div className="flex items-center justify-between gap-4 text-emerald-700">
                  <span>{copy.discountLabel}</span>
                  <span className="font-mono tabular-nums font-semibold">−10%</span>
                </div>
              )}
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-600 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {copy.visitDateLabel}
                </span>
                <span className="font-mono tabular-nums font-medium text-slate-900">
                  {preferredDate}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-600">{copy.arrivalLabel}</span>
                <span dir="ltr" className="font-mono tabular-nums text-xs font-medium text-slate-900">
                  {timeSlot}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-baseline justify-between gap-3">
              <div>
                <span className="block text-xs text-slate-500">{copy.estimatedTotal}</span>
                <span className="text-xs text-slate-500">{copy.paymentNote}</span>
              </div>
              <span className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-slate-900 whitespace-nowrap">
                {formatPKR(estimatedTotal)}
              </span>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600 leading-relaxed">
                {copy.partsNote}
              </p>
            </div>
          </aside>
        </div>
      )}

      {/* Mandatory WhatsApp Order Dispatch Popup */}
      <AnimatePresence>
        {confirmedBooking && showWaPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="wa-confirm-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/65 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-amber-700">
                      {copy.waPopupBadge}
                    </p>
                    <h4
                      id="wa-confirm-modal-title"
                      className="font-display text-lg sm:text-xl font-bold text-slate-900 mt-0.5"
                    >
                      {copy.waPopupTitle}
                    </h4>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playTapSound();
                    setShowWaPopup(false);
                  }}
                  aria-label={copy.waCloseBtn}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs sm:text-sm text-amber-950 leading-relaxed">
                {copy.waPopupDesc}
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-semibold text-slate-600">
                    {copy.waPreviewLabel}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 cursor-pointer"
                  >
                    {copiedText ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">{copy.waCopiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copy.waCopyBtn}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre
                  dir="ltr"
                  className="p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono leading-relaxed whitespace-pre-wrap break-words max-h-56 overflow-y-auto border border-slate-800"
                >
                  {formattedWhatsAppText}
                </pre>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <a
                  href={getOrderWhatsAppUrl(confirmedBooking)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playTapSound()}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{copy.waSendBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-85" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    playTapSound();
                    setShowWaPopup(false);
                  }}
                  className="px-4 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                >
                  {copy.waCloseBtn}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
