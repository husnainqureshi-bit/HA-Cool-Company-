export type Language = 'en' | 'roman' | 'ur';

export type ServiceCategory = 'all' | 'split' | 'refrigerator' | 'diagnostics' | 'central';

export type AcUnitType =
  | 'Split AC'
  | 'DC Inverter AC'
  | 'Window AC'
  | 'Cassette / Central'
  | 'Refrigerator / Deep Freezer';

export type BookingStatus = 'Scheduled' | 'Completed' | 'Cancelled';

export type PlanAudience = 'residential' | 'commercial';

export interface AcService {
  id: string;
  code: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  basePrice: number;
  durationMins: number;
  warrantyDays: number;
  summary: string;
  included: string[];
  image: string;
  imageAlt: string;
}

export interface MaintenancePlan {
  id: string;
  audience: PlanAudience;
  name: string;
  coverage: string;
  annualPrice: number;
  visitsPerYear: number;
  responseSla: string;
  features: string[];
  recommended?: boolean;
}

export interface GasRateItem {
  id: string;
  gasType: string;
  packaging: string;
  priceLabel: string;
  notes?: string;
}

export interface PartRateItem {
  id: string;
  itemEn: string;
  itemRoman: string;
  itemUr: string;
  categoryEn: string;
  categoryRoman: string;
  categoryUr: string;
  priceLabel: string;
}

export interface BookingRecord {
  id: string;
  itemType: 'service' | 'plan';
  itemId: string;
  itemName: string;
  acType: AcUnitType;
  unitCount: number;
  brazingJoints?: number;
  preferredDate: string;
  timeSlot: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  estimatedTotal: number;
  status: BookingStatus;
  createdAt: string;
}

export interface CustomerOutcome {
  id: string;
  quote: string;
  outcome: string;
  customerName: string;
  role: string;
  location: string;
}
