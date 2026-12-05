import { useMemo, useState } from 'react';
import { CalendarClock, Search, XCircle } from 'lucide-react';
import { TIME_SLOTS, formatPKR } from '../data/services';
import { SiteCopy } from '../data/translations';
import { BookingRecord, BookingStatus } from '../types/booking';
import { playSoftTone, playSwitchSound, playTapSound } from '../utils/soundEffects';

interface MyBookingsSectionProps {
  copy: SiteCopy['myBookings'];
  bookings: BookingRecord[];
  onReschedule: (bookingId: string, newDate: string, newSlot: string) => void;
  onCancelBooking: (bookingId: string) => void;
  onCreateNewClick: () => void;
}

const STATUS_FILTERS: ('All' | BookingStatus)[] = ['All', 'Scheduled', 'Completed', 'Cancelled'];

function getTodayIso(): string {
  return new Date().toISOString().split('T')[0];
}

export function MyBookingsSection({
  copy,
  bookings,
  onReschedule,
  onCancelBooking,
  onCreateNewClick,
}: MyBookingsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | BookingStatus>('All');
  const [reschedulingId, setReschedulingId] = useState<string | null>(null);
  const [editDate, setEditDate] = useState<string>('');
  const [editSlot, setEditSlot] = useState<string>(TIME_SLOTS[0]);
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

  const statusLabels: Record<'All' | BookingStatus, string> = {
    All: copy.all,
    Scheduled: copy.scheduled,
    Completed: copy.completed,
    Cancelled: copy.cancelled,
  };

  const filteredBookings = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return bookings.filter((booking) => {
      const matchesStatus = statusFilter === 'All' || booking.status === statusFilter;
      const matchesQuery =
        !query ||
        booking.id.toLowerCase().includes(query) ||
        booking.customerName.toLowerCase().includes(query) ||
        booking.phone.toLowerCase().includes(query) ||
        booking.itemName.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, searchQuery, statusFilter]);

  const startReschedule = (booking: BookingRecord) => {
    setConfirmCancelId(null);
    setReschedulingId(booking.id);
    setEditDate(booking.preferredDate);
    setEditSlot(booking.timeSlot);
  };

  const saveReschedule = (bookingId: string) => {
    if (!editDate) return;
    onReschedule(bookingId, editDate, editSlot);
    setReschedulingId(null);
  };

  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
        <div className="max-w-xl">
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {copy.heading}
          </h3>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            {copy.subtext}
          </p>
        </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                aria-label="Search bookings by reference ID, name, or phone"
                placeholder={copy.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 pl-9 pr-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              {STATUS_FILTERS.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    playSwitchSound();
                    setStatusFilter(status);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    statusFilter === status
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {statusLabels[status]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            <p className="font-display text-lg font-semibold text-slate-900">
              {copy.noResultsTitle}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {copy.noResultsDesc}
            </p>
            <button
              type="button"
              onClick={onCreateNewClick}
              className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer"
            >
              {copy.bookBtn}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => {
              const isRescheduling = reschedulingId === booking.id;
              const isConfirmingCancel = confirmCancelId === booking.id;

              const statusTextClass =
                booking.status === 'Scheduled'
                  ? 'text-sky-700'
                  : booking.status === 'Completed'
                    ? 'text-emerald-700'
                    : 'text-slate-500';

              return (
                <article
                  key={booking.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 transition-colors hover:border-slate-300"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono tabular-nums font-semibold text-slate-900">
                          {booking.id}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={`font-semibold ${statusTextClass}`}>
                          {statusLabels[booking.status]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{booking.acType}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {booking.unitCount}
                        </span>
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-900">
                        {booking.itemName}
                      </h3>

                      <p className="text-sm text-slate-600">
                        {booking.customerName} · <span dir="ltr" className="font-mono tabular-nums">{booking.phone}</span> · {booking.address}
                      </p>

                      {booking.notes && (
                        <p className="text-xs text-slate-500 pt-1">
                          {copy.notePrefix} {booking.notes}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                      <div className="sm:text-right">
                        <p className="font-mono tabular-nums text-sm font-semibold text-slate-900">
                          {booking.preferredDate}
                        </p>
                        <p dir="ltr" className="font-mono tabular-nums text-xs text-slate-500 mt-0.5">
                          {booking.timeSlot}
                        </p>
                        <p className="font-mono tabular-nums text-sm font-semibold text-slate-900 mt-1">
                          {copy.estPrefix} {formatPKR(booking.estimatedTotal)}
                        </p>
                      </div>

                      {booking.status === 'Scheduled' && (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => startReschedule(booking)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <CalendarClock className="w-3.5 h-3.5" />
                            {copy.rescheduleBtn}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setReschedulingId(null);
                              setConfirmCancelId(isConfirmingCancel ? null : booking.id);
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            {copy.cancelBtn}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {isRescheduling && (
                    <div className="mt-5 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-end gap-4">
                      <div>
                        <label
                          htmlFor={`reschedule-date-${booking.id}`}
                          className="block text-xs font-medium text-slate-700 mb-1"
                        >
                          {copy.newDate}
                        </label>
                        <input
                          id={`reschedule-date-${booking.id}`}
                          type="date"
                          min={getTodayIso()}
                          value={editDate}
                          onChange={(e) => setEditDate(e.target.value)}
                          className="px-3 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`reschedule-slot-${booking.id}`}
                          className="block text-xs font-medium text-slate-700 mb-1"
                        >
                          {copy.newSlot}
                        </label>
                        <select
                          id={`reschedule-slot-${booking.id}`}
                          value={editSlot}
                          onChange={(e) => setEditSlot(e.target.value)}
                          className="px-3 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-sky-600"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => saveReschedule(booking.id)}
                          className="px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer"
                        >
                          {copy.saveSlot}
                        </button>
                        <button
                          type="button"
                          onClick={() => setReschedulingId(null)}
                          className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                        >
                          {copy.dismiss}
                        </button>
                      </div>
                    </div>
                  )}

                  {isConfirmingCancel && (
                    <div className="mt-5 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-xs font-medium text-slate-700">
                        {copy.confirmCancelPrompt} (<span className="font-mono">{booking.id}</span>)
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            playSoftTone();
                            onCancelBooking(booking.id);
                            setConfirmCancelId(null);
                          }}
                          className="px-4 py-2 text-xs font-semibold text-white bg-red-700 hover:bg-red-800 rounded-lg cursor-pointer"
                        >
                          {copy.confirmCancelBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            playTapSound();
                            setConfirmCancelId(null);
                          }}
                          className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                        >
                          {copy.keepBtn}
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
    </div>
  );
}
