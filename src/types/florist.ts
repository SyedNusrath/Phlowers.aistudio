/**
 * Core domain types for Phlowers daily morning flower delivery in India.
 * Designed with explicit primary/foreign keys for repository abstraction and DB readiness.
 */

export type PageRoute = 'home' | 'products' | 'about' | 'partners' | 'contact' | 'account';

export type ProductCategory = 'pooja-blooms' | 'garland-urli' | 'bouquet' | 'single-stem';

export type ProductColorTone = 'plum' | 'lavender' | 'rice-ivory';

export type MorningWindow = '6:30 AM – 8:00 AM' | '8:00 AM – 10:00 AM';

export type BotanicalVariant =
  | 'plum-velvet'
  | 'lavender-mist'
  | 'imperial-iris'
  | 'rice-blossom'
  | 'sweet-pea'
  | 'amaranth-lily'
  | 'rice-spray'
  | 'freesia-cloud'
  | 'eucalyptus-plum'
  | 'pooja-dalia'
  | 'toran-haar'
  | 'mogra-genda'
  | 'bilva-patra'
  | 'parijatam'
  | 'shankhpushpi'
  | 'white-lotus'
  | 'tulasi-manjari'
  | 'banthi-marigold';

export interface Product {
  productId: string;
  id: string;
  name: string;
  regionalAlias?: string;
  englishAlias?: string;
  aliases?: string[];
  category: ProductCategory;
  colorTone: ProductColorTone;
  pricePerDelivery: number;
  currency?: 'INR';
  unit?: string;
  stemCountLabel: string;
  shortDescription: string;
  careNote: string;
  imageUrl?: string;
  botanicalVariant: BotanicalVariant;
  featured?: boolean;
  seasonalNote?: string;
  festivalTags?: string[];
  masamTags?: string[];
  tithiTags?: string[];
  isAvailable?: boolean;
}

export interface ScheduledCartItem {
  id: string;
  userId?: string | null;
  productId: string;
  quantityPerDay: number;
  /** Primary/first target month in YYYY-MM format (supports multi-month schedules) */
  monthKey: string;
  /** Sorted unique ISO dates YYYY-MM-DD across one or more months */
  deliveryDates: string[];
  morningWindow: MorningWindow;
  giftNote?: string;
}

export interface DeliveryPreferences {
  userId?: string;
  recipientName: string;
  phone: string;
  streetAddress: string;
  cityPostal: string;
  morningWindow: MorningWindow;
  gateInstructions: string;
  defaultGiftNote: string;
  savedFestivals?: string[];
}

export interface CustomerAccount {
  userId: string;
  id: string;
  name: string;
  email: string;
  isDemoMember: boolean;
  preferences: DeliveryPreferences;
}

export interface OrderItemSnapshot {
  productId: string;
  productName: string;
  unitPrice: number;
  quantityPerDay: number;
  monthKey: string;
  deliveryDates: string[];
  morningWindow: MorningWindow;
  lineTotal: number;
}

export interface OrderRecord {
  orderId: string;
  orderNumber: string;
  userId: string;
  placedAt: string;
  status: 'Confirmed' | 'Delivering This Month' | 'Completed';
  subtotal: number;
  bundleDiscount: number;
  total: number;
  deliveryAddress: string;
  items: OrderItemSnapshot[];
}

export type PanchangamKind = 'festival' | 'ekadashi' | 'purnima' | 'amavasya' | 'karthika';

export interface PanchangamEntry {
  isoDate: string;
  label: string;
  shortTitle: string;
  kind: PanchangamKind;
  masam: string;
  isKarthikaMasam?: boolean;
  recommendationKey: string;
}

export interface FestivalRecommendationBundle {
  occasionKey: string;
  occasionLabel: string;
  title: string;
  subtitle: string;
  isKarthikaMasam: boolean;
  products: Product[];
}

export interface PartnerShop {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  specialty: string;
  description: string;
  hours: string;
  /** Normalized SVG map coordinates (0-100) for interactive pin placement */
  mapX: number;
  mapY: number;
  googleMapsUrl: string;
  imageUrl?: string;
  visualTone: 'plum' | 'lavender' | 'rice';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  imageUrl?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  companyOrCity: string;
  quote: string;
  scheduleSummary: string;
}

export interface FAQItem {
  id: string;
  topic: 'Delivery' | 'Refunds' | 'Payment';
  question: string;
  answer: string;
}
