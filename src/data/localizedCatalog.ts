import { Language } from '../types/booking';

export const SERVICE_TEXT: Record<
  Language,
  Record<
    string,
    { title: string; categoryLabel: string; summary: string; included: string[] }
  >
> = {
  en: {},
  roman: {
    'deep-jet-wash': {
      title: 'AC Deep Jet-Wash Service',
      categoryLabel: 'Split & Inverter',
      summary:
        'High-pressure foam aur waterproof jacket ke saath indoor evaporator fins, blower wheel, drain tray aur outdoor unit ki mukammal safai.',
      included: [
        'Waterproof service jacket (deewar par cheentay nahi parte)',
        'Anti-bacterial coil foam aur high-pressure rinse',
        'Drain pipe flush taake indoor se pani na tapke',
        'Airflow cooling aur ampere-load check',
      ],
    },
    'gas-refill-leak-test': {
      title: 'Gas Refill, Brazing & Leak Seal',
      categoryLabel: 'Gas & Repairing',
      summary:
        'Nitrogen pressure leak test, copper brazing (PKR 500 per taka), vacuum aur R-410A, R-32, R-22, R-134a ya R-600a gas charging.',
      included: [
        'Nitrogen pressure leak check aur brazing (PKR 500/taka)',
        'Vacuum pump se nami (moisture) ka mukammal ikhraj',
        'Gas ap khud bhi la sakte hain ya market rate par hum se lein',
        'Suction aur discharge pressure verification',
      ],
    },
    'pcb-compressor-repair': {
      title: 'Inverter PCB & Capacitor Repair',
      categoryLabel: 'Gas & Repairing',
      summary:
        'E1/E6/F1 error codes, breaker trip hona, kamzor capacitor, fan motor aur inverter kit board ki mukammal checking aur repairing.',
      included: [
        'Digital multimeter aur clamp-meter fault tracing',
        'Relay, sensor thermistor aur capacitor testing',
        'Original spare parts replacement',
        'Full cooling load test',
      ],
    },
    'ducted-cassette-overhaul': {
      title: 'Central & Cassette AC Overhaul',
      categoryLabel: 'Central & Cassette',
      summary:
        'Office ceiling cassettes, floor-standing units aur ducted split systems ki mukammal servicing aur airflow balancing.',
      included: [
        'Drain pump descaling aur float switch check',
        'Supply/return grille aur filters ki safai',
        'Thermostat calibration aur damper check',
        'Outdoor condenser fin straightening aur coil wash',
      ],
    },
    'split-ac-installation': {
      title: 'Split & Inverter AC Installation',
      categoryLabel: 'Split & Inverter',
      summary:
        'Spirit level ke saath indoor wall mounting, core drilling, mazboot outdoor bracket, vacuuming aur leak-free copper flaring.',
      included: [
        'Level ke saath indoor mounting plate installation',
        'Insulated copper pipe flaring aur torque check',
        'Gas kholne se pehle 20-minute deep vacuum',
        'Drain slope test aur rubber vibration pads',
      ],
    },
    'duct-air-balancing': {
      title: 'Duct Safai & Airflow Balancing',
      categoryLabel: 'Central & Cassette',
      summary:
        'Ghar aur office ke duct network se badboo khatam karein aur har kamre mein barabar thandi hawa yaqeeni banayein.',
      included: [
        'Supply diffusers par airflow checking',
        'Blower housing aur plenum vacuuming',
        'Return-air filter sealing',
        'Cooling drop aur current load report',
      ],
    },
    'refrigerator-full-service': {
      title: 'Refrigerator & Deep Freezer Service',
      categoryLabel: 'Refrigerator & Freezer',
      summary:
        'Single/double-door fridge aur deep freezer ki mukammal thandak check — thermostat, relay/overload, gasket, chamber aur gas checking.',
      included: [
        'Thermostat, relay aur overload amp-draw inspection',
        'Capillary tube aur filter drier blockage check',
        'Door rubber (gasket) seal aur thandak test',
        'Zaroorat parne par brazing (PKR 500 per taka)',
      ],
    },
  },
  ur: {
    'deep-jet-wash': {
      title: 'اے سی ڈیپ جیٹ واش سروس',
      categoryLabel: 'اسپلٹ اور انورٹر',
      summary:
        'ہائی پریشر فوم اور واٹر پروف جیکٹ کے ساتھ انڈور کوائل، بلور، ڈرین ٹرے اور آؤٹ ڈور یونٹ کی مکمل صفائی۔',
      included: [
        'واٹر پروف سروس جیکٹ (دیوار پر پانی کے چھینٹے نہیں پڑتے)',
        'اینٹی بیکٹیریل فوم اور ہائی پریشر کلیننگ',
        'ڈرین پائپ فلش تاکہ کمرے میں پانی نہ ٹپکے',
        'کولنگ اور ایمپیئر لوڈ کی جانچ',
      ],
    },
    'gas-refill-leak-test': {
      title: 'گیس ری فل، بریزنگ اور لیکیج سیل',
      categoryLabel: 'گیس اور مرمت',
      summary:
        'نائٹروجن پریشر لیک ٹیسٹ، کاپر بریزنگ (500 روپے فی ٹانکا)، ویکیوم اور R-410A، R-32، R-22، R-134a یا R-600a گیس چارجنگ۔',
      included: [
        'نائٹروجن لیک چیک اور بریزنگ (500 روپے فی ٹانکا)',
        'ویکیوم پمپ سے نمی کا مکمل اخراج',
        'آپ گیس خود بھی لا سکتے ہیں یا مارکیٹ ریٹ پر ہم سے خریدیں',
        'سیکشن اور ڈسچارج پریشر کی تصدیق',
      ],
    },
    'pcb-compressor-repair': {
      title: 'انورٹر پی سی بی اور کپیسیٹر مرمت',
      categoryLabel: 'گیس اور مرمت',
      summary:
        'E1/E6/F1 ایرر کوڈز، بریکر ٹرپ ہونا، کمزور کپیسیٹر، فین موٹر اور انورٹر کٹ بورڈ کی مکمل تشخیص اور مرمت۔',
      included: [
        'ڈیجیٹل ملٹی میٹر اور کلیمپ میٹر سے فالٹ ٹریسنگ',
        'ریلے، سینسر تھرمسٹر اور کپیسیٹر ٹیسٹنگ',
        'معیاری اور اصلی اسپیئر پارٹس کی تبدیلی',
        'مکمل کولنگ لوڈ ٹیسٹ',
      ],
    },
    'ducted-cassette-overhaul': {
      title: 'سینٹرل اور کیسٹ اے سی اوورہال',
      categoryLabel: 'سینٹرل اور کیسٹ',
      summary:
        'دفتر کے سیلنگ کیسٹ، فلور اسٹینڈنگ یونٹس اور ڈکٹڈ اسپلٹ سسٹمز کی مکمل سروسنگ اور ایئر فلو بیلنسنگ۔',
      included: [
        'ڈرین پمپ ڈی اسکیلنگ اور فلوٹ چیک',
        'گرِل اور واش ایبل فلٹرز کی صفائی',
        'تھرموسٹیٹ کیلیبریشن اور ڈیمپر چیک',
        'کنڈینسر فن سیدھا کرنا اور کوائل واش',
      ],
    },
    'split-ac-installation': {
      title: 'اسپلٹ اور انورٹر اے سی انسٹالیشن',
      categoryLabel: 'اسپلٹ اور انورٹر',
      summary:
        'اسپرٹ لیول کے ساتھ انڈور وال ماؤنٹنگ، کور ڈرلنگ، مضبوط آؤٹ ڈور بریکٹ، ویکیوم اور لیک فری کاپر فلیئرنگ۔',
      included: [
        'لیول کے ساتھ انڈور ماؤنٹنگ پلیٹ لگانا',
        'انسولیٹڈ کاپر پائپ فلیئرنگ اور ٹارک چیک',
        'گیس کھولنے سے پہلے 20 منٹ ڈیپ ویکیوم',
        'ڈرین سلوپ ٹیسٹ اور ربڑ پیڈز',
      ],
    },
    'duct-air-balancing': {
      title: 'ڈکٹ صفائی اور ایئر فلو بیلنسنگ',
      categoryLabel: 'سینٹرل اور کیسٹ',
      summary:
        'گھر اور دفتر کے ڈکٹ نیٹ ورک سے بدبو ختم کریں اور ہر کمرے میں یکساں ٹھنڈی ہوا یقینی بنائیں۔',
      included: [
        'سپلائی ڈفیوزرز پر ایئر فلو کی جانچ',
        'بلور ہاؤسنگ اور پلینم ویکیومنگ',
        'ریٹرن ایئر فلٹر ہاؤسنگ سیلنگ',
        'کولنگ ڈراپ اور کرنٹ لوڈ رپورٹ',
      ],
    },
    'refrigerator-full-service': {
      title: 'فریج اور ڈیپ فریزر سروس',
      categoryLabel: 'فریج اور فریزر',
      summary:
        'سنگل/ڈبل ڈور فریج اور ڈیپ فریزر کی مکمل کولنگ چیکنگ — تھرموسٹیٹ، ریلے/اوورلوڈ، ڈور ربڑ، چیمبر اور گیس معائنہ۔',
      included: [
        'تھرموسٹیٹ، ریلے اور اوورلوڈ کا مکمل معائنہ',
        'کیپلری ٹیوب اور فلٹر ڈرائر بلاکیج چیک',
        'ڈور ربڑ (گاسکٹ) سیل اور کولنگ ٹیسٹ',
        'ضرورت پڑنے پر بریزنگ (500 روپے فی ٹانکا)',
      ],
    },
  },
};

