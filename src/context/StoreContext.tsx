import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import {
  getFestivalRecommendations,
  getPanchangamMapSync,
  getProducts,
} from '../services/productService.js';
import {
  getActiveUser,
  getFavorites,
  saveUserPreferences,
  signInCustomUser,
  signInDemoUser,
  signOutUser,
  toggleFavoriteProduct,
} from '../services/userService.js';
import {
  buildReorderedCartItems,
  getCartItems,
  getOrders,
  saveCartItems,
  saveOrderSchedule,
} from '../services/orderService.js';
import {
  CustomerAccount,
  DeliveryPreferences,
  FestivalRecommendationBundle,
  MorningWindow,
  OrderRecord,
  PageRoute,
  PanchangamEntry,
  Product,
  ScheduledCartItem,
} from '../types/florist';
import { getDefaultQuickDates } from '../utils/scheduleMath';

const PETALS_STORAGE_KEY = 'phlowers_petals_v1';

interface SchedulerTarget {
  product: Product;
  existingCartItem?: ScheduledCartItem;
}

interface StoreContextValue {
  currentPage: PageRoute;
  navigate: (page: PageRoute, hashSection?: string) => void;
  products: Product[];
  productsLoaded: boolean;
  panchangamMap: Record<string, PanchangamEntry>;
  loadFestivalRecommendations: (context: {
    monthKey?: string;
    focusedIsoDate?: string | null;
    selectedDates?: string[];
    occasionOverride?: string | null;
  }) => Promise<FestivalRecommendationBundle>;
  cartItems: ScheduledCartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  schedulerTarget: SchedulerTarget | null;
  openScheduler: (product: Product, existingCartItem?: ScheduledCartItem) => void;
  closeScheduler: () => void;
  quickAddToCart: (product: Product) => void;
  adjustSuggestedFlower: (params: {
    product: Product;
    delta: number;
    targetDates: string[];
    morningWindow: MorningWindow;
    giftNote?: string;
  }) => void;
  saveScheduledItem: (params: {
    productId: string;
    existingItemId?: string;
    monthKey: string;
    deliveryDates: string[];
    quantityPerDay: number;
    morningWindow: MorningWindow;
    giftNote?: string;
  }) => void;
  updateItemQuantity: (itemId: string, delta: number) => void;
  removeCartItem: (itemId: string) => void;
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  user: CustomerAccount | null;
  signInDemo: () => Promise<void>;
  signInCustom: (name: string, email: string) => Promise<void>;
  signOut: () => Promise<void>;
  updatePreferences: (prefs: DeliveryPreferences) => Promise<void>;
  orders: OrderRecord[];
  placeOrder: (checkoutPrefs: DeliveryPreferences) => Promise<OrderRecord>;
  reorderPastOrder: (order: OrderRecord) => void;
  petalsEnabled: boolean;
  setPetalsEnabled: (enabled: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function readPetalSetting(): boolean {
  try {
    const raw = window.localStorage.getItem(PETALS_STORAGE_KEY);
    return raw ? Boolean(JSON.parse(raw)) : true;
  } catch {
    return true;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoaded, setProductsLoaded] = useState(false);
  const [panchangamMap] = useState<Record<string, PanchangamEntry>>(() =>
    getPanchangamMapSync(),
  );

  const [cartItems, setCartItems] = useState<ScheduledCartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [user, setUser] = useState<CustomerAccount | null>(null);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [petalsEnabled, setPetalsEnabled] = useState<boolean>(readPetalSetting);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [schedulerTarget, setSchedulerTarget] = useState<SchedulerTarget | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Hydrate initial repository state asynchronously from services
  useEffect(() => {
    let active = true;
    async function hydrate() {
      const [loadedProducts, activeUser, initialCart] = await Promise.all([
        getProducts(),
        getActiveUser(),
        getCartItems(),
      ]);
      const [loadedFavs, loadedOrders] = await Promise.all([
        getFavorites(activeUser?.userId),
        getOrders(activeUser?.userId),
      ]);
      if (!active) return;
      setProducts(loadedProducts);
      setProductsLoaded(true);
      setUser(activeUser);
      setFavorites(loadedFavs);
      setCartItems(initialCart);
      setOrders(loadedOrders);
    }
    void hydrate();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(PETALS_STORAGE_KEY, JSON.stringify(petalsEnabled));
    } catch {
      // Ignore restricted storage
    }
  }, [petalsEnabled]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const navigate = (page: PageRoute, hashSection?: string) => {
    setCurrentPage(page);
    if (hashSection) {
      window.setTimeout(() => {
        const el = document.getElementById(hashSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const loadFestivalRecommendations = useCallback(
    (context: {
      monthKey?: string;
      focusedIsoDate?: string | null;
      selectedDates?: string[];
      occasionOverride?: string | null;
    }) => getFestivalRecommendations(context),
    [],
  );

  const openScheduler = (product: Product, existingCartItem?: ScheduledCartItem) => {
    setSchedulerTarget({ product, existingCartItem });
  };

  const closeScheduler = () => setSchedulerTarget(null);

  const commitCart = useCallback((updater: (prev: ScheduledCartItem[]) => ScheduledCartItem[]) => {
    setCartItems((prev) => {
      const next = updater(prev);
      void saveCartItems(next);
      return next;
    });
  }, []);

  const quickAddToCart = (product: Product) => {
    const quick = getDefaultQuickDates();
    const preferredWindow = user?.preferences.morningWindow ?? '6:30 AM – 8:00 AM';

    commitCart((prev) => {
      const existing = prev.find((item) => item.productId === product.productId);
      if (existing) {
        return prev.map((item) =>
          item.id === existing.id
            ? { ...item, quantityPerDay: item.quantityPerDay + 1 }
            : item,
        );
      }
      return [
        ...prev,
        {
          id: `${product.productId}-${Date.now()}`,
          userId: user?.userId ?? null,
          productId: product.productId,
          quantityPerDay: 1,
          monthKey: quick.monthKey,
          deliveryDates: quick.dates,
          morningWindow: preferredWindow,
          giftNote: user?.preferences.defaultGiftNote || '',
        },
      ];
    });
    showToast(`Added ${product.name} (${quick.dates.length} mornings) to your bag`);
  };

  const adjustSuggestedFlower: StoreContextValue['adjustSuggestedFlower'] = ({
    product,
    delta,
    targetDates,
    morningWindow,
    giftNote,
  }) => {
    const quick = getDefaultQuickDates();
    const effectiveDates =
      targetDates.length > 0 ? [...new Set(targetDates)].sort() : quick.dates;
    const effectiveMonth = effectiveDates[0]?.slice(0, 7) || quick.monthKey;

    commitCart((prev) => {
      const existing = prev.find((item) => item.productId === product.productId);
      if (existing) {
        const nextQty = existing.quantityPerDay + delta;
        if (nextQty <= 0) {
          return prev.filter((item) => item.id !== existing.id);
        }
        return prev.map((item) =>
          item.id === existing.id
            ? {
                ...item,
                quantityPerDay: Math.min(10, nextQty),
                deliveryDates:
                  targetDates.length > 0 ? effectiveDates : item.deliveryDates,
                monthKey: targetDates.length > 0 ? effectiveMonth : item.monthKey,
              }
            : item,
        );
      }
      if (delta <= 0) return prev;
      return [
        ...prev,
        {
          id: `${product.productId}-${Date.now()}`,
          userId: user?.userId ?? null,
          productId: product.productId,
          quantityPerDay: 1,
          monthKey: effectiveMonth,
          deliveryDates: effectiveDates,
          morningWindow,
          giftNote: giftNote || user?.preferences.defaultGiftNote || '',
        },
      ];
    });

    if (delta > 0) {
      showToast(`Added ${product.name} (${effectiveDates.length} mornings) to schedule`);
    } else {
      showToast(`Updated ${product.name} in schedule`);
    }
  };

  const saveScheduledItem: StoreContextValue['saveScheduledItem'] = ({
    productId,
    existingItemId,
    monthKey,
    deliveryDates,
    quantityPerDay,
    morningWindow,
    giftNote,
  }) => {
    const sortedDates = [...new Set(deliveryDates)].sort();
    const resolvedMonthKey = sortedDates[0]?.slice(0, 7) || monthKey;

    commitCart((prev) => {
      if (existingItemId) {
        return prev.map((item) =>
          item.id === existingItemId
            ? {
                ...item,
                monthKey: resolvedMonthKey,
                deliveryDates: sortedDates,
                quantityPerDay,
                morningWindow,
                giftNote,
              }
            : item,
        );
      }
      return [
        ...prev,
        {
          id: `${productId}-${Date.now()}`,
          userId: user?.userId ?? null,
          productId,
          quantityPerDay,
          monthKey: resolvedMonthKey,
          deliveryDates: sortedDates,
          morningWindow,
          giftNote,
        },
      ];
    });
    setSchedulerTarget(null);
    setIsCartOpen(true);
    showToast(`Scheduled ${sortedDates.length} morning deliveries`);
  };

  const updateItemQuantity = (itemId: string, delta: number) => {
    commitCart((prev) =>
      prev
        .map((item) =>
          item.id === itemId
            ? { ...item, quantityPerDay: Math.max(0, item.quantityPerDay + delta) }
            : item,
        )
        .filter((item) => item.quantityPerDay > 0),
    );
  };

  const removeCartItem = (itemId: string) => {
    commitCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  const toggleFavorite = (productId: string) => {
    void toggleFavoriteProduct(user?.userId, productId).then(({ favorites: nextFavs, added }) => {
      setFavorites(nextFavs);
      const productName =
        products.find((p) => p.productId === productId || p.id === productId)?.name ?? 'Item';
      showToast(
        added ? `Saved ${productName} to favorites` : `Removed ${productName} from favorites`,
      );
    });
  };

  const signInDemo = async () => {
    const account = await signInDemoUser();
    setUser(account);
    const [loadedFavs, loadedOrders] = await Promise.all([
      getFavorites(account.userId),
      getOrders(account.userId),
    ]);
    setFavorites(loadedFavs);
    setOrders(loadedOrders);
    showToast(`Signed in as ${account.name} (Demo Member)`);
  };

  const signInCustom = async (name: string, email: string) => {
    const account = await signInCustomUser(name, email);
    setUser(account);
    showToast(`Welcome, ${account.name}`);
  };

  const signOut = async () => {
    await signOutUser();
    setUser(null);
    showToast('Signed out of customer profile');
  };

  const updatePreferences = async (prefs: DeliveryPreferences) => {
    const updated = await saveUserPreferences(user?.userId, prefs);
    if (updated) {
      setUser(updated);
      showToast('Morning delivery preferences saved');
    }
  };

  const placeOrder = async (checkoutPrefs: DeliveryPreferences): Promise<OrderRecord> => {
    const newOrder = await saveOrderSchedule({
      userId: user?.userId,
      preferences: checkoutPrefs,
      cartItems,
      products,
    });

    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    if (user) {
      const updatedUser = await saveUserPreferences(user.userId, checkoutPrefs);
      if (updatedUser) setUser(updatedUser);
    }
    showToast(`Order ${newOrder.orderNumber} confirmed`);
    return newOrder;
  };

  const reorderPastOrder = (order: OrderRecord) => {
    const quick = getDefaultQuickDates();
    const restoredItems = buildReorderedCartItems(
      order,
      quick,
      user?.preferences.defaultGiftNote || '',
    );

    commitCart(() => restoredItems);
    setIsCartOpen(true);
    showToast(`Loaded schedule from Order ${order.orderNumber}`);
  };

  return (
    <StoreContext.Provider
      value={{
        currentPage,
        navigate,
        products,
        productsLoaded,
        panchangamMap,
        loadFestivalRecommendations,
        cartItems,
        isCartOpen,
        setIsCartOpen,
        schedulerTarget,
        openScheduler,
        closeScheduler,
        quickAddToCart,
        adjustSuggestedFlower,
        saveScheduledItem,
        updateItemQuantity,
        removeCartItem,
        favorites,
        toggleFavorite,
        user,
        signInDemo,
        signInCustom,
        signOut,
        updatePreferences,
        orders,
        placeOrder,
        reorderPastOrder,
        petalsEnabled,
        setPetalsEnabled,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
