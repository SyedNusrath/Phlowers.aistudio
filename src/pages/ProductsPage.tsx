import { useMemo, useState } from 'react';
import { Calendar, Heart, Search, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product, ProductCategory, ProductColorTone } from '../types/florist';
import { formatCurrency } from '../utils/scheduleMath';
import { ProductMedia } from '../components/BotanicalVisual';
import { LotusSectionDivider } from '../components/IndianMotifs';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const CATEGORY_TABS: Array<{ value: 'all' | ProductCategory; label: string }> = [
  { value: 'all', label: 'All Offerings' },
  { value: 'pooja-blooms', label: 'Pooja & Lotus' },
  { value: 'garland-urli', label: 'Torans & Urli' },
  { value: 'bouquet', label: 'Bouquets' },
  { value: 'single-stem', label: 'Single Stems' },
];

export function ProductsPage() {
  const { products, favorites, toggleFavorite, quickAddToCart, openScheduler, navigate } =
    useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<'all' | ProductCategory>('all');
  const [colorFilter, setColorFilter] = useState<'all' | ProductColorTone>('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const autocompleteMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) => {
        const hay = [
          p.name,
          p.regionalAlias || '',
          p.englishAlias || '',
          p.shortDescription,
          p.colorTone,
          ...(p.aliases || []),
          ...(p.festivalTags || []),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 5);
  }, [products, searchQuery]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (colorFilter !== 'all' && p.colorTone !== colorFilter) return false;
      if (favoritesOnly && !favorites.includes(p.productId)) return false;
      if (q) {
        const hay = [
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
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.pricePerDelivery - b.pricePerDelivery);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.pricePerDelivery - a.pricePerDelivery);
    }
    return list;
  }, [products, searchQuery, categoryFilter, colorFilter, favoritesOnly, sortBy, favorites]);

  const handleSelectSuggestion = (product: Product) => {
    setSearchQuery(product.name);
    setShowAutocomplete(false);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setColorFilter('all');
    setFavoritesOnly(false);
    setSortBy('featured');
  };

  const getCategoryLabel = (cat: ProductCategory) => {
    if (cat === 'pooja-blooms') return 'Pooja & Lotus';
    if (cat === 'garland-urli') return 'Toran, Haar & Urli';
    if (cat === 'bouquet') return 'Indian Bunch';
    return 'Single Stems';
  };

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Page Title & Quick Link to Favorites / Orders */}
      <div className="p-6 rounded-2xl bg-rice-paper border border-rice-border flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-brass-warm">Morning Flowers · Picked Fresh at Dawn</p>
          <h1 className="text-3xl sm:text-5xl font-display font-semibold text-plum-ink">
            Pooja Dalias, Torans & Indian Blooms
          </h1>
          <p className="text-sm sm:text-base text-plum-muted">
            Tap Add to Cart for quick mornings, or click Schedule Delivery to pick exact Ekadashi,
            festival, or weekday dates in your month.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('account')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-rice-border bg-rice-canvas text-sm font-medium text-plum-ink hover:border-plum-deep hover:text-plum-deep transition-colors whitespace-nowrap shrink-0"
        >
          <Heart className="w-4 h-4 text-plum-deep" aria-hidden="true" />
          <span className="tabular-nums">Favorites ({favorites.length}) & Orders</span>
        </button>
      </div>

      {/* Search with Autocomplete + Filter Toolbar */}
      <div className="p-5 rounded-2xl bg-rice-paper border border-rice-border space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
          {/* Search Bar with Autocomplete */}
          <div className="lg:col-span-5 relative">
            <Search
              className="w-4 h-4 text-plum-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setShowAutocomplete(true)}
              onBlur={() => window.setTimeout(() => setShowAutocomplete(false), 160)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowAutocomplete(true);
              }}
              placeholder="Search mogra, lotus, rajnigandha, toran, orchid..."
              aria-label="Search flowers and bouquets"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl text-plum-ink placeholder:text-plum-muted/65"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-plum-muted hover:text-plum-ink"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {showAutocomplete && autocompleteMatches.length > 0 && (
              <ul
                role="listbox"
                aria-label="Product suggestions"
                className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-rice-paper border border-rice-border rounded-xl shadow-lg overflow-hidden divide-y divide-rice-border"
              >
                {autocompleteMatches.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseDown={() => handleSelectSuggestion(item)}
                      className="w-full px-4 py-2.5 text-left flex items-center justify-between gap-3 hover:bg-lavender-tint transition-colors"
                    >
                      <span className="text-sm font-medium text-plum-ink truncate">{item.name}</span>
                      <span className="text-xs text-plum-deep tabular-nums shrink-0">
                        {formatCurrency(item.pricePerDelivery)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Type Filter Tabs */}
          <div className="lg:col-span-5 flex flex-wrap items-center gap-1 p-1 bg-rice-bran rounded-xl border border-rice-border">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setCategoryFilter(tab.value)}
                className={`flex-1 py-2 px-2.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  categoryFilter === tab.value
                    ? 'bg-rice-paper text-plum-deep shadow-xs font-semibold'
                    : 'text-plum-muted hover:text-plum-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="lg:col-span-2 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-plum-muted shrink-0" aria-hidden="true" />
            <label htmlFor="catalog-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full py-2.5 px-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl text-plum-ink"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
            </select>
          </div>
        </div>

        {/* Color Tone & Favorites Secondary Filter Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-plum-muted mr-1">Palette:</span>
            {(
              [
                { value: 'all', label: 'All Tones' },
                { value: 'plum', label: 'Deep Plum' },
                { value: 'lavender', label: 'Soft Lavender' },
                { value: 'rice-ivory', label: 'Rice Ivory & Gold' },
              ] as const
            ).map((tone) => (
              <button
                key={tone.value}
                type="button"
                onClick={() => setColorFilter(tone.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                  colorFilter === tone.value
                    ? 'bg-plum-deep text-white border-plum-deep'
                    : 'bg-rice-canvas text-plum-ink border-rice-border hover:border-lavender-soft'
                }`}
              >
                {tone.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setFavoritesOnly((v) => !v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap inline-flex items-center gap-1.5 ${
                favoritesOnly
                  ? 'bg-lavender-tint text-plum-deep border-plum-deep font-semibold'
                  : 'bg-rice-canvas text-plum-ink border-rice-border hover:border-lavender-soft'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${favoritesOnly ? 'fill-plum-deep' : ''}`} />
              <span>Saved Only</span>
            </button>
          </div>

          <p className="text-xs text-plum-muted tabular-nums">
            Showing {filteredProducts.length} of {products.length} varieties
          </p>
        </div>
      </div>

      <LotusSectionDivider />

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="p-12 rounded-2xl bg-rice-paper border border-rice-border text-center space-y-3">
          <p className="text-xl font-display font-semibold text-plum-ink">
            No flowers match those exact filters
          </p>
          <p className="text-sm text-plum-muted">
            Try clearing your search term or switching back to all floral offerings.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl bg-plum-deep text-white text-sm font-medium hover:bg-plum-hover transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => {
            const isFav = favorites.includes(product.id);
            return (
              <article
                key={product.id}
                className="bg-rice-paper border border-rice-border rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-rice-bran overflow-hidden">
                    <ProductMedia product={product} />
                    <button
                      type="button"
                      onClick={() => toggleFavorite(product.id)}
                      aria-label={isFav ? `Remove ${product.name} from favorites` : `Save ${product.name} to favorites`}
                      className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-rice-paper border border-rice-border flex items-center justify-center text-plum-ink hover:text-plum-deep transition-colors"
                    >
                      <Heart
                        className={`w-4 h-4 ${isFav ? 'fill-plum-deep text-plum-deep' : ''}`}
                      />
                    </button>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-plum-muted">
                      <span>{getCategoryLabel(product.category)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{product.stemCountLabel}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="text-2xl font-display font-semibold text-plum-ink">
                        {product.name}
                      </h2>
                      <span className="text-base font-semibold text-plum-deep tabular-nums shrink-0">
                        {formatCurrency(product.pricePerDelivery)}
                      </span>
                    </div>

                    <p className="text-sm text-plum-muted leading-relaxed">
                      {product.shortDescription}
                    </p>
                    <p className="text-xs text-plum-muted/90 pt-1 border-t border-rice-border/70">
                      Care: {product.careNote}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => quickAddToCart(product)}
                    className="inline-flex items-center justify-center gap-1.5 flex-1 py-2.5 px-3 rounded-xl border border-rice-border bg-rice-canvas text-xs font-semibold text-plum-ink hover:border-plum-deep hover:text-plum-deep transition-colors whitespace-nowrap"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openScheduler(product)}
                    className="inline-flex items-center justify-center gap-1.5 flex-1 py-2.5 px-3 rounded-xl bg-plum-deep text-white text-xs font-semibold hover:bg-plum-hover transition-colors whitespace-nowrap"
                  >
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Schedule Delivery</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