export const PLAN_TEXT: Record<
  Language,
  Record<string, { name: string; coverage: string; responseSla: string; features: string[] }>
> = {
  en: {},
  roman: {
    'home-single-care': {
      name: 'Single AC / Fridge Salana Plan',
      coverage: '1 Split AC ya Refrigerator',
      responseSla: 'Same-day priority',
      features: [
        'Saal mein 2 dafa mukammal jet-wash / cooling service',
        'Gas aur spare parts par 15% discount',
        'Kharabi ki surat mein inspection bilkul free',
        'Har visit par 90 din ki kaam ki warranty',
      ],
    },
    'home-multi-shield': {
      name: 'Whole-Home 3-Unit Shield',
      coverage: '3 ACs / Refrigerators Tak',
      responseSla: '4-hour express dispatch',
      features: [
        'Teeno units ke liye saal mein 3 scheduled visits',
        'Free drain-pipe flush aur gasket/sensor checking',
        'PCB, relay aur compressor parts par 20% discount',
        'Ghar ke mukhtalif kamron par transferable',
      ],
    },
    'home-villa-care': {
      name: 'Full House 6-Unit Plan',
      coverage: '6 ACs aur Fridges Tak',
      responseSla: '2-hour priority dispatch',
      features: [
        'Har 3 mahine baad full system cleaning aur amp check',
        'Saal mein 2 dafa free copper brazing joints',
        'Aapke ghar ke liye dedicated senior technician',
        'Har unit ka digital service record',
      ],
    },
    'office-studio-amc': {
      name: 'Office & Studio AMC',
      coverage: '5 Split ya Chiller Units Tak',
      responseSla: '3-hour SLA window',
      features: [
        'Weekend ya office hours ke baad quarterly service',
        'Filter safai aur drain pump descaling',
        'Commercial invoice aur maintenance logbook',
        'May–August ki garmi mein emergency priority',
      ],
    },
    'commercial-vrf-contract': {
      name: 'Commercial Floor & VRF Contract',
      coverage: '6 se 15 Ducted / Cassette Units',
      responseSla: '90-minute SLA window',
      features: [
        'Har 2 mahine baad preventive inspection aur coil wash',
        'Airflow, cooling drop aur ampere trend report',
        'Compressors aur control modules par 25% discount',
        'Server rooms aur clinics ke liye 24/7 support',
      ],
    },
    'retail-hospitality-amc': {
      name: 'Retail & Clinic Continuous Care',
      coverage: '16+ Multi-Zone HVAC & Freezer Units',
      responseSla: '60-minute SLA window',
      features: [
        'Mahana filter aur drain-pan preventive check',
        'Outdoor units par voltage aur breaker load check',
        'Har 3 mahine baad air quality aur airflow balancing',
        'Dedicated account supervisor aur asset tagging',
      ],
    },
  },
  ur: {
    'home-single-care': {
      name: 'سنگل اے سی / فریج سالانہ پلان',
      coverage: '1 اسپلٹ اے سی یا فریج',
      responseSla: 'اسی دن ترجیحی وزٹ',
      features: [
        'سال میں 2 بار مکمل جیٹ واش / کولنگ سروس',
        'گیس اور اسپیئر پارٹس پر 15% رعایت',
        'خرابی کی صورت میں معائنہ بالکل مفت',
        'ہر وزٹ پر 90 دن کی کام کی وارنٹی',
      ],
    },
    'home-multi-shield': {
      name: 'مکمل گھر 3-یونٹ شیلڈ',
      coverage: '3 اے سی یا فریج تک',
      responseSla: '4 گھنٹے میں ایکسپریس وزٹ',
      features: [
        'تینوں یونٹس کے لیے سال میں 3 شیڈولڈ وزٹس',
        'مفت ڈرین پائپ فلش اور گاسکٹ/سینسر چیکنگ',
        'پی سی بی، ریلے اور کمپریسر پارٹس پر 20% رعایت',
        'گھر کے مختلف کمروں میں قابلِ استعمال',
      ],
    },
    'home-villa-care': {
      name: 'بڑا گھر 6-یونٹ پلان',
      coverage: '6 اے سی اور فریج تک',
      responseSla: '2 گھنٹے میں ترجیحی وزٹ',
      features: [
        'ہر سہ ماہی مکمل سسٹم کلیننگ اور ایمپیئر آڈٹ',
        'سال میں 2 بار مفت کاپر بریزنگ ٹانکے',
        'آپ کے گھر کے لیے مخصوص سینئر ٹیکنیشن',
        'ہر یونٹ کا ڈیجیٹل سروس ریکارڈ',
      ],
    },
    'office-studio-amc': {
      name: 'آفس اور اسٹوڈیو اے ایم سی',
      coverage: '5 اسپلٹ یا چلر یونٹس تک',
      responseSla: '3 گھنٹے کا رسپانس ٹائم',
      features: [
        'ویک اینڈ یا دفتری اوقات کے بعد سہ ماہی سروس',
        'فلٹر صفائی اور ڈرین پمپ ڈی اسکیلنگ',
        'مکمل کمرشل انوائس اور مینٹیننس لاگ',
        'مئی تا اگست شدید گرمی میں ترجیحی ایمرجنسی سپورٹ',
      ],
    },
    'commercial-vrf-contract': {
      name: 'کمرشل فلور اور وی آر ایف معاہدہ',
      coverage: '6 سے 15 ڈکٹڈ / کیسٹ یونٹس',
      responseSla: '90 منٹ کا رسپانس ٹائم',
      features: [
        'ہر دو ماہ بعد احتیاطی معائنہ اور کوائل واش',
        'ایئر فلو، کولنگ ڈراپ اور ایمپیئر رپورٹ',
        'کمپریسر اور کنٹرول ماڈیولز پر 25% رعایت',
        'سرور رومز اور کلینکس کے لیے 24/7 سپورٹ',
      ],
    },
    'retail-hospitality-amc': {
      name: 'ریٹیل اور کلینک مسلسل نگہداشت',
      coverage: '16+ ملٹی زون ایچ وی اے سی اور فریزر یونٹس',
      responseSla: '60 منٹ کا رسپانس ٹائم',
      features: [
        'ماہانہ فلٹر اور ڈرین پین کا معائنہ',
        'آؤٹ ڈور یونٹس پر وولٹیج اور بریکر لوڈ چیک',
        'ہر سہ ماہی ایئر کوالٹی اور ایئر فلو بیلنسنگ',
        'مخصوص اکاؤنٹ سپروائزر اور یونٹ ٹیگنگ',
      ],
    },
  },
};

