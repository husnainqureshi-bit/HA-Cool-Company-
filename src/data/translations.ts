import { Language } from '../types/booking';

export const BRAND_LOGO_PATH = '/assets/brand/hacool-logo.jpg';

export interface SiteCopy {
  nav: {
    services: string;
    rates: string;
    plans: string;
    about: string;
    bookOnline: string;
    myBookings: string;
    bookService: string;
  };
  languageBar: {
    label: string;
    replayIntro: string;
    soundOn: string;
    soundOff: string;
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
    trackTab: string;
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
    refIdLabel: string;
    viewBookingsBtn: string;
    bookAnotherBtn: string;
    bookedPackageLabel: string;
    equipmentLabel: string;
    serviceAddressLabel: string;
    payAfterLabel: string;
    errors: {
      name: string;
      phone: string;
      email: string;
      address: string;
      date: string;
    };
  };
  myBookings: {
    heading: string;
    subtext: string;
    searchPlaceholder: string;
    all: string;
    scheduled: string;
    completed: string;
    cancelled: string;
    noResultsTitle: string;
    noResultsDesc: string;
    bookBtn: string;
    rescheduleBtn: string;
    cancelBtn: string;
    newDate: string;
    newSlot: string;
    saveSlot: string;
    dismiss: string;
    confirmCancelPrompt: string;
    confirmCancelBtn: string;
    keepBtn: string;
    estPrefix: string;
    notePrefix: string;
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
      about: 'About',
      bookOnline: 'Book Online',
      myBookings: 'My Bookings',
      bookService: 'Book Service',
    },
    languageBar: {
      label: 'Language:',
      replayIntro: 'Welcome Screen',
      soundOn: 'Sound Effects: On',
      soundOff: 'Sound Effects: Off',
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
      scheduleTab: 'Schedule Service Visit',
      trackTab: 'Track & Manage Bookings',
    },
    hero: {
      kicker: 'HA Cool — AC & Refrigerator Regeneration · Pakistan',
      kineticTags: [
        'Split & DC Inverter AC Jet-Wash · PKR 5,000',
        'Refrigerator & Deep Freezer Care · PKR 5,000',
        'Copper Brazing / Taka · PKR 500 per joint',
        'Original Market Gas Cylinders & Spare Parts',
      ],
      headline: 'Luxury-grade air conditioner and refrigerator care on your schedule.',
      subtext:
        'Book AC & fridge servicing (PKR 5,000), copper brazing (PKR 500/taka), gas refilling, or compressor & gasket replacement across Pakistan with live market transparency.',
      ctaPrimary: 'Schedule a Visit',
      ctaSecondary: 'Check Gas & Part Rates',
      brandsLabel: 'Servicing AC, Refrigerator & Deep Freezer brands across Pakistan',
      imageCaption: 'AC & Refrigerator diagnostics, pressure testing, and clean service guarantee',
      imageSubcaption:
        'Mon–Sun 08:00 AM to 09:00 PM · Standard Service PKR 5,000 · Brazing PKR 500/joint',
      modeCycleBtn: 'Live Cooling Loop',
      modeUnitsBtn: 'AC & Fridge Reel',
      metrics: [
        { label: 'Standard Service', value: 'PKR 5,000', detail: 'AC or Refrigerator full check' },
        { label: 'Brazing / Taka', value: 'PKR 500', detail: 'Per copper weld joint' },
        { label: 'Arrival Window', value: '45 min', detail: 'Same-day urban dispatch' },
        { label: 'Service Warranty', value: '90 days', detail: 'Workmanship guaranteed' },
      ],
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
      kicker: 'Meet the Founders · HA Cool',
      role: 'Founder & Managing Partner',
      partnerName: 'Co-Founder',
      partnerRole: 'Operations & Technical Partner',
      heading: 'Honest diagnostics, clear PKR rates, and reliable work on every visit.',
      bio: 'We started HA Cool together so families and offices in Pakistan always know exact labor, service (PKR 5,000), brazing (PKR 500/joint), and market part rates upfront. You can even bring your own gas cylinder or buy through us at transparent market pricing.',
      points: [
        {
          title: 'Clear Rate Breakdown',
          detail: 'Service PKR 5,000, brazing PKR 500/taka, and parts quoted before installation.',
        },
        {
          title: 'AC + Refrigerator Experts',
          detail: 'Dedicated tools for inverter ACs, deep freezers, chambers, and door gaskets.',
        },
        {
          title: 'Direct WhatsApp Support',
          detail: 'Confirm live gas or compressor market rates directly with our desk.',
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
      notes: 'Appliance Brand or Issue Notes (Optional)',
      notesPlaceholder:
        'e.g. Dawlance double-door fridge not cooling, or Gree 1.5-ton inverter dripping water.',
      addressPlaceholder: 'House / Flat No., Street, Sector / Block, City',
      cancelNote: 'Free cancellation or rescheduling up to 3 hours before arrival.',
      confirmBtn: 'Confirm Booking',
      summaryTitle: 'Estimate Summary',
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
      confirmedLabel: 'Appointment Confirmed',
      confirmedPrefix: 'Technician visit scheduled for',
      refIdLabel: 'Reference ID:',
      viewBookingsBtn: 'View in My Bookings',
      bookAnotherBtn: 'Book Another Appliance',
      bookedPackageLabel: 'Booked Package',
      equipmentLabel: 'Appliance Details',
      serviceAddressLabel: 'Service Address',
      payAfterLabel: 'Estimated Total (Pay After Service)',
      errors: {
        name: 'Please enter your full name.',
        phone: 'Enter a valid mobile number (8–15 digits).',
        email: 'Enter a valid email address for booking confirmation.',
        address: 'Please enter the full street address and house/flat number.',
        date: 'Select today or a future service date.',
      },
    },
    myBookings: {
      heading: 'Track & manage bookings',
      subtext:
        'Search by reference ID, customer name, or phone number to reschedule a technician slot or cancel an upcoming visit.',
      searchPlaceholder: 'Search ID, name, or phone...',
      all: 'All',
      scheduled: 'Scheduled',
      completed: 'Completed',
      cancelled: 'Cancelled',
      noResultsTitle: 'No matching appointments found',
      noResultsDesc: 'Try clearing your search filter or schedule a new AC/Refrigerator visit.',
      bookBtn: 'Book a Service Visit',
      rescheduleBtn: 'Reschedule',
      cancelBtn: 'Cancel',
      newDate: 'New Date',
      newSlot: 'New Arrival Slot',
      saveSlot: 'Save New Slot',
      dismiss: 'Dismiss',
      confirmCancelPrompt: 'Cancel this appointment? You can book a new visit anytime.',
      confirmCancelBtn: 'Confirm Cancellation',
      keepBtn: 'Keep Booking',
      estPrefix: 'Est.',
      notePrefix: 'Note:',
    },
    footer: {
      tagline:
        'HA Cool — Air Conditioner & Refrigerator servicing, brazing, gas refilling, and spare parts replacement across Pakistan.',
      navHeading: 'Navigation',
      deskHeading: 'Dispatch & WhatsApp',
      cities: 'Cities: Lahore, Karachi, Islamabad & Rawalpindi',
      hours: 'Schedule: Mon–Sun, 08:00 AM – 09:00 PM',
      hotline: 'Husnain: 0312-0206065 / 0312-2115046 · Partner: +92 327 3713758',
      whatsappLabel: 'Message on WhatsApp for Live Market Rates',
      support: 'Support: dispatch@hacool.pk',
      copyright: '© 2026 HA Cool AC & Refrigerator Services · Husnain & Partner',
      warrantyTag: 'Service PKR 5,000 · Brazing PKR 500/taka · 90-Day Warranty',
    },
  },

  roman: {
    nav: {
      services: 'Services',
      rates: 'Gas & Parts Rates',
      plans: 'Plans',
      about: 'About',
      bookOnline: 'Book Karein',
      myBookings: 'Meri Bookings',
      bookService: 'Service Book Karein',
    },
    languageBar: {
      label: 'Zaban:',
      replayIntro: 'Welcome Screen',
      soundOn: 'Sound Effects: On',
      soundOff: 'Sound Effects: Off',
    },
    hub: {
      kicker: 'HA Cool Service & Rate Studio',
      heading: 'Services, Gas Rates, Annual Plans aur Founders ek hi jagah dekhein',
      servicesTab: 'AC & Fridge Services',
      ratesTab: 'Gas & Parts Rates',
      plansTab: 'Plans, Cycle & Schedule',
      partnersTab: 'Owners & WhatsApp',
    },
    bookingDesk: {
      scheduleTab: 'Service Book Karein',
      trackTab: 'Meri Bookings Track Karein',
    },
    hero: {
      kicker: 'HA Cool — AC aur Refrigerator Regeneration · Pakistan',
      kineticTags: [
        'Split & Inverter AC Jet-Wash · PKR 5,000',
        'Refrigerator & Deep Freezer Service · PKR 5,000',
        'Aik Taka Brazing · PKR 500 / Joint',
        'Original Market Gas Cylinders & Spare Parts',
      ],
      headline: 'Apne AC aur Refrigerator ki premium service aur repairing online book karein.',
      subtext:
        'AC aur Fridge service (PKR 5,000), aik taka brazing (PKR 500), gas refilling, naya chamber/compressor ya annual plan book karein — saaf aur transparent market rates ke saath.',
      ctaPrimary: 'Visit Schedule Karein',
      ctaSecondary: 'Gas & Parts Rates Dekhein',
      brandsLabel: 'Pakistan ke tamam mashoor AC, Fridge aur Deep Freezer brands ki service',
      imageCaption: 'AC aur Refrigerator cooling check, pressure testing aur saaf kaam',
      imageSubcaption:
        'Peer se Itwar subah 8 se raat 9 · Service PKR 5,000 · Brazing aik taka PKR 500',
      modeCycleBtn: 'Live Cooling Loop',
      modeUnitsBtn: 'AC & Fridge Reel',
      metrics: [
        { label: 'Mukammal Service', value: 'PKR 5,000', detail: 'AC ya Fridge full service' },
        { label: 'Brazing (1 Taka)', value: 'PKR 500', detail: 'Har copper taka laganay ke' },
        { label: 'Pohnchne Ka Waqt', value: '45 min', detail: 'Lahore, Karachi & Islamabad' },
        { label: 'Kaam Ki Warranty', value: '90 days', detail: 'Mukammal zimmedari ke saath' },
      ],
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
          detail: 'High-pressure wash, capillary/filter drier safai aur PKR 500/taka brazing.',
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
      kicker: 'Company Owners & Partners · HA Cool',
      role: 'Founder & Managing Partner',
      partnerName: 'Co-Founder',
      partnerRole: 'Operations & Technical Partner',
      heading: 'Imandari se inspection, saaf PKR rates aur behtareen kaam har visit par.',
      bio: 'Humne mil kar HA Cool is liye shuru kiya taake customers ko service (PKR 5,000), aik taka brazing (PKR 500) aur gas/parts ke sahi market rates pehle se pata hon. Aap chahein to gas khud la dein ya hamaray market rate par lagwa lein.',
      points: [
        {
          title: 'Saaf Aur Seedhe Rates',
          detail: 'Service PKR 5,000, brazing PKR 500/taka aur parts ka rate kaam se pehle confirm.',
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
      notes: 'AC / Fridge Brand ya Masle Ki Tafseel (Ikhtiyari)',
      notesPlaceholder:
        'Maslan: Dawlance fridge cooling nahi kar raha ya Gree 1.5 ton inverter pani tapka raha hai.',
      addressPlaceholder: 'Ghar / Flat No., Gali, Sector / Block, Shehar',
      cancelNote: 'Technician aane se 3 ghante pehle tak free cancel ya reschedule kar sakte hain.',
      confirmBtn: 'Booking Confirm Karein',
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
      confirmedLabel: 'Booking Confirm Ho Gayi',
      confirmedPrefix: 'Technician visit ki tareekh:',
      refIdLabel: 'Reference ID:',
      viewBookingsBtn: 'Meri Bookings Dekhein',
      bookAnotherBtn: 'Ek Aur Appliance Book Karein',
      bookedPackageLabel: 'Book Ki Gayi Service',
      equipmentLabel: 'Appliance Tafseel',
      serviceAddressLabel: 'Service Address',
      payAfterLabel: 'Kul Raqam (Kaam Ke Baad)',
      errors: {
        name: 'Baraye meharbani apna mukammal naam likhein.',
        phone: 'Sahi mobile number darj karein (8 se 15 hindse).',
        email: 'Confirmation ke liye sahi email address likhein.',
        address: 'Mukammal ghar ya office ka pata darj karein.',
        date: 'Aaj ya aane wali koi sahi tareekh chunein.',
      },
    },
    myBookings: {
      heading: 'Apni bookings track aur manage karein',
      subtext:
        'Reference ID, naam ya phone number se apni booking dhoondein, waqt tabdeel karein ya zaroorat parne par cancel karein.',
      searchPlaceholder: 'ID, naam ya phone likhein...',
      all: 'Sab',
      scheduled: 'Scheduled',
      completed: 'Completed',
      cancelled: 'Cancelled',
      noResultsTitle: 'Koi milti julti booking nahi mili',
      noResultsDesc: 'Search clear karein ya nayi AC / Fridge service booking schedule karein.',
      bookBtn: 'Nayi Service Book Karein',
      rescheduleBtn: 'Waqt Badlein',
      cancelBtn: 'Cancel Karein',
      newDate: 'Nayi Tareekh',
      newSlot: 'Naya Waqt',
      saveSlot: 'Naya Waqt Save Karein',
      dismiss: 'Band Karein',
      confirmCancelPrompt: 'Kya aap yeh booking cancel karna chahte hain?',
      confirmCancelBtn: 'Haan, Cancel Karein',
      keepBtn: 'Rehne Dein',
      estPrefix: 'Andaazan',
      notePrefix: 'Note:',
    },
    footer: {
      tagline:
        'HA Cool — Pakistan bhar mein AC aur Refrigerator servicing, brazing, gas refilling aur spare parts replacement.',
      navHeading: 'Links',
      deskHeading: 'WhatsApp & Rabta',
      cities: 'Shehar: Lahore, Karachi, Islamabad aur Rawalpindi',
      hours: 'Schedule: Peer se Itwar, Subah 8 se Raat 9 baje',
      hotline: 'Husnain: 0312-0206065 / 0312-2115046 · Partner: +92 327 3713758',
      whatsappLabel: 'Taza Market Rates Ke Liye WhatsApp Karein',
      support: 'Email: dispatch@hacool.pk',
      copyright: '© 2026 HA Cool AC & Refrigerator Services · Husnain & Partner',
      warrantyTag: 'Service PKR 5,000 · Brazing PKR 500/taka · 90 Din Warranty',
    },
  },

  ur: {
    nav: {
      services: 'سروسز',
      rates: 'گیس اور پارٹس ریٹس',
      plans: 'پلانز',
      about: 'تعارف',
      bookOnline: 'آن لائن بُکنگ',
      myBookings: 'میری بُکنگز',
      bookService: 'سروس بُک کریں',
    },
    languageBar: {
      label: 'زبان:',
      replayIntro: 'ویلکم اسکرین',
      soundOn: 'ساؤنڈ ایفیکٹس: آن',
      soundOff: 'ساؤنڈ ایفیکٹس: آف',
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
      trackTab: 'میری بُکنگز دیکھیں',
    },
    hero: {
      kicker: 'ایچ اے کول — اے سی اور ریفریجریٹر ری جنریشن · پاکستان',
      kineticTags: [
        'اسپلٹ اور انورٹر اے سی جیٹ واش · 5,000 روپے',
        'فریج اور ڈیپ فریزر سروس · 5,000 روپے',
        'کاپر بریزنگ (ایک ٹانکا) · 500 روپے',
        'اصل مارکیٹ گیس سلنڈر اور اسپیئر پارٹس',
      ],
      headline: 'اے سی اور فریج کی معیاری اور پریمیم سروس اب اپنے وقت پر بُک کریں۔',
      subtext:
        'اے سی اور فریج سروس (5,000 روپے)، ایک ٹانکا بریزنگ (500 روپے)، گیس ری فلنگ، نیا چیمبر/کمپریسر یا سالانہ پلان واضح PKR ریٹس کے ساتھ بُک کریں۔',
      ctaPrimary: 'وزٹ شیڈول کریں',
      ctaSecondary: 'گیس اور پارٹس ریٹس دیکھیں',
      brandsLabel: 'پاکستان کے تمام مشہور اے سی، فریج اور ڈیپ فریزر برانڈز کی سروس',
      imageCaption: 'اے سی اور فریج کولنگ چیک، پریشر ٹیسٹنگ اور صاف ستھرا کام',
      imageSubcaption:
        'پیر تا اتوار صبح 8 سے رات 9 · سروس 5,000 روپے · بریزنگ ایک ٹانکا 500 روپے',
      modeCycleBtn: 'لائیو کولنگ لوپ',
      modeUnitsBtn: 'اے سی اور فریج ریل',
      metrics: [
        { label: 'مکمل سروس', value: 'PKR 5,000', detail: 'اے سی یا فریج فل سروس' },
        { label: 'بریزنگ (1 ٹانکا)', value: 'PKR 500', detail: 'فی کاپر ٹانکا لگانے کے' },
        { label: 'پہنچنے کا وقت', value: '45 منٹ', detail: 'لاہور، کراچی اور اسلام آباد' },
        { label: 'کام کی وارنٹی', value: '90 دن', detail: 'مکمل ذمہ داری کے ساتھ' },
      ],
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
          detail: 'ہائی پریشر واش، کیپلری/فلٹر ڈرائر صفائی اور 500 روپے فی ٹانکا بریزنگ۔',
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
      kicker: 'کمپنی کے مالکان اور پارٹنرز · ایچ اے کول',
      role: 'بانی اور منیجنگ پارٹنر',
      partnerName: 'کو فاؤنڈر',
      partnerRole: 'آپریشنز اور ٹیکنیکل پارٹنر',
      heading: 'ایمانداری سے معائنہ، واضح PKR ریٹس اور ہر وزٹ پر معیاری کام۔',
      bio: 'ہم نے مل کر ایچ اے کول اس لیے شروع کیا تاکہ صارفین کو سروس (5,000 روپے)، بریزنگ (500 روپے فی ٹانکا) اور گیس/پارٹس کے صحیح مارکیٹ ریٹس پہلے سے معلوم ہوں۔ آپ چاہیں تو گیس خود لا سکتے ہیں یا ہمارے مارکیٹ ریٹ پر لگوا سکتے ہیں۔',
      points: [
        {
          title: 'واضح اور سیدھے ریٹس',
          detail: 'سروس 5,000 روپے، بریزنگ 500 روپے/ٹانکا اور پارٹس کی قیمت کام سے پہلے طے ہوتی ہے۔',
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
      notes: 'اے سی / فریج برانڈ یا مسئلے کی تفصیل (اختیاری)',
      notesPlaceholder:
        'مثال: ڈاولینس فریج ٹھنڈک نہیں کر رہا یا گری 1.5 ٹن انورٹر پانی ٹپکا رہا ہے۔',
      addressPlaceholder: 'مکان / فلیٹ نمبر، گلی، سیکٹر / بلاک، شہر',
      cancelNote: 'ٹیکنیشن کے آنے سے 3 گھنٹے پہلے تک مفت منسوخی یا وقت تبدیلی کی سہولت۔',
      confirmBtn: 'بُکنگ کنفرم کریں',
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
      confirmedLabel: 'بُکنگ کنفرم ہو گئی',
      confirmedPrefix: 'ٹیکنیشن وزٹ کی تاریخ:',
      refIdLabel: 'ریفرنس آئی ڈی:',
      viewBookingsBtn: 'میری بُکنگز دیکھیں',
      bookAnotherBtn: 'ایک اور یونٹ بُک کریں',
      bookedPackageLabel: 'بُک کی گئی سروس',
      equipmentLabel: 'اپلائنس تفصیل',
      serviceAddressLabel: 'سروس ایڈریس',
      payAfterLabel: 'کل رقم (کام کے بعد)',
      errors: {
        name: 'براہ مہربانی اپنا مکمل نام درج کریں۔',
        phone: 'درست موبائل نمبر درج کریں (8 سے 15 ہندسے)۔',
        email: 'تصدیق کے لیے درست ای میل ایڈریس لکھیں۔',
        address: 'براہ مہربانی مکمل گھر یا دفتر کا پتہ لکھیں۔',
        date: 'آج یا آنے والی کوئی درست تاریخ منتخب کریں۔',
      },
    },
    myBookings: {
      heading: 'اپنی بُکنگز دیکھیں اور منظم کریں',
      subtext:
        'ریفرنس آئی ڈی، نام یا فون نمبر سے اپنی بُکنگ تلاش کریں، وقت تبدیل کریں یا منسوخ کریں۔',
      searchPlaceholder: 'آئی ڈی، نام یا فون لکھیں...',
      all: 'تمام',
      scheduled: 'شیڈولڈ',
      completed: 'مکمل',
      cancelled: 'منسوخ',
      noResultsTitle: 'کوئی بُکنگ نہیں ملی',
      noResultsDesc: 'تلاش صاف کریں یا نئی اے سی / فریج سروس بُک کریں۔',
      bookBtn: 'نئی سروس بُک کریں',
      rescheduleBtn: 'وقت بدلیں',
      cancelBtn: 'منسوخ کریں',
      newDate: 'نئی تاریخ',
      newSlot: 'نیا وقت',
      saveSlot: 'نیا وقت محفوظ کریں',
      dismiss: 'بند کریں',
      confirmCancelPrompt: 'کیا آپ واقعی یہ بُکنگ منسوخ کرنا چاہتے ہیں؟',
      confirmCancelBtn: 'جی ہاں، منسوخ کریں',
      keepBtn: 'رہنے دیں',
      estPrefix: 'اندازاً',
      notePrefix: 'نوٹ:',
    },
    footer: {
      tagline:
        'ایچ اے کول — پاکستان بھر میں اے سی اور فریج سروسنگ، بریزنگ، گیس ری فلنگ اور اسپیئر پارٹس کی تبدیلی۔',
      navHeading: 'لنکس',
      deskHeading: 'واٹس ایپ اور رابطہ',
      cities: 'شہر: لاہور، کراچی، اسلام آباد اور راولپنڈی',
      hours: 'شیڈول: پیر تا اتوار، صبح 8 سے رات 9 بجے',
      hotline: 'حسنین: 0312-0206065 / 0312-2115046 · پارٹنر: +92 327 3713758',
      whatsappLabel: 'تازہ مارکیٹ ریٹس کے لیے واٹس ایپ کریں',
      support: 'ای میل: dispatch@hacool.pk',
      copyright: '© 2026 ایچ اے کول اے سی اور فریج سروسز · حسنین اور پارٹنر',
      warrantyTag: 'سروس 5,000 روپے · بریزنگ 500/ٹانکا · 90 دن وارنٹی',
    },
  },
};
