import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DeliveryPreferences, OrderRecord } from '../types/florist';
import {
  calculateCartPricing,
  formatCurrency,
  formatScheduleMonthSpan,
  formatShortDate,
} from '../utils/scheduleMath';
import { ProductMedia } from './BotanicalVisual';

export function CartDrawer() {
  const {
    products,
    cartItems,
    isCartOpen,
    setIsCartOpen,
    openScheduler,
    updateItemQuantity,
    removeCartItem,
    user,
    signInDemo,
    placeOrder,
    navigate,
  } = useStore();

  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'checkout' | 'receipt'>('bag');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const [prefs, setPrefs] = useState<DeliveryPreferences>(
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
  const [formError, setFormError] = useState<string>('');

  if (!isCartOpen) return null;

  const priceLookup = (id: string) =>
    products.find((p) => p.productId === id || p.id === id)?.pricePerDelivery ?? 0;

  const pricing = calculateCartPricing(cartItems, priceLookup);

  const startCheckout = () => {
    if (user) {
      setPrefs(user.preferences);
    }
    setFormError('');
    setCheckoutStep('checkout');
  };

  const handleConfirmOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !prefs.recipientName.trim() ||
      !prefs.phone.trim() ||
      !prefs.streetAddress.trim() ||
      !prefs.cityPostal.trim()
    ) {
      setFormError('Please fill in recipient name, phone, street address, and city/postal code.');
      return;
    }
    const order = await placeOrder(prefs);
    setConfirmedOrder(order);
    setCheckoutStep('receipt');
  };

  const handleClose = () => {
    setIsCartOpen(false);
    if (checkoutStep === 'receipt') {
      setCheckoutStep('bag');
      setConfirmedOrder(null);
    }
  };

  const fillDemoCustomer = () => {
    signInDemo();
    setPrefs({
      recipientName: 'Ananya Rao',
      phone: '+91 98450 24109',
      streetAddress: '42, 12th Main Road, Indiranagar',
      cityPostal: 'Bengaluru, Karnataka 560038',
      morningWindow: '6:30 AM – 8:00 AM',
      gateInstructions: 'Ring bell at main gate or place gently inside covered verandah basket.',
      defaultGiftNote: 'Shubhaarambh — fresh blooms for a bright morning.',
    });
    setFormError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-plum-ink/45 backdrop-blur-xs">
      <div
        className="w-full max-w-lg bg-rice-paper h-full border-l border-rice-border shadow-2xl flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label="Scheduled delivery bag"
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-rice-border bg-rice-canvas flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-plum-deep" aria-hidden="true" />
            <h2 className="text-2xl font-display font-semibold text-plum-ink">
              {checkoutStep === 'bag'
                ? 'Morning Delivery Bag'
                : checkoutStep === 'checkout'
                  ? 'Morning Dispatch Details'
                  : 'Order Confirmed'}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                handleClose();
                navigate('account');
              }}
              className="text-xs font-medium text-plum-deep hover:underline whitespace-nowrap px-2 py-1"
            >
              {user ? 'My Orders' : 'Sign In'}
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-plum-muted hover:text-plum-ink hover:bg-rice-bran"
              aria-label="Close bag drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {checkoutStep === 'receipt' && confirmedOrder ? (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-lavender-tint/60 border border-lavender-soft/40 space-y-2">
                <div className="flex items-center gap-2 text-plum-deep font-semibold">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Order {confirmedOrder.orderNumber} Confirmed</span>
                </div>
                <p className="text-sm text-plum-ink leading-relaxed">
                  Our dawn florists have reserved your stems. Deliveries will arrive at{' '}
                  <span className="font-medium">{confirmedOrder.deliveryAddress}</span>.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-plum-ink">Scheduled Items</h3>
                {confirmedOrder.items.map((item, idx) => (
                  <div
                    key={`${item.productId}-${idx}`}
                    className="p-3.5 rounded-xl bg-rice-canvas border border-rice-border text-sm space-y-1"
                  >
                    <div className="flex justify-between font-medium text-plum-ink">
                      <span>
                        {item.productName} × {item.quantityPerDay}/day
                      </span>
                      <span className="tabular-nums">{formatCurrency(item.lineTotal)}</span>
                    </div>
                    <p className="text-xs text-plum-muted">
                      {formatScheduleMonthSpan(item.deliveryDates)} · {item.deliveryDates.length}{' '}
                      mornings · {item.morningWindow}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-rice-border flex justify-between font-semibold text-plum-ink">
                <span>Total Paid</span>
                <span className="tabular-nums">{formatCurrency(confirmedOrder.total)}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    navigate('account');
                  }}
                  className="py-2.5 px-4 rounded-xl bg-plum-deep text-white text-sm font-semibold hover:bg-plum-hover transition-colors whitespace-nowrap"
                >
                  View Order History
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    navigate('products');
                  }}
                  className="py-2.5 px-4 rounded-xl border border-rice-border bg-rice-canvas text-plum-ink text-sm font-medium hover:bg-rice-bran transition-colors whitespace-nowrap"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-rice-bran flex items-center justify-center text-plum-deep">
                <Calendar className="w-7 h-7" />
              </div>
              <div className="space-y-1 max-w-xs">
                <h3 className="text-xl font-display font-semibold text-plum-ink">
                  Your morning calendar is empty
                </h3>
                <p className="text-sm text-plum-muted">
                  Choose individual stems or hand-tied bouquets and assign them to any mornings in the month.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('products');
                }}
                className="px-5 py-2.5 rounded-xl bg-plum-deep text-white text-sm font-semibold hover:bg-plum-hover transition-colors whitespace-nowrap"
              >
                Explore Flowers & Schedule
              </button>
            </div>
          ) : checkoutStep === 'bag' ? (
            <div className="space-y-4">
              {cartItems.map((item) => {
                const product = products.find(
                  (p) => p.productId === item.productId || p.id === item.productId,
                );
                if (!product) return null;
                const lineTotal =
                  product.pricePerDelivery * item.quantityPerDay * item.deliveryDates.length;
                const previewDates = item.deliveryDates.slice(0, 4).map(formatShortDate).join(', ');
                const remainingCount = Math.max(0, item.deliveryDates.length - 4);

                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-rice-canvas border border-rice-border space-y-3"
                  >
                    <div className="flex gap-3.5">
                      <div className="w-20 h-16 rounded-lg overflow-hidden border border-rice-border shrink-0">
                        <ProductMedia product={product} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-base font-semibold text-plum-ink truncate">
                            {product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeCartItem(item.id)}
                            className="text-plum-muted hover:text-plum-deep p-1"
                            aria-label={`Remove ${product.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-plum-muted">
                          {formatCurrency(product.pricePerDelivery)} × {item.deliveryDates.length}{' '}
                          mornings · {item.morningWindow}
                        </p>
                      </div>
                    </div>

                    {/* Schedule dates summary + Edit Schedule button */}
                    <div className="p-2.5 rounded-lg bg-rice-paper border border-rice-border/80 flex items-center justify-between gap-3">
                      <div className="text-xs text-plum-muted min-w-0">
                        <span className="font-semibold text-plum-ink">
                          {formatScheduleMonthSpan(item.deliveryDates)}:
                        </span>{' '}
                        <span>
                          {previewDates}
                          {remainingCount > 0 ? ` +${remainingCount} more` : ''}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => openScheduler(product, item)}
                        className="text-xs font-semibold text-plum-deep hover:underline whitespace-nowrap shrink-0"
                      >
                        Edit Dates
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateItemQuantity(item.id, -1)}
                          className="w-8 h-8 rounded-md border border-rice-border bg-rice-paper flex items-center justify-center text-plum-ink hover:bg-rice-bran"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold tabular-nums">
                          {item.quantityPerDay}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateItemQuantity(item.id, 1)}
                          className="w-8 h-8 rounded-md border border-rice-border bg-rice-paper flex items-center justify-center text-plum-ink hover:bg-rice-bran"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs text-plum-muted ml-1">per morning</span>
                      </div>
                      <span className="text-sm font-semibold text-plum-ink tabular-nums">
                        {formatCurrency(lineTotal)}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Cadence progress hint */}
              {pricing.totalMornings < 10 && (
                <p className="text-xs text-plum-muted bg-lavender-tint/55 border border-lavender-soft/30 rounded-xl px-3.5 py-2.5">
                  Add{' '}
                  <span className="font-semibold text-plum-deep tabular-nums">
                    {10 - pricing.totalMornings}
                  </span>{' '}
                  more scheduled mornings across your bag to unlock a 10% Studio Cadence savings.
                </p>
              )}
            </div>
          ) : (
            /* Checkout Form */
            <form id="drawer-checkout-form" onSubmit={handleConfirmOrder} className="space-y-4">
              {!user && (
                <div className="p-3.5 rounded-xl bg-lavender-tint/60 border border-lavender-soft/35 flex items-center justify-between gap-3">
                  <div className="text-xs text-plum-ink">
                    <span className="font-semibold">Instant Demo Checkout:</span> Auto-fill with a saved Bengaluru profile.
                  </div>
                  <button
                    type="button"
                    onClick={fillDemoCustomer}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-plum-deep text-white text-xs font-medium hover:bg-plum-hover whitespace-nowrap shrink-0"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    Auto-Fill Demo
                  </button>
                </div>
              )}

              {formError && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                  {formError}
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-plum-muted mb-1">
                    Recipient Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={prefs.recipientName}
                    onChange={(e) => setPrefs({ ...prefs, recipientName: e.target.value })}
                    placeholder="Ananya Rao"
                    className="w-full px-3 py-2 text-sm bg-rice-canvas border border-rice-border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-plum-muted mb-1">
                    Mobile Phone (Morning courier SMS / WhatsApp)
                  </label>
                  <input
                    type="tel"
                    required
                    value={prefs.phone}
                    onChange={(e) => setPrefs({ ...prefs, phone: e.target.value })}
                    placeholder="+91 98450 24109"
                    className="w-full px-3 py-2 text-sm bg-rice-canvas border border-rice-border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-plum-muted mb-1">
                    Street Address & Apartment / House No.
                  </label>
                  <input
                    type="text"
                    required
                    value={prefs.streetAddress}
                    onChange={(e) => setPrefs({ ...prefs, streetAddress: e.target.value })}
                    placeholder="42, 12th Main Road, Indiranagar"
                    className="w-full px-3 py-2 text-sm bg-rice-canvas border border-rice-border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-plum-muted mb-1">
                    City, State & PIN Code
                  </label>
                  <input
                    type="text"
                    required
                    value={prefs.cityPostal}
                    onChange={(e) => setPrefs({ ...prefs, cityPostal: e.target.value })}
                    placeholder="Bengaluru, Karnataka 560038"
                    className="w-full px-3 py-2 text-sm bg-rice-canvas border border-rice-border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-plum-muted mb-1">
                    Gate Code / Porch Placement Instructions
                  </label>
                  <textarea
                    rows={2}
                    value={prefs.gateInstructions}
                    onChange={(e) => setPrefs({ ...prefs, gateInstructions: e.target.value })}
                    placeholder="Leave inside shaded vestibule or ring buzzer..."
                    className="w-full px-3 py-2 text-sm bg-rice-canvas border border-rice-border rounded-lg"
                  />
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {cartItems.length > 0 && checkoutStep !== 'receipt' && (
          <div className="p-6 border-t border-rice-border bg-rice-canvas space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-plum-muted">
                <span>Scheduled mornings ({pricing.totalMornings} total deliveries)</span>
                <span className="tabular-nums">{formatCurrency(pricing.subtotal)}</span>
              </div>
              {pricing.bundleDiscount > 0 && (
                <div className="flex justify-between text-plum-deep font-medium">
                  <span>{pricing.discountLabel}</span>
                  <span className="tabular-nums">-{formatCurrency(pricing.bundleDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-plum-muted">
                <span>Dawn courier & banana-leaf wrap</span>
                <span>Complimentary</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-plum-ink pt-1.5 border-t border-rice-border">
                <span>Order Total</span>
                <span className="tabular-nums">{formatCurrency(pricing.total)}</span>
              </div>
            </div>

            {checkoutStep === 'bag' ? (
              <button
                type="button"
                onClick={startCheckout}
                className="w-full py-3 px-4 rounded-xl bg-plum-deep text-white text-sm font-semibold hover:bg-plum-hover transition-colors whitespace-nowrap"
              >
                Proceed to Morning Checkout
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('bag')}
                  className="px-4 py-3 rounded-xl border border-rice-border bg-rice-paper text-sm font-medium text-plum-ink hover:bg-rice-bran whitespace-nowrap"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="drawer-checkout-form"
                  className="flex-1 py-3 px-4 rounded-xl bg-plum-deep text-white text-sm font-semibold hover:bg-plum-hover transition-colors whitespace-nowrap"
                >
                  Confirm & Schedule ({formatCurrency(pricing.total)})
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