export const OUTCOME_TEXT: Record<
  Language,
  Record<string, { outcome: string; quote: string; customerName: string; role: string; location: string }>
> = {
  en: {},
  roman: {
    'outcome-1': {
      outcome: 'Coil wash aur R410A calibration ke baad bijli ke bill mein 18% kami',
      quote:
        'Hamare office ke server-room ka AC har dopahar trip ho jata tha. HA Cool ke technician ne nitrogen pressure se flare leak pakra aur ek hi visit mein masla hal kar diya.',
      customerName: 'Tariq Mahmood',
      role: 'Operations Lead',
      location: 'Clifton Block 4, Karachi',
    },
    'outcome-2': {
      outcome: '85 minute mein Dawlance fridge ki thandak aur door seal bahaal',
      quote:
        'Hamare double-door fridge ne thandak dena band kar di thi. HA Cool ke technician ne thermostat aur capillary drier saaf brazing ke saath usi dopahar theek kar diya.',
      customerName: 'Ayesha Siddiqui',
      role: 'Homeowner',
      location: 'Gulshan-e-Iqbal Block 13, Karachi',
    },
  },
  ur: {
    'outcome-1': {
      outcome: 'کوائل واش اور R410A کیلیبریشن کے بعد بجلی کے بل میں 18% کمی',
      quote:
        'ہمارے دفتر کے سرور روم کا اے سی ہر دوپہر ٹرپ ہو جاتا تھا۔ ایچ اے کول کے ٹیکنیشن نے نائٹروجن پریشر سے لیکیج تلاش کی اور ایک ہی وزٹ میں مسئلہ حل کر دیا۔',
      customerName: 'طارق محمود',
      role: 'آپریشنز لیڈ',
      location: 'کلفٹن بلاک 4، کراچی',
    },
    'outcome-2': {
      outcome: '85 منٹ میں ڈاولینس فریج کی ٹھنڈک اور ڈور سیل بحال',
      quote:
        'ہمارے ڈبل ڈور فریج نے ٹھنڈک دینا بند کر دی تھی۔ ایچ اے کول کے ٹیکنیشن نے تھرموسٹیٹ اور کیپلری ڈرائر صاف بریزنگ کے ساتھ اسی دوپہر ٹھیک کر دیا۔',
      customerName: 'عائشہ صدیقی',
      role: 'گھریلو صارف',
      location: 'گلشن اقبال بلاک 13، کراچی',
    },
  },
};
