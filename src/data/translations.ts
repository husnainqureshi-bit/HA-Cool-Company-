import { Language } from '../types/booking';

export const BRAND_LOGO_PATH = '/assets/brand/hacool-logo.jpg';

export interface SiteCopy {
  nav: {
    services: string;
    rates: string;
    plans: string;
    about: string;
    bookService: string;
  };
  languageBar: {
    label: string;
    replayIntro: string;
  };
  hub: {
    kicker: string;
    heading: string;
    servicesTab: string;
    ratesTab: string;
    plansTab: string;
    partnersTab: string;
  };
  bookingDesk: {
    scheduleTab: string;
  };
  hero: {
    kicker: string;
    kineticTags: string[];
    headline: string;
    subtext: string;
    ctaPrimary: string;
    ctaSecondary: string;
    brandsLabel: string;
    imageCaption: string;
    imageSubcaption: string;
    modeCycleBtn: string;
    modeUnitsBtn: string;
    metrics: { label: string; value: string; detail: string }[];
    trustHighlights: string[];
  };
  coolingShowcase: {
    kicker: string;
    heading: string;
    subtext: string;
    gifCaption: string;
    steps: { num: string; title: string; detail: string }[];
    scheduleHeading: string;
    scheduleSubtext: string;
    scheduleRows: { day: string; hours: string; note: string }[];
  };
  services: {
    heading: string;
    subtext: string;
    filters: {
      all: string;
      split: string;
      refrigerator: string;
      diagnostics: string;
      central: string;
    };
    startingAt: string;
    perUnit: string;
    bookThis: string;
    selectedInForm: string;
    warrantySuffix: string;
    minsSuffix: string;
  };
  rateList: {
    heading: string;
    subtext: string;
    gasTab: string;
    partsTab: string;
    gasPolicyTitle: string;
    gasPolicyDesc: string;
    marketFluctuationNote: string;
    whatsappBtn: string;
    colGasType: string;
    colPackaging: string;
    colMarketRate: string;
    colPartItem: string;
    colCategory: string;
    colApproxRate: string;
  };
  plans: {
    heading: string;
    subtext: string;
    residentialTab: string;
    commercialTab: string;
    mostPopular: string;
    perYear: string;
    visitsLabel: string;
    slaPrefix: string;
    selectPlan: string;
    selectedPlan: string;
  };
  owner: {
    kicker: string;
    role: string;
    partnerName: string;
    partnerRole: string;
    heading: string;
    bio: string;
    points: { title: string; detail: string }[];
    cta: string;
    whatsappBtn: string;
    directDesk: string;
  };
  booking: {
    heading: string;
    subtext: string;
    bookingTypeLabel: string;
    singleVisit: string;
    annualPlan: string;
    selectService: string;
    selectPlan: string;
    acType: string;
    unitCount: string;
    brazingJointsLabel: string;
    brazingHint: string;
    preferredDate: string;
    arrivalWindow: string;
    fullName: string;
    phone: string;
    email: string;
    address: string;
    notes: string;
    notesPlaceholder: string;
    addressPlaceholder: string;
    cancelNote: string;
    confirmBtn: string;
    summaryTitle: string;
    systemTypeLabel: string;
    unitCountLabel: string;
    brazingRowLabel: string;
    discountLabel: string;
    visitDateLabel: string;
    arrivalLabel: string;
    estimatedTotal: string;
    paymentNote: string;
    partsNote: string;
    confirmedLabel: string;
    confirmedPrefix: string;
    congratsTitle: string;
    congratsBody: string;
    refIdLabel: string;
    bookAnotherBtn: string;
    bookedPackageLabel: string;
    equipmentLabel: string;
    serviceAddressLabel: string;
    complaintSummaryLabel: string;
    payAfterLabel: string;
    waPopupBadge: string;
    waPopupTitle: string;
    waPopupDesc: string;
    waPreviewLabel: string;
    waSendBtn: string;
    waCopyBtn: string;
    waCopiedBtn: string;
    waCloseBtn: string;
    waReopenBtn: string;
    errors: {
      name: string;
      phone: string;
      email: string;
      address: string;
      date: string;
      notes: string;
    };
  };
  footer: {
    tagline: string;
    navHeading: string;
    deskHeading: string;
    cities: string;
    hours: string;
    hotline: string;
    whatsappLabel: string;
    support: string;
    officeLocation: string;
    copyright: string;
    warrantyTag: string;
  };
}

