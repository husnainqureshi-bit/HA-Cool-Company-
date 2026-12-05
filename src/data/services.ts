import {
  AcService,
  AcUnitType,
  BookingRecord,
  CustomerOutcome,
  GasRateItem,
  MaintenancePlan,
  PartRateItem,
} from '../types/booking';

export interface WhatsAppContact {
  id: 'husnain-1' | 'husnain-2' | 'partner';
  nameEn: string;
  nameRoman: string;
  nameUr: string;
  roleEn: string;
  roleRoman: string;
  roleUr: string;
  raw: string;
  display: string;
}

export const WHATSAPP_CONTACTS: WhatsAppContact[] = [
  {
    id: 'husnain-1',
    nameEn: 'Husnain (Primary)',
    nameRoman: 'Husnain (Number 1)',
    nameUr: 'حسنین (نمبر 1)',
    roleEn: 'Founder & Managing Partner',
    roleRoman: 'Founder & Managing Partner',
    roleUr: 'بانی اور منیجنگ پارٹنر',
    raw: '923120206065',
    display: '0312-0206065',
  },
  {
    id: 'husnain-2',
    nameEn: 'Husnain (Secondary)',
    nameRoman: 'Husnain (Number 2)',
    nameUr: 'حسنین (نمبر 2)',
    roleEn: 'Direct Dispatch & Support',
    roleRoman: 'Direct Dispatch & Rabta',
    roleUr: 'ڈائریکٹ ڈسپیچ اور رابطہ',
    raw: '923122115046',
    display: '0312-2115046',
  },
  {
    id: 'partner',
    nameEn: 'Aleesh Khan',
    nameRoman: 'Aleesh Khan',
    nameUr: 'علیش خان',
    roleEn: 'Operations & Technical Partner',
    roleRoman: 'Operations & Technical Partner',
    roleUr: 'آپریشنز اور ٹیکنیکل پارٹنر',
    raw: '923273713758',
    display: '+92 327 3713758',
  },
];

export const WHATSAPP_NUMBER_RAW = WHATSAPP_CONTACTS[0].raw;
export const WHATSAPP_DISPLAY = WHATSAPP_CONTACTS[0].display;
export const BRAZING_RATE_PER_JOINT = 500;

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}

