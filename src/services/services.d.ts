import {
  CustomerAccount,
  DeliveryPreferences,
  FestivalRecommendationBundle,
  OrderRecord,
  PanchangamEntry,
  Product,
  ProductCategory,
  ProductColorTone,
  ScheduledCartItem,
} from '../types/florist';

declare module './productService.js' {
  export interface ProductFilterOptions {
    category?: 'all' | ProductCategory;
    colorTone?: 'all' | ProductColorTone;
    search?: string;
    favoriteIds?: string[] | null;
    featuredOnly?: boolean;
  }

  export interface RecommendationContext {
    monthKey?: string;
    focusedIsoDate?: string | null;
    selectedDates?: string[];
    occasionOverride?: string | null;
  }

  export function getPanchangamMapSync(): Record<string, PanchangamEntry>;
  export function getProducts(filters?: ProductFilterOptions): Promise<Product[]>;
  export function getProductById(productId: string): Promise<Product | null>;
  export function getPanchangamByMonth(monthKey: string): Promise<Record<string, PanchangamEntry>>;
  export function getFestivalRecommendations(
    context?: RecommendationContext,
  ): Promise<FestivalRecommendationBundle>;
}

declare module './userService.js' {
  export function getActiveUser(): Promise<CustomerAccount | null>;
  export function signInDemoUser(): Promise<CustomerAccount>;
  export function signInCustomUser(name: string, email: string): Promise<CustomerAccount>;
  export function signOutUser(): Promise<void>;
  export function getUserPreferences(userId?: string): Promise<DeliveryPreferences>;
  export function saveUserPreferences(
    userId: string | undefined,
    preferences: DeliveryPreferences,
  ): Promise<CustomerAccount | null>;
  export function getFavorites(userId?: string): Promise<string[]>;
  export function toggleFavoriteProduct(
    userId: string | undefined,
    productId: string,
  ): Promise<{ favorites: string[]; added: boolean }>;
}

declare module './orderService.js' {
  export function getCartItems(): Promise<ScheduledCartItem[]>;
  export function saveCartItems(cartItems: ScheduledCartItem[]): Promise<ScheduledCartItem[]>;
  export function getOrders(userId?: string): Promise<OrderRecord[]>;
  export function saveOrderSchedule(params: {
    userId?: string | null;
    preferences: DeliveryPreferences;
    cartItems: ScheduledCartItem[];
    products: Product[];
  }): Promise<OrderRecord>;
  export function buildReorderedCartItems(
    order: OrderRecord,
    fallbackQuickDates: { monthKey: string; dates: string[] },
    defaultGiftNote?: string,
  ): ScheduledCartItem[];
}
