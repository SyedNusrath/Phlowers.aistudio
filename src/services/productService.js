import productCatalog from '../data/product.json';
import panchangamCatalog from '../data/panchangam.json';

const KARTHIKA_PRODUCT_ORDER = [
  'bilva-patra-maredu',
  'parijatam-night-jasmine',
  'shankhpushpi-blue-aparajita',
  'white-lotus-tella-kaluva',
  'sacred-tulasi-manjari',
  'marigold-banthi-garland',
];

const RECOMMENDATION_PROFILES = {
  'karthika-masam': {
    occasionKey: 'karthika-masam',
    occasionLabel: 'Karthika Masam',
    title: 'Karthika Masam Sacred Offerings',
    subtitle: 'Traditional leaves & dawn blooms for Shiva-Vishnu archanas and deepam evenings.',
    isKarthikaMasam: true,
    productIds: KARTHIKA_PRODUCT_ORDER,
  },
  ekadashi: {
    occasionKey: 'ekadashi',
    occasionLabel: 'Ekadashi Vrat',
    title: 'Ekadashi & Vishnu Pooja Blooms',
    subtitle: 'Pure Tulasi, Parijatam, and White Lotus picked cleanly before sunrise.',
    isKarthikaMasam: false,
    productIds: [
      'sacred-tulasi-manjari',
      'white-lotus-tella-kaluva',
      'parijatam-night-jasmine',
      'shankhpushpi-blue-aparajita',
      'dawn-pooja-dalia',
      'loose-mogra-genda-pack',
    ],
  },
  purnima: {
    occasionKey: 'purnima',
    occasionLabel: 'Purnima Pooja',
    title: 'Purnima & Satyanarayana Pooja',
    subtitle: 'White Lotus, Tulasi, and fragrant garlands for full-moon evening aarti.',
    isKarthikaMasam: false,
    productIds: [
      'white-lotus-tella-kaluva',
      'sacred-tulasi-manjari',
      'parijatam-night-jasmine',
      'marigold-banthi-garland',
      'sacred-lotus-gajra',
      'toran-haar-combo',
    ],
  },
  amavasya: {
    occasionKey: 'amavasya',
    occasionLabel: 'Amavasya & Somavara',
    title: 'Amavasya & Temple Offering Flowers',
    subtitle: 'Fresh Bilva Patra, Tulasi, and golden Banthi marigolds for peaceful morning rituals.',
    isKarthikaMasam: false,
    productIds: [
      'bilva-patra-maredu',
      'sacred-tulasi-manjari',
      'marigold-banthi-garland',
      'loose-mogra-genda-pack',
      'dawn-pooja-dalia',
      'white-lotus-tella-kaluva',
    ],
  },
  'festival-shivaratri': {
    occasionKey: 'festival-shivaratri',
    occasionLabel: 'Maha Shivaratri',
    title: 'Maha Shivaratri Abhishekam Flora',
    subtitle: 'Tri-foliate Bilva Patra, blue Shankhpushpi, and dawn Parijatam for night-long prayers.',
    isKarthikaMasam: false,
    productIds: [
      'bilva-patra-maredu',
      'shankhpushpi-blue-aparajita',
      'parijatam-night-jasmine',
      'white-lotus-tella-kaluva',
      'marigold-banthi-garland',
      'sacred-tulasi-manjari',
    ],
  },
  'festival-harvest': {
    occasionKey: 'festival-harvest',
    occasionLabel: 'Sankranti & Auspicious Days',
    title: 'Festive Doorway & Courtyard Blooms',
    subtitle: 'Mango-leaf torans, bright Banthi marigolds, and fresh White Lotus for thresholds.',
    isKarthikaMasam: false,
    productIds: [
      'marigold-banthi-garland',
      'toran-haar-combo',
      'doorway-toran-lotus-set',
      'white-lotus-tella-kaluva',
      'sacred-tulasi-manjari',
      'family-morning-basket',
    ],
  },
  'festival-navratri': {
    occasionKey: 'festival-navratri',
    occasionLabel: 'Ugadi & Devi Navratri',
    title: 'Devi & New Year Festive Stems',
    subtitle: 'Aparajita, White Lotus, Parijatam, and braided mogra garlands for kalasha sthapana.',
    isKarthikaMasam: false,
    productIds: [
      'shankhpushpi-blue-aparajita',
      'white-lotus-tella-kaluva',
      'parijatam-night-jasmine',
      'marigold-banthi-garland',
      'toran-haar-combo',
      'sacred-lotus-gajra',
    ],
  },
  'festival-celebration': {
    occasionKey: 'festival-celebration',
    occasionLabel: 'Morning Celebration',
    title: 'Festive Home & Dining Flowers',
    subtitle: 'Fragrant rajnigandha, lotus urli refills, and golden Banthi marigolds for welcoming guests.',
    isKarthikaMasam: false,
    productIds: [
      'family-morning-basket',
      'rajnigandha-vanda-vessel',
      'brass-urli-floating-set',
      'marigold-banthi-garland',
      'white-lotus-tella-kaluva',
      'dawn-pooja-dalia',
    ],
  },
};