export function getWhatsAppUrl(customMessage?: string, phoneRaw: string = WHATSAPP_NUMBER_RAW): string {
  const msg =
    customMessage ||
    'Assalam-o-Alaikum HA Cool, mujhe AC/Refrigerator service aur latest market rates maloom karne hain.';
  return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(msg)}`;
}

export function formatOrderWhatsAppMessage(booking: BookingRecord): string {
  const brazingText =
    booking.brazingJoints && booking.brazingJoints > 0
      ? `${booking.brazingJoints} taka (${formatPKR(booking.brazingJoints * BRAZING_RATE_PER_JOINT)})`
      : 'None (0)';

  const lines = [
    '*HA Cool — New Service Order Request*',
    `Order ID: ${booking.id}`,
    '--------------------------------',
    `Customer Name: ${booking.customerName}`,
    `Phone: ${booking.phone}`,
    `Email: ${booking.email}`,
    `Address: ${booking.address}`,
    '--------------------------------',
    `Order Type: ${booking.itemType === 'plan' ? 'Annual Maintenance Plan' : 'Service Visit'}`,
    `Selected Service / Plan: ${booking.itemName}`,
    `Appliance Type: ${booking.acType}`,
    `Number of Units: ${booking.unitCount}`,
    `Brazing / Copper Taka: ${brazingText}`,
    `Preferred Date: ${booking.preferredDate}`,
    `Arrival Window: ${booking.timeSlot}`,
    `Customer Complaint / Issue: ${booking.notes || 'No extra notes provided'}`,
    '--------------------------------',
    `Estimated Total: ${formatPKR(booking.estimatedTotal)}`,
    'Please confirm my HA Cool booking.',
  ];

  return lines.join('\n');
}

export function getOrderWhatsAppUrl(booking: BookingRecord): string {
  const message = formatOrderWhatsAppMessage(booking);
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}

export const AC_SERVICES: AcService[] = [
  {
    id: 'deep-jet-wash',
    code: '01',
    title: 'AC Deep Jet-Wash Service',
    category: 'split',
    categoryLabel: 'Split & Inverter',
    basePrice: 5000,
    durationMins: 60,
    warrantyDays: 30,
    summary:
      'Complete indoor & outdoor high-pressure jet-wash servicing with waterproof jacket, drain flush, and cooling-ampere inspection.',
    included: [
      'Waterproof service jacket setup (zero wall splatter)',
      'Anti-bacterial coil foam & pressure rinse',
      'Drain pipe flush to stop indoor water dripping',
      'Airflow cooling & ampere-draw check',
    ],
    image: '/assets/images/gree_ac.jpg',
    imageAlt: 'Gree DC Inverter outdoor AC condenser unit serviced for peak summer cooling',
  },
  {
    id: 'gas-refill-leak-test',
    code: '02',
    title: 'Gas Refill, Brazing & Leak Seal',
    category: 'diagnostics',
    categoryLabel: 'Gas & Diagnostics',
    basePrice: 5000,
    durationMins: 75,
    warrantyDays: 90,
    summary:
      'Nitrogen leak testing, copper brazing (PKR 500 per taka/joint), vacuuming, and digital-scale R-410A, R-32, R-22, R-134a, or R-600a charging.',
    included: [
      'Nitrogen pressure leak inspection & copper brazing (PKR 500/joint)',
      'Vacuum pump moisture evacuation',
      'Bring your own gas cylinder or buy at market rate',
      'Suction & discharge pressure verification',
    ],
    image: '/assets/images/ac_outdoor_service.jpg',
    imageAlt: 'Open split AC outdoor unit showing condenser fan, compressor, and copper piping during repair',
  },
  {
    id: 'pcb-compressor-repair',
    code: '03',
    title: 'Inverter PCB & Capacitor Repair',
    category: 'diagnostics',
    categoryLabel: 'Gas & Diagnostics',
    basePrice: 5000,
    durationMins: 90,
    warrantyDays: 90,
    summary:
      'Component-level fault diagnosis for E1/E6/F1 error codes, tripping breakers, faulty capacitors, fan motors, and inverter kit boards.',
    included: [
      'Digital multimeter & clamp-meter fault tracing',
      'Relay, sensor thermistor, and capacitor testing',
      'Genuine spare part sourcing & replacement',
      'Load test under peak cooling mode',
    ],
    image: '/assets/images/pcb_diagnostics.jpg',
    imageAlt: 'Digital multimeter and electrical diagnostic probes for inverter PCB fault testing',
  },
  {
    id: 'ducted-cassette-overhaul',
    code: '04',
    title: 'Central & Cassette AC Overhaul',
    category: 'central',
    categoryLabel: 'Central & Ducted',
    basePrice: 7500,
    durationMins: 120,
    warrantyDays: 60,
    summary:
      'Scheduled servicing for office ceiling cassettes, floor-standing units, and ducted split systems with airflow balancing.',
    included: [
      'Condensate lift-pump descaling & float check',
      'Supply/return grille & washable filter sanitization',
      'Thermostat calibration & damper inspection',
      'Condenser fin straightening & coil wash',
    ],
    image: '/assets/images/cassette_ac.jpg',
    imageAlt: 'Ceiling-mounted commercial cassette air conditioner unit',
  },
  {
    id: 'split-ac-installation',
    code: '05',
    title: 'Split & Inverter AC Installation',
    category: 'split',
    categoryLabel: 'Split & Inverter',
    basePrice: 5500,
    durationMins: 150,
    warrantyDays: 180,
    summary:
      'Level wall mounting, core drilling, heavy-duty outdoor bracket anchoring, vacuuming, and leak-free copper line flaring.',
    included: [
      'Spirit-leveled indoor mounting plate installation',
      'Insulated copper pipe flaring & torque check',
      '20-minute deep vacuum before releasing gas',
      'Drain slope test & rubber vibration-pad setup',
    ],
    image: '/assets/images/ac_install.jpg',
    imageAlt: 'Clean wall-mounted split inverter air conditioner installation',
  },
  {
    id: 'duct-air-balancing',
    code: '06',
    title: 'Duct Sanitization & Airflow Balancing',
    category: 'central',
    categoryLabel: 'Central & Ducted',
    basePrice: 8000,
    durationMins: 110,
    warrantyDays: 60,
    summary:
      'Eliminate musty odors, uneven room cooling, and restricted return air across residential and commercial duct networks.',
    included: [
      'Airflow check across supply diffusers',
      'Blower housing & plenum vacuuming',
      'Return-air filter housing sealing',
      'Cooling drop & current load report',
    ],
    image: '/assets/images/carrier_unit.jpg',
    imageAlt: 'Commercial Carrier cassette grille and return air vent',
  },
  {
    id: 'refrigerator-full-service',
    code: '07',
    title: 'Refrigerator & Deep Freezer Service',
    category: 'refrigerator',
    categoryLabel: 'Refrigerator & Freezer',
    basePrice: 5000,
    durationMins: 90,
    warrantyDays: 60,
    summary:
      'Complete cooling diagnosis for single/double-door refrigerators and deep freezers including thermostat, relay/overload, gasket, and gas check.',
    included: [
      'Thermostat, relay & overload amp-draw inspection',
      'Capillary tube & filter drier blockage check',
      'Door rubber (gasket) seal & cooling test',
      'Brazing / taka sealing at PKR 500 per joint if needed',
    ],
    image: '/assets/images/fridge_service.jpg',
    imageAlt: 'Double-door refrigerator interior shelves, thermostat control, and door gaskets',
  },
];

export const GAS_RATES: GasRateItem[] = [
  {
    id: 'r134a-cyl',
    gasType: 'R-134a',
    packaging: '13.6 kg Cylinder (Success)',
    priceLabel: 'Rs. 36,000',
  },
  {
    id: 'r134a-can',
    gasType: 'R-134a',
    packaging: '1 kg Can',
    priceLabel: 'Rs. 6,500',
  },
  {
    id: 'r410a-felix',
    gasType: 'R-410A',
    packaging: '11.3 kg Cylinder (Felix / Pakistan Oxygen)',
    priceLabel: 'Rs. 26,500 (excl. tax)',
  },
  {
    id: 'r410a-success',
    gasType: 'R-410A',
    packaging: '11.3 kg Cylinder (Success)',
    priceLabel: 'Rs. 36,000',
  },
  {
    id: 'r32-babas',
    gasType: 'R-32',
    packaging: '3 kg Cylinder (Babas Trader)',
    priceLabel: 'Rs. 6,500',
  },
  {
    id: 'r22-success',
    gasType: 'R-22',
    packaging: '13.6 kg Cylinder (Success)',
    priceLabel: 'Rs. 36,000',
  },
  {
    id: 'r600a-std',
    gasType: 'R-600a',
    packaging: 'Standard Cylinder / Can',
    priceLabel: 'Market rate varies by brand (Honeywell, Freezer)',
  },
];

export const FRIDGE_AND_LABOR_RATES: PartRateItem[] = [
  {
    id: 'standard-service',
    itemEn: 'AC / Refrigerator Standard Service',
    itemRoman: 'AC / Fridge Mukammal Service',
    itemUr: 'اے سی / فریج مکمل سروس',
    categoryEn: 'Service Charge',
    categoryRoman: 'Service Fee',
    categoryUr: 'سروس چارجز',
    priceLabel: 'Rs. 5,000',
  },
  {
    id: 'brazing-taka',
    itemEn: 'Brazing / Copper Joint (Per Taka)',
    itemRoman: 'Brazing (Aik Taka Laganay Ke)',
    itemUr: 'بریزنگ (ایک ٹانکا لگانے کے)',
    categoryEn: 'Welding / Joint',
    categoryRoman: 'Taka / Brazing',
    categoryUr: 'ٹانکا / ویلڈنگ',
    priceLabel: 'Rs. 500 / taka',
  },
  {
    id: 'tech-labor',
    itemEn: 'Technician Labor (Mazdoori)',
    itemRoman: 'Technician Mazdoori (Labor)',
    itemUr: 'ٹیکنیشن مزدوری',
    categoryEn: 'Labor',
    categoryRoman: 'Mazdoori',
    categoryUr: 'مزدوری',
    priceLabel: 'Rs. 1,500 – 2,000',
  },
  {
    id: 'naya-chamber',
    itemEn: 'New Freezer Chamber (Part Price)',
    itemRoman: 'Naya Chamber (Part Ki Qeemat)',
    itemUr: 'نیا چیمبر (پرزے کی قیمت)',
    categoryEn: 'Refrigerator Part',
    categoryRoman: 'Fridge Part',
    categoryUr: 'فریج پارٹ',
    priceLabel: 'Rs. 3,000 – 6,000',
  },
  {
    id: 'compressor-new',
    itemEn: 'Compressor (Brand New)',
    itemRoman: 'Compressor (New)',
    itemUr: 'کمپریسر (نیا)',
    categoryEn: 'Refrigerator Part',
    categoryRoman: 'Fridge Part',
    categoryUr: 'فریج پارٹ',
    priceLabel: 'Rs. 8,000',
  },
  {
    id: 'compressor-used',
    itemEn: 'Compressor (Tested Used)',
    itemRoman: 'Compressor (Used)',
    itemUr: 'کمپریسر (استعمال شدہ)',
    categoryEn: 'Refrigerator Part',
    categoryRoman: 'Fridge Part',
    categoryUr: 'فریج پارٹ',
    priceLabel: 'Rs. 3,000 – 4,000',
  },
  {
    id: 'thermostat',
    itemEn: 'Thermostat (Cooling Control)',
    itemRoman: 'Thermostat (Thandak Control)',
    itemUr: 'تھرموسٹیٹ (ٹھنڈک کنٹرول)',
    categoryEn: 'Refrigerator Part',
    categoryRoman: 'Fridge Part',
    categoryUr: 'فریج پارٹ',
    priceLabel: 'Rs. 1,500 – 2,000',
  },
  {
    id: 'relay-overload',
    itemEn: 'Relay & Overload Protector',
    itemRoman: 'Relay aur Overload',
    itemUr: 'ریلے اور اوورلوڈ',
    categoryEn: 'Refrigerator Part',
    categoryRoman: 'Fridge Part',
    categoryUr: 'فریج پارٹ',
    priceLabel: 'Rs. 1,000 – 1,500',
  },
  {
    id: 'door-gasket',
    itemEn: 'Door Rubber (Magnetic Gasket)',
    itemRoman: 'Door Rubber (Gasket)',
    itemUr: 'ڈور ربڑ (گاسکٹ)',
    categoryEn: 'Refrigerator Part',
    categoryRoman: 'Fridge Part',
    categoryUr: 'فریج پارٹ',
    priceLabel: 'Rs. 4,000 – 5,000',
  },
  {
    id: 'capillary-drier',
    itemEn: 'Capillary Tube & Filter Drier',
    itemRoman: 'Capillary Tube & Filter Drier',
    itemUr: 'کیپلری ٹیوب اور فلٹر ڈرائر',
    categoryEn: 'Refrigerator Part',
    categoryRoman: 'Fridge Part',
    categoryUr: 'فریج پارٹ',
    priceLabel: 'Rs. 800 – 2,000',
  },
];

export const MAINTENANCE_PLANS: MaintenancePlan[] = [
  {
    id: 'home-single-care',
    audience: 'residential',
    name: 'Single-Unit Annual Care',
    coverage: '1 Split AC or Refrigerator',
    annualPrice: 9500,
    visitsPerYear: 2,
    responseSla: 'Same-day priority',
    features: [
      '2 scheduled jet-wash / cooling services per year',
      '15% discount on refrigerant gas & spare parts',
      'Zero inspection fee on breakdown callouts',
      '90-day workmanship warranty per visit',
    ],
  },
  {
    id: 'home-multi-shield',
    audience: 'residential',
    name: 'Whole-Home 3-Unit Shield',
    coverage: 'Up to 3 ACs / Refrigerators',
    annualPrice: 24000,
    visitsPerYear: 3,
    responseSla: '4-hour express dispatch',
    recommended: true,
    features: [
      '3 scheduled preventive visits per year for all 3 units',
      'Complimentary drain-line flush & gasket/sensor check',
      '20% discount on PCB, relay & compressor parts',
      'Transferable coverage across rooms',
    ],
  },
  {
    id: 'home-villa-care',
    audience: 'residential',
    name: 'Full Residence 6-Unit Plan',
    coverage: 'Up to 6 ACs & Fridges',
    annualPrice: 42000,
    visitsPerYear: 4,
    responseSla: '2-hour priority dispatch',
    features: [
      'Quarterly full-system cleanings & amp-load audits',
      '2 free copper brazing joints per year',
      'Dedicated senior technician assigned to property',
      'Digital service logbook for every indoor/outdoor unit',
    ],
  },
  {
    id: 'office-studio-amc',
    audience: 'commercial',
    name: 'Office & Studio AMC',
    coverage: 'Up to 5 Split / Chiller Units',
    annualPrice: 45000,
    visitsPerYear: 4,
    responseSla: '3-hour SLA window',
    features: [
      'Quarterly weekend or after-hours servicing',
      'Filter sanitization & condensate pump descaling',
      'Itemized commercial invoice & maintenance log',
      'Priority emergency standby during May–August peak heat',
    ],
  },
  {
    id: 'commercial-vrf-contract',
    audience: 'commercial',
    name: 'Commercial Floor & VRF Contract',
    coverage: '6 to 15 Ducted / Cassette Units',
    annualPrice: 95000,
    visitsPerYear: 6,
    responseSla: '90-minute SLA window',
    recommended: true,
    features: [
      'Bi-monthly preventive inspection & coil chemical wash',
      'Airflow, temperature-drop & amperage trend sheet',
      '25% discount on compressors, fans & control modules',
      '24/7 breakdown support for server rooms & clinics',
    ],
  },
  {
    id: 'retail-hospitality-amc',
    audience: 'commercial',
    name: 'Retail & Clinic Continuous Care',
    coverage: '16+ Multi-Zone HVAC & Freezer Assets',
    annualPrice: 155000,
    visitsPerYear: 12,
    responseSla: '60-minute SLA window',
    features: [
      'Monthly filter & drain-pan preventive check',
      'Voltage & breaker load check on outdoor units',
      'Quarterly indoor air quality & airflow balancing',
      'Dedicated account supervisor & asset tagging',
    ],
  },
];

export const AC_UNIT_TYPES: { label: AcUnitType; multiplier: number; hint: string }[] = [
  { label: 'Split AC', multiplier: 1, hint: 'Wall-mounted 1.0–2.0 Ton' },
  { label: 'DC Inverter AC', multiplier: 1.0, hint: 'Variable-speed inverter' },
  { label: 'Window AC', multiplier: 0.9, hint: 'Compact chassis unit' },
  { label: 'Cassette / Central', multiplier: 1.4, hint: 'Ceiling or floor-standing' },
  { label: 'Refrigerator / Deep Freezer', multiplier: 1.0, hint: 'Home fridge or commercial freezer' },
];

export const TIME_SLOTS: string[] = [
  '09:00 AM – 11:00 AM',
  '11:30 AM – 01:30 PM',
  '02:30 PM – 04:30 PM',
  '05:00 PM – 07:00 PM',
];

export const SUPPORTED_BRANDS: string[] = [
  'Gree',
  'Dawlance',
  'Haier',
  'Kenwood',
  'Orient',
  'PEL',
  'TCL',
  'Changhong Ruba',
  'Waves',
  'Daikin',
];

export const CUSTOMER_OUTCOMES: CustomerOutcome[] = [
  {
    id: 'outcome-1',
    quote:
      'Our office server-room unit was tripping every afternoon in June. HA Cool traced a weak capacitor and flare-nut leak with nitrogen pressure and resolved it in one visit.',
    outcome: '18% lower monthly electricity bill after coil wash & R410A calibration',
    customerName: 'Tariq Mahmood',
    role: 'Operations Lead',
    location: 'Clifton Block 4, Karachi',
  },
  {
    id: 'outcome-2',
    quote:
      'Our Dawlance double-door fridge stopped cooling properly. Their technician replaced the thermostat and capillary drier with clean brazing joints the same afternoon.',
    outcome: 'Restored refrigerator cooling & door seal in 85 minutes',
    customerName: 'Ayesha Siddiqui',
    role: 'Homeowner',
    location: 'Gulshan-e-Iqbal Block 13, Karachi',
  },
];
