import { useState } from 'react';
import {
  Calendar,
  Heart,
  LogOut,
  PackageCheck,
  RotateCcw,
  Save,
  UserCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DeliveryPreferences, MorningWindow } from '../types/florist';
import {
  formatCurrency,
  formatScheduleMonthSpan,
  formatShortDate,
} from '../utils/scheduleMath';
import { ProductMedia } from '../components/BotanicalVisual';

export function AccountPage() {
  const {
    products,
    user,
    signInDemo,
    signInCustom,
    signOut,
    updatePreferences,
    favorites,
    toggleFavorite,
    orders,
    reorderPastOrder,
    openScheduler,
    quickAddToCart,
    navigate,
  } = useStore();

  const [loginName, setLoginName] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginError, setLoginError] = useState('');

  const [prefsForm, setPrefsForm] = useState<DeliveryPreferences>(
    user?.preferences || {
      recipientName: '',
      phone: '',
      streetAddress: '',
      cityPostal: '',
      morningWindow: '6:30 AM – 8:00 AM',
      gateInstructions: '',
      defaultGiftNote: '',
    },
  );

  // Sync prefsForm when user signs in
  const [syncedUserId, setSyncedUserId] = useState<string | null>(user?.id ?? null);
  if ((user?.id ?? null) !== syncedUserId) {
    setSyncedUserId(user?.id ?? null);
    if (user) {
      setPrefsForm(user.preferences);
    }
  }

  const favoriteProducts = products.filter((p) => favorites.includes(p.productId));

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginEmail.trim())) {
      setLoginError('Please enter your name and a valid email address.');
      return;
    }
    setLoginError('');
    signInCustom(loginName, loginEmail);
  };

  const handleSavePrefs = (e: React.FormEvent) => {
    e.preventDefault();
    updatePreferences(prefsForm);
  };

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rice-border pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-plum-deep">Customer Profile & Schedules</p>
          <h1 className="text-3xl sm:text-5xl font-display font-semibold text-plum-ink">
            {user ? `Welcome, ${user.name}` : 'Account, Favorites & Order History'}
          </h1>
          <p className="text-sm text-plum-muted">
            Manage saved morning delivery preferences, revisit favorite stems, or reorder a past
            month in one click.
          </p>
        </div>

        {user && (
          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-rice-border bg-rice-paper text-xs font-semibold text-plum-ink hover:border-plum-deep transition-colors whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        )}
      </div>

      {/* Sign-In Panel OR Saved Preferences */}
      {!user ? (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-rice-paper border border-rice-border flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-medium text-plum-deep">Instant Demo Account</p>
              <h2 className="text-2xl font-display font-semibold text-plum-ink">
                Try the Member Experience Immediately
              </h2>
              <p className="text-sm text-plum-muted leading-relaxed">
                Sign in with our demo member profile to preview saved gate instructions, morning
                arrival preferences, and instant checkout pre-fill.
              </p>
            </div>
            <button
              type="button"
              onClick={signInDemo}
              className="self-start inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-plum-deep text-white text-sm font-semibold hover:bg-plum-hover transition-colors whitespace-nowrap"
            >
              <UserCheck className="w-4 h-4" />
              <span>Sign In as Demo Member</span>
            </button>
          </div>

          <form
            onSubmit={handleCustomLogin}
            className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-rice-paper border border-rice-border space-y-4"
          >
            <h2 className="text-2xl font-display font-semibold text-plum-ink">
              Or Create a Local Profile
            </h2>
            {loginError && <p className="text-xs text-red-700">{loginError}</p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-plum-muted mb-1">Full Name</label>
                <input
                  type="text"
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  placeholder="Rohan Kulkarni"
                  className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-plum-muted mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="rohan@phlowers.in"
                  className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl"
                />
              </div>
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl border border-rice-border bg-rice-canvas text-sm font-semibold text-plum-ink hover:border-plum-deep hover:text-plum-deep transition-colors"
            >
              Continue with Profile
            </button>
          </form>
        </section>
      ) : (
        <section className="p-6 sm:p-8 rounded-2xl bg-rice-paper border border-rice-border space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-display font-semibold text-plum-ink">
                Saved Morning Delivery Preferences
              </h2>
              <p className="text-xs text-plum-muted">
                Signed in as {user.email} · Applied automatically when scheduling or checking out.
              </p>
            </div>
          </div>

          <form onSubmit={handleSavePrefs} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-plum-muted mb-1">
                Recipient Name
              </label>
              <input
                type="text"
                value={prefsForm.recipientName}
                onChange={(e) => setPrefsForm({ ...prefsForm, recipientName: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-plum-muted mb-1">Phone</label>
              <input
                type="tel"
                value={prefsForm.phone}
                onChange={(e) => setPrefsForm({ ...prefsForm, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-plum-muted mb-1">
                Preferred Arrival Window
              </label>
              <select
                value={prefsForm.morningWindow}
                onChange={(e) =>
                  setPrefsForm({ ...prefsForm, morningWindow: e.target.value as MorningWindow })
                }
                className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl"
              >
                <option value="6:30 AM – 8:00 AM">6:30 AM – 8:00 AM</option>
                <option value="8:00 AM – 10:00 AM">8:00 AM – 10:00 AM</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-plum-muted mb-1">
                Street Address
              </label>
              <input
                type="text"
                value={prefsForm.streetAddress}
                onChange={(e) => setPrefsForm({ ...prefsForm, streetAddress: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-plum-muted mb-1">
                City, State & Postal Code
              </label>
              <input
                type="text"
                value={prefsForm.cityPostal}
                onChange={(e) => setPrefsForm({ ...prefsForm, cityPostal: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-plum-muted mb-1">
                Default Morning Greeting Note
              </label>
              <input
                type="text"
                value={prefsForm.defaultGiftNote}
                onChange={(e) => setPrefsForm({ ...prefsForm, defaultGiftNote: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl"
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-medium text-plum-muted mb-1">
                Gate Code & Porch Placement Instructions
              </label>
              <input
                type="text"
                value={prefsForm.gateInstructions}
                onChange={(e) => setPrefsForm({ ...prefsForm, gateInstructions: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl"
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-plum-deep text-white text-sm font-semibold hover:bg-plum-hover transition-colors whitespace-nowrap"
              >
                <Save className="w-4 h-4" />
                <span>Save Delivery Preferences</span>
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Saved Favorites */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl sm:text-3xl font-display font-semibold text-plum-ink">
            Saved Favorite Blooms ({favoriteProducts.length})
          </h2>
          <button
            type="button"
            onClick={() => navigate('products')}
            className="text-xs font-semibold text-plum-deep hover:underline"
          >
            Browse All Stems
          </button>
        </div>

        {favoriteProducts.length === 0 ? (
          <div className="p-8 rounded-2xl bg-rice-paper border border-rice-border text-center text-sm text-plum-muted">
            Tap the heart icon on any flower or bouquet to keep your favorites ready for quick monthly scheduling.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {favoriteProducts.map((product) => (
              <article
                key={product.id}
                className="bg-rice-paper border border-rice-border rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-rice-bran">
                    <ProductMedia product={product} />
                    <button
                      type="button"
                      onClick={() => toggleFavorite(product.id)}
                      aria-label={`Remove ${product.name} from favorites`}
                      className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-rice-paper/90 border border-rice-border flex items-center justify-center text-plum-deep"
                    >
                      <Heart className="w-4 h-4 fill-plum-deep" />
                    </button>
                  </div>
                  <div className="p-4 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-lg font-display font-semibold text-plum-ink">
                        {product.name}
                      </h3>
                      <span className="text-sm font-semibold text-plum-deep tabular-nums">
                        {formatCurrency(product.pricePerDelivery)}
                      </span>
                    </div>
                    <p className="text-xs text-plum-muted">{product.stemCountLabel}</p>
                  </div>
                </div>
                <div className="px-4 pb-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => quickAddToCart(product)}
                    className="flex-1 py-2 px-3 rounded-lg border border-rice-border bg-rice-canvas text-xs font-medium text-plum-ink hover:border-plum-deep"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => openScheduler(product)}
                    className="flex-1 py-2 px-3 rounded-lg bg-plum-deep text-white text-xs font-semibold hover:bg-plum-hover inline-flex items-center justify-center gap-1"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Schedule</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Order History & One-Click Reorder */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-display font-semibold text-plum-ink">
            Order History & One-Click Reorder
          </h2>
          <p className="text-sm text-plum-muted">
            Restore any previous monthly bouquet calendar straight into your bag to adjust or repeat.
          </p>
        </div>

        <div className="space-y-4">
          {orders.map((order) => (
            <article
              key={order.orderNumber}
              className="p-6 rounded-2xl bg-rice-paper border border-rice-border space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-rice-border">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-plum-ink">
                    <PackageCheck className="w-4 h-4 text-plum-deep" aria-hidden="true" />
                    <span className="tabular-nums">Order {order.orderNumber}</span>
                    <span className="text-plum-muted font-normal">·</span>
                    <span className="text-plum-deep">{order.status}</span>
                  </div>
                  <p className="text-xs text-plum-muted">
                    Placed {new Date(order.placedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · {order.deliveryAddress}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-base font-semibold text-plum-ink tabular-nums">
                    {formatCurrency(order.total)}
                  </span>
                  <button
                    type="button"
                    onClick={() => reorderPastOrder(order)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-plum-deep text-white text-xs font-semibold hover:bg-plum-hover transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reorder Schedule</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {order.items.map((item, idx) => (
                  <div
                    key={`${order.orderNumber}-${item.productId}-${idx}`}
                    className="p-3.5 rounded-xl bg-rice-canvas border border-rice-border/80 text-xs space-y-1"
                  >
                    <div className="flex justify-between font-semibold text-plum-ink">
                      <span>
                        {item.productName} × {item.quantityPerDay}/day
                      </span>
                      <span className="tabular-nums">{formatCurrency(item.lineTotal)}</span>
                    </div>
                    <p className="text-plum-muted">
                      {formatScheduleMonthSpan(item.deliveryDates)} · {item.deliveryDates.length}{' '}
                      mornings (
                      {item.deliveryDates.slice(0, 3).map(formatShortDate).join(', ')}
                      {item.deliveryDates.length > 3
                        ? ` +${item.deliveryDates.length - 3}`
                        : ''}
                      )
                    </p>
                    <p className="text-plum-muted">{item.morningWindow}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
