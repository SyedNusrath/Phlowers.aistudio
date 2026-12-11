import { Minus, Plus, Sparkles } from 'lucide-react';
import { FestivalRecommendationBundle, Product, ScheduledCartItem } from '../types/florist';
import { formatCurrency } from '../utils/scheduleMath';

interface ContextualSuggestionCardProps {
  bundle: FestivalRecommendationBundle | null;
  cartItems: ScheduledCartItem[];
  occasionOverride: string | null;
  onToggleKarthikaPreview: () => void;
  onAdjustProduct: (product: Product, delta: number) => void;
  activeDatesCount: number;
}

export function ContextualSuggestionCard({
  bundle,
  cartItems,
  occasionOverride,
  onToggleKarthikaPreview,
  onAdjustProduct,
  activeDatesCount,
}: ContextualSuggestionCardProps) {
  if (!bundle || bundle.products.length === 0) return null;

  const getCartQuantityForProduct = (productId: string) => {
    const found = cartItems.find((item) => item.productId === productId);
    return found ? found.quantityPerDay : 0;
  };

  return (
    <aside
      aria-label="Contextual Panchangam flower suggestions"
      className="mt-4 p-4 rounded-xl bg-rice-canvas border border-brass-warm/35 space-y-3"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5 min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-brass-warm">
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Panchangam Floral Guide · {bundle.occasionLabel}</span>
          </div>
          <h3 className="text-sm font-semibold text-plum-ink">{bundle.title}</h3>
          <p className="text-xs text-plum-muted leading-snug">{bundle.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onToggleKarthikaPreview}
          className="text-[11px] font-medium text-plum-deep hover:underline whitespace-nowrap shrink-0"
        >
          {occasionOverride === 'karthika-masam' ? 'Match Active Date' : 'View Karthika Masam'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {bundle.products.map((item) => {
          const qty = getCartQuantityForProduct(item.productId);
          return (
            <div
              key={item.productId}
              className={`px-3 py-2 rounded-lg border flex items-center justify-between gap-2 transition-colors ${
                qty > 0
                  ? 'bg-lavender-tint/45 border-plum-deep/45'
                  : 'bg-rice-paper border-rice-border'
              }`}
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold text-plum-ink truncate">{item.name}</p>
                <p className="text-[11px] text-plum-muted tabular-nums truncate">
                  {formatCurrency(item.pricePerDelivery)} · {item.unit || item.stemCountLabel}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  disabled={qty === 0}
                  onClick={() => onAdjustProduct(item, -1)}
                  aria-label={`Remove one ${item.name} from schedule`}
                  className="w-7 h-7 rounded-md border border-rice-border bg-rice-canvas flex items-center justify-center text-plum-ink hover:bg-rice-bran disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span
                  className="w-5 text-center text-xs font-semibold tabular-nums text-plum-ink"
                  aria-label={`${item.name} quantity in schedule`}
                >
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => onAdjustProduct(item, 1)}
                  aria-label={`Add one ${item.name} to schedule`}
                  className="w-7 h-7 rounded-md border border-plum-deep/30 bg-plum-deep text-white flex items-center justify-center hover:bg-plum-hover transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-[11px] text-plum-muted">
        Steppers sync directly with your Morning Bag
        {activeDatesCount > 0
          ? ` for the ${activeDatesCount} selected ${activeDatesCount === 1 ? 'morning' : 'mornings'}.`
          : ' using upcoming auspicious mornings.'}
      </p>
    </aside>
  );
}