export const SITE_COPY: Record<Language, SiteCopy> = {
  en: {
    nav: {
      services: 'Services',
      rates: 'Gas & Parts',
      plans: 'Plans',
      about: 'Founders',
      bookService: 'Book Service',
    },
    languageBar: {
      label: 'Language:',
      replayIntro: 'Welcome Screen',
    },
    hub: {
      kicker: 'HA Cool Service & Rate Studio',
      heading: 'Explore Services, Rates, Plans & Founders in one place',
      servicesTab: 'AC & Fridge Services',
      ratesTab: 'Gas & Parts Rates',
      plansTab: 'Plans, Cycle & Hours',
      partnersTab: 'Founders & Contacts',
    },
    bookingDesk: {
      scheduleTab: 'Book Service',
    },
    hero: {
      kicker: 'HA Cool — AC & Refrigerator Regeneration · Only For Karachi',
      kineticTags: [
        'Air Conditioner & DC Inverter Service',
        'Refrigerator & Deep Freezer Care',
        'Copper Brazing, Leak Testing & Gas Refill',
        'Confirm Latest Market Rates on WhatsApp',
      ],
      headline: 'Luxury-grade air conditioner and refrigerator care on your schedule.',
      subtext:
        'Book AC & refrigerator servicing, copper brazing, gas refilling, or compressor & gasket replacement across Karachi — confirm exact rates directly on WhatsApp.',
      ctaPrimary: 'Schedule a Visit',
      ctaSecondary: 'Check Gas & Part Rates',
      brandsLabel: 'Servicing AC, Refrigerator & Deep Freezer brands across Karachi',
      imageCaption: 'AC & Refrigerator diagnostics, pressure testing, and clean service guarantee',
      imageSubcaption:
        'Mon–Sun 08:00 AM to 09:00 PM · Confirm exact rates on WhatsApp 0312-0206065',
      modeCycleBtn: 'Live Cooling Loop',
      modeUnitsBtn: 'AC & Fridge Service Details',
      metrics: [
        { label: 'Satisfied Customers', value: '5000+', detail: 'Karachi homes & offices' },
        { label: 'Years Experience', value: '10+', detail: 'AC & Refrigerator specialists' },
        { label: 'Emergency Support', value: '24/7', detail: 'Rapid dispatch across Karachi' },
        { label: 'Areas Covered', value: '30+', detail: 'Only For Karachi' },
      ],
      trustHighlights: ['Same-Day Service', 'No Hidden Charges', '10+ Years Experience'],
    },
    coolingShowcase: {
      kicker: 'AC & Refrigerator Cooling Cycle · Weekly Dispatch Schedule',
      heading: 'How we restore peak cooling in ACs & Refrigerators',
      subtext:
        'Whether it is a split inverter AC or a double-door refrigerator, cooling depends on clean coils, leak-free copper brazing joints, unobstructed capillary tubes, and accurate gas pressure.',
      gifCaption: 'Live Animated Loop: Complete Refrigeration & Airflow Cycle',
      steps: [
        {
          num: '01',
          title: 'Compressor & Electrical Check',
          detail: 'Amp-draw, relay/overload, capacitor, and thermostat control inspection.',
        },
        {
          num: '02',
          title: 'Condenser, Chamber & Capillary',
          detail: 'High-pressure coil wash, capillary/filter drier clearing, and leak brazing.',
        },
        {
          num: '03',
          title: 'Vacuum & Refrigerant Charging',
          detail: 'Deep moisture vacuum followed by R-134a, R-410A, R-32, R-22, or R-600a refill.',
        },
      ],
      scheduleHeading: '7-Day Service & Dispatch Schedule',
      scheduleSubtext: 'Pick any morning, afternoon, or evening slot in our booking form.',
      scheduleRows: [
        { day: 'Mon – Fri', hours: '08:00 AM – 09:00 PM', note: 'All 4 slots open' },
        { day: 'Saturday', hours: '09:00 AM – 08:00 PM', note: 'Home & Office visits' },
        { day: 'Sunday', hours: '10:00 AM – 07:00 PM', note: 'Urgent AC & Fridge care' },
      ],
    },
    services: {
      heading: 'AC & Refrigerator services with clear PKR pricing',
      subtext:
        'Filter between Air Conditioners and Refrigerators / Deep Freezers. Standard servicing is PKR 5,000 and brazing is PKR 500 per joint.',
      filters: {
        all: 'All Services',
        split: 'Split & Inverter AC',
        refrigerator: 'Refrigerator & Freezer',
        diagnostics: 'Gas & Repairing',
        central: 'Central & Cassette',
      },
      startingAt: 'Service Fee',
      perUnit: '/ unit',
      bookThis: 'Book This Service',
      selectedInForm: 'Selected in Form',
      warrantySuffix: 'day warranty',
      minsSuffix: 'mins',
    },
    rateList: {
      heading: 'Refrigerant gas cylinders, fridge parts & labor rate guide',
      subtext:
        'Transparent market benchmarks for AC and Refrigerator components. Contact us on WhatsApp for today’s exact confirmed market rate.',
      gasTab: 'Refrigerant Gas Rates',
      partsTab: 'Fridge Parts, Service & Brazing',
      gasPolicyTitle: 'Bring Your Own Gas or Purchase Through HA Cool',
      gasPolicyDesc:
        'You are welcome to purchase your own refrigerant cylinder/can and bring it, or have us supply it at current market rates. Gas prices fluctuate daily based on market availability.',
      marketFluctuationNote:
        'Note: All refrigerant gas, compressor, chamber, and spare part prices change according to market rates. Tap WhatsApp to verify today’s exact rate.',
      whatsappBtn: 'Confirm Today’s Rate on WhatsApp',
      colGasType: 'Gas Type',
      colPackaging: 'Cylinder / Packaging',
      colMarketRate: 'Current Market Reference',
      colPartItem: 'Part / Work Item',
      colCategory: 'Category',
      colApproxRate: 'Market Rate (PKR)',
    },
    plans: {
      heading: 'Annual maintenance contracts for ACs & Refrigerators',
      subtext:
        'Prevent mid-summer compressor failures and keep electricity bills under control with scheduled cleanings and priority dispatch.',
      residentialTab: 'Residential Plans',
      commercialTab: 'Commercial & Office',
      mostPopular: 'Most popular',
      perYear: '/ year',
      visitsLabel: 'visits',
      slaPrefix: 'SLA:',
      selectPlan: 'Select Annual Plan',
      selectedPlan: 'Plan Selected',
    },
    owner: {
      kicker: 'Founders & Direct Desk · HA Cool',
      role: 'Owner & Managing Partner',
      partnerName: 'Aleesh Khan',
      partnerRole: 'Operations & Technical Partner',
      heading: 'Honest diagnostics, clean workmanship, and confirmed WhatsApp quotes.',
      bio: 'We founded HA Cool together in Karachi so families and offices get reliable AC and Refrigerator care with clear inspection before any work begins. You can bring your own refrigerant cylinder or confirm live market part rates directly with us.',
      points: [
        {
          title: 'Confirmed Before Work',
          detail: 'Full inspection first, with service and part rates confirmed on WhatsApp before repair.',
        },
        {
          title: 'AC + Refrigerator Experts',
          detail: 'Dedicated tools for inverter ACs, deep freezers, chambers, and door gaskets.',
        },
        {
          title: 'Direct WhatsApp Support',
          detail: 'Confirm today’s gas or compressor market rates directly with our desk.',
        },
      ],
      cta: 'Book With Our Team',
      whatsappBtn: 'Chat on WhatsApp',
      directDesk: 'Direct WhatsApp & Call:',
    },
    booking: {
      heading: 'Schedule an HA Cool technician online',
      subtext:
        'Select AC or Refrigerator service, add estimated brazing joints if leaking, pick a date & time slot, and receive your booking ID.',
      bookingTypeLabel: 'Booking Type',
      singleVisit: 'Single Service Visit',
      annualPlan: 'Annual Maintenance Plan',
      selectService: 'Select Service',
      selectPlan: 'Select Maintenance Contract',
      acType: 'Appliance Type',
      unitCount: 'Number of Units',
      brazingJointsLabel: 'Estimated Brazing Joints / Taka (PKR 500 each)',
      brazingHint: 'Optional — select 0 if no copper pipe welding/taka is needed.',
      preferredDate: 'Preferred Visit Date',
      arrivalWindow: 'Preferred Arrival Window',
      fullName: 'Full Name',
      phone: 'Mobile / WhatsApp Phone',
      email: 'Email Address',
      address: 'Street Address',
      notes: 'Full Complaint / Appliance Issue Details',
      notesPlaceholder:
        'Describe the exact problem — e.g. Dawlance double-door fridge not cooling in lower compartment, or Gree 1.5-ton inverter leaking water & showing E6.',
      addressPlaceholder: 'House / Flat No., Street, Block / Area, Karachi',
      cancelNote: 'Final confirmation happens once you send your order message to WhatsApp.',
      confirmBtn: 'Submit Service Order',
      summaryTitle: 'Order Estimate Summary',
      systemTypeLabel: 'Appliance',
      unitCountLabel: 'Unit Count',
      brazingRowLabel: 'Brazing / Taka',
      discountLabel: 'Multi-Unit Discount',
      visitDateLabel: 'Visit Date',
      arrivalLabel: 'Arrival Window',
      estimatedTotal: 'Estimated Total',
      paymentNote: 'Cash / EasyPaisa / Bank after service',
      partsNote:
        'Refrigerant gas, compressors, chambers, or gaskets vary with daily market rates and are confirmed before replacement.',
      confirmedLabel: 'Order Submitted Successfully',
      confirmedPrefix: 'Preferred service date:',
      congratsTitle: 'Congratulations! Your request has been submitted.',
      congratsBody:
        'A dedicated HA Cool AC & Refrigerator technician has been assigned for your service and will contact you shortly.',
      refIdLabel: 'Order Ref ID:',
      bookAnotherBtn: 'Place Another Order',
      bookedPackageLabel: 'Booked Service / Plan',
      equipmentLabel: 'Appliance Details',
      serviceAddressLabel: 'Service Address',
      complaintSummaryLabel: 'Complaint Details',
      payAfterLabel: 'Estimated Total (Pay After Service)',
      waPopupBadge: 'Mandatory Step to Confirm',
      waPopupTitle: 'Send Your Order on WhatsApp to Confirm',
      waPopupDesc:
        'Please send your order & complaint details to Admin WhatsApp (0312-0206065). Without sending this message on WhatsApp, your booking will not be confirmed.',
      waPreviewLabel: 'Formatted WhatsApp Order Message',
      waSendBtn: 'Send Order to WhatsApp (0312-0206065)',
      waCopyBtn: 'Copy Text',
      waCopiedBtn: 'Copied!',
      waCloseBtn: 'Close',
      waReopenBtn: 'Send Order to WhatsApp (Required)',
      errors: {
        name: 'Please enter your full name.',
        phone: 'Enter a valid mobile number (8–15 digits).',
        email: 'Enter a valid email address for order confirmation.',
        address: 'Please enter the full street address and house/flat number.',
        date: 'Select today or a future service date.',
        notes: 'Please describe your AC or refrigerator complaint (at least 5 characters).',
      },
    },
    footer: {
      tagline:
        'HA Cool — Air Conditioner & Refrigerator servicing, brazing, gas refilling, and spare parts replacement. Only For Karachi.',
      navHeading: 'Navigation',
      deskHeading: 'Dispatch & WhatsApp',
      cities: 'Cities: Only For Karachi',
      hours: 'Schedule: Mon–Sun, 08:00 AM – 09:00 PM',
      hotline: 'Husnain: 0312-0206065 / 0312-2115046 · Aleesh Khan: +92 327 3713758',
      whatsappLabel: 'Message on WhatsApp for Live Market Rates',
      support: 'Gmail: hacoolofficial20277@gmail.com',
      officeLocation: 'Office & Workshop Location: Saddar Karachi, Near Jahangir Park',
      copyright: '© 2026 HA Cool AC & Refrigerator Services · Husnain & Aleesh Khan',
      warrantyTag: 'Same-Day Service · No Hidden Charges · 10+ Years Experience',
    },
  },

  roman: {
    nav: {
      services: 'Services',
      rates: 'Gas & Parts Rates',
      plans: 'Plans',
      about: 'Founders',
      bookService: 'Service Book Karein',
    },
    languageBar: {
      label: 'Zaban:',
      replayIntro: 'Welcome Screen',
    },
    hub: {
      kicker: 'HA Cool Service & Rate Studio',
      heading: 'Services, Gas Rates, Annual Plans aur Founders ek hi jagah dekhein',
      servicesTab: 'AC & Fridge Services',
      ratesTab: 'Gas & Parts Rates',
      plansTab: 'Plans, Cycle & Schedule',
      partnersTab: 'Founders & Contacts',
    },
    bookingDesk: {
      scheduleTab: 'Service Book Karein',
    },
    hero: {
      kicker: 'HA Cool — AC aur Refrigerator Regeneration · Only For Karachi',
      kineticTags: [
        'Air Conditioner aur DC Inverter Service',
        'Refrigerator aur Deep Freezer Service',
        'Copper Brazing, Leak Testing aur Gas Refill',
        'Confirm Market Rates Ke Liye WhatsApp Karein',
      ],
      headline: 'Apne AC aur Refrigerator ki premium service aur repairing online book karein.',
      subtext:
        'Karachi bhar mein AC aur Fridge service, copper brazing, gas refilling, naya chamber/compressor ya annual plan book karein — aaj ke confirm rates seedha WhatsApp par maloom karein.',
      ctaPrimary: 'Visit Schedule Karein',
      ctaSecondary: 'Gas & Parts Rates Dekhein',
      brandsLabel: 'Karachi ke tamam mashoor AC, Fridge aur Deep Freezer brands ki service',
      imageCaption: 'AC aur Refrigerator cooling check, pressure testing aur saaf kaam',
      imageSubcaption:
        'Peer se Itwar subah 8 se raat 9 · Confirm rates ke liye WhatsApp 0312-0206065',
      modeCycleBtn: 'Live Cooling Loop',
      modeUnitsBtn: 'AC & Fridge Service Details',
      metrics: [
        { label: 'Satisfied Customers', value: '5000+', detail: 'Karachi ke ghar aur offices' },
        { label: 'Years Experience', value: '10+', detail: 'AC aur Refrigerator ka tajurba' },
        { label: 'Emergency Support', value: '24/7', detail: 'Karachi mein har waqt madad' },
        { label: 'Areas Covered', value: '30+', detail: 'Only For Karachi' },
      ],
      trustHighlights: ['Same-Day Service', 'No Hidden Charges', '10+ Years Experience'],
    },
    coolingShowcase: {
      kicker: 'AC aur Refrigerator Cooling Cycle · Weekly Schedule',
      heading: 'AC aur Fridge ki thandak bahaal karne ka hamara tareeqa',
      subtext:
        'Chahay Split Inverter AC ho ya Double-Door Refrigerator — behtareen thandak saaf coils, mazboot copper brazing tankon, saaf capillary tube aur sahi gas pressure se aati hai.',
      gifCaption: 'Live Animated Loop: Refrigeration aur Cooling Cycle Ka Amal',
      steps: [
        {
          num: '01',
          title: 'Compressor aur Bijli Check',
          detail: 'Ampere load, relay/overload, capacitor aur thermostat ki mukammal checking.',
        },
        {
          num: '02',
          title: 'Condenser, Chamber & Brazing',
          detail: 'High-pressure wash, capillary/filter drier safai aur mazboot copper leak brazing.',
        },
        {
          num: '03',
          title: 'Vacuum aur Gas Charging',
          detail: 'Deep vacuum ke baad R-134a, R-410A, R-32, R-22 ya R-600a gas charging.',
        },
      ],
      scheduleHeading: 'Haftay Bhar Ka Service Schedule',
      scheduleSubtext: 'Neeche booking form mein subah, dopahar ya shaam ka koi bhi slot chunein.',
      scheduleRows: [
        { day: 'Peer – Jumma', hours: '08:00 AM – 09:00 PM', note: 'Charon slots khule hain' },
        { day: 'Hafta (Sat)', hours: '09:00 AM – 08:00 PM', note: 'Ghar aur office visits' },
        { day: 'Itwar (Sun)', hours: '10:00 AM – 07:00 PM', note: 'Urgent AC & Fridge service' },
      ],
    },
    services: {
      heading: 'AC aur Refrigerator ki tamam services PKR rates ke saath',
      subtext:
        'AC ya Refrigerator & Deep Freezer select karein. Hamari standard service PKR 5,000 hai aur brazing aik taka laganay ke PKR 500 hain.',
      filters: {
        all: 'Tamam Services',
        split: 'Split & Inverter AC',
        refrigerator: 'Refrigerator & Freezer',
        diagnostics: 'Gas & Repairing',
        central: 'Central & Cassette',
      },
      startingAt: 'Service Rate',
      perUnit: '/ unit',
      bookThis: 'Yeh Service Book Karein',
      selectedInForm: 'Form Mein Selected',
      warrantySuffix: 'din warranty',
      minsSuffix: 'min',
    },
    rateList: {
      heading: 'Refrigerant gas cylinders, fridge parts aur mazdoori rate list',
      subtext:
        'Yeh sab rates market ke hisaab se change hote rehte hain. Aaj ke original confirm rates ke liye WhatsApp par rabta karein.',
      gasTab: 'Gas Cylinder Rates',
      partsTab: 'Fridge Parts, Service & Brazing',
      gasPolicyTitle: 'Gas Ap Khud Bhi La Sakte Hain Ya Hum Se Market Rate Par Lein',
      gasPolicyDesc:
        'Agar aap chahein to gas cylinder/can khud market se purchase karke la sakte hain, ya humare through market rate par lagwa sakte hain. Market ke mutabiq rates upar neeche hote rehte hain.',
      marketFluctuationNote:
        'Note: Gas, chamber, compressor, thermostat aur rubber ke rates market ke hisaab se change hote rehte hain. Original rate confirm karne ke liye WhatsApp par message karein.',
      whatsappBtn: 'Original Rate Ke Liye WhatsApp Karein',
      colGasType: 'Gas Ki Qisam',
      colPackaging: 'Cylinder / Brand',
      colMarketRate: 'Market Rate (PKR)',
      colPartItem: 'Part / Kaam Ka Naam',
      colCategory: 'Category',
      colApproxRate: 'Market Qeemat (PKR)',
    },
    plans: {
      heading: 'AC aur Fridge ke liye Salana Maintenance Plans',
      subtext:
        'Garmiyon mein compressor kharab hone se bachein aur bijli ka bill kam rakhein waqt par cleaning aur priority visit ke saath.',
      residentialTab: 'Ghar Ke Plans',
      commercialTab: 'Office & Commercial',
      mostPopular: 'Sab se pasandeeda',
      perYear: '/ saal',
      visitsLabel: 'visits',
      slaPrefix: 'Response:',
      selectPlan: 'Plan Select Karein',
      selectedPlan: 'Plan Select Ho Gaya',
    },
    owner: {
      kicker: 'Founders & Direct Rabta · HA Cool',
      role: 'Owner & Managing Partner',
      partnerName: 'Aleesh Khan',
      partnerRole: 'Operations & Technical Partner',
      heading: 'Imandari se inspection, saaf kaam aur WhatsApp par confirm rates.',
      bio: 'Humne mil kar HA Cool is liye shuru kiya taake customers ko AC aur Fridge ki behtareen service ke saath kaam shuru karne se pehle sahi rate aur mukammal tasalli mile. Aap chahein to gas khud la dein ya hamaray confirm market rate par lagwa lein.',
      points: [
        {
          title: 'Kaam Se Pehle Rate Confirm',
          detail: 'Mukammal checking ke baad WhatsApp par service aur parts ka rate confirm hota hai.',
        },
        {
          title: 'AC + Fridge Dono Ke Mahir',
          detail: 'Inverter AC ke saath fridge chamber, compressor, thermostat aur gasket ka mukammal kaam.',
        },
        {
          title: 'Direct WhatsApp Rabta',
          detail: 'Aaj ka taza market rate jaanne ke liye seedha WhatsApp par message karein.',
        },
      ],
      cta: 'Hamari Team Book Karein',
      whatsappBtn: 'WhatsApp Par Rabta Karein',
      directDesk: 'WhatsApp & Call Number:',
    },
    booking: {
      heading: 'HA Cool technician online schedule karein',
      subtext:
        'AC ya Refrigerator service chunein, agar brazing tankay lagwane hon to unki tadaad select karein, din aur waqt muntakhib karein.',
      bookingTypeLabel: 'Booking Ki Qisam',
      singleVisit: 'Single Service Visit',
      annualPlan: 'Salana Maintenance Plan',
      selectService: 'Service Muntakhib Karein',
      selectPlan: 'Maintenance Plan Chunein',
      acType: 'Appliance Ki Qisam (AC / Fridge)',
      unitCount: 'Units Ki Tadaad',
      brazingJointsLabel: 'Brazing Tankay (PKR 500 / aik taka)',
      brazingHint: 'Agar copper welding/taka nahi lagwana to 0 rehne dein.',
      preferredDate: 'Visit Ki Tareekh',
      arrivalWindow: 'Technician Aane Ka Waqt',
      fullName: 'Mukammal Naam',
      phone: 'Mobile / WhatsApp Number',
      email: 'Email Address',
      address: 'Ghar / Office Ka Pata',
      notes: 'Apni Mukammal Complain / Masle Ki Tafseel Likhein',
      notesPlaceholder:
        'Apna masla tafseel se likhein — Maslan: Dawlance double-door fridge neeche cooling nahi kar raha ya Gree 1.5 ton inverter pani tapka raha hai aur E6 error de raha hai.',
      addressPlaceholder: 'Ghar / Flat No., Gali, Block / Area, Karachi',
      cancelNote: 'Order submit karne ke baad Admin WhatsApp par bhejna lazmi hai tab hi confirm hoga.',
      confirmBtn: 'Order Submit Karein',
      summaryTitle: 'Andaazan Bill (Estimate)',
      systemTypeLabel: 'Appliance',
      unitCountLabel: 'Tadaad',
      brazingRowLabel: 'Brazing Tankay',
      discountLabel: 'Multi-Unit Discount',
      visitDateLabel: 'Tareekh',
      arrivalLabel: 'Waqt',
      estimatedTotal: 'Kul Andaazan Raqam',
      paymentNote: 'Kaam ke baad Cash / EasyPaisa / Bank',
      partsNote:
        'Gas cylinder, compressor, chamber ya gasket ke rates market ke hisaab se lagayein jayenge aur pehle confirm kiye jayenge.',
      confirmedLabel: 'Order Submit Ho Gaya Hai',
      confirmedPrefix: 'Visit ki tareekh:',
      congratsTitle: 'Mubarak ho! Aapka service order successfully darj ho gaya hai.',
      congratsBody:
        'Aapki service ke liye HA Cool ka mahir technician assign kar diya gaya hai — woh jald aap se rabta karega.',
      refIdLabel: 'Order ID:',
      bookAnotherBtn: 'Ek Aur Order Book Karein',
      bookedPackageLabel: 'Book Ki Gayi Service',
      equipmentLabel: 'Appliance Tafseel',
      serviceAddressLabel: 'Service Address',
      complaintSummaryLabel: 'Complain Ki Tafseel',
      payAfterLabel: 'Kul Raqam (Kaam Ke Baad)',
      waPopupBadge: 'Order Confirm Karne Ka Lazmi Marhala',
      waPopupTitle: 'Apna Order Lazmi WhatsApp Par Bhejein',
      waPopupDesc:
        'Meharbani farma kar apna mukammal order aur complain Admin WhatsApp (0312-0206065) par bhejein taake aapka order confirm ho sake. WhatsApp message ke baghair order confirm nahi hoga.',
      waPreviewLabel: 'WhatsApp Message Ka Text (Aapki Tamam Details)',
      waSendBtn: 'WhatsApp Par Order Bhejein (0312-0206065)',
      waCopyBtn: 'Text Copy Karein',
      waCopiedBtn: 'Copy Ho Gaya!',
      waCloseBtn: 'Band Karein',
      waReopenBtn: 'WhatsApp Par Order Bhejein (Lazmi)',
      errors: {
        name: 'Baraye meharbani apna mukammal naam likhein.',
        phone: 'Sahi mobile number darj karein (8 se 15 hindse).',
        email: 'Confirmation ke liye sahi email address likhein.',
        address: 'Mukammal ghar ya office ka pata darj karein.',
        date: 'Aaj ya aane wali koi sahi tareekh chunein.',
        notes: 'Apni AC ya Fridge ki mukammal complain / masla zaroor likhein (kam az kam 5 haroof).',
      },
    },
    footer: {
      tagline:
        'HA Cool — Only For Karachi mein AC aur Refrigerator servicing, brazing, gas refilling aur spare parts replacement.',
      navHeading: 'Links',
      deskHeading: 'WhatsApp & Rabta',
      cities: 'Cities: Only For Karachi',
      hours: 'Schedule: Peer se Itwar, Subah 8 se Raat 9 baje',
      hotline: 'Husnain: 0312-0206065 / 0312-2115046 · Aleesh Khan: +92 327 3713758',
      whatsappLabel: 'Taza Market Rates Ke Liye WhatsApp Karein',
      support: 'Gmail: hacoolofficial20277@gmail.com',
      officeLocation: 'Office & Workshop Location: Saddar Karachi, Near Jahangir Park',
      copyright: '© 2026 HA Cool AC & Refrigerator Services · Husnain & Aleesh Khan',
      warrantyTag: 'Same-Day Service · No Hidden Charges · 10+ Years Experience',
    },
  },

  ur: {
    nav: {
      services: 'سروسز',
      rates: 'گیس اور پارٹس ریٹس',
      plans: 'پلانز',
      about: 'بانیان',
      bookService: 'سروس بُک کریں',
    },
    languageBar: {
      label: 'زبان:',
      replayIntro: 'ویلکم اسکرین',
    },
    hub: {
      kicker: 'ایچ اے کول سروس اور ریٹ اسٹوڈیو',
      heading: 'سروسز، گیس ریٹس، پلانز اور پارٹنرز ایک ہی جگہ دیکھیں',
      servicesTab: 'اے سی اور فریج سروسز',
      ratesTab: 'گیس اور پارٹس ریٹس',
      plansTab: 'پلانز، سائیکل اور شیڈول',
      partnersTab: 'مالکان اور واٹس ایپ',
    },
    bookingDesk: {
      scheduleTab: 'سروس وزٹ بُک کریں',
    },
    hero: {
      kicker: 'ایچ اے کول — اے سی اور ریفریجریٹر ری جنریشن · صرف کراچی (Only For Karachi)',
      kineticTags: [
        'ایئر کنڈیشنر اور ڈی سی انورٹر سروس',
        'فریج اور ڈیپ فریزر کی مکمل مرمت',
        'کاپر بریزنگ، لیک ٹیسٹنگ اور گیس ری فلنگ',
        'کنفرم مارکیٹ ریٹس کے لیے واٹس ایپ کریں',
      ],
      headline: 'اے سی اور فریج کی معیاری اور پریمیم سروس اب اپنے وقت پر بُک کریں۔',
      subtext:
        'صرف کراچی میں اے سی اور فریج سروس، کاپر بریزنگ، گیس ری فلنگ، نیا چیمبر/کمپریسر یا سالانہ پلان بُک کریں — آج کے کنفرم ریٹس براہِ راست واٹس ایپ پر معلوم کریں۔',
      ctaPrimary: 'وزٹ شیڈول کریں',
      ctaSecondary: 'گیس اور پارٹس ریٹس دیکھیں',
      brandsLabel: 'کراچی بھر میں تمام مشہور اے سی، فریج اور ڈیپ فریزر برانڈز کی سروس',
      imageCaption: 'اے سی اور فریج کولنگ چیک، پریشر ٹیسٹنگ اور صاف ستھرا کام',
      imageSubcaption:
        'پیر تا اتوار صبح 8 سے رات 9 · کنفرم ریٹس کے لیے واٹس ایپ 0312-0206065',
      modeCycleBtn: 'لائیو کولنگ لوپ',
      modeUnitsBtn: 'اے سی اور فریج سروس تفصیل',
      metrics: [
        { label: 'مطمئن صارفین', value: '5000+', detail: 'کراچی کے گھر اور دفاتر' },
        { label: 'سالہ تجربہ', value: '10+', detail: 'اے سی اور فریج کے ماہرین' },
        { label: 'ایمرجنسی سپورٹ', value: '24/7', detail: 'کراچی میں ہر وقت سروس' },
        { label: 'علاقوں میں سروس', value: '30+', detail: 'صرف کراچی (Only For Karachi)' },
      ],
      trustHighlights: ['اسی دن سروس (Same-Day)', 'کوئی پوشیدہ چارج نہیں', '10+ سال کا تجربہ'],
    },
    coolingShowcase: {
      kicker: 'اے سی اور فریج کولنگ سائیکل · ہفتہ وار شیڈول',
      heading: 'ہم اے سی اور فریج کی ٹھنڈک کیسے بحال کرتے ہیں',
      subtext:
        'چاہے اسپلٹ انورٹر اے سی ہو یا ڈبل ڈور فریج — بہترین ٹھنڈک صاف کوائلز، مضبوط بریزنگ ٹانکوں، صاف کیپلری ٹیوب اور درست گیس پریشر پر منحصر ہوتی ہے۔',
      gifCaption: 'لائیو اینیمیٹڈ لوپ: ریفریجریشن اور ایئر فلو سائیکل',
      steps: [
        {
          num: '01',
          title: 'کمپریسر اور بجلی کی جانچ',
          detail: 'ایمپیئر لوڈ، ریلے/اوورلوڈ، کپیسیٹر اور تھرموسٹیٹ کا مکمل معائنہ۔',
        },
        {
          num: '02',
          title: 'کنڈینسر، چیمبر اور بریزنگ',
          detail: 'ہائی پریشر واش، کیپلری/فلٹر ڈرائر صفائی اور مضبوط کاپر بریزنگ۔',
        },
        {
          num: '03',
          title: 'ویکیوم اور گیس چارجنگ',
          detail: 'ڈیپ ویکیوم کے بعد R-134a، R-410A، R-32، R-22 یا R-600a گیس ری فلنگ۔',
        },
      ],
      scheduleHeading: 'ہفتے بھر کا سروس شیڈول',
      scheduleSubtext: 'بُکنگ فارم میں صبح، دوپہر یا شام کا کوئی بھی وقت منتخب کریں۔',
      scheduleRows: [
        { day: 'پیر تا جمعہ', hours: '08:00 AM – 09:00 PM', note: 'چاروں سلاٹس دستیاب' },
        { day: 'ہفتہ', hours: '09:00 AM – 08:00 PM', note: 'گھر اور دفتر وزٹس' },
        { day: 'اتوار', hours: '10:00 AM – 07:00 PM', note: 'ایمرجنسی اے سی و فریج سروس' },
      ],
    },
    services: {
      heading: 'اے سی اور فریج کی تمام سروسز واضح PKR ریٹس کے ساتھ',
      subtext:
        'اے سی یا فریج اور ڈیپ فریزر منتخب کریں۔ ہماری سروس فیس 5,000 روپے اور بریزنگ 500 روپے فی ٹانکا ہے۔',
      filters: {
        all: 'تمام سروسز',
        split: 'اسپلٹ اور انورٹر اے سی',
        refrigerator: 'فریج اور ڈیپ فریزر',
        diagnostics: 'گیس اور مرمت',
        central: 'سینٹرل اور کیسٹ',
      },
      startingAt: 'سروس ریٹ',
      perUnit: '/ یونٹ',
      bookThis: 'یہ سروس بُک کریں',
      selectedInForm: 'فارم میں منتخب',
      warrantySuffix: 'دن وارنٹی',
      minsSuffix: 'منٹ',
    },
    rateList: {
      heading: 'ریفریجرینٹ گیس سلنڈر، فریج پارٹس اور مزدوری کی فہرست',
      subtext:
        'یہ تمام ریٹس مارکیٹ کے حساب سے بدلتے رہتے ہیں۔ آج کے اصل کنفرم ریٹ کے لیے واٹس ایپ پر رابطہ کریں۔',
      gasTab: 'گیس سلنڈر ریٹس',
      partsTab: 'فریج پارٹس، سروس اور بریزنگ',
      gasPolicyTitle: 'آپ گیس خود بھی لا سکتے ہیں یا ایچ اے کول سے مارکیٹ ریٹ پر خریدیں',
      gasPolicyDesc:
        'اگر آپ چاہیں تو گیس سلنڈر یا کین خود مارکیٹ سے خرید کر لا سکتے ہیں، یا ہمارے ذریعے موجودہ مارکیٹ ریٹ پر لگوا سکتے ہیں۔ گیس کے ریٹس مارکیٹ کے حساب سے تبدیل ہوتے رہتے ہیں۔',
      marketFluctuationNote:
        'نوٹ: گیس، چیمبر، کمپریسر، تھرموسٹیٹ اور ڈور ربڑ کی قیمتیں مارکیٹ کے حساب سے تبدیل ہوتی رہتی ہیں۔ اصل ریٹ جاننے کے لیے واٹس ایپ پر میسج کریں۔',
      whatsappBtn: 'اصل ریٹ کے لیے واٹس ایپ کریں',
      colGasType: 'گیس کی قسم',
      colPackaging: 'سلنڈر / برانڈ',
      colMarketRate: 'مارکیٹ ریٹ (PKR)',
      colPartItem: 'پرزہ / کام کی تفصیل',
      colCategory: 'کیٹیگری',
      colApproxRate: 'مارکیٹ قیمت (PKR)',
    },
    plans: {
      heading: 'اے سی اور فریج کے لیے سالانہ مینٹیننس پلانز',
      subtext:
        'گرمیوں میں کمپریسر کی خرابی سے بچیں اور وقت پر صفائی کے ذریعے بجلی کا بل کم رکھیں۔',
      residentialTab: 'گھریلو پلانز',
      commercialTab: 'دفتر اور کمرشل',
      mostPopular: 'سب سے مقبول',
      perYear: '/ سال',
      visitsLabel: 'وزٹس',
      slaPrefix: 'رسپانس:',
      selectPlan: 'پلان منتخب کریں',
      selectedPlan: 'پلان منتخب ہو گیا',
    },
    owner: {
      kicker: 'کمپنی مالک اور پارٹنر · ایچ اے کول',
      role: 'اونر اور منیجنگ پارٹنر',
      partnerName: 'علیش خان',
      partnerRole: 'آپریشنز اور ٹیکنیکل پارٹنر',
      heading: 'ایمانداری سے معائنہ، معیاری کام اور واٹس ایپ پر کنفرم ریٹس۔',
      bio: 'ہم نے مل کر ایچ اے کول اس لیے شروع کیا تاکہ صارفین کو اے سی اور فریج کی بہترین سروس کے ساتھ کام شروع ہونے سے پہلے صحیح ریٹس کی مکمل تسلی ہو۔ آپ چاہیں تو گیس خود لا سکتے ہیں یا ہمارے کنفرم مارکیٹ ریٹ پر لگوا سکتے ہیں۔',
      points: [
        {
          title: 'کام سے پہلے ریٹ کنفرم',
          detail: 'مکمل چیکنگ کے بعد واٹس ایپ پر سروس اور پارٹس کا ریٹ کنفرم کیا جاتا ہے۔',
        },
        {
          title: 'اے سی اور فریج کے ماہر',
          detail: 'انورٹر اے سی کے ساتھ فریج چیمبر، کمپریسر، تھرموسٹیٹ اور ربڑ کا مکمل کام۔',
        },
        {
          title: 'براہِ راست واٹس ایپ رابطہ',
          detail: 'آج کا تازہ مارکیٹ ریٹ جاننے کے لیے براہِ راست واٹس ایپ پر میسج کریں۔',
        },
      ],
      cta: 'ہماری ٹیم بُک کریں',
      whatsappBtn: 'واٹس ایپ پر رابطہ کریں',
      directDesk: 'واٹس ایپ اور کال نمبر:',
    },
    booking: {
      heading: 'ایچ اے کول ٹیکنیشن آن لائن شیڈول کریں',
      subtext:
        'اے سی یا فریج سروس منتخب کریں، اگر بریزنگ ٹانکے لگوانے ہوں تو تعداد چنیں، تاریخ اور وقت منتخب کریں۔',
      bookingTypeLabel: 'بُکنگ کی قسم',
      singleVisit: 'سنگل سروس وزٹ',
      annualPlan: 'سالانہ مینٹیننس پلان',
      selectService: 'سروس منتخب کریں',
      selectPlan: 'مینٹیننس پلان منتخب کریں',
      acType: 'اپلائنس کی قسم (اے سی / فریج)',
      unitCount: 'یونٹس کی تعداد',
      brazingJointsLabel: 'بریزنگ ٹانکے (500 روپے فی ٹانکا)',
      brazingHint: 'اگر کاپر ویلڈنگ/ٹانکا نہیں لگوانا تو 0 رہنے دیں۔',
      preferredDate: 'وزٹ کی تاریخ',
      arrivalWindow: 'ٹیکنیشن آنے کا وقت',
      fullName: 'مکمل نام',
      phone: 'موبائل / واٹس ایپ نمبر',
      email: 'ای میل ایڈریس',
      address: 'گھر یا دفتر کا پتہ',
      notes: 'اپنی مکمل شکایت / مسئلے کی تفصیل لکھیں',
      notesPlaceholder:
        'مثال: ڈاولینس ڈبل ڈور فریج نیچے کولنگ نہیں کر رہا یا گری 1.5 ٹن انورٹر پانی ٹپکا رہا ہے اور E6 ایرر دے رہا ہے۔',
      addressPlaceholder: 'مکان / فلیٹ نمبر، گلی، بلاک / علاقہ، کراچی',
      cancelNote: 'آرڈر جمع کرانے کے بعد ایڈمن واٹس ایپ پر بھیجنا لازمی ہے، ورنہ آرڈر کنفرم نہیں ہوگا۔',
      confirmBtn: 'سروس آرڈر جمع کرائیں',
      summaryTitle: 'اندازاً بل',
      systemTypeLabel: 'اپلائنس',
      unitCountLabel: 'تعداد',
      brazingRowLabel: 'بریزنگ ٹانکے',
      discountLabel: 'ملٹی یونٹ رعایت',
      visitDateLabel: 'تاریخ',
      arrivalLabel: 'وقت',
      estimatedTotal: 'کل اندازاً رقم',
      paymentNote: 'کام کے بعد کیش / ایزی پیسہ / بینک',
      partsNote:
        'گیس سلنڈر، کمپریسر، چیمبر یا ڈور ربڑ کے ریٹس مارکیٹ کے حساب سے ہوں گے اور تبدیلی سے پہلے کنفرم کیے جائیں گے۔',
      confirmedLabel: 'آرڈر کامیابی سے جمع ہو گیا',
      confirmedPrefix: 'ٹیکنیشن وزٹ کی تاریخ:',
      congratsTitle: 'مبارک ہو! آپ کی سروس کی درخواست جمع ہو گئی ہے۔',
      congratsBody:
        'آپ کی سروس کے لیے ایچ اے کول کا ماہر ٹیکنیشن مقرر کر دیا گیا ہے — وہ جلد آپ سے رابطہ کرے گا۔',
      refIdLabel: 'آرڈر آئی ڈی:',
      bookAnotherBtn: 'ایک اور آرڈر بُک کریں',
      bookedPackageLabel: 'بُک کی گئی سروس',
      equipmentLabel: 'اپلائنس تفصیل',
      serviceAddressLabel: 'سروس ایڈریس',
      complaintSummaryLabel: 'شکایت کی تفصیل',
      payAfterLabel: 'کل رقم (کام کے بعد)',
      waPopupBadge: 'آرڈر کنفرم کرنے کا لازمی مرحلہ',
      waPopupTitle: 'آرڈر کنفرم کرنے کے لیے واٹس ایپ پر بھیجیں',
      waPopupDesc:
        'براہ مہربانی اپنا آرڈر اور شکایت ایڈمن واٹس ایپ (0312-0206065) پر لازمی بھیجیں تاکہ آپ کا آرڈر کنفرم ہو سکے۔ اس کے بغیر آرڈر کنفرم نہیں ہوگا۔',
      waPreviewLabel: 'واٹس ایپ میسج کا متن (آپ کی مکمل تفصیلات)',
      waSendBtn: 'واٹس ایپ پر آرڈر بھیجیں (0312-0206065)',
      waCopyBtn: 'متن کاپی کریں',
      waCopiedBtn: 'کاپی ہو گیا!',
      waCloseBtn: 'بند کریں',
      waReopenBtn: 'واٹس ایپ پر آرڈر بھیجیں (لازمی)',
      errors: {
        name: 'براہ مہربانی اپنا مکمل نام درج کریں۔',
        phone: 'درست موبائل نمبر درج کریں (8 سے 15 ہندسے)۔',
        email: 'تصدیق کے لیے درست ای میل ایڈریس لکھیں۔',
        address: 'براہ مہربانی مکمل گھر یا دفتر کا پتہ لکھیں۔',
        date: 'آج یا آنے والی کوئی درست تاریخ منتخب کریں۔',
        notes: 'اپنے اے سی یا فریج کی شکایت / مسئلہ تفصیل سے لکھیں (کم از کم 5 حروف)۔',
      },
    },
    footer: {
      tagline:
        'ایچ اے کول — صرف کراچی (Only For Karachi) میں اے سی اور فریج سروسنگ، بریزنگ، گیس ری فلنگ اور اسپیئر پارٹس کی تبدیلی۔',
      navHeading: 'لنکس',
      deskHeading: 'واٹس ایپ اور رابطہ',
      cities: 'شہر: صرف کراچی (Only For Karachi)',
      hours: 'شیڈول: پیر تا اتوار، صبح 8 سے رات 9 بجے',
      hotline: 'حسنین: 0312-0206065 / 0312-2115046 · علیش خان: +92 327 3713758',
      whatsappLabel: 'تازہ مارکیٹ ریٹس کے لیے واٹس ایپ کریں',
      support: 'ای میل (Gmail): hacoolofficial20277@gmail.com',
      officeLocation: 'آفس اور ورکشاپ: صدر کراچی، نزدیک جہانگیر پارک',
      copyright: '© 2026 ایچ اے کول اے سی اور فریج سروسز · حسنین اور علیش خان',
      warrantyTag: 'اسی دن سروس · کوئی پوشیدہ چارج نہیں · 10+ سال کا تجربہ',
    },
  },
};