function cloneProduct(raw) {
  return {
    ...raw,
    aliases: raw.aliases ? [...raw.aliases] : [],
    festivalTags: raw.festivalTags ? [...raw.festivalTags] : [],
    masamTags: raw.masamTags ? [...raw.masamTags] : [],
    tithiTags: raw.tithiTags ? [...raw.tithiTags] : [],
  };
}

/**
 * Sync map lookup exposed for calendar cells without exposing raw JSON imports to UI components.
 */
export function getPanchangamMapSync() {
  const result = {};
  const entries = panchangamCatalog.observances || {};
  for (const [isoDate, entry] of Object.entries(entries)) {
    result[isoDate] = { isoDate, ...entry };
  }
  return result;
}

/**
 * Fetches all available catalog products from the repository adapter.
 * Future DB swap: replace local JSON filter with `await fetch('/api/products?...')`.
 */
export async function getProducts(filters = {}) {
  const {
    category = 'all',
    colorTone = 'all',
    search = '',
    favoriteIds = null,
    featuredOnly = false,
  } = filters;

  const q = String(search || '').trim().toLowerCase();

  const items = (productCatalog.products || [])
    .filter((p) => p.isAvailable !== false)
    .filter((p) => {
      if (featuredOnly && !p.featured) return false;
      if (category !== 'all' && p.category !== category) return false;
      if (colorTone !== 'all' && p.colorTone !== colorTone) return false;
      if (Array.isArray(favoriteIds) && !favoriteIds.includes(p.productId)) return false;
      if (q) {
        const haystack = [
          p.name,
          p.regionalAlias || '',
          p.englishAlias || '',
          p.shortDescription,
          p.stemCountLabel,
          p.colorTone,
          ...(p.aliases || []),
          ...(p.festivalTags || []),
          ...(p.masamTags || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    })
    .map(cloneProduct);

  return Promise.resolve(items);
}

/**
 * Fetches a single product record by primary key `productId`.
 */
export async function getProductById(productId) {
  const found = (productCatalog.products || []).find(
    (p) => p.productId === productId || p.id === productId,
  );
  return Promise.resolve(found ? cloneProduct(found) : null);
}

/**
 * Resolves Panchangam observances for a target month (`YYYY-MM`).
 */
export async function getPanchangamByMonth(monthKey) {
  const all = getPanchangamMapSync();
  const filtered = {};
  for (const [isoDate, entry] of Object.entries(all)) {
    if (isoDate.startsWith(monthKey)) {
      filtered[isoDate] = entry;
    }
  }
  return Promise.resolve(filtered);
}

/**
 * Computes contextual traditional flower recommendations for Karthika Masam,
 * Ekadashi, Purnima, Amavasya, or major Indian festivals based on active view/selection.
 */
export async function getFestivalRecommendations(context = {}) {
  const {
    monthKey = '',
    focusedIsoDate = null,
    selectedDates = [],
    occasionOverride = null,
  } = context;

  const panchangam = getPanchangamMapSync();
  let resolvedKey = occasionOverride || null;

  if (!resolvedKey && focusedIsoDate && panchangam[focusedIsoDate]) {
    const info = panchangam[focusedIsoDate];
    resolvedKey = info.isKarthikaMasam ? 'karthika-masam' : info.recommendationKey;
  }

  if (!resolvedKey && Array.isArray(selectedDates) && selectedDates.length > 0) {
    const monthScopedMatches = selectedDates
      .filter((d) => (!monthKey || d.startsWith(monthKey)) && panchangam[d])
      .map((d) => panchangam[d]);
    const anyMatches = selectedDates.filter((d) => panchangam[d]).map((d) => panchangam[d]);
    const candidates = monthScopedMatches.length > 0 ? monthScopedMatches : anyMatches;

    if (candidates.some((c) => c.isKarthikaMasam)) {
      resolvedKey = 'karthika-masam';
    } else if (candidates.length > 0) {
      resolvedKey = candidates[0].recommendationKey;
    }
  }

  if (!resolvedKey && monthKey) {
    const monthEntries = Object.values(panchangam).filter((entry) =>
      entry.isoDate.startsWith(monthKey),
    );
    if (monthEntries.some((entry) => entry.isKarthikaMasam)) {
      resolvedKey = 'karthika-masam';
    } else {
      const festivalEntry = monthEntries.find((entry) => entry.kind === 'festival');
      if (festivalEntry) {
        resolvedKey = festivalEntry.recommendationKey;
      } else if (monthEntries.length > 0) {
        resolvedKey = monthEntries[0].recommendationKey;
      }
    }
  }

  const profile =
    RECOMMENDATION_PROFILES[resolvedKey] || RECOMMENDATION_PROFILES['karthika-masam'];

  const productMap = new Map(
    (productCatalog.products || [])
      .filter((p) => p.isAvailable !== false)
      .map((p) => [p.productId, cloneProduct(p)]),
  );

  const products = profile.productIds.map((id) => productMap.get(id)).filter(Boolean);

  return Promise.resolve({
    occasionKey: profile.occasionKey,
    occasionLabel: profile.occasionLabel,
    title: profile.title,
    subtitle: profile.subtitle,
    isKarthikaMasam: profile.isKarthikaMasam,
    products,
  });
}
