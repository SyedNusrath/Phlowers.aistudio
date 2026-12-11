import { useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  HERO_IMAGE_URL,
  PARTNER_SHOPS,
  SERVICE_SPACES,
  SUBSCRIPTION_TIERS,
  TESTIMONIALS,
} from '../data/mockCatalog';
import { formatCurrency } from '../utils/scheduleMath';
import { ProductMedia } from '../components/BotanicalVisual';
import {
  BrassUrliCornerOrnament,
  KolamBorderStrip,
  LotusSectionDivider,
} from '../components/IndianMotifs';

export function HomePage() {
  const {
    products,
    navigate,
    quickAddToCart,
    openScheduler,
    favorites,
    toggleFavorite,
    showToast,
  } = useStore();

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');

  const featuredProducts = products.filter((p) => p.featured);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const step = 360;
    carouselRef.current.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please share a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubmitted(true);
    showToast('Welcome code PHLOWERS15 is ready for your first month');
  };

  const getCategoryDisplay = (cat: string) => {
    if (cat === 'pooja-blooms') return 'Pooja & Lotus';
    if (cat === 'garland-urli') return 'Toran, Haar & Urli';
    if (cat === 'bouquet') return 'Indian Bunch';
    return 'Single Stems';
  };

  return (
    <div className="relative z-10">
      {/* 1. Warm Indian Neighbor Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-rice-paper border border-rice-border space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium tracking-wide text-brass-warm">
                  Shubhaarambh · Every good morning begins gently
                </p>
                <BrassUrliCornerOrnament className="w-12 h-8 shrink-0" />
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.45rem] font-display font-semibold text-plum-ink leading-[1.06]">
                Fresh morning flowers at your door, before the tea kettle boils.
              </h1>

              <p className="text-base sm:text-lg text-plum-muted leading-relaxed">
                Why rush to the flower market at dawn every day? Our neighborhood flower makers
                pluck mogra, lotus, marigold, rajnigandha, and purple orchids at 5:00 AM, wrap them
                in cool banana leaf and cotton twine, and leave them at your gate before 8:00 AM.
              </p>
            </div>

            <div className="space-y-4 pt-1">
              <KolamBorderStrip />
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('products')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-plum-deep text-white text-sm font-semibold hover:bg-plum-hover transition-colors whitespace-nowrap"
                >
                  <span>Pick Flowers & Dates</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('how-scheduling-works');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-3.5 rounded-xl border border-rice-border bg-rice-canvas text-sm font-medium text-plum-ink hover:border-lavender-soft transition-colors whitespace-nowrap"
                >
                  See Plans & How It Works
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] lg:min-h-[450px] rounded-2xl overflow-hidden border border-rice-border bg-rice-bran p-2">
              <div className="w-full h-full rounded-xl overflow-hidden border border-brass-warm/30">
                <img
                  src={HERO_IMAGE_URL}
                  alt="Hammered brass urli filled with sacred pink and white lotus blossoms, mogra jasmine buds, and purple petals over white kolam floor art"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Spaces Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-rice-border">
          {SERVICE_SPACES.map((service, index) => {
            const icons = [Sun, Calendar, ShieldCheck, MapPin];
            const Icon = icons[index % icons.length];
            return (
              <div
                key={service.id}
                className="p-5 rounded-xl bg-rice-paper border border-rice-border space-y-1.5"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-plum-ink">
                  <Icon className="w-4 h-4 text-plum-deep shrink-0" aria-hidden="true" />
                  <span>{service.title}</span>
                </div>
                <p className="text-xs font-medium text-brass-warm">{service.subtitle}</p>
                <p className="text-xs text-plum-muted leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <LotusSectionDivider label="Morning Baskets & Garlands" />
      </div>

      {/* 2. Featured Indian Flowers Carousel */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="px-4 py-2.5 rounded-xl bg-rice-paper border border-rice-border space-y-1">
            <p className="text-xs font-medium text-plum-deep">Plucked at 5 AM Every Morning</p>
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-plum-ink">
              Pooja Dalias, Torans & Fragrant Indian Stems
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel('left')}
              className="w-10 h-10 rounded-lg border border-rice-border bg-rice-paper flex items-center justify-center text-plum-ink hover:border-lavender-soft transition-colors"
              aria-label="Scroll featured flowers left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('right')}
              className="w-10 h-10 rounded-lg border border-rice-border bg-rice-paper flex items-center justify-center text-plum-ink hover:border-lavender-soft transition-colors"
              aria-label="Scroll featured flowers right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('products')}
              className="ml-2 px-4 py-2 rounded-lg border border-rice-border bg-rice-paper text-sm font-medium text-plum-ink hover:border-plum-deep hover:text-plum-deep transition-colors whitespace-nowrap"
            >
              See All Flowers
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
        >
          {featuredProducts.map((product) => {
            const isFav = favorites.includes(product.id);
            return (
              <article
                key={product.id}
                className="min-w-[290px] sm:min-w-[330px] max-w-[330px] snap-start bg-rice-paper border border-rice-border rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-rice-bran overflow-hidden">
                    <ProductMedia product={product} />
                    <button
                      type="button"
                      onClick={() => toggleFavorite(product.id)}
                      aria-label={
                        isFav
                          ? `Remove ${product.name} from favorites`
                          : `Save ${product.name} to favorites`
                      }
                      className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-rice-paper border border-rice-border flex items-center justify-center text-plum-ink hover:text-plum-deep transition-colors"
                    >
                      <Heart
                        className={`w-4 h-4 ${isFav ? 'fill-plum-deep text-plum-deep' : ''}`}
                      />
                    </button>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-plum-muted">
                      <span>{getCategoryDisplay(product.category)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{product.stemCountLabel}</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xl font-display font-semibold text-plum-ink">
                        {product.name}
                      </h3>
                      <span className="text-base font-semibold text-plum-deep tabular-nums shrink-0">
                        {formatCurrency(product.pricePerDelivery)}
                      </span>
                    </div>
                    <p className="text-sm text-plum-muted leading-relaxed line-clamp-2">
                      {product.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => quickAddToCart(product)}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-plum-deep text-white text-xs font-semibold hover:bg-plum-hover transition-colors whitespace-nowrap"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => openScheduler(product)}
                    className="py-2.5 px-3 rounded-xl border border-rice-border bg-rice-canvas text-xs font-semibold text-plum-ink hover:border-plum-deep hover:text-plum-deep transition-colors whitespace-nowrap"
                  >
                    Pick Dates
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. How Scheduling Works + Subscription Tiers */}
      <section
        id="how-scheduling-works"
        className="bg-rice-bran border-y border-rice-border py-16 rice-surface-texture"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3 bg-rice-paper p-6 rounded-2xl border border-rice-border">
              <p className="text-xs font-medium text-brass-warm">Simple Monthly Routine</p>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-plum-ink">
                Three simple steps to set your month
              </h2>
              <p className="text-sm text-plum-muted leading-relaxed">
                Ask for pooja mogra on Mondays and Ekadashi, a fresh mango-leaf toran on Fridays,
                and fragrant rajnigandha for Sunday mornings—set once, and relax.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-rice-paper border border-rice-border space-y-2.5">
                <p className="text-sm font-semibold text-plum-deep tabular-nums">01.</p>
                <h3 className="text-xl font-display font-semibold text-plum-ink">
                  Pick the flowers you love
                </h3>
                <p className="text-sm text-plum-muted leading-relaxed">
                  Choose from bamboo pooja dalias, door torans, loose mogra, or purple orchid and
                  sonchampa bunches.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-rice-paper border border-rice-border space-y-2.5">
                <p className="text-sm font-semibold text-plum-deep tabular-nums">02.</p>
                <h3 className="text-xl font-display font-semibold text-plum-ink">
                  Mark dates on the calendar
                </h3>
                <p className="text-sm text-plum-muted leading-relaxed">
                  Ekadashi, Purnima, and festivals are already marked—just tap the mornings you want
                  flowers delivered.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-rice-paper border border-rice-border space-y-2.5">
                <p className="text-sm font-semibold text-plum-deep tabular-nums">03.</p>
                <h3 className="text-xl font-display font-semibold text-plum-ink">
                  Wake up to fresh blooms
                </h3>
                <p className="text-sm text-plum-muted leading-relaxed">
                  Our local flower makers leave your basket in cool banana leaf and cotton twine outside
                  your door before 8 AM.
                </p>
              </div>
            </div>
          </div>

          {/* Subscription Options */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-plum-deep">Choose Your Pace</p>
                <h3 className="text-2xl sm:text-3xl font-display font-semibold text-plum-ink">
                  Phlowers Morning Plans
                </h3>
              </div>
              <button
                type="button"
                onClick={() => navigate('products')}
                className="text-sm font-semibold text-plum-deep hover:underline whitespace-nowrap"
              >
                Mix & Match in Catalog →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {SUBSCRIPTION_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="p-5 rounded-2xl bg-rice-paper border border-rice-border flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-1.5">
                    <p className="text-xs text-brass-warm font-medium">{tier.durationLabel}</p>
                    <h4 className="text-xl font-display font-semibold text-plum-ink">{tier.name}</h4>
                    <p className="text-xs text-plum-muted leading-relaxed">{tier.description}</p>
                  </div>
                  <div className="pt-3 border-t border-rice-border space-y-2">
                    <p className="text-xs font-semibold text-plum-ink">{tier.savingsNote}</p>
                    <button
                      type="button"
                      onClick={() => products[0] && openScheduler(products[0])}
                      className="w-full py-2 px-3 rounded-lg border border-rice-border bg-rice-canvas text-xs font-semibold text-plum-ink hover:border-plum-deep hover:text-plum-deep transition-colors whitespace-nowrap"
                    >
                      Start This Plan
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Neighbor Story + Local Flower Makers Callout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 p-7 rounded-2xl bg-rice-paper border border-rice-border flex flex-col justify-between space-y-4">
              <p className="text-lg sm:text-xl font-display text-plum-ink leading-relaxed italic">
                “{TESTIMONIALS[2].quote}”
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-rice-border text-xs text-plum-muted">
                <span>
                  <strong className="text-plum-ink font-semibold">{TESTIMONIALS[2].author}</strong>{' '}
                  · {TESTIMONIALS[2].role}, {TESTIMONIALS[2].companyOrCity}
                </span>
                <span>{TESTIMONIALS[2].scheduleSummary}</span>
              </div>
            </div>

            <div className="lg:col-span-5 p-7 rounded-2xl bg-rice-paper border border-rice-border flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-medium text-plum-deep">Neighborhood Flower Makers</p>
                <h3 className="text-2xl font-display font-semibold text-plum-ink">
                  Woven by {PARTNER_SHOPS.length} local family flower stalls
                </h3>
                <p className="text-sm text-plum-muted leading-relaxed">
                  From {PARTNER_SHOPS[0].neighborhood} to {PARTNER_SHOPS[3].neighborhood}, your
                  morning basket supports third-generation flower weavers near you.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('partners')}
                className="self-start inline-flex items-center gap-2 text-sm font-semibold text-plum-deep hover:underline whitespace-nowrap"
              >
                <span>See Our Partner Stalls & Map</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. First-Month Welcome Offer */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-8">
        <LotusSectionDivider label="Shubhaarambh Welcome" />

        <div className="p-8 sm:p-12 rounded-2xl bg-rice-paper border border-rice-border grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="text-xs font-medium text-brass-warm">A Warm Welcome</p>
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-plum-ink">
              Take 15% off your first month of morning flowers.
            </h2>
            <p className="text-sm sm:text-base text-plum-muted leading-relaxed max-w-xl">
              Leave your email and we will send your welcome code along with a quiet note once a
              month when seasonal jasmine or lotus harvests are at their best.
            </p>
          </div>

          <div className="lg:col-span-5">
            {newsletterSubmitted ? (
              <div className="p-4 rounded-xl bg-lavender-tint border border-lavender-soft/40 text-sm text-plum-ink space-y-1">
                <p className="font-semibold text-plum-deep">
                  Your code PHLOWERS15 is ready.
                </p>
                <p className="text-xs text-plum-muted">
                  Sent to {newsletterEmail}. You can pick your morning dates anytime in the catalog.
                </p>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@domain.in"
                    className="flex-1 px-4 py-3 text-sm bg-rice-canvas border border-rice-border rounded-xl text-plum-ink placeholder:text-plum-muted/60"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 rounded-xl bg-plum-deep text-white text-sm font-semibold hover:bg-plum-hover transition-colors whitespace-nowrap shrink-0"
                  >
                    Send Welcome Code
                  </button>
                </div>
                {newsletterError && <p className="text-xs text-red-700">{newsletterError}</p>}
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
