import seedUserData from '../user/userData.json';

const STORAGE_KEYS = {
  USER: 'phlowers_user_v1',
  FAVORITES: 'phlowers_favorites_v1',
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
    // Ignore storage quota errors in restricted sandboxes
  }
}

function getDefaultSeedPreferences(userId = seedUserData.session.defaultDemoUserId) {
  const match =
    (seedUserData.preferences || []).find((p) => p.userId === userId) ||
    seedUserData.preferences[0];
  return {
    userId: match.userId,
    recipientName: match.recipientName,
    phone: match.phone,
    streetAddress: match.streetAddress,
    cityPostal: match.cityPostal,
    morningWindow: match.morningWindow,
    gateInstructions: match.gateInstructions,
    defaultGiftNote: match.defaultGiftNote,
    savedFestivals: [...(match.savedFestivals || [])],
  };
}

function normalizeAccount(raw) {
  if (!raw) return null;
  const userId = raw.userId || raw.id || seedUserData.session.defaultDemoUserId;
  return {
    userId,
    id: userId,
    name: raw.name,
    email: raw.email,
    isDemoMember: Boolean(raw.isDemoMember),
    preferences: {
      ...getDefaultSeedPreferences(userId),
      ...(raw.preferences || {}),
      userId,
    },
  };
}

/**
 * Retrieves the currently signed-in customer session if present.
 */
export async function getActiveUser() {
  const stored = readLocalStorage(STORAGE_KEYS.USER, null);
  if (stored) {
    return Promise.resolve(normalizeAccount(stored));
  }
  if (seedUserData.session?.isAuthenticated && seedUserData.session?.activeUserId) {
    const seedUser = (seedUserData.users || []).find(
      (u) => u.userId === seedUserData.session.activeUserId,
    );
    if (seedUser) {
      return Promise.resolve(
        normalizeAccount({
          ...seedUser,
          preferences: getDefaultSeedPreferences(seedUser.userId),
        }),
      );
    }
  }
  return Promise.resolve(null);
}

/**
 * Signs in using the seeded demo customer profile from userData.json.
 */
export async function signInDemoUser() {
  const demoUser =
    (seedUserData.users || []).find(
      (u) => u.userId === seedUserData.session.defaultDemoUserId,
    ) || seedUserData.users[0];

  const account = normalizeAccount({
    ...demoUser,
    preferences: getDefaultSeedPreferences(demoUser.userId),
  });
  writeLocalStorage(STORAGE_KEYS.USER, account);
  return Promise.resolve(account);
}

/**
 * Creates or authenticates a local customer profile.
 */
export async function signInCustomUser(name, email) {
  const trimmedName = String(name || '').trim();
  const trimmedEmail = String(email || '').trim();
  const userId = `usr_${Date.now()}`;
  const account = normalizeAccount({
    userId,
    name: trimmedName,
    email: trimmedEmail,
    isDemoMember: false,
    preferences: {
      ...getDefaultSeedPreferences(),
      userId,
      recipientName: trimmedName,
    },
  });
  writeLocalStorage(STORAGE_KEYS.USER, account);
  return Promise.resolve(account);
}

/**
 * Signs out the active user session.
 */
export async function signOutUser() {
  writeLocalStorage(STORAGE_KEYS.USER, null);
  return Promise.resolve();
}

/**
 * Retrieves delivery preferences scoped by `userId`.
 */
export async function getUserPreferences(userId) {
  const active = readLocalStorage(STORAGE_KEYS.USER, null);
  if (active && (!userId || active.userId === userId || active.id === userId)) {
    return Promise.resolve({
      ...getDefaultSeedPreferences(active.userId || active.id),
      ...(active.preferences || {}),
    });
  }
  return Promise.resolve(getDefaultSeedPreferences(userId));
}

/**
 * Persists delivery preferences for the active customer profile.
 */
export async function saveUserPreferences(userId, preferences) {
  const active = readLocalStorage(STORAGE_KEYS.USER, null);
  if (!active) return Promise.resolve(null);
  const updated = normalizeAccount({
    ...active,
    preferences: {
      ...preferences,
      userId: userId || active.userId || active.id,
    },
  });
  writeLocalStorage(STORAGE_KEYS.USER, updated);
  return Promise.resolve(updated);
}

/**
 * Returns saved favorite `productId[]` for the user (seeded from userData.json).
 */
export async function getFavorites(userId) {
  const seedPrefs =
    (seedUserData.preferences || []).find((p) => p.userId === userId) ||
    seedUserData.preferences[0];
  const fallback = [...(seedPrefs?.favoriteProductIds || [])];
  const stored = readLocalStorage(STORAGE_KEYS.FAVORITES, fallback);
  return Promise.resolve(Array.isArray(stored) ? stored : fallback);
}

/**
 * Toggles a `productId` in the customer's favorites list and persists it.
 */
export async function toggleFavoriteProduct(userId, productId) {
  const current = await getFavorites(userId);
  const exists = current.includes(productId);
  const next = exists ? current.filter((id) => id !== productId) : [...current, productId];
  writeLocalStorage(STORAGE_KEYS.FAVORITES, next);
  return Promise.resolve({ favorites: next, added: !exists });
}
