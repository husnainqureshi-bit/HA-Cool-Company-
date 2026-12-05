import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Pin, Star } from 'lucide-react';
import { Language } from '../types/booking';

interface PinnedReviewsSectionProps {
  language: Language;
}

interface PinnedReview {
  id: string;
  name: string;
  area: string;
  postedAt: string;
  appliance: string;
  comment: string;
  rating: number;
}

function formatRelativeAge(postedAtIso: string, language: Language, nowMs: number): string {
  const postedMs = new Date(postedAtIso).getTime();
  const diffDays = Math.max(0, Math.floor((nowMs - postedMs) / (1000 * 60 * 60 * 24)));

  if (diffDays === 0) {
    if (language === 'ur') return 'آج';
    if (language === 'roman') return 'Aaj';
    return 'Today';
  }

  if (diffDays < 7) {
    if (language === 'ur') return `${diffDays} دن پہلے`;
    if (language === 'roman') return `${diffDays} din pehle`;
    return diffDays === 1 ? '1 day ago' : `${diffDays} days ago`;
  }

  if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    if (language === 'ur') return weeks === 1 ? '1 ہفتہ پہلے' : `${weeks} ہفتے پہلے`;
    if (language === 'roman') return weeks === 1 ? '1 hafta pehle' : `${weeks} haftay pehle`;
    return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;
  }

  if (diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    if (language === 'ur') return months === 1 ? '1 مہینہ پہلے' : `${months} مہینے پہلے`;
    if (language === 'roman') return months === 1 ? '1 mahina pehle' : `${months} maheenay pehle`;
    return months === 1 ? '1 month ago' : `${months} months ago`;
  }

  const years = Math.floor(diffDays / 365);
  if (language === 'ur') return `${years} سال پہلے`;
  if (language === 'roman') return `${years} saal pehle`;
  return years === 1 ? '1 year ago' : `${years} years ago`;
}

const PINNED_COPY: Record<
  Language,
  {
    kicker: string;
    heading: string;
    pinnedBadge: string;
    reviews: PinnedReview[];
  }
