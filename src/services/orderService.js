import seedUserData from '../user/userData.json';
import { calculateCartPricing } from '../utils/scheduleMath';

const STORAGE_KEYS = {
  CART: 'phlowers_cart_v1',
  ORDERS: 'phlowers_orders_v1',
};

function readLocalStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeLocalStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function normalizeCartItem(raw) {
  const rawDates = Array.isArray(raw?.deliveryDates)
    ? raw.deliveryDates
    : Array.isArray(raw?.scheduledDates)
      ? raw.scheduledDates
      : [];
  const deliveryDates = [...new Set(rawDates)].sort();
  const monthKey =
    deliveryDates[0]?.slice(0, 7) ||
    raw?.monthKey ||
    new Date().toISOString().slice(0, 7);

  return {
    id: raw.id || `${raw.productId}-${Date.now()}`,
    userId: raw.userId || null,
    productId: raw.productId,
    quantityPerDay: Math.max(1, Number(raw.quantityPerDay || 1)),
    monthKey,
    deliveryDates,
    morningWindow: raw.morningWindow || '6:30 AM – 8:00 AM',
    giftNote: raw.giftNote || '',
  };
}

function normalizeOrder(raw) {
  const orderId = raw.orderId || `ord_${(raw.orderNumber || Date.now()).toString().toLowerCase()}`;
  return {
    orderId,
    orderNumber: raw.orderNumber || orderId,
    userId: raw.userId || seedUserData.session.defaultDemoUserId,
    placedAt: raw.placedAt || new Date().toISOString(),
    status: raw.status || 'Confirmed',
    subtotal: Number(raw.subtotal || 0),
    bundleDiscount: Number(raw.bundleDiscount || 0),
    total: Number(raw.total || 0),
    deliveryAddress: raw.deliveryAddress || '',
    items: (raw.items || []).map((item) => {
      const dates = Array.isArray(item.deliveryDates)
        ? item.deliveryDates
        : Array.isArray(item.scheduledDates)
          ? item.scheduledDates
          : [];
      const sortedDates = [...new Set(dates)].sort();
      return {
        productId: item.productId,
        productName: item.productName,
        unitPrice: Number(item.unitPrice || 0),
        quantityPerDay: Number(item.quantityPerDay || 1),
        monthKey: sortedDates[0]?.slice(0, 7) || item.monthKey || '',
        deliveryDates: sortedDates,
        morningWindow: item.morningWindow || '6:30 AM – 8:00 AM',
        lineTotal: Number(item.lineTotal || 0),
      };
    }),
  };
}

/**
 * Loads scheduled cart items for the active customer/session.
 */
export async function getCartItems() {
  const stored = readLocalStorage(STORAGE_KEYS.CART, []);
  const normalized = Array.isArray(stored)
    ? stored.map(normalizeCartItem).filter((item) => item.deliveryDates.length > 0)
    : [];
  return Promise.resolve(normalized);
}

/**
 * Persists scheduled cart items.
 */
export async function saveCartItems(cartItems) {
  const normalized = (cartItems || []).map(normalizeCartItem);
  writeLocalStorage(STORAGE_KEYS.CART, normalized);
  return Promise.resolve(normalized);
}

/**
 * Loads past and active scheduled orders from repository storage, seeded by userData.json.
 */
export async function getOrders(userId) {
  const seedOrders = (seedUserData.orders || []).map(normalizeOrder);
  const stored = readLocalStorage(STORAGE_KEYS.ORDERS, null);
  const allOrders = Array.isArray(stored) ? stored.map(normalizeOrder) : seedOrders;

  if (!userId || userId === seedUserData.session.defaultDemoUserId) {
    return Promise.resolve(allOrders);
  }
  const userScoped = allOrders.filter(
    (o) => o.userId === userId || o.userId === seedUserData.session.defaultDemoUserId,
  );
  return Promise.resolve(userScoped);
}

/**
 * Persists a newly scheduled order with explicit primary/foreign keys
 * (`orderId`, `userId`, `items[].productId`, `items[].deliveryDates[]`).
 */
export async function saveOrderSchedule({ userId, preferences, cartItems, products }) {
  const productMap = new Map((products || []).map((p) => [p.productId || p.id, p]));
  const priceLookup = (productId) => productMap.get(productId)?.pricePerDelivery ?? 0;

  const pricing = calculateCartPricing(cartItems, priceLookup);
  const orderCode = Math.floor(2100 + Math.random() * 7800);
  const orderNumber = `PH-${orderCode}`;
  const resolvedUserId = userId || seedUserData.session.defaultDemoUserId;

  const newOrder = normalizeOrder({
    orderId: `ord_ph_${orderCode}`,
    orderNumber,
    userId: resolvedUserId,
    placedAt: new Date().toISOString(),
    status: 'Confirmed',
    subtotal: pricing.subtotal,
    bundleDiscount: pricing.bundleDiscount,
    total: pricing.total,
    deliveryAddress: `${preferences.streetAddress}, ${preferences.cityPostal}`,
    items: cartItems.map((item) => {
      const product = productMap.get(item.productId);
      const unitPrice = product?.pricePerDelivery ?? 0;
      const dates = [...new Set(item.deliveryDates || [])].sort();
      return {
        productId: item.productId,
        productName: product?.name ?? 'Seasonal Arrangement',
        unitPrice,
        quantityPerDay: item.quantityPerDay,
        monthKey: dates[0]?.slice(0, 7) || item.monthKey,
        deliveryDates: dates,
        morningWindow: item.morningWindow,
        lineTotal: unitPrice * item.quantityPerDay * dates.length,
      };
    }),
  });

  const existing = await getOrders(resolvedUserId);
  const updatedOrders = [newOrder, ...existing];
  writeLocalStorage(STORAGE_KEYS.ORDERS, updatedOrders);
  writeLocalStorage(STORAGE_KEYS.CART, []);

  return Promise.resolve(newOrder);
}

/**
 * Pure helper to convert a past order back into future scheduled cart items.
 */
export function buildReorderedCartItems(order, fallbackQuickDates, defaultGiftNote = '') {
  const todayIso = new Date().toISOString().slice(0, 10);
  return (order.items || []).map((snapshot, idx) => {
    const upcomingDates = (snapshot.deliveryDates || []).filter((d) => d > todayIso);
    const targetDates = upcomingDates.length > 0 ? upcomingDates : fallbackQuickDates.dates;
    const targetMonth =
      targetDates[0]?.slice(0, 7) || fallbackQuickDates.monthKey;

    return normalizeCartItem({
      id: `${snapshot.productId}-reorder-${Date.now()}-${idx}`,
      userId: order.userId,
      productId: snapshot.productId,
      quantityPerDay: snapshot.quantityPerDay,
      monthKey: targetMonth,
      deliveryDates: targetDates,
      morningWindow: snapshot.morningWindow,
      giftNote: defaultGiftNote,
    });
  });
}