> = {
  en: {
    kicker: 'Pinned Client Feedback · Saddar & Across Karachi',
    heading: 'Top 3 Pinned Customer Reviews',
    pinnedBadge: 'Pinned',
    reviews: [
      {
        id: 'pin-1',
        name: 'Bilal Qureshi',
        area: 'DHA Phase 5, Karachi',
        postedAt: '2026-12-02T14:20:00+05:00',
        appliance: 'Gree 1.5 Ton Inverter AC',
        comment:
          'My Gree inverter started dripping water indoors and flashing E6 late at night. Husnain arranged a technician quickly, cleared the drain line, and sealed a flare leak properly. Cooling is crisp again.',
        rating: 5,
      },
      {
        id: 'pin-2',
        name: 'Sadia Tariq',
        area: 'PECHS Block 2, Karachi',
        postedAt: '2026-11-28T11:10:00+05:00',
        appliance: 'Dawlance Double-Door Fridge',
        comment:
          'Our refrigerator stopped cooling the lower section right before the weekend. Aleesh inspected the thermostat and capillary, explained the issue honestly before starting, and restored cooling the same day.',
        rating: 5,
      },
      {
        id: 'pin-3',
        name: 'Kamran Memon',
        area: 'Saddar / Clifton Office, Karachi',
        postedAt: '2026-11-21T16:45:00+05:00',
        appliance: '4 Office Split Units',
        comment:
          'We regularly use their Saddar Jahangir Park workshop team for our office ACs. Always on time, zero hidden charges, and they properly pressure-test every joint instead of rushing.',
        rating: 5,
      },
    ],
  },
  roman: {
    kicker: 'Pinned Client Feedback · Saddar & Karachi',
    heading: 'Top 3 Pinned Customer Reviews',
    pinnedBadge: 'Pinned',
    reviews: [
      {
        id: 'pin-1',
        name: 'Bilal Qureshi',
        area: 'DHA Phase 5, Karachi',
        postedAt: '2026-12-02T14:20:00+05:00',
        appliance: 'Gree 1.5 Ton Inverter AC',
        comment:
          'Raat ko mera Gree inverter indoor se pani tapka raha tha aur E6 error de raha tha. Husnain bhai ne foran technician bheja, drain saaf ki aur flare leak theek kar di. Ab cooling zabardast hai.',
        rating: 5,
      },
      {
        id: 'pin-2',
        name: 'Sadia Tariq',
        area: 'PECHS Block 2, Karachi',
        postedAt: '2026-11-28T11:10:00+05:00',
        appliance: 'Dawlance Double-Door Fridge',
        comment:
          'Hamare fridge ke neeche wale hissay mein cooling bilkul khatam ho gayi thi. Aleesh ne thermostat aur capillary check karke kaam se pehle saaf bataya aur usi din fridge bilkul theek kar diya.',
        rating: 5,
      },
      {
        id: 'pin-3',
        name: 'Kamran Memon',
        area: 'Saddar / Clifton Office, Karachi',
        postedAt: '2026-11-21T16:45:00+05:00',
        appliance: '4 Office Split ACs',
        comment:
          'Hamare office ke charon AC Saddar Jahangir Park workshop ki team se service hote hain. Time ke paband hain, koi chupa hua extra charge nahi aur har joint ka pressure test karte hain.',
        rating: 5,
      },
    ],
  },
  ur: {
    kicker: 'پن کیے گئے صارفین کے تاثرات · صدر و کراچی',
    heading: 'ٹاپ 3 پن کسٹمر ریویوز',
    pinnedBadge: 'پن کیا گیا',
    reviews: [
      {
        id: 'pin-1',
        name: 'بلال قریشی',
        area: 'ڈی ایچ اے فیز 5، کراچی',
        postedAt: '2026-12-02T14:20:00+05:00',
        appliance: 'گری 1.5 ٹن انورٹر اے سی',
        comment:
          'رات کو میرا گری انورٹر پانی ٹپکا رہا تھا اور E6 ایرر آ رہا تھا۔ حسنین بھائی نے فوراً ٹیکنیشن بھیجا، ڈرین صاف کی اور لیکیج درست کر دی۔ اب کولنگ بہترین ہے۔',
        rating: 5,
      },
      {
        id: 'pin-2',
        name: 'سعدیہ طارق',
        area: 'پی ای سی ایچ ایس بلاک 2، کراچی',
        postedAt: '2026-11-28T11:10:00+05:00',
        appliance: 'ڈاولینس ڈبل ڈور فریج',
        comment:
          'ہمارے فریج کے نچلے حصے میں ٹھنڈک ختم ہو گئی تھی۔ علیش نے تھرموسٹیٹ اور کیپلری چیک کرکے کام سے پہلے پوری تفصیل بتائی اور اسی دن فریج ٹھیک کر دیا۔',
        rating: 5,
      },
      {
        id: 'pin-3',
        name: 'کامران میمن',
        area: 'صدر / کلفٹن آفس، کراچی',
        postedAt: '2026-11-21T16:45:00+05:00',
        appliance: '4 آفس اسپلٹ اے سی',
        comment:
          'ہمارے دفتر کے چاروں اے سی صدر جہانگیر پارک ورکشاپ کی ٹیم سے سروس ہوتے ہیں۔ وقت کے پابند ہیں، کوئی پوشیدہ چارج نہیں لیتے اور پورا پریشر ٹیسٹ کرتے ہیں۔',
        rating: 5,
      },
    ],
  },
};

export function PinnedReviewsSection({ language }: PinnedReviewsSectionProps) {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const data = PINNED_COPY[language];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 60 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="max-w-5xl mx-auto pt-2">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <p className="text-xs font-semibold text-sky-300">{data.kicker}</p>
          <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
            {data.heading}
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200 bg-[#0F1F3E]/85 border border-sky-400/25 px-2.5 py-1 rounded-lg">
          <Pin className="w-3.5 h-3.5 text-sky-400" />
          <span>3 / 3</span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {data.reviews.map((rev, idx) => (
          <motion.article
            key={rev.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, delay: idx * 0.06 }}
            whileHover={{ y: -2 }}
            className="relative overflow-hidden bg-[#0F1F3E]/80 backdrop-blur-md rounded-xl border border-sky-400/22 hover:border-sky-300/45 p-4 shadow-[0_8px_28px_rgba(2,132,199,0.14)] flex flex-col justify-between gap-3 transition-colors"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/45 to-transparent"
            />
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                  {Array.from({ length: rev.rating }).map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-200 bg-sky-500/15 border border-sky-400/30 px-2 py-0.5 rounded-md">
                  <Pin className="w-3 h-3 text-sky-300" />
                  <span>{data.pinnedBadge}</span>
                </span>
              </div>

              <p className="text-xs text-sky-100/85 leading-relaxed">“{rev.comment}”</p>
            </div>

            <div className="pt-2.5 border-t border-sky-400/15 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <p className="font-display text-xs sm:text-sm font-bold text-white truncate">
                  {rev.name}
                </p>
                <p className="inline-flex items-center gap-1 text-[11px] text-sky-200/75 truncate">
                  <MapPin className="w-3 h-3 text-sky-400 shrink-0" />
                  <span className="truncate">{rev.area}</span>
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[10px] font-medium text-sky-300">{rev.appliance}</p>
                <p className="text-[10px] text-sky-200/60">
                  {formatRelativeAge(rev.postedAt, language, nowMs)}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
